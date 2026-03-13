import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { getResend } from "@/lib/resend";

export async function POST(request: Request) {
  try {
    const { name, company, email, message } = await request.json();

    if (!name || !company || !email || !message) {
      return NextResponse.json(
        { error: "Alle Felder sind erforderlich." },
        { status: 400 }
      );
    }

    // Store in Supabase
    const { error: dbError } = await getSupabase().from("contacts").insert([
      {
        name,
        company,
        email,
        message,
        source_site: "website_de",
        market_language: "de",
        created_at: new Date().toISOString(),
      },
    ]);

    if (dbError) {
      console.error("Supabase error:", dbError);
      return NextResponse.json(
        { error: "Fehler beim Speichern." },
        { status: 500 }
      );
    }

    // Send email via Resend
    await getResend().emails.send({
      from: "ProzessNova <noreply@prozessnova.de>",
      to: process.env.CONTACT_EMAIL || "kontakt@prozessnova.de",
      subject: `Neue Kontaktanfrage von ${name} (${company})`,
      html: `
        <h2>Neue Kontaktanfrage</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Unternehmen:</strong> ${company}</p>
        <p><strong>E-Mail:</strong> ${email}</p>
        <p><strong>Nachricht:</strong></p>
        <p>${message}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Interner Serverfehler." },
      { status: 500 }
    );
  }
}
