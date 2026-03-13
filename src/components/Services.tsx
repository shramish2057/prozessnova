"use client";

import { useState } from "react";
import {
  Stethoscope,
  Building2,
  Scale,
  ShoppingBag,
  GraduationCap,
} from "lucide-react";

const industries = [
  {
    id: "healthcare",
    icon: Stethoscope,
    label: "Gesundheitswesen",
    color: "#16A34A",
    services: [
      { title: "Termin- & Anrufautomatisierung", desc: "KI beantwortet eingehende Anrufe, vereinbart Termine und sendet automatische Erinnerungen an Patienten." },
      { title: "Befundverarbeitung", desc: "Automatisierte Digitalisierung und Zuordnung von Laborberichten, Befunden und Arztbriefen." },
      { title: "Patientenaufnahme", desc: "Digitale Formulare werden KI-gestützt vorausgefüllt, geprüft und ins Praxissystem übertragen." },
      { title: "Rezeptmanagement", desc: "Automatische Erstellung und Verwaltung von Wiederholungsrezepten mit ärztlicher Freigabe." },
      { title: "Versicherungsabrechnung", desc: "KI übernimmt die Kodierung und Prüfung von Abrechnungen für GKV und PKV." },
    ],
  },
  {
    id: "finance",
    icon: Building2,
    label: "Finanzwesen",
    color: "#2563EB",
    services: [
      { title: "Rechnungsverarbeitung", desc: "OCR-basierte Erfassung, Abgleich mit Bestellungen und automatische Verbuchung eingehender Rechnungen." },
      { title: "Compliance-Monitoring", desc: "Laufende KI-Überwachung von Transaktionen auf AML-Verstöße und regulatorische Anforderungen." },
      { title: "Kreditprüfung", desc: "Automatisierte Bonitätsprüfung und Risikobewertung mit KI-gestützter Dokumentenanalyse." },
      { title: "Reporting-Automatisierung", desc: "Automatische Erstellung von Monats-, Quartals- und Jahresberichten aus verschiedenen Datenquellen." },
      { title: "Kundenkommunikation", desc: "KI-Assistenten beantworten Standardanfragen zu Kontoständen, Überweisungen und Produktinformationen." },
    ],
  },
  {
    id: "legal",
    icon: Scale,
    label: "Recht & Kanzleien",
    color: "#7C3AED",
    services: [
      { title: "Vertragsprüfung", desc: "KI analysiert Verträge auf Risikoclauseln, fehlende Bestimmungen und Abweichungen von Standards." },
      { title: "Mandantenaufnahme", desc: "Automatisierte Erfassung, Conflict Check und Dokumentation neuer Mandatsanfragen." },
      { title: "Fristenverwaltung", desc: "KI überwacht Fristen, erstellt Erinnerungen und verhindert Fristversäumnisse automatisch." },
      { title: "Dokumentenrecherche", desc: "Intelligente Suche durch Tausende Dokumente, Urteile und Gesetzestexte in Sekunden." },
      { title: "Abrechnungserfassung", desc: "Automatische Zeiterfassung und RVG-basierte Abrechnungserstellung für Mandatsarbeiten." },
    ],
  },
  {
    id: "retail",
    icon: ShoppingBag,
    label: "E-Commerce & Handel",
    color: "#EA580C",
    services: [
      { title: "Bestellabwicklung", desc: "Automatisierte Auftragsverarbeitung von Bestelleingang bis Versandbenachrichtigung." },
      { title: "Kundenservice-Bot", desc: "KI beantwortet Fragen zu Lieferstatus, Retouren und Produktverfügbarkeit rund um die Uhr." },
      { title: "Bestandsmanagement", desc: "Intelligente Nachbestellungsprognosen basierend auf Verkaufsdaten, Saison und Trends." },
      { title: "Produktkatalogpflege", desc: "Automatische Erstellung und Aktualisierung von Produktbeschreibungen, Attributen und Kategorien." },
      { title: "Bewertungsanalyse", desc: "KI analysiert Kundenbewertungen, erkennt Muster und priorisiert Handlungsbedarf." },
    ],
  },
  {
    id: "education",
    icon: GraduationCap,
    label: "Bildung & Akademie",
    color: "#0891B2",
    services: [
      { title: "Kursadministration", desc: "Automatisierte Anmeldung, Teilnehmerverwaltung und Zertifikatserstellung für Kurse und Seminare." },
      { title: "Wissensassistent", desc: "KI-basierter Tutor, der Lernenden Fragen beantwortet und Materialien empfiehlt." },
      { title: "Feedback-Auswertung", desc: "Automatische Analyse von Evaluationsbögen und Generierung von Verbesserungsvorschlägen." },
      { title: "Stundenplanung", desc: "KI optimiert Raumbelegung, Dozentenverfügbarkeit und Kursüberschneidungen." },
      { title: "Bewerbermanagement", desc: "Automatische Sichtung, Scoring und Kommunikation bei Studien- oder Kursbewerbungen." },
    ],
  },
];

export default function Services() {
  const [active, setActive] = useState("healthcare");
  const current = industries.find((i) => i.id === active)!;

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="max-w-[640px] mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-4">
            Leistungen nach Branche
          </p>
          <h2 className="text-[clamp(1.75rem,3vw+0.5rem,2.75rem)] leading-tight tracking-tight font-bold text-ink">
            Automatisierung, die zu Ihrer Branche passt
          </h2>
        </div>

        {/* Industry tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {industries.map((ind) => {
            const Icon = ind.icon;
            const isActive = ind.id === active;
            return (
              <button
                key={ind.id}
                onClick={() => setActive(ind.id)}
                className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-full text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-ink text-white shadow-lg"
                    : "bg-surface-alt text-ink-muted hover:bg-border/60 border border-border"
                }`}
              >
                <Icon size={18} style={isActive ? { color: "#FF5C35" } : { color: ind.color }} />
                {ind.label}
              </button>
            );
          })}
        </div>

        {/* Services grid for selected industry */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-border">
          {current.services.map((service, i) => (
            <div
              key={`${current.id}-${i}`}
              className="border-b border-r border-border p-7 md:p-8 group hover:bg-surface-alt transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <div
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: current.color }}
                />
                <h3 className="text-base font-bold text-ink group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
          {/* Fill empty cell for 5-item grid on lg (3 cols) */}
          {current.services.length % 3 !== 0 && (
            <div className="hidden lg:block border-b border-r border-border p-8 bg-surface-alt/50">
              <p className="text-xs text-ink-faint uppercase tracking-widest">
                Weitere Lösungen auf Anfrage
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
