"use client";

import { Search, Lightbulb, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Analyse",
    description:
      "Wir analysieren Ihre bestehenden Prozesse und identifizieren Automatisierungspotenziale mit dem größten ROI.",
    accent: "#2563EB",
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Konzept",
    description:
      "Gemeinsam entwickeln wir ein maßgeschneidertes Konzept mit klaren Meilensteinen und messbaren Zielen.",
    accent: "#7C3AED",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Umsetzung",
    description:
      "Unsere Experten implementieren die KI-Lösung und integrieren sie nahtlos in Ihre bestehende Infrastruktur.",
    accent: "#FF5C35",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Skalierung",
    description:
      "Nach erfolgreicher Implementierung skalieren wir die Lösung auf weitere Bereiche und Prozesse.",
    accent: "#16A34A",
  },
];

export default function Process() {
  return (
    <section className="relative py-20 md:py-28 bg-dark-bg text-dark-text overflow-hidden">
      {/* Decorative gradient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full bg-accent/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full bg-accent/5 blur-[100px]"
      />

      <div className="relative max-w-[1140px] mx-auto px-6">
        <div className="max-w-[560px] mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
            Unser Prozess
          </p>
          <h2 className="text-[clamp(1.75rem,3vw+0.5rem,2.75rem)] leading-tight tracking-tight font-bold">
            Von der Analyse bis zur Skalierung
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-0">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={`relative p-8 md:p-6 lg:p-8 ${
                  i < steps.length - 1 ? "md:border-r md:border-white/8" : ""
                }`}
              >
                {/* Icon with colored background */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 animate-[float_4s_ease-in-out_infinite]"
                  style={{
                    backgroundColor: step.accent + "18",
                    animationDelay: `${i * 0.5}s`,
                  }}
                >
                  <Icon size={26} style={{ color: step.accent }} strokeWidth={1.8} />
                </div>

                <span className="text-xs font-semibold text-dark-muted tracking-widest">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold mt-2 mb-3">{step.title}</h3>
                <p className="text-sm text-dark-muted leading-relaxed">
                  {step.description}
                </p>

                {/* Connector arrow between steps (hidden on mobile) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute right-0 top-[52px] translate-x-1/2 z-10">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M8 4l6 6-6 6"
                        stroke="var(--color-accent)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.4"
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Activity indicator */}
        <div className="mt-12 flex items-center gap-3">
          <span className="flex gap-1.5">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="w-2 h-2 rounded-full bg-accent/60 animate-pulse [animation-delay:200ms]" />
            <span className="w-2 h-2 rounded-full bg-accent/30 animate-pulse [animation-delay:400ms]" />
          </span>
          <span className="text-sm text-dark-muted">
            Durchschnittliche Projektdauer: 4-8 Wochen
          </span>
        </div>
      </div>
    </section>
  );
}
