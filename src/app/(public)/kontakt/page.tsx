import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt | ProzessNova",
  description: "Kontaktieren Sie uns für eine kostenlose Erstberatung.",
};

export default function KontaktPage() {
  return (
    <div className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20">
          {/* Left: Info */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-4">
              Kontakt
            </p>
            <h1 className="text-[clamp(2rem,4vw+0.5rem,3.25rem)] leading-tight tracking-tight font-bold text-ink mb-6">
              Lassen Sie uns sprechen
            </h1>
            <p className="text-base text-ink-muted leading-relaxed mb-10">
              Vereinbaren Sie eine kostenlose Erstberatung oder senden Sie uns
              direkt eine Nachricht. Wir melden uns innerhalb von 24 Stunden.
            </p>

            <div className="space-y-6 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-1">
                  E-Mail
                </p>
                <a
                  href="mailto:kontakt@prozessnova.de"
                  className="text-sm text-ink hover:text-ink-muted transition-colors"
                >
                  kontakt@prozessnova.de
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-1">
                  Telefon
                </p>
                <a
                  href="tel:+491779572891"
                  className="text-sm text-ink hover:text-ink-muted transition-colors"
                >
                  +49 177 9572891
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-1">
                  Standort
                </p>
                <p className="text-sm text-ink">Gutenbergstraße 5, 67227 Frankenthal</p>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-3">
                Termin buchen
              </p>
              <a
                href="https://calendly.com/prozessnova"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center text-sm font-medium border border-border text-ink px-6 py-3 rounded hover:bg-surface-alt transition-colors"
              >
                Calendly Termin vereinbaren
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
