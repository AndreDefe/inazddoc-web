import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import { HOME_RESOURCES } from "@/data/targets";

export function ResourcesTeaser() {
  return (
    <section className="bg-transparent py-16 md:py-20">
      <div className="container-ddoc">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <div>
              <p className="section-kicker">Formazione e risorse</p>
              <h2 className="section-title">
                Resta aggiornato<span className="dot">.</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <Link
              to="/formazione-e-risorse/"
              className="inline-flex items-center gap-1.5 text-[0.82rem] font-medium tracking-wide text-[#111]/75 transition hover:text-brand"
            >
              Tutte le risorse
              <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {HOME_RESOURCES.map((item, i) => (
            <Reveal key={item.path} delay={70 + i * 60} variant="up">
              <Link
                to={item.path}
                className="group block border-t border-[#111]/10 pt-5 transition hover:border-brand"
              >
                <h3 className="text-[15px] font-semibold text-[#222] transition-colors group-hover:text-brand">
                  {item.label}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#666]">
                  {item.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
