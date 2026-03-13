import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Referenzen | ProzessNova",
  description: "Erfahrungsberichte und Referenzen unserer Kunden.",
};

const references = [
  {
    company: "The Economic Institute",
    industry: "Forschung & Bildung",
    quote:
      "ProzessNova hat unsere internen Prozesse grundlegend verändert. Die Automatisierung der Dokumentenverarbeitung spart uns wöchentlich Stunden an manueller Arbeit und ermöglicht es unserem Team, sich auf die eigentliche Forschungsarbeit zu konzentrieren.",
    person: "Dr. Sarah Meier",
    role: "Geschäftsführerin",
    results: [
      "40% Zeitersparnis bei der Dokumentenverarbeitung",
      "Automatisierte Berichterstellung",
      "Integrierter Wissensassistent für Forscher",
    ],
  },
  {
    company: "GlobalFokus",
    industry: "Beratung & Consulting",
    quote:
      "Die KI-Lösung für unser Lead Management hat unsere Conversion Rate deutlich gesteigert. Die Zusammenarbeit mit ProzessNova war von Anfang an professionell und ergebnisorientiert.",
    person: "Marcus Weber",
    role: "Head of Sales",
    results: [
      "35% höhere Conversion Rate",
      "Automatisiertes Lead-Scoring",
      "Nahtlose CRM-Integration",
    ],
  },
  {
    company: "Brandfluenz",
    industry: "Marketing & Technologie",
    quote:
      "Der interne Wissensassistent von ProzessNova ist für unser Team unverzichtbar geworden. Neue Mitarbeiter finden sich schneller zurecht und bestehende Teams arbeiten effizienter.",
    person: "Jana Hoffmann",
    role: "Operations Lead",
    results: [
      "80% schnellere Onboarding-Zeit",
      "Zentraler Wissenshub für alle Teams",
      "Automatisierte FAQ-Beantwortung",
    ],
  },
  {
    company: "LehrHub",
    industry: "EdTech & Bildung",
    quote:
      "Die Automatisierung unserer Kursadministration durch ProzessNova hat es uns ermöglicht, unser Angebot zu verdreifachen, ohne zusätzliches Personal einzustellen.",
    person: "Thomas Klein",
    role: "CEO",
    results: [
      "3x Kursangebot ohne Personalaufbau",
      "Automatisierte Teilnehmerverwaltung",
      "KI-gestützte Kursempfehlungen",
    ],
  },
];

export default function ReferenzenPage() {
  return (
    <div className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="max-w-[640px] mb-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-4">
            Referenzen
          </p>
          <h1 className="text-[clamp(2rem,4vw+0.5rem,3.25rem)] leading-tight tracking-tight font-bold text-ink mb-6">
            Vertrauen durch Ergebnisse
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            Erfahren Sie, wie wir Unternehmen verschiedener Branchen bei der
            KI-Automatisierung unterstützt haben.
          </p>
        </div>

        <div className="space-y-0">
          {references.map((ref, i) => (
            <div
              key={ref.company}
              className={`py-12 md:py-16 ${i < references.length - 1 ? "border-b border-border" : ""}`}
            >
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-8 md:gap-16">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-2">
                    {ref.industry}
                  </p>
                  <h2 className="text-xl font-bold text-ink mb-4">
                    {ref.company}
                  </h2>
                  <ul className="space-y-2">
                    {ref.results.map((r) => (
                      <li
                        key={r}
                        className="flex items-start gap-2 text-sm text-ink-muted"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-ink mt-1.5 shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <blockquote className="text-base text-ink leading-relaxed mb-6">
                    &ldquo;{ref.quote}&rdquo;
                  </blockquote>
                  <p className="text-sm font-semibold text-ink">{ref.person}</p>
                  <p className="text-xs text-ink-muted mt-0.5">
                    {ref.role}, {ref.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/kontakt"
            className="inline-flex items-center justify-center text-sm font-medium bg-ink text-white px-8 py-3.5 rounded hover:bg-ink/90 transition-colors"
          >
            Werden Sie unsere nächste Referenz
          </Link>
        </div>
      </div>
    </div>
  );
}
