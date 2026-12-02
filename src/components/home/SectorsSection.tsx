import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import { TARGETS } from "@/data/targets";

export function SectorsSection() {
  return (
    <section className="bg-transparent py-16 md:py-20">
      <div className="container-ddoc">
        <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
          <Reveal>
            <div>
              <p className="section-kicker">Settori serviti</p>
              <h2 className="section-title">
                Gestione documentale per<span className="dot">.</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100} variant="right">
            <p className="m-0 max-w-md text-[15px] leading-relaxed text-[#555] md:ml-auto md:text-right">
              Scegli il tuo contesto: ti indichiamo esigenze e piattaforme già
              pronte per il tuo settore.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TARGETS.map((target, i) => (
            <Reveal key={target.slug} delay={60 + i * 50} variant="up">
              <Link
                to={target.href}
                className="group flex h-full flex-col border-t border-[#111]/10 pt-5 transition hover:border-brand"
              >
                <h3 className="text-[16px] font-semibold text-[#222] transition-colors group-hover:text-brand">
                  {target.label}
                </h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#666]">
                  {target.shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-medium tracking-wide text-[#111]/70 transition group-hover:text-brand">
                  Scopri di più
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
