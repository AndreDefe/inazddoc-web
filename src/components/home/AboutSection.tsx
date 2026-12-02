import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import { asset } from "@/lib/asset";

const HIGHLIGHTS = [
  { value: "30+", label: "anni di esperienza" },
  { value: "2020", label: "ingresso nel gruppo INAZ" },
] as const;

export function AboutSection() {
  return (
    <section className="bg-transparent py-16 md:py-24">
      <div className="container-ddoc">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <div>
            <Reveal>
              <p className="section-kicker">Azienda</p>
            </Reveal>
            <Reveal delay={70}>
              <h2 className="section-title text-left">
                Chi siamo<span className="dot">.</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#555] md:text-[16px]">
                INAZ DDoc Srl: esperti da oltre trent’anni nella digitalizzazione
                documentale, ora parte del gruppo INAZ.
              </p>
            </Reveal>
            <Reveal delay={170}>
              <div className="mt-6 max-w-xl space-y-4 text-[15px] leading-relaxed text-[#444]">
                <p>
                  Una società di specialisti della gestione documentale digitale:
                  integriamo i documenti nei processi aziendali, li trasmettiamo in
                  modo sicuro e li conserviamo a norma.
                </p>
                <p>
                  Puntiamo su soluzioni semplici ma efficaci, customizzazione e
                  supporto locale — per turismo, industria, finanza e ogni settore
                  in cui i documenti sono un fattore competitivo.
                </p>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <ul className="mt-9 grid max-w-xl grid-cols-2 gap-4 border-y border-[#111]/10 py-5">
                {HIGHLIGHTS.map((item) => (
                  <li key={item.label}>
                    <p className="font-display text-[1.15rem] font-normal uppercase tracking-[0.04em] text-[#111] md:text-[1.35rem]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[12px] leading-snug text-[#666] md:text-[13px]">
                      {item.label}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={280} className="mt-8">
              <Link
                to="/ddocuments-srl/"
                className="inline-flex rounded-full bg-brand px-7 py-3 text-[0.78rem] font-semibold tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                Scopri di più
              </Link>
            </Reveal>
          </div>

          <Reveal delay={160} variant="up">
            {/* Slot immagine Chi siamo — sostituisci src quando hai l’asset definitivo */}
            <figure className="relative overflow-hidden rounded-2xl bg-[#f3f0ee]">
              <div className="aspect-[4/3] w-full overflow-hidden lg:aspect-[5/4]">
                <img
                  src={asset("/assets/hero/inaz-hero.jpg")}
                  alt="Team e sede INAZ DDoc"
                  className="h-full w-full scale-125 object-cover object-center"
                />
              </div>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
