import { Link, useLocation } from "react-router-dom";
import { PAGES } from "@/data/pages";
import { PageBanner } from "@/components/page/PageBanner";
import { ContactForm } from "@/components/page/ContactForm";
import { NewsletterForm } from "@/components/page/NewsletterForm";
import { RelatedServices } from "@/components/page/RelatedServices";
import { Reveal } from "@/components/Reveal";

function lookup(pathname: string) {
  if (PAGES[pathname]) return PAGES[pathname];
  const withSlash = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (PAGES[withSlash]) return PAGES[withSlash];
  return PAGES[withSlash.replace(/\/$/, "")];
}

export function ContentPage() {
  const { pathname } = useLocation();
  const page = lookup(pathname);
  const isFaq = pathname.includes("come-funziona");

  if (!page) {
    return (
      <div className="container-ddoc py-20 text-center">
        <h1 className="section-title mb-4">Pagina non trovata</h1>
        <Link to="/" className="btn-brand">
          Torna alla Home
        </Link>
      </div>
    );
  }

  return (
    <article>
      <PageBanner kicker={page.kicker} title={page.title} lead={page.lead} />

      <div className="container-ddoc py-12 md:py-16">
        <div
          className={
            page.showForm || page.showRelated
              ? "grid gap-10 lg:grid-cols-[1fr_340px]"
              : ""
          }
        >
          <div>
            {page.newsletterForm ? (
              <NewsletterForm />
            ) : isFaq ? (
              <div className="faq-list space-y-3">
                {page.sections.map((section, idx) => (
                  <Reveal key={`${section.heading}-${idx}`} delay={Math.min(idx, 8) * 60} as="div">
                  <details className="faq-item group">
                    <summary className="faq-summary">
                      <span>{section.heading}</span>
                      <i className="fa fa-angle-down transition-transform duration-300 group-open:rotate-180" />
                    </summary>
                    <div className="faq-body">
                      {section.body
                        .split("\n\n")
                        .map((p, i) => (
                          <p key={i} className="mb-3 last:mb-0">
                            {p}
                          </p>
                        ))}
                    </div>
                  </details>
                  </Reveal>
                ))}
              </div>
            ) : (
              page.sections.map((section, idx) => (
                <Reveal
                  key={`${section.heading ?? "s"}-${idx}`}
                  as="section"
                  className="mb-10"
                  delay={Math.min(idx, 6) * 70}
                >
                  {section.heading ? (
                    <h2 className="mb-3 text-[22px] font-semibold text-[#333] md:text-[26px]">
                      {section.heading}
                    </h2>
                  ) : null}
                  {section.body
                    ? section.body.split("\n\n").map((p, i) => (
                        <p
                          key={`${idx}-${i}`}
                          className="mb-4 text-[15px] leading-relaxed text-[#555]"
                        >
                          {p}
                        </p>
                      ))
                    : null}
                  {section.bullets ? (
                    <ul className="mb-4 list-disc space-y-2 pl-5 text-[15px] text-[#555]">
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  ) : null}
                  {section.cta ? (
                    <Link to={section.cta.href} className="btn-brand mt-2">
                      {section.cta.label}
                    </Link>
                  ) : null}
                </Reveal>
              ))
            )}
          </div>

          {(page.showForm || page.showRelated) && (
            <Reveal as="aside" className="space-y-8 lg:sticky lg:top-28 lg:self-start" delay={120} variant="right">
              {page.showForm ? <ContactForm compact /> : null}
              {page.showRelated ? <RelatedServices /> : null}
            </Reveal>
          )}
        </div>
      </div>
    </article>
  );
}



