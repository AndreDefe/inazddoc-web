import { Reveal } from "@/components/Reveal";
import { STRENGTHS } from "@/data/home";
import { HOME_STATS } from "@/data/targets";

export function StrengthsSection() {
  return (
    <section className="relative overflow-hidden bg-transparent py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(196,5,38,0.06),transparent_55%)]"
        aria-hidden
      />
      <div className="container-ddoc relative">
        <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
          <Reveal>
            <div>
              <p className="section-kicker">Perché sceglierci</p>
              <h2 className="section-title">
                Punti di forza<span className="dot">.</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={120} variant="right">
            <p className="m-0 max-w-md text-[15px] leading-relaxed text-[#555] md:ml-auto md:text-right">
              Esperti con più di trent’anni di esperienza nel campo della
              digitalizzazione aziendale dei documenti.
            </p>
          </Reveal>
        </div>

        <div className="mb-12 grid grid-cols-2 gap-6 border-y border-[#111]/10 py-8 md:grid-cols-4 md:gap-4">
          {HOME_STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={60 + i * 50}>
              <div className="text-center md:text-left">
                <p className="font-display text-[1.35rem] font-normal uppercase tracking-[0.04em] text-[#111] md:text-[1.55rem]">
                  {stat.value}
                </p>
                <p className="mt-1 text-[12px] leading-snug text-[#666] md:text-[13px]">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:gap-8">
          {STRENGTHS.map((item, i) => (
            <Reveal key={item.title} delay={80 + i * 70} variant="up">
              <div className="flex h-full min-h-[8.5rem] items-start gap-5 rounded-2xl border border-white bg-white/80 px-6 py-7 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.35)] backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-22px_rgba(196,5,38,0.25)] md:min-h-[9.5rem] md:px-7 md:py-8">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-white md:size-14">
                  <img
                    src={item.icon}
                    alt=""
                    className="size-5 brightness-0 invert md:size-6"
                    aria-hidden
                  />
                </span>
                <div className="min-w-0 pt-0.5">
                  <h3 className="mb-2.5 text-[16px] font-semibold leading-snug text-[#222] md:text-[17px]">
                    {item.title}
                  </h3>
                  <p className="m-0 text-[14px] leading-relaxed text-[#666]">
                    {item.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}



