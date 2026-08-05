"use client";

import { profile } from "@/lib/data";
import TerminalPanel from "./TerminalPanel";
import { Github, Linkedin, Mail, Briefcase } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="profile" className="relative pt-36 pb-24 px-6 bg-dotgrid">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-start">
        <div>
          <p className="font-mono text-xs text-amber tracking-widest mb-5">
            {t.hero.partNo} {t.profile.location.toUpperCase()}
          </p>

          <h1 className="font-display font-semibold text-5xl sm:text-6xl leading-[1.05] text-balance">
            {profile.name}
          </h1>

          <p className="mt-4 font-display text-xl sm:text-2xl text-ink/90">
            {t.profile.role}
          </p>
          <p className="mt-1 font-mono text-sm text-muted">{t.profile.subrole}</p>

          <p className="mt-6 max-w-xl text-[15px] leading-7 text-muted">
            {t.profile.bio}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {t.profile.spokenLanguages.map((lang) => (
              <span
                key={lang}
                className="font-mono text-[11px] text-muted border border-line rounded px-2 py-1"
              >
                {lang}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="font-mono text-xs uppercase tracking-widest bg-amber text-bg px-5 py-3 rounded hover:bg-amber/90 transition-colors"
            >
              {t.hero.viewProjects}
            </a>
            <a
              href="#contact"
              className="font-mono text-xs uppercase tracking-widest border border-line text-ink px-5 py-3 rounded hover:border-muted transition-colors"
            >
              {t.hero.getInTouch}
            </a>

            <div className="flex items-center gap-3 ml-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-muted hover:text-ink transition-colors"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-muted hover:text-ink transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={profile.upwork}
                target="_blank"
                rel="noreferrer"
                aria-label="Upwork"
                className="text-muted hover:text-ink transition-colors"
              >
                <Briefcase size={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="text-muted hover:text-ink transition-colors"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <TerminalPanel />
      </div>
    </section>
  );
}
