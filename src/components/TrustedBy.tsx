import Image from "next/image";

const clients = [
  { name: "The Economic Institute", logo: "/logos/tei.png" },
  { name: "GlobalFokus", logo: "/logos/globalfokus.png" },
  { name: "Brandfluenz", logo: "/logos/brandfluenz.svg" },
  { name: "LehrHub", logo: null },
];

export default function TrustedBy() {
  return (
    <section className="py-12 md:py-16 border-t border-border">
      <div className="max-w-[1140px] mx-auto px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-10 text-center">
          Vertraut von führenden Unternehmen
        </p>
        <div className="flex flex-wrap items-center justify-center gap-14 md:gap-20">
          {clients.map((client) => (
            <div
              key={client.name}
              className="opacity-50 hover:opacity-80 transition-opacity"
            >
              {client.logo ? (
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={160}
                  height={52}
                  className="h-11 md:h-12 w-auto object-contain"
                />
              ) : (
                <span className="text-2xl font-bold tracking-tight text-ink">
                  LehrHub
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
