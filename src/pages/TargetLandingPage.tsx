import { Link, Navigate, useParams } from "react-router-dom";
import { PageBanner } from "@/components/page/PageBanner";
import { Reveal } from "@/components/Reveal";
import { FEATURED_TARGETS, getTargetBySlug, TARGETS } from "@/data/targets";

export function TargetHubPage() {
  return (
    <article>
      <PageBanner
        kicker="Verticali"
        title="Gestione documentale per"
        lead="Parti dal tuo ruolo o settore: trovi esigenze tipiche e le piattaforme INAZ DDoc collegate."
      />
      <div className="container-ddoc py-12 md:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TARGETS.map((target, i) => (
            <Reveal key={target.slug} delay={50 + i * 50} variant="up">
              <Link
                to={target.href}
                className="group flex h-full flex-col border-t border-[#111]/10 pt-5 transition hover:border-brand"
              >
                <h2 className="text-[17px] font-semibold text-[#222] group-hover:text-brand">
                  {target.label}
                </h2>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#555]">
                  {target.shortDescription}
                </p>
                <span className="mt-4 text-[0.78rem] font-medium tracking-wide text-[#111]/70 group-hover:text-brand">
                  Scopri di più →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </article>
  );
}

export function TargetLandingPage() {
  const { slug } = useParams<{ slug: string }>();
  const target = slug ? getTargetBySlug(slug) : undefined;

  if (!target || !target.featured) {
    return <Navigate to="/gestione-documentale-per/" replace />;
  }

  const others = FEATURED_TARGETS.filter((t) => t.slug !== target.slug);

  return (
    <article>
      <PageBanner
        kicker="Gestione documentale per"
        title={target.label}
        lead={target.lead}
      />

      <div className="container-ddoc py-12 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div>
            {target.body?.map((p, i) => (
              <Reveal key={i} delay={i * 60}>
                <p className="mb-4 text-[15px] leading-relaxed text-[#555]">
                  {p}
                </p>
              </Reveal>
            ))}

            <Reveal delay={120}>
              <h2 className="mb-2 mt-10 text-[22px] font-semibold text-[#333] md:text-[26px]">
                Esigenze e soluzioni
              </h2>
              <p className="mb-6 text-[14px] text-[#666]">
                Dal bisogno operativo alla piattaforma INAZ DDoc più adatta.
              </p>
            </Reveal>

            <ul className="space-y-4">
              {target.needs.map((need, i) => (
                <Reveal key={need.path + need.label} delay={80 + i * 50}>
                  <li className="border-t border-[#111]/10 pt-4">
                    <p className="text-[15px] font-medium text-[#222]">
                      {need.label}
                    </p>
                    <Link
                      to={need.path}
                      className="mt-1 inline-flex items-center gap-1.5 text-[0.82rem] font-medium tracking-wide text-brand transition hover:text-brand-dark"
                    >
                      {need.solutionLabel}
                      <span aria-hidden>→</span>
                    </Link>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={200} className="mt-10">
              <Link to="/richiedi-info-ddocuments/" className="btn-brand inline-flex">
                Richiedi informazioni
              </Link>
            </Reveal>
          </div>

          <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={100} variant="right">
              <div className="border border-[#111]/8 bg-white/70 p-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#888]">
                  Altri verticali
                </p>
                <ul className="mt-4 space-y-3">
                  {others.map((t) => (
                    <li key={t.slug}>
                      <Link
                        to={t.href}
                        className="text-[14px] font-medium text-[#333] transition hover:text-brand"
                      >
                        {t.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </article>
  );
}
