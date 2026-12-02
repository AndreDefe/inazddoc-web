import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HERO_SLIDES } from "@/data/home";

const INTERVAL_MS = 7000;

export function HomeHero() {
  const [index, setIndex] = useState(0);
  const slide = HERO_SLIDES[index];

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [index]);

  const go = (dir: -1 | 1) => {
    setIndex((i) => (i + dir + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section className="relative isolate min-h-[calc(100dvh-4.75rem)] overflow-hidden md:min-h-[calc(100dvh-5rem)]">
      {HERO_SLIDES.map((s, i) => (
        <div
          key={s.audience}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={i !== index}
        >
          <img
            src={s.image}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
        </div>
      ))}

      <button
        type="button"
        aria-label="Slide precedente"
        onClick={() => go(-1)}
        className="absolute inset-y-0 left-0 z-20 flex w-14 items-center justify-center text-[2.5rem] leading-none text-white/85 transition hover:text-white md:w-16 md:text-[3rem]"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Slide successiva"
        onClick={() => go(1)}
        className="absolute inset-y-0 right-0 z-20 flex w-14 items-center justify-center text-[2.5rem] leading-none text-white/85 transition hover:text-white md:w-16 md:text-[3rem]"
      >
        ›
      </button>

      <div className="absolute left-12 top-[38%] z-10 w-[min(52%,38rem)] text-white md:left-16 lg:left-24 xl:left-28">
        <div className="mb-5 flex flex-wrap items-end gap-x-5 gap-y-2">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/65">
              Gestione documentale per
            </p>
            <p className="mt-1.5 text-[1.05rem] font-semibold leading-snug text-white md:text-[1.15rem]">
              {slide.audience}
            </p>
          </div>
          <Link
            to={slide.href}
            className="group inline-flex translate-y-[-1px] items-center gap-1.5 text-[0.82rem] font-medium tracking-wide text-white/90 transition-colors hover:text-white"
          >
            <span className="underline-offset-[5px] transition-[text-decoration-color] group-hover:underline">
              Scopri di più
            </span>
            <span
              aria-hidden
              className="translate-x-0 transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>
        <h1 className="font-display text-[clamp(1.55rem,3.5vw,2.65rem)] font-normal uppercase leading-[1.15] tracking-[0.02em]">
          {slide.title}
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/92 md:text-[16px]">
          {slide.text}
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex w-[min(92%,52rem)] -translate-x-1/2 flex-col items-center gap-3 md:bottom-10">
        <div
          className="flex max-w-full flex-wrap items-center justify-center gap-1.5"
          role="tablist"
          aria-label="Scegli il tuo ruolo"
        >
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.audience}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={s.audience}
              onClick={() => setIndex(i)}
              className={`rounded-full px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.06em] transition-all ${
                i === index
                  ? "bg-brand text-white"
                  : "bg-white/15 text-white/75 hover:bg-white/25 hover:text-white"
              }`}
            >
              {s.audience.length > 28
                ? `${s.audience.slice(0, 26)}…`
                : s.audience}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
