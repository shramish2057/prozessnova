import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Über uns | ProzessNova",
  description: "Lernen Sie das Team hinter ProzessNova kennen.",
};

const values = [
  {
    title: "Ergebnisorientiert",
    description:
      "Jedes Projekt beginnt mit einem klaren Ziel und messbaren KPIs. Wir liefern Ergebnisse, keine Konzeptpapiere.",
  },
  {
    title: "Partnerschaftlich",
    description:
      "Wir arbeiten eng mit Ihren Teams zusammen und verstehen uns als Verlängerung Ihres Unternehmens.",
  },
  {
    title: "Pragmatisch",
    description:
      "Wir setzen auf bewährte Technologien und praktikable Lösungen, die im Tagesgeschäft funktionieren.",
  },
  {
    title: "Nachhaltig",
    description:
      "Unsere Lösungen sind auf Langlebigkeit und Wartbarkeit ausgelegt. Keine Black Boxes, volle Transparenz.",
  },
];

const team = [
  {
    name: "Alexander Müller",
    role: "Gründer & Geschäftsführer",
    bio: "15+ Jahre Erfahrung in der digitalen Transformation. Zuvor bei McKinsey und SAP.",
  },
  {
    name: "Dr. Lisa Chen",
    role: "Head of AI Engineering",
    bio: "Promotion in Machine Learning an der TU München. Spezialisiert auf NLP und Prozessautomatisierung.",
  },
  {
    name: "Tobias Schneider",
    role: "Lead Solutions Architect",
    bio: "10+ Jahre Enterprise-Integration. Experte für CRM-, ERP- und API-Architekturen.",
  },
];

export default function UeberUnsPage() {
  return (
    <div className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="max-w-[640px] mb-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-4">
            Über uns
          </p>
          <h1 className="text-[clamp(2rem,4vw+0.5rem,3.25rem)] leading-tight tracking-tight font-bold text-ink mb-6">
            Technologie mit Verstand
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            ProzessNova wurde mit der Überzeugung gegründet, dass KI-Automatisierung
            nicht kompliziert sein muss. Wir verbinden technische Expertise mit
            strategischem Verständnis für Geschäftsprozesse.
          </p>
        </div>

        {/* Values */}
        <div className="mb-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-10">
            Unsere Werte
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title}>
                <h3 className="text-base font-bold text-ink mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-10">
            Team
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((t) => (
              <div key={t.name} className="border-t border-border pt-6">
                <h3 className="text-base font-bold text-ink">{t.name}</h3>
                <p className="text-xs text-ink-faint mt-1 mb-3">{t.role}</p>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {t.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="border-t border-border pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "50+", label: "Projekte" },
              { number: "30+", label: "Kunden" },
              { number: "95%", label: "Kundenzufriedenheit" },
              { number: "2021", label: "Gegründet" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-ink">{stat.number}</p>
                <p className="text-xs text-ink-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/kontakt"
            className="inline-flex items-center justify-center text-sm font-medium bg-ink text-white px-8 py-3.5 rounded hover:bg-ink/90 transition-colors"
          >
            Kontakt aufnehmen
          </Link>
        </div>
      </div>
    </div>
  );
}
