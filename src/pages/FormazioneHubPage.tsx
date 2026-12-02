import { Link } from "react-router-dom";
import { PageBanner } from "@/components/page/PageBanner";
import { Reveal } from "@/components/Reveal";
import { FORMAZIONE_LINKS } from "@/data/targets";

export function FormazioneHubPage() {
  return (
    <article>
      <PageBanner
        kicker="Risorse"
        title="Formazione e risorse"
        lead="Aggiornamenti normativi, webinar DDocLighthouse, tutorial e FAQ in un unico hub."
      />

      <div className="container-ddoc py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {FORMAZIONE_LINKS.map((item, i) => (
            <Reveal key={item.path} delay={60 + i * 70} variant="up">
              <Link
                to={item.path}
                className="group flex h-full flex-col border border-[#111]/8 bg-white/70 p-6 transition hover:border-brand/40 hover:shadow-[0_16px_36px_-22px_rgba(196,5,38,0.2)]"
              >
                <h2 className="text-[18px] font-semibold text-[#222] transition-colors group-hover:text-brand">
                  {item.label}
                </h2>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#555]">
                  {item.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[0.78rem] font-medium tracking-wide text-[#111]/70 group-hover:text-brand">
                  Apri
                  <span aria-hidden>→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </article>
  );
}
