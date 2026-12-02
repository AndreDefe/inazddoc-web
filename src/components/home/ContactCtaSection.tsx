import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";

export function ContactCtaSection() {
  return (
    <section className="bg-transparent py-16 md:py-20">
      <div className="container-ddoc">
        <Reveal>
          <div className="border-y border-[#111]/10 py-12 text-center md:py-14">
            <p className="section-kicker">Contatti</p>
            <h2 className="section-title">
              Parliamone<span className="dot">.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-[#555]">
              Raccontaci il tuo processo documentale: ti indichiamo la
              piattaforma e il percorso più adatti.
            </p>
            <Link
              to="/richiedi-info-ddocuments/"
              className="btn-brand mt-8 inline-flex"
            >
              Contattaci
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
