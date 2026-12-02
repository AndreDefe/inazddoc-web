import { useState, type FormEvent } from "react";

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded border border-[#e5e5e5] bg-[#f9f9f9] p-6 text-center">
        <p className="m-0 text-[15px] font-medium text-[#333]">
          Grazie! Ti ricontatteremo entro 24 ore.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={
        compact
          ? "rounded border border-[#e5e5e5] bg-white p-5 shadow-sm"
          : "rounded border border-[#e5e5e5] bg-white p-6 shadow-sm md:p-8"
      }
    >
      <h3 className="mb-1 text-[18px] font-semibold text-[#333]">
        Richiedi informazioni
      </h3>
      <p className="mb-5 text-[13px] text-[#666]">
        Sarai ricontattato entro 24h.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {(
          [
            ["nome", "Nome*", "text"],
            ["cognome", "Cognome*", "text"],
            ["azienda", "Azienda*", "text"],
            ["email", "Email*", "email"],
            ["telefono", "Telefono*", "tel"],
          ] as const
        ).map(([name, label, type]) => (
          <label key={name} className="block text-[12px] text-[#666] sm:col-span-1">
            {label}
            <input
              required
              name={name}
              type={type}
              className="form-input mt-1"
            />
          </label>
        ))}
        <label className="block text-[12px] text-[#666] sm:col-span-2">
          Messaggio*
          <textarea required name="messaggio" rows={4} className="form-input mt-1" />
        </label>
      </div>
      <label className="mt-4 flex items-start gap-2 text-[12px] leading-snug text-[#666]">
        <input required type="checkbox" className="mt-1" />
        <span>
          Dichiaro di avere preso visione della{" "}
          <a
            href="https://www.iubenda.com/privacy-policy/79472440"
            target="_blank"
            rel="noreferrer"
            className="text-brand underline hover:no-underline"
          >
            Privacy Policy
          </a>{" "}
          e presto il consenso al trattamento dei miei dati personali*.
        </span>
      </label>
      <p className="mt-2 text-[11px] text-[#999]">
        I campi contrassegnati con (*) sono obbligatori.
      </p>
      <button type="submit" className="btn-brand mt-5 w-full sm:w-auto">
        Invia richiesta
      </button>
    </form>
  );
}
