import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import { SERVICE_CARDS } from "@/data/home";

export function ServicesSection() {
  return (
    <section className="bg-transparent py-16 md:py-20">
      <div className="container-ddoc text-center">
        <Reveal>
          <p className="section-kicker">Cosa facciamo</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="section-title">
            I nostri servizi<span className="dot">.</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#555]">
            Firma elettronica, fatturazione elettronica, conservazione digitale a
            norma, email, PEC e posta — tutto integrato al tuo gestionale.
          </p>
        </Reveal>
      </div>

      <div className="container-ddoc mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICE_CARDS.map((card, i) => (
          <Reveal key={card.title} delay={100 + i * 90} variant="up">
            <Link
              to={card.href}
              className="group flex h-full flex-col rounded-2xl border border-[#eee] bg-[#fafafa] px-6 py-8 text-left transition-all duration-300 hover:-translate-y-1 hover:border-brand/20 hover:bg-white hover:shadow-[0_16px_40px_-24px_rgba(196,5,38,0.35)]"
            >
              <img
                src={card.logo}
                alt=""
                style={{ height: card.logoHeight }}
                className="mb-5 w-auto max-w-full object-contain object-left"
                aria-hidden
              />
              <h3 className="mb-3 text-[17px] font-semibold leading-snug text-[#222] transition group-hover:text-brand">
                {card.title}
              </h3>
              <p className="m-0 flex-1 text-[13px] leading-relaxed text-[#666]">
                {card.text}
              </p>
              <span className="mt-5 text-sm font-semibold text-[#222]/60 transition group-hover:text-brand">
                Scopri di più →
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
