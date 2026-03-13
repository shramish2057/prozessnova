import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Use Cases | ProzessNova",
  description: "Praxisnahe Anwendungsfälle unserer KI-Automatisierungslösungen.",
};

const useCases = [
  {
    tag: "Vertrieb",
    title: "Lead Management Automatisierung",
    problem:
      "Leads aus verschiedenen Kanälen werden manuell erfasst und oft verspätet bearbeitet. Qualifizierung erfolgt inkonsistent.",
    solution:
      "Automatische Erfassung aus Webformularen, E-Mail und Telefon. KI-basierte Scoring und Qualifizierung. Sofortige Weiterleitung an den richtigen Vertriebsmitarbeiter.",
    results: ["60% schnellere Lead-Bearbeitung", "35% höhere Conversion Rate", "Vollständige CRM-Integration"],
  },
  {
    tag: "Support",
    title: "Customer Support KI",
    problem:
      "Hohes Volumen an wiederkehrenden Kundenanfragen bindet Ressourcen und verlängert Antwortzeiten.",
    solution:
      "KI-gestützte Erstbearbeitung kategorisiert Anfragen, beantwortet Standardfragen automatisch und eskaliert komplexe Fälle an Mitarbeiter.",
    results: ["70% der Anfragen automatisch beantwortet", "Antwortzeit von Stunden auf Sekunden", "Höhere Kundenzufriedenheit"],
  },
  {
    tag: "Wissensmanagement",
    title: "Interner Wissensassistent",
    problem:
      "Mitarbeiter verbringen viel Zeit mit der Suche nach internen Informationen in verschiedenen Systemen und Dokumenten.",
    solution:
      "KI-Assistent, der auf interne Wissensdatenbanken, Dokumentation und Policies trainiert ist. Natürlichsprachliche Suche mit kontextbezogenen Antworten.",
    results: ["80% schnellere Informationssuche", "Einheitliche Wissensbasis", "Reduzierte Einarbeitungszeit"],
  },
  {
    tag: "Finanzen",
    title: "Rechnungsverarbeitung",
    problem:
      "Manuelle Erfassung und Prüfung eingehender Rechnungen ist zeitaufwändig und fehleranfällig.",
    solution:
      "Automatisierte Erfassung per OCR, KI-basierte Datenextraktion und Abgleich mit Bestellungen. Anomalieerkennung und automatische Freigabe-Workflows.",
    results: ["90% weniger manuelle Eingaben", "Nahezu fehlerfreie Verarbeitung", "Deutlich schnellere Durchlaufzeiten"],
  },
];

export default function UseCasesPage() {
  return (
    <div className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="max-w-[640px] mb-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-4">
            Use Cases
          </p>
          <h1 className="text-[clamp(2rem,4vw+0.5rem,3.25rem)] leading-tight tracking-tight font-bold text-ink mb-6">
            Praxisnahe Anwendungsfälle
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            Konkrete Beispiele, wie unsere KI-Lösungen Unternehmen messbar
            effizienter machen.
          </p>
        </div>

        <div className="space-y-12">
          {useCases.map((uc, i) => (
            <div
              key={uc.title}
              className="border border-border rounded p-8 md:p-12"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-ink-faint border border-border rounded-full px-3 py-1">
                  {uc.tag}
                </span>
                <span className="text-xs text-ink-faint">Case {i + 1}</span>
              </div>

              <h2 className="text-xl md:text-2xl font-bold text-ink mb-8">
                {uc.title}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-3">
                    Problem
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {uc.problem}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-3">
                    Lösung
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {uc.solution}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-3">
                    Ergebnisse
                  </p>
                  <ul className="space-y-2">
                    {uc.results.map((r) => (
                      <li
                        key={r}
                        className="flex items-start gap-2 text-sm text-ink"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-ink mt-1.5 shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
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
            Ihren Use Case besprechen
          </Link>
        </div>
      </div>
    </div>
  );
}
