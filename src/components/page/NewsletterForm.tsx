import { useCallback, useState, type FormEvent } from "react";
import { Recaptcha } from "./Recaptcha";

const PRIVACY_URL = "https://www.iubenda.com/privacy-policy/79472440";
const INFORMATIVA_URL =
  "https://www.iubenda.com/privacy-policy/79472440/legal";

const underlineField =
  "mt-1 w-full border-0 border-b border-[#ccc] bg-transparent px-0 py-2 text-[15px] text-[#222] outline-none transition focus:border-brand";

export function NewsletterForm() {
  const [sent, setSent] = useState(false);
  const [captcha, setCaptcha] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onCaptcha = useCallback((token: string | null) => {
    setCaptcha(token);
    if (token) setError(null);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!captcha) {
      setError("Completa la verifica reCAPTCHA.");
      return;
    }
    setError(null);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="max-w-xl py-4">
        <h2 className="text-[28px] font-semibold tracking-tight text-[#222] md:text-[32px]">
          Iscrizione completata<span className="text-brand">.</span>
        </h2>
        <p className="mt-3 text-[15px] text-[#555]">
          Grazie! Riceverai a breve una conferma via email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl">
      <h2 className="mb-8 text-[28px] font-semibold tracking-tight text-[#222] md:text-[32px]">
        Iscriviti alla newsletter<span className="text-brand">.</span>
      </h2>

      <div className="space-y-6">
        <label className="block text-[14px] text-[#222]">
          Nome*
          <input
            required
            name="nome"
            type="text"
            autoComplete="given-name"
            className={underlineField}
          />
        </label>
        <label className="block text-[14px] text-[#222]">
          Cognome*
          <input
            required
            name="cognome"
            type="text"
            autoComplete="family-name"
            className={underlineField}
          />
        </label>
        <label className="block text-[14px] text-[#222]">
          Email*
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            className={underlineField}
          />
        </label>
      </div>

      <label className="mt-8 flex items-start gap-2.5 text-[13px] leading-snug text-[#333]">
        <input
          required
          type="checkbox"
          name="privacy"
          className="mt-0.5 size-3.5 shrink-0 accent-brand"
        />
        <span>
          Dichiaro di avere preso visione della{" "}
          <a
            href={PRIVACY_URL}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-brand hover:underline"
          >
            Privacy Policy
          </a>{" "}
          e nello specifico dell&apos;
          <a
            href={INFORMATIVA_URL}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-brand hover:underline"
          >
            Informativa Contatti/Assistenza e Newsletter
          </a>{" "}
          e presto il consenso al trattamento dei miei dati personali per le
          finalità indicate*.
        </span>
      </label>

      <label className="mt-4 flex items-start gap-2.5 text-[13px] leading-snug text-[#333]">
        <input
          required
          type="checkbox"
          name="marketing"
          className="mt-0.5 size-3.5 shrink-0 accent-brand"
        />
        <span>
          Voglio ricevere aggiornamenti dal mondo del fisco e dei processi
          aziendali e comunicazioni per fini di marketing.
        </span>
      </label>

      <p className="mt-5 text-[13px] text-[#444]">Tutti i campi sono obbligatori.</p>

      <div className="mt-5">
        <Recaptcha onChange={onCaptcha} />
      </div>

      {error ? (
        <p className="mt-3 text-[13px] font-medium text-brand" role="alert">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="mt-8 inline-flex rounded-full bg-brand px-8 py-3.5 text-[13px] font-semibold uppercase tracking-wide text-white transition hover:bg-brand-dark"
      >
        Iscriviti alla newsletter
      </button>
    </form>
  );
}
