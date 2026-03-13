"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const testimonials = [
  {
    quote:
      "ProzessNova hat unsere internen Prozesse grundlegend verändert. Die Automatisierung der Dokumentenverarbeitung spart uns wöchentlich Stunden an manueller Arbeit und ermöglicht es unserem Team, sich auf die eigentliche Forschungsarbeit zu konzentrieren. Professionell, strukturiert und ergebnisorientiert.",
    name: "Dr. Sarah Meier",
    role: "Geschäftsführerin",
    company: "The Economic Institute",
    logo: "/logos/tei.png",
  },
  {
    quote:
      "Die KI-Lösung für unser Lead Management hat unsere Conversion Rate um 35% gesteigert. Von der Analyse bis zur Implementierung war alles professionell und auf den Punkt. Wir hätten nicht gedacht, wie schnell sich die Investition rechnet. ProzessNova versteht B2B.",
    name: "Marcus Weber",
    role: "Head of Sales",
    company: "GlobalFokus",
    logo: "/logos/globalfokus.png",
  },
  {
    quote:
      "Der interne Wissensassistent von ProzessNova ist für unser Team unverzichtbar geworden. Neue Mitarbeiter finden sich deutlich schneller zurecht und bestehende Teams arbeiten messbar effizienter. Die Onboarding-Zeit hat sich um 80% verkürzt.",
    name: "Jana Hoffmann",
    role: "Operations Lead",
    company: "Brandfluenz",
    logo: "/logos/brandfluenz.svg",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[current];

  return (
    <section className="py-20 md:py-28 border-t border-border">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="max-w-[560px] mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-4">
            Referenzen
          </p>
          <h2 className="text-[clamp(1.75rem,3vw+0.5rem,2.75rem)] leading-tight tracking-tight font-bold text-ink">
            Was unsere Kunden sagen
          </h2>
        </div>

        {/* Testimonial content */}
        <div className="max-w-[800px]">
          <blockquote
            key={current}
            className="text-[clamp(1.125rem,2vw+0.25rem,1.5rem)] leading-relaxed text-ink font-medium mb-10 animate-[fade-up_0.5s_ease-out]"
          >
            &ldquo;{t.quote}&rdquo;
          </blockquote>

          <div className="flex items-center gap-5">
            <Image
              src={t.logo}
              alt={t.company}
              width={44}
              height={44}
              className="h-10 w-10 object-contain opacity-70 shrink-0"
            />
            <div>
              <p className="text-base font-bold text-ink">{t.name}</p>
              <p className="text-sm text-ink-muted">
                {t.role}, {t.company}
              </p>
            </div>
          </div>
        </div>

        {/* Dots navigation */}
        <div className="flex items-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-8 h-2 bg-accent"
                  : "w-2 h-2 bg-ink/15 hover:bg-ink/30"
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
          <span className="text-xs text-ink-faint ml-3">
            {current + 1} / {testimonials.length}
          </span>
        </div>
      </div>
    </section>
  );
}
