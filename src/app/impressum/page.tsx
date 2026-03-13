import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum | ProzessNova",
  description: "Impressum der ProzessNova GmbH.",
};

export default function ImpressumPage() {
  return (
    <div className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="max-w-[720px] mx-auto px-6">
        <h1 className="text-3xl font-bold text-ink mb-10">Impressum</h1>

        <div className="space-y-8 text-sm text-ink-muted leading-relaxed">
          <section>
            <h2 className="text-base font-bold text-ink mb-3">
              Angaben gemäß § 5 TMG
            </h2>
            <p>
              ProzessNova
              <br />
              Gutenbergstraße 5
              <br />
              67227 Frankenthal
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink mb-3">Kontakt</h2>
            <p>
              Telefon: +49 177 9572891
              <br />
              E-Mail: kontakt@prozessnova.de
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink mb-3">
              Streitschlichtung
            </h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit. Wir sind nicht bereit oder
              verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink mb-3">
              Haftung für Inhalte
            </h2>
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene
              Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
              verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
              Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
              gespeicherte fremde Informationen zu überwachen oder nach
              Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
              hinweisen.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink mb-3">
              Haftung für Links
            </h2>
            <p>
              Unser Angebot enthält Links zu externen Websites Dritter, auf
              deren Inhalte wir keinen Einfluss haben. Deshalb können wir für
              diese fremden Inhalte auch keine Gewähr übernehmen. Für die
              Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
              oder Betreiber der Seiten verantwortlich.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink mb-3">Urheberrecht</h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
              diesen Seiten unterliegen dem deutschen Urheberrecht. Die
              Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
              Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
              schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
