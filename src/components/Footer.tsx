import Link from "next/link";
import Logo from "./Logo";

const footerLinks = {
  Leistungen: [
    { href: "/leistungen", label: "Übersicht" },
    { href: "/use-cases", label: "Use Cases" },
    { href: "/referenzen", label: "Referenzen" },
  ],
  Unternehmen: [
    { href: "/ueber-uns", label: "Über uns" },
    { href: "/kontakt", label: "Kontakt" },
  ],
  Rechtliches: [
    { href: "/datenschutz", label: "Datenschutz" },
    { href: "/impressum", label: "Impressum" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-dark-bg text-dark-text">
      <div className="max-w-[1140px] mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-16">
          <div>
            <div className="mb-4">
              <span className="inline-flex items-center gap-2">
                <svg className="w-7 h-7" viewBox="0 0 40 40" fill="none">
                  <rect width="40" height="40" rx="8" fill="#FFFFFF" />
                  <path d="M12 30V12h6.5c3.59 0 6.5 2.46 6.5 5.5S22.09 23 18.5 23H16v7h-4z" fill="#111111" />
                  <path d="M22 30V22l4-4v12" stroke="#FF5C35" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="24" cy="18" r="2" fill="#FF5C35" />
                  <path d="M26 18h3" stroke="#FF5C35" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span className="text-lg font-bold tracking-tight text-dark-text">
                  ProzessNova
                </span>
              </span>
            </div>
            <p className="text-sm text-dark-muted leading-relaxed">
              KI-gestützte Prozessautomatisierung für Unternehmen.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="text-xs font-semibold uppercase tracking-widest text-dark-muted mb-4">
                {category}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-dark-muted hover:text-dark-text transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-dark-muted">
            © {new Date().getFullYear()} ProzessNova GmbH. Alle Rechte vorbehalten.
          </p>
          <p className="text-xs text-dark-muted">
            Made in Germany
          </p>
        </div>
      </div>
    </footer>
  );
}
