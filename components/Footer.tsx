"use client";

import { profile } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-muted">
        <span>
          © {new Date().getFullYear()} {profile.name} — {t.footer.location}
        </span>
        <span>{t.footer.builtWith}</span>
      </div>
    </footer>
  );
}
