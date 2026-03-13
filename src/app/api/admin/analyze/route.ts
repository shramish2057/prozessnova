import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { url } = await request.json();
    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (!geminiKey) {
      return NextResponse.json({ error: "Gemini API key not configured" }, { status: 500 });
    }

    // Fetch website content
    let siteContent = "";
    try {
      const siteUrl = url.startsWith("http") ? url : `https://${url}`;
      const res = await fetch(siteUrl, { signal: AbortSignal.timeout(10000) });
      const html = await res.text();
      // Strip HTML tags, keep text
      siteContent = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 5000);
    } catch {
      siteContent = `Website: ${url} (could not fetch content)`;
    }

    // Call Gemini
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `Analyze this business website and identify automation opportunities.

Website: ${url}
Content: ${siteContent}

Respond in JSON format:
{
  "detected_missing_functionality": "List what the business is missing or doing manually",
  "suggested_automation": "Specific AI/automation suggestions for this business",
  "lead_score": 0-100 score based on automation potential
}

Be specific to this business. Focus on practical automations like appointment booking, customer support, document processing, etc.`
            }]
          }],
          generationConfig: { temperature: 0.3 },
        }),
      }
    );

    const geminiData = await geminiRes.json();
    const text = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || "";

    // Parse JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return NextResponse.json(parsed);
    }

    return NextResponse.json({
      detected_missing_functionality: text,
      suggested_automation: "",
      lead_score: 50,
    });
  } catch (error) {
    console.error("Analyze error:", error);
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
