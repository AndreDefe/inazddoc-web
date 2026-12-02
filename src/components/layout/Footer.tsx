import { CERTS } from "@/data/home";

export function Footer() {
  return (
    <footer className="mt-auto bg-[#1a0508]">
      <div className="border-t border-white/10 py-5 md:py-6">
        <div className="container-ddoc flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            {CERTS.map((c) => (
              <img
                key={c.src}
                src={c.src}
                alt={c.alt}
                className="h-6 w-auto max-h-6 object-contain brightness-0 invert opacity-80 md:h-7 md:max-h-7"
              />
            ))}
          </div>
          <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3">
            <p className="m-0 text-[11px] leading-snug text-white/55 md:text-[12px]">
              Qualificata AGID, associata ANORC, certificata ISO 9001 · 27001 ·
              37001 (BSI)
            </p>
            <span className="hidden text-white/25 sm:inline" aria-hidden>
              ·
            </span>
            <a
              href="https://drive.google.com/file/d/1BPQfU8V4u1rxaGCTVNe-ShlLcwDz9JmS/view"
              target="_blank"
              rel="noreferrer"
              className="text-[11px] font-medium text-brand transition hover:underline md:text-[12px]"
            >
              Politica Aziendale
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-[12px] leading-relaxed text-white/65 md:py-6">
        <div className="container-ddoc">
          <p className="m-0 text-center md:text-left">
            © 2017-26 - INAZ DDoc Srl - P.IVA: 10077640968 - C.F.: 10077640968 -
            Capitale sociale interamente versato: € 100.000
            <br />
            Via Privata Stefanardo da Vimercate, 28 - 20128 Milano c/o{" "}
            <a
              href="https://www.d-documents.it/site2023/"
              className="text-white transition hover:underline"
            >
              Login
            </a>{" "}
            |{" "}
            <a
              href="https://www.iubenda.com/privacy-policy/79472440"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              Privacy Policy
            </a>{" "}
            |{" "}
            <a
              href="https://www.iubenda.com/privacy-policy/79472440/cookie-policy"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              Cookie Policy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

