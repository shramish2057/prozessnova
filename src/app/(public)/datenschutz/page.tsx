import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutz | ProzessNova",
  description: "Datenschutzerklärung der ProzessNova GmbH.",
};

export default function DatenschutzPage() {
  return (
    <div className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="max-w-[720px] mx-auto px-6">
        <h1 className="text-3xl font-bold text-ink mb-10">
          Datenschutzerklärung
        </h1>

        <div className="space-y-8 text-sm text-ink-muted leading-relaxed">
          <section>
            <h2 className="text-base font-bold text-ink mb-3">
              1. Verantwortlicher
            </h2>
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser Website ist:
            </p>
            <p className="mt-2">
              ProzessNova
              <br />
              Gutenbergstraße 5
              <br />
              67227 Frankenthal
              <br />
              E-Mail: kontakt@prozessnova.de
              <br />
              Telefon: +49 177 9572891
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink mb-3">
              2. Erhebung und Speicherung personenbezogener Daten
            </h2>
            <p>
              Beim Besuch unserer Website werden automatisch Informationen
              erfasst, die Ihr Browser an unseren Server übermittelt. Diese
              Informationen werden temporär in einem sogenannten Logfile
              gespeichert. Folgende Informationen werden dabei ohne Ihr Zutun
              erfasst und bis zur automatisierten Löschung gespeichert:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>IP-Adresse des anfragenden Rechners</li>
              <li>Datum und Uhrzeit des Zugriffs</li>
              <li>Name und URL der abgerufenen Datei</li>
              <li>Website, von der aus der Zugriff erfolgt (Referrer-URL)</li>
              <li>Verwendeter Browser und Betriebssystem</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink mb-3">
              3. Kontaktformular
            </h2>
            <p>
              Wenn Sie uns über das Kontaktformular Anfragen zukommen lassen,
              werden Ihre Angaben aus dem Formular (Name, Unternehmen, E-Mail,
              Nachricht) bei uns gespeichert und zur Bearbeitung Ihrer Anfrage
              verarbeitet. Die Daten werden in Supabase gespeichert und per
              Resend als E-Mail weitergeleitet.
            </p>
            <p className="mt-2">
              Die Verarbeitung der in das Kontaktformular eingegebenen Daten
              erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (Bearbeitung
              Ihrer Anfrage) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
              Interesse an der Beantwortung Ihrer Anfrage).
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink mb-3">
              4. Newsletter
            </h2>
            <p>
              Wenn Sie unseren Newsletter abonnieren, wird Ihre E-Mail-Adresse
              gespeichert und für den Versand des Newsletters verwendet. Die
              Verarbeitung erfolgt auf Grundlage Ihrer Einwilligung gem. Art. 6
              Abs. 1 lit. a DSGVO. Sie können Ihre Einwilligung jederzeit
              widerrufen.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink mb-3">
              5. Ihre Rechte
            </h2>
            <p>Sie haben das Recht:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>
                Auskunft über Ihre gespeicherten personenbezogenen Daten zu
                erhalten (Art. 15 DSGVO)
              </li>
              <li>
                Die Berichtigung unrichtiger Daten zu verlangen (Art. 16 DSGVO)
              </li>
              <li>
                Die Löschung Ihrer Daten zu verlangen (Art. 17 DSGVO)
              </li>
              <li>
                Die Einschränkung der Verarbeitung zu verlangen (Art. 18 DSGVO)
              </li>
              <li>
                Datenübertragbarkeit zu verlangen (Art. 20 DSGVO)
              </li>
              <li>
                Widerspruch gegen die Verarbeitung einzulegen (Art. 21 DSGVO)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink mb-3">
              6. Auftragsverarbeiter
            </h2>
            <p>
              Wir setzen folgende Drittanbieter als Auftragsverarbeiter ein:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>
                <strong>Supabase</strong> (Datenbankspeicherung)
              </li>
              <li>
                <strong>Resend</strong> (E-Mail-Versand)
              </li>
              <li>
                <strong>Vercel</strong> (Hosting)
              </li>
            </ul>
            <p className="mt-2">
              Mit allen Auftragsverarbeitern bestehen entsprechende
              Auftragsverarbeitungsverträge gem. Art. 28 DSGVO.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink mb-3">
              7. Aktualität und Änderung dieser Datenschutzerklärung
            </h2>
            <p>
              Diese Datenschutzerklärung ist aktuell gültig und hat den Stand
              März 2026.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
