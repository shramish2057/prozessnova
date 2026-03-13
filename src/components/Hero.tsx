import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative pt-[calc(64px+5rem)] pb-20 md:pt-[calc(64px+7rem)] md:pb-28 overflow-hidden">
      {/* Large decorative background letter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
      >
        <span className="font-sans text-[28rem] md:text-[40rem] font-bold leading-none text-ink/[0.02] -translate-y-8">
          P
        </span>
      </div>

      {/* Accent line at top */}
      <div className="absolute top-[64px] left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-accent/30" />

      {/* Orange circle CTA on right side */}
      <div className="hidden lg:flex flex-col items-center absolute top-1/2 -translate-y-[55%] right-[10%] xl:right-[14%] 2xl:right-[18%]">
        <Link href="/kontakt" className="group block">
          <div className="relative w-[240px] h-[240px]">
            {/* Outer rotating dashed ring */}
            <svg
              className="absolute inset-0 w-full h-full animate-[spin_25s_linear_infinite]"
              viewBox="0 0 240 240"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="120"
                cy="120"
                r="115"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                strokeDasharray="8 6"
                opacity="0.4"
              />
            </svg>

            {/* Main circle */}
            <div className="absolute inset-3 rounded-full bg-accent flex flex-col items-center justify-center text-white transition-transform duration-300 group-hover:scale-105 shadow-xl shadow-accent/25">
              {/* Cut / notch at top-right */}
              <div className="absolute -top-1 -right-1 w-14 h-14 bg-surface rounded-full" />

              {/* Pulsing dot in the notch */}
              <span className="absolute top-1.5 right-1.5 w-3 h-3 rounded-full bg-accent ring-4 ring-accent/30 animate-pulse" />

              {/* Text */}
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-white/70 mb-1">
                KI-Automatisierung
              </span>
              <span className="text-[1.1rem] font-bold leading-tight text-center px-5">
                Jetzt starten
              </span>
              <span className="text-[1.1rem] font-bold leading-tight text-center px-5">
                mit ProzessNova
              </span>
              <span className="mt-2 text-[0.65rem] font-medium text-white/80 tracking-wide">
                Kostenlose Erstberatung →
              </span>
            </div>
          </div>
        </Link>

        {/* Stats below circle */}
        <div className="mt-8 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-2">
            <span className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="w-2 h-2 rounded-full bg-accent/60 animate-pulse [animation-delay:200ms]" />
              <span className="w-2 h-2 rounded-full bg-accent/30 animate-pulse [animation-delay:400ms]" />
            </span>
            <span className="text-sm text-ink-muted">50+ Projekte umgesetzt</span>
          </div>
          <p className="text-sm font-semibold text-ink text-center leading-snug">
            Für Unternehmen jeder Größe
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="relative max-w-[760px] mx-auto lg:mr-auto lg:ml-[calc(50%-380px-60px)] px-6 text-center lg:text-left">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-border bg-white/80 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-medium text-ink-muted tracking-wide">
            KI-gestützte Prozessautomatisierung
          </span>
        </div>

        <h1 className="text-[clamp(2.5rem,5vw+1rem,4.5rem)] leading-[1.08] tracking-tight font-bold text-ink mb-6">
          KI-Automatisierung
          <br />
          <span className="relative inline-block">
            für moderne Unternehmen
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 400 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M2 8c60-6 130-6 198-3s140 3 198-3"
                stroke="var(--color-accent)"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>
          </span>
        </h1>

        <p className="text-[clamp(1.125rem,1.5vw+0.5rem,1.375rem)] leading-relaxed text-ink-muted max-w-[580px] lg:max-w-[540px] mx-auto lg:mx-0 mb-10">
          Wir helfen Unternehmen, wiederkehrende Prozesse mit KI zu
          automatisieren und effizienter zu arbeiten.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6">
          <Link
            href="/kontakt"
            className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-semibold bg-accent text-white rounded hover:bg-accent-dark transition-all hover:shadow-lg hover:shadow-accent/20"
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
          <Link
            href="/leistungen"
            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold border-[1.5px] border-ink text-ink rounded hover:bg-ink hover:text-white transition-colors"
          >
            Leistungen entdecken
          </Link>
        </div>

        <p className="text-[0.8125rem] text-ink-faint">
          Über 30 Unternehmen vertrauen auf ProzessNova.
        </p>

        {/* Mobile: circle CTA alternative */}
        <div className="lg:hidden mt-10 flex flex-col items-center">
          <Link
            href="/kontakt"
            className="flex items-center gap-3 px-5 py-3 rounded-full bg-accent/10 border border-accent/20 hover:bg-accent/15 transition-colors"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse shrink-0" />
            <span className="text-sm font-semibold text-accent">
              Jetzt KI-Automatisierung starten
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
