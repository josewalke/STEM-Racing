import { useLocale } from "../i18n/LocaleProvider";
import { getUi } from "../i18n/ui";
import type { Locale } from "../i18n/types";

type Variant = "header" | "menu" | "footer";

const options: Locale[] = ["es", "en"];

export function LanguageSwitch({
  className = "",
  variant = "header",
}: {
  className?: string;
  variant?: Variant;
}) {
  const { locale, setLocale, transitioning } = useLocale();
  const ui = getUi(locale);

  if (variant === "menu") {
    return (
      <div className={`border-t border-line/50 pt-4 ${className}`}>
        <p className="mb-3 font-display text-xs tracking-[0.22em] text-brand-gold">{ui.language}</p>
        <div className="grid grid-cols-2 gap-2" role="group" aria-label={ui.language}>
          {options.map((code) => (
            <button
              key={code}
              type="button"
              aria-pressed={locale === code}
              disabled={transitioning}
              onClick={() => setLocale(code)}
              className={`py-3 font-display text-sm font-bold tracking-[0.16em] transition-colors disabled:opacity-60 ${
                locale === code
                  ? "bg-brand-gold text-black"
                  : "border border-line text-white/80 hover:border-brand-gold hover:text-brand-gold"
              }`}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={`inline-flex items-center gap-2 ${className}`} role="group" aria-label={ui.language}>
        <span className="font-display text-[0.65rem] tracking-[0.2em] text-carbon-400">{ui.language}</span>
        {options.map((code, i) => (
          <span key={code} className="inline-flex items-center gap-2">
            {i > 0 ? <span className="text-carbon-600" aria-hidden>
              ·
            </span> : null}
            <button
              type="button"
              aria-pressed={locale === code}
              disabled={transitioning}
              onClick={() => setLocale(code)}
              className={`font-display text-[0.7rem] font-bold tracking-[0.18em] transition-colors disabled:opacity-60 ${
                locale === code ? "text-brand-gold" : "text-carbon-400 hover:text-white"
              }`}
            >
              {code.toUpperCase()}
            </button>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`inline-flex h-11 items-center gap-1.5 ${className}`}
      role="group"
      aria-label={ui.language}
    >
      {options.map((code, i) => (
        <span key={code} className="inline-flex items-center gap-1.5">
          {i > 0 ? (
            <span className="select-none text-white/25" aria-hidden>
              /
            </span>
          ) : null}
          <button
            type="button"
            aria-pressed={locale === code}
            disabled={transitioning}
            onClick={() => setLocale(code)}
            className={`font-display text-[0.8rem] font-bold tracking-[0.16em] transition-colors disabled:opacity-60 ${
              locale === code ? "text-brand-gold" : "text-white/45 hover:text-white"
            }`}
          >
            {code.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
