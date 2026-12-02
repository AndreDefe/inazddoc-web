import { useEffect, useId, useRef } from "react";

/** Google reCAPTCHA v2 test key — always passes. Override with VITE_RECAPTCHA_SITE_KEY. */
const SITE_KEY =
  import.meta.env.VITE_RECAPTCHA_SITE_KEY ||
  "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      render: (
        el: HTMLElement,
        opts: {
          sitekey: string;
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
          hl?: string;
        },
      ) => number;
      reset: (id?: number) => void;
      getResponse: (id?: number) => string;
    };
    __inazRecaptchaPromise?: Promise<void>;
  }
}

function loadRecaptcha(): Promise<void> {
  if (window.grecaptcha) return Promise.resolve();
  if (window.__inazRecaptchaPromise) return window.__inazRecaptchaPromise;

  window.__inazRecaptchaPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src*="google.com/recaptcha/api.js"]',
    );
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () =>
        reject(new Error("reCAPTCHA load failed")),
      );
      if (window.grecaptcha) resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js?render=explicit&hl=it";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("reCAPTCHA load failed"));
    document.head.appendChild(script);
  });

  return window.__inazRecaptchaPromise;
}

type Props = {
  onChange: (token: string | null) => void;
};

export function Recaptcha({ onChange }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);
  const reactId = useId();

  useEffect(() => {
    let cancelled = false;

    loadRecaptcha()
      .then(() => {
        if (cancelled || !hostRef.current || !window.grecaptcha) return;
        window.grecaptcha.ready(() => {
          if (cancelled || !hostRef.current || widgetId.current !== null) return;
          // clear any leftover markup from StrictMode remounts
          hostRef.current.innerHTML = "";
          widgetId.current = window.grecaptcha!.render(hostRef.current, {
            sitekey: SITE_KEY,
            hl: "it",
            callback: (token) => onChange(token),
            "expired-callback": () => onChange(null),
            "error-callback": () => onChange(null),
          });
        });
      })
      .catch(() => {
        if (!cancelled) onChange(null);
      });

    return () => {
      cancelled = true;
    };
  }, [onChange, reactId]);

  return (
    <div
      ref={hostRef}
      className="min-h-[78px]"
      aria-label="Verifica reCAPTCHA"
    />
  );
}
