import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import { FLOW_SERVICES } from "@/data/home";

type Pt = { x: number; y: number };

function buildPath(points: Pt[]) {
  return points
    .map((p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`;
      const prev = points[i - 1];
      const midY = (prev.y + p.y) / 2;
      return `C ${prev.x} ${midY}, ${p.x} ${midY}, ${p.x} ${p.y}`;
    })
    .join(" ");
}

export function ServicesFlowSection() {
  const n = FLOW_SERVICES.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  // Pixel points in the center gutter (avoids broken stroke from % stretch)
  const points: Pt[] =
    size.w > 0 && size.h > 0
      ? FLOW_SERVICES.map((_, i) => ({
          x: i % 2 === 0 ? size.w * 0.44 : size.w * 0.56,
          y: ((i + 0.5) / n) * size.h,
        }))
      : [];
  const pathD = points.length ? buildPath(points) : "";

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const r = track.getBoundingClientRect();
      setSize({ w: Math.round(r.width), h: Math.round(r.height) });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    const tip = tipRef.current;
    const track = trackRef.current;
    if (!path || !tip || !track || !pathD) return;

    const len = path.getTotalLength();
    if (!len) return;
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * 0.82;
      const travel = rect.height + vh * 0.35;
      const p = Math.min(1, Math.max(0, (start - rect.top) / travel));

      path.style.strokeDashoffset = `${len * (1 - p)}`;

      const pt = path.getPointAtLength(len * p);
      tip.style.left = `${pt.x}px`;
      tip.style.top = `${pt.y}px`;
      tip.style.opacity = p > 0.005 ? "1" : "0";

      nodeRefs.current.forEach((node, i) => {
        if (!node) return;
        const threshold = n <= 1 ? 0 : i / (n - 1);
        node.style.opacity = p >= threshold - 0.02 ? "1" : "0";
      });

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const threshold = n <= 1 ? 0 : i / (n - 1);
        const dist = Math.abs(p - threshold);
        const near = dist < 0.14 || (p >= threshold && p < threshold + 0.18);
        const passed = p >= threshold - 0.02;
        card.dataset.lit = near ? "active" : passed ? "on" : "off";
      });
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathD, n, size.w, size.h]);

  return (
    <section className="relative overflow-hidden bg-transparent py-16 md:py-24">
      <div className="container-ddoc">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="section-kicker">Piattaforme</p>
          </Reveal>
          <Reveal delay={70}>
            <h2 className="section-title">
              Gli strumenti per il tuo ruolo<span className="dot">.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mx-auto mt-5 text-[15px] leading-relaxed text-[#555] md:text-[16px]">
              Qualunque sia il tuo contesto — condominio, RENTRI, logistica,
              studio o PA — le piattaforme INAZ DDoc coprono firma, flussi,
              messaggi e conservazione.
            </p>
          </Reveal>
        </div>

        <div ref={trackRef} className="relative mt-14 md:mt-16">
          {size.w > 0 && size.h > 0 && pathD ? (
            <svg
              className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-visible"
              width={size.w}
              height={size.h}
              viewBox={`0 0 ${size.w} ${size.h}`}
              aria-hidden
            >
              {/* Full continuous guide */}
              <path
                d={pathD}
                fill="none"
                stroke="#c40526"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.14"
              />
              {/* Drawn continuous stroke */}
              <path
                ref={pathRef}
                d={pathD}
                fill="none"
                stroke="#c40526"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Explicit start / end caps */}
              {points[0] ? (
                <circle
                  cx={points[0].x}
                  cy={points[0].y}
                  r="4"
                  fill="#c40526"
                />
              ) : null}
              {points[n - 1] ? (
                <circle
                  cx={points[n - 1].x}
                  cy={points[n - 1].y}
                  r="4"
                  fill="#c40526"
                />
              ) : null}
            </svg>
          ) : null}

          {points.map((p, i) => (
            <span
              key={FLOW_SERVICES[i].product}
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              aria-hidden
              className="pointer-events-none absolute z-[2] size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand opacity-0"
              style={{ left: p.x, top: p.y }}
            />
          ))}

          <span
            ref={tipRef}
            aria-hidden
            className="pointer-events-none absolute z-[3] size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand opacity-0 shadow-[0_0_0_3px_rgba(196,5,38,0.2)]"
            style={{
              left: points[0]?.x ?? 0,
              top: points[0]?.y ?? 0,
            }}
          />

          <ol className="relative z-10 space-y-10 md:space-y-14">
            {FLOW_SERVICES.map((step, i) => {
              const left = i % 2 === 0;
              return (
                <li key={step.product}>
                  <Reveal delay={80 + i * 70} variant="up">
                    <div
                      className={`flex ${left ? "justify-start" : "justify-end"}`}
                    >
                      <Link
                        ref={(el) => {
                          cardRefs.current[i] = el;
                        }}
                        to={step.href}
                        data-lit="off"
                        className={`group w-full max-w-md rounded-2xl border border-[#111]/8 bg-white/70 px-6 py-6 backdrop-blur-sm transition-all duration-500 md:w-[46%] ${
                          left ? "md:mr-[8%]" : "md:ml-[8%]"
                        } data-[lit=off]:opacity-55 data-[lit=off]:shadow-none data-[lit=on]:border-brand/20 data-[lit=on]:bg-white/90 data-[lit=on]:opacity-100 data-[lit=on]:shadow-[0_12px_28px_-22px_rgba(196,5,38,0.22)] data-[lit=active]:-translate-y-1 data-[lit=active]:border-brand/45 data-[lit=active]:bg-white data-[lit=active]:opacity-100 data-[lit=active]:shadow-[0_22px_44px_-18px_rgba(196,5,38,0.4)]`}
                      >
                        <img
                          src={step.logo}
                          alt={step.product}
                          style={{ height: step.logoHeight }}
                          className="mb-4 w-auto max-w-full object-contain object-left"
                        />
                        <h3 className="font-display text-[1.2rem] font-normal uppercase tracking-[0.03em] text-[#111] transition group-hover:text-brand md:text-[1.35rem]">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-[14px] leading-relaxed text-[#555]">
                          {step.text}
                        </p>
                      </Link>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

