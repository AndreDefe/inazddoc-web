import { Reveal } from "@/components/Reveal";
import { HOME_CLIENTS } from "@/data/targets";

export function ClientsSection() {
  return (
    <section className="bg-transparent py-14 md:py-16">
      <div className="container-ddoc">
        <Reveal>
          <p className="section-kicker text-center">Fiducia</p>
          <h2 className="section-title text-center">
            Aziende e certificazioni<span className="dot">.</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mx-auto mt-3 max-w-xl text-center text-[15px] leading-relaxed text-[#555]">
            Standard di qualità e sicurezza a supporto di ogni progetto
            documentale.
          </p>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 md:gap-x-6">
          {HOME_CLIENTS.map((client, i) => (
            <Reveal key={client.name} delay={80 + i * 40}>
              <img
                src={client.src}
                alt={client.name}
                className="h-3 w-auto max-h-3 object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0 md:h-3.5 md:max-h-3.5"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


