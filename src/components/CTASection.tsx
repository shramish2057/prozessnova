import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

export default function CTASection() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="max-w-[640px] mx-auto text-center">
          <h2 className="text-[clamp(1.75rem,3vw+0.5rem,2.75rem)] leading-tight tracking-tight font-bold text-ink mb-4">
            Bereit für effizientere Prozesse?
          </h2>
          <p className="text-base text-ink-muted leading-relaxed mb-10">
            Lassen Sie uns gemeinsam herausfinden, wie KI-Automatisierung Ihr
            Unternehmen voranbringen kann.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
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
            <a
              href="https://calendly.com/prozessnova"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center text-sm font-semibold border-[1.5px] border-ink text-ink px-8 py-3.5 rounded hover:bg-ink hover:text-white transition-colors"
            >
              Termin buchen
            </a>
          </div>

          <div className="border-t border-border pt-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-4">
              Oder bleiben Sie informiert
            </p>
            <NewsletterForm />
          </div>
        </div>
      </div>
    </section>
  );
}
