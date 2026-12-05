"use client";

import { Briefcase, Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cinematic } from "@/lib/cinematic";
import { profile } from "@/lib/data";
import { ChapterHeading, Reveal } from "./Reveal";

export default function WhoIAm() {
  const { t, language } = useLanguage();
  const a = cinematic[language].about;

  return (
    <section id="about" className="relative py-28 sm:py-36 px-5 sm:px-8 border-t border-line overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <ChapterHeading numeral={a.numeral} label={a.label} headline={a.headline} />

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-start">
          {/* Narrative + 3 pillars */}
          <div>
            <Reveal>
              <div className="space-y-5 text-[16px] sm:text-[17px] leading-8 text-ink/80 max-w-2xl">
                {a.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <div className="mt-12 grid sm:grid-cols-3 gap-6">
              {a.pillars.map((pillar, i) => (
                <Reveal key={pillar.title} delay={i * 70}>
                  <div className="border-t border-line pt-5">
                    <p className="font-mono text-[11px] text-amber tracking-[0.25em] mb-2">0{i + 1}</p>
                    <h3 className="font-display text-lg font-semibold uppercase tracking-tight">{pillar.title}</h3>
                    <p className="mt-2 text-[14px] leading-6 text-muted">{pillar.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Spec / quick facts card */}
          <Reveal delay={120}>
            <div className="rounded-xl border border-line bg-surface p-7 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
                  {a.facts.statusLabel}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-teal opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
                  </span>
                  {a.facts.statusValue}
                </span>
              </div>

              <dl className="space-y-5">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted mb-1">
                    {a.facts.baseLabel}
                  </dt>
                  <dd className="text-[15px] text-ink/90">{a.facts.baseValue}</dd>
                </div>

                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted mb-1">
                    {a.facts.educationLabel}
                  </dt>
                  <dd className="text-[15px] text-ink/90">{a.facts.educationValue}</dd>
                </div>

                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted mb-1">
                    {a.facts.focusLabel}
                  </dt>
                  <dd className="text-[15px] text-ink/90">{a.facts.focusValue}</dd>
                </div>

                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted mb-2">
                    {a.facts.languagesLabel}
                  </dt>
                  <dd className="flex flex-wrap gap-2">
                    {t.profile.spokenLanguages.map((lang) => (
                      <span
                        key={lang}
                        className="font-mono text-[11px] text-ink/85 border border-line rounded px-2.5 py-1 bg-bg/60"
                      >
                        {lang}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-line flex items-center gap-5 text-muted">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-amber transition-colors">
                  <Github size={18} />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-amber transition-colors">
                  <Linkedin size={18} />
                </a>
                <a href={profile.upwork} target="_blank" rel="noreferrer" aria-label="Upwork" className="hover:text-amber transition-colors">
                  <Briefcase size={18} />
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-amber transition-colors">
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
