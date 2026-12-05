"use client";

import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";

const navKeys = [
  { href: "#profile", key: "profile" as const },
  { href: "#about", key: "about" as const },
  { href: "#sapargo", key: "projects" as const },
  { href: "#skills", key: "skills" as const },
  { href: "#experience", key: "experience" as const },
  { href: "#contact", key: "contact" as const },
];

export default function Header() {
  const { t } = useLanguage();

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-line/60 bg-bg/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-3">
        <a href="#profile" className="font-mono text-sm text-ink tracking-tight shrink-0">
          atai<span className="text-amber">.</span>beisheev
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navKeys.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted hover:text-ink transition-colors"
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <LanguageSwitcher />
          <div className="flex items-center gap-2 font-mono text-xs text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-teal opacity-75 animate-pulseDot" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal" />
            </span>
            <span className="hidden lg:inline">{t.header.availableForWork}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
