import type { Metadata } from "next";
import Link from "next/link";
import {
  Stethoscope,
  Building2,
  Scale,
  ShoppingBag,
  GraduationCap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Leistungen | ProzessNova",
  description: "Unsere KI-Automatisierungslösungen nach Branche: Gesundheitswesen, Finanzwesen, Recht, E-Commerce und Bildung.",
};

const industries = [
  {
    icon: Stethoscope,
    label: "Gesundheitswesen",
    color: "#16A34A",
    description:
      "Terminplanung, Patientenaufnahme und Befundverarbeitung automatisieren. KI-gestützte Anrufannahme, Rezeptmanagement und Versicherungsabrechnung.",
    features: [
      "Termin- & Anrufautomatisierung",
      "Befundverarbeitung & Digitalisierung",
      "Patientenaufnahme & Formulare",
      "Rezeptmanagement",
      "Versicherungsabrechnung (GKV/PKV)",
    ],
  },
  {
    icon: Building2,
    label: "Finanzwesen",
    color: "#2563EB",
    description:
      "Rechnungsverarbeitung, Compliance-Monitoring und Kreditprüfung automatisieren. Reporting und Kundenkommunikation auf Autopilot.",
    features: [
      "Rechnungsverarbeitung & OCR",
      "Compliance- & AML-Monitoring",
      "Automatisierte Kreditprüfung",
      "Reporting-Automatisierung",
      "KI-Kundenkommunikation",
    ],
  },
  {
    icon: Scale,
    label: "Recht & Kanzleien",
    color: "#7C3AED",
    description:
      "Vertragsprüfung, Mandantenaufnahme und Fristenverwaltung automatisieren. Intelligente Dokumentenrecherche und Abrechnungserfassung.",
    features: [
      "KI-Vertragsprüfung & Risikoanalyse",
      "Mandantenaufnahme & Conflict Check",
      "Fristenverwaltung & Erinnerungen",
      "Intelligente Dokumentenrecherche",
      "RVG-basierte Abrechnungserfassung",
    ],
  },
  {
    icon: ShoppingBag,
    label: "E-Commerce & Handel",
    color: "#EA580C",
    description:
      "Bestellabwicklung, Kundenservice und Bestandsmanagement automatisieren. Produktkatalogpflege und Bewertungsanalyse mit KI.",
    features: [
      "Bestellabwicklung End-to-End",
      "24/7 Kundenservice-Bot",
      "Intelligentes Bestandsmanagement",
      "Produktkatalogpflege",
      "Bewertungs- & Sentiment-Analyse",
    ],
  },
  {
    icon: GraduationCap,
    label: "Bildung & Akademie",
    color: "#0891B2",
    description:
      "Kursadministration, Wissensassistenten und Stundenplanung automatisieren. Feedback-Auswertung und Bewerbermanagement mit KI.",
    features: [
      "Kursadministration & Zertifikate",
      "KI-Wissens- & Lernassistent",
      "Feedback- & Evaluationsauswertung",
      "Optimierte Stundenplanung",
      "Bewerbermanagement & Scoring",
    ],
  },
];

export default function LeistungenPage() {
  return (
    <div className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="max-w-[640px] mb-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-4">
            Leistungen
          </p>
          <h1 className="text-[clamp(2rem,4vw+0.5rem,3.25rem)] leading-tight tracking-tight font-bold text-ink mb-6">
            KI-Automatisierung für Ihre Branche
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            Jede Branche hat eigene Prozesse und Herausforderungen. Wir
            entwickeln Lösungen, die exakt auf Ihren Arbeitsalltag zugeschnitten
            sind.
          </p>
        </div>

        <div className="space-y-0">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.label}
                className={`py-12 md:py-16 ${i < industries.length - 1 ? "border-b border-border" : ""}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-8 md:gap-16">
                  <div>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                      style={{ backgroundColor: ind.color + "15" }}
                    >
                      <Icon size={24} style={{ color: ind.color }} strokeWidth={1.8} />
                    </div>
                    <h2 className="text-2xl font-bold text-ink mb-4">
                      {ind.label}
                    </h2>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {ind.description}
                    </p>
                  </div>
                  <ul className="space-y-3">
                    {ind.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-3 text-sm text-ink py-2.5 border-b border-border last:border-0"
                      >
                        <span
                          className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                          style={{ backgroundColor: ind.color }}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/kontakt"
            className="group inline-flex items-center justify-center gap-2 text-sm font-semibold bg-accent text-white px-8 py-3.5 rounded hover:bg-accent-dark transition-all hover:shadow-lg hover:shadow-accent/20"
          >
            Kostenlose Erstberatung
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
