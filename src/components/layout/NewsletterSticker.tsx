import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";

const STORAGE_KEY = "inaz-newsletter-notice-dismissed";

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function NewsletterSticker() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // ignore
    }
    const id = window.setTimeout(() => setVisible(true), 600);
    return () => window.clearTimeout(id);
  }, []);

  const dismiss = () => {
    setLeaving(true);
    window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // ignore
      }
    }, 220);
  };

  if (!visible) return null;

  return (
    <aside
      className={clsx(
        "fixed bottom-5 right-5 z-[60] w-[min(calc(100vw-2.5rem),320px)] overflow-hidden rounded-2xl border border-white/15 bg-brand text-white shadow-[0_18px_40px_-16px_rgba(196,5,38,0.55)] transition-all duration-300",
        leaving
          ? "translate-y-2 opacity-0"
          : "translate-y-0 opacity-100 animate-[fade-up_0.35s_ease]",
      )}
      role="status"
      aria-live="polite"
    >
      <button
        type="button"
        onClick={dismiss}
        className="absolute right-2 top-2 inline-flex size-6 items-center justify-center rounded-full text-white/75 transition hover:bg-white/15 hover:text-white"
        aria-label="Chiudi notifica"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
          <path
            d="M2.5 2.5l7 7M9.5 2.5l-7 7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div className="flex gap-3 p-4 pr-9">
        <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15">
          <MailIcon />
        </span>
        <div className="min-w-0">
          <p className="m-0 text-[0.82rem] font-semibold tracking-wide">
            Newsletter
          </p>
          <p className="mt-1 text-[12px] leading-snug text-white/85">
            Ricevi aggiornamenti su normativa, webinar e novità sui servizi.
          </p>
          <Link
            to="/iscriviti-alla-newsletter/"
            className="mt-3 inline-flex text-[12px] font-semibold underline-offset-2 hover:underline"
          >
            Iscriviti →
          </Link>
        </div>
      </div>
    </aside>
  );
}

