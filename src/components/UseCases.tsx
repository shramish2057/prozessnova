"use client";

import Link from "next/link";

const useCases = [
  {
    title: "Lead Management",
    tag: "Vertrieb",
    desc: "Automatische Erfassung, Qualifizierung und Weiterleitung von Leads mit KI-basiertem Scoring.",
    stat: "60%",
    statLabel: "schnellere Bearbeitung",
  },
  {
    title: "Customer Support KI",
    tag: "Support",
    desc: "KI-Erstbearbeitung mit automatischer Kategorisierung und Antwortvorschlägen.",
    stat: "70%",
    statLabel: "automatisch beantwortet",
  },
  {
    title: "Wissensassistent",
    tag: "Wissensmanagement",
    desc: "Sofortiger Zugriff auf internes Wissen, Policies und Dokumentation per KI.",
    stat: "80%",
    statLabel: "schnellere Suche",
  },
  {
    title: "Rechnungsverarbeitung",
    tag: "Finanzen",
    desc: "OCR-Erfassung, Abgleich und Verbuchung mit Anomalieerkennung.",
    stat: "90%",
    statLabel: "weniger Handeingaben",
  },
];

export default function UseCasesSection() {
  return (
    <section className="py-16 md:py-24 bg-surface-alt">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="max-w-[560px] mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-3">
            Use Cases
          </p>
          <h2 className="text-[clamp(1.75rem,3vw+0.5rem,2.75rem)] leading-tight tracking-tight font-bold text-ink">
            Praxisnahe Anwendungen
          </h2>
        </div>

        <div className="relative max-w-[780px]">
          {/* Curved flowing SVG connector */}
          <svg
            className="absolute left-[2px] top-0 bottom-0 w-[40px] h-full pointer-events-none hidden md:block"
            preserveAspectRatio="none"
            viewBox="0 0 40 400"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 20 28 C 35 60, 5 100, 20 130 S 35 170, 20 200 S 5 240, 20 270 S 35 310, 20 340 S 5 370, 20 380"
              stroke="var(--color-border)"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>

          {useCases.map((uc, i) => (
            <div
              key={i}
              className="relative grid grid-cols-1 md:grid-cols-[42px_1fr_120px] items-center gap-2 md:gap-5 py-5"
            >
              {/* Node */}
              <div className="hidden md:flex justify-center relative z-10">
                <span className="w-[42px] h-[42px] flex items-center justify-center bg-white border border-border text-xs font-bold text-ink">
                  0{i + 1}
                </span>
              </div>

              {/* Content */}
              <div>
                <span className="md:hidden text-xs font-bold text-ink-faint tracking-widest mb-1 block">
                  0{i + 1}
                </span>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-faint mb-1">
                  {uc.tag}
                </p>
                <h3 className="text-sm font-bold text-ink mb-1">{uc.title}</h3>
                <p className="text-[13px] text-ink-muted leading-relaxed">
                  {uc.desc}
                </p>
              </div>

              {/* Stat */}
              <div className="md:text-right">
                <p className="text-xl font-bold text-ink leading-none">{uc.stat}</p>
                <p className="text-[11px] text-ink-muted mt-0.5">{uc.statLabel}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/kontakt"
            className="group inline-flex items-center justify-center gap-2 text-sm font-semibold bg-accent text-white px-8 py-3.5 rounded hover:bg-accent-dark transition-all hover:shadow-lg hover:shadow-accent/20"
          >
            Ihren Use Case besprechen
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
    </section>
  );
}
