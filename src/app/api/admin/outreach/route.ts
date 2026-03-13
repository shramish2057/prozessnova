import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { getResend } from "@/lib/resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action } = body;

    if (action === "generate") {
      // Generate email with Gemini
      const geminiKey = process.env.GEMINI_API_KEY;
      if (!geminiKey) {
        return NextResponse.json({ error: "Gemini API key not configured" }, { status: 500 });
      }

      const { lead } = body;
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `Write a professional outreach email in German for ProzessNova (AI automation agency).

Target business:
- Name: ${lead.business_name}
- Industry: ${lead.industry || "unknown"}
- City: ${lead.city || "unknown"}
- Suggested automation: ${lead.suggested_automation || "general process automation"}

Requirements:
- Professional German (Sie-Form)
- Personalized for this specific business
- Mention the specific automation opportunity
- Emphasize business value and ROI
- No spam language
- Keep it concise (max 150 words)
- End with a clear call to action for a free consultation

Respond in JSON:
{
  "subject": "Email subject line",
  "body": "Full email text (plain text, use \\n for line breaks)"
}`
              }]
            }],
            generationConfig: { temperature: 0.5 },
          }),
        }
      );

      const geminiData = await geminiRes.json();
      const text = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return NextResponse.json(JSON.parse(jsonMatch[0]));
      }
      return NextResponse.json({ subject: "", body: text });
    }

    if (action === "send") {
      const { to_email, subject, body_html } = body;
      const sb = getSupabase();
      const resend = getResend();

      // Send via Resend
      const emailRes = await resend.emails.send({
        from: "ProzessNova <kontakt@prozessnova.de>",
        to: to_email,
        subject,
        html: body_html,
      });

      // Log in database
      await sb.from("emails").insert([{
        to_email,
        subject,
        body_html,
        status: "sent",
        resend_id: emailRes.data?.id || null,
        sent_at: new Date().toISOString(),
      }]);

      // Log activity
      await sb.from("activity_logs").insert([{
        event_type: "email_sent",
        description: `E-Mail an ${to_email} gesendet: ${subject}`,
      }]);

      return NextResponse.json({ success: true });
    }

    if (action === "bulk") {
      const { lead_ids } = body;
      const sb = getSupabase();

      // Get leads
      const { data: leads } = await sb.from("business_leads").select("*").in("id", lead_ids);
      if (!leads || leads.length === 0) {
        return NextResponse.json({ error: "No leads found" }, { status: 400 });
      }

      // For each lead, generate and send
      let sent = 0;
      for (const lead of leads) {
        if (!lead.contact_email) continue;
        try {
          // Generate email
          const genRes = await fetch(request.url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "generate", lead }),
          });
          const { subject, body: emailBody } = await genRes.json();

          if (subject && emailBody) {
            // Send email
            await fetch(request.url, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: "send", to_email: lead.contact_email, subject, body_html: emailBody.replace(/\n/g, "<br>") }),
            });
            // Update lead status
            await sb.from("business_leads").update({ status: "emailed" }).eq("id", lead.id);
            sent++;
          }
        } catch {
          // Continue with next lead
        }
      }

      return NextResponse.json({ success: true, sent });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Outreach error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
