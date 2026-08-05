"use client";

import { LANGUAGES } from "@/lib/translations";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.languageSwitcher.label}
      className="flex items-center gap-0.5 sm:gap-1 font-mono text-[10px] sm:text-[11px]"
    >
      {LANGUAGES.map((code, index) => {
        const isActive = language === code;
        return (
          <span key={code} className="flex items-center">
            {index > 0 && (
              <span className="text-line mx-0.5 sm:mx-1 select-none" aria-hidden="true">
                |
              </span>
            )}
            <button
              type="button"
              onClick={() => setLanguage(code)}
              aria-pressed={isActive}
              aria-label={code.toUpperCase()}
              className={`px-1 sm:px-1.5 py-0.5 rounded transition-colors uppercase tracking-widest ${
                isActive
                  ? "text-amber"
                  : "text-muted hover:text-ink"
              }`}
            >
              [{code.toUpperCase()}]
            </button>
          </span>
        );
      })}
    </div>
  );
}
