import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { getResend } from "@/lib/resend";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: "E-Mail ist erforderlich." },
        { status: 400 }
      );
    }

    // Store in Supabase
    const { error: dbError } = await getSupabase().from("subscribers").insert([
      {
        email,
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

    // Send confirmation email
    await getResend().emails.send({
      from: "ProzessNova <noreply@prozessnova.de>",
      to: email,
      subject: "Willkommen bei ProzessNova",
      html: `
        <h2>Vielen Dank für Ihre Anmeldung</h2>
        <p>Sie erhalten ab sofort Updates zu KI-Automatisierung und unseren Leistungen.</p>
        <p>Mit freundlichen Grüßen,<br/>Ihr ProzessNova Team</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Subscribe error:", error);
    return NextResponse.json(
      { error: "Interner Serverfehler." },
      { status: 500 }
    );
  }
}
