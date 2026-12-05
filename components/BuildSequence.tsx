"use client";

import { useRef } from "react";
import { ArrowDown, Briefcase, Github, Linkedin, Mail } from "lucide-react";
import SorterDevice from "./SorterDevice";
import { useLanguage } from "@/context/LanguageContext";
import { cinematic, type Chapter } from "@/lib/cinematic";
import { bootLog, profile } from "@/lib/data";
import {
  easeOut,
  range,
  usePrefersReducedMotion,
  useScrollProgress,
  windowed,
} from "@/hooks/useScrollProgress";

const WINDOWS = {
  intro: [0, 0.11],
  machined: [0.13, 0.385],
  wired: [0.4, 0.575],
  thinks: [0.6, 0.805],
  finale: [0.83, 1.01],
} as const;

function ChapterBlock({ chapter, visible }: { chapter: Chapter; visible: number }) {
  return (
    <div
      className="absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-1/2 will-change-transform"
      style={{
        opacity: visible,
        transform: `translateY(${(1 - visible) * 28}px)`,
        pointerEvents: visible > 0.5 ? "auto" : "none",
      }}
    >
      <div className="lg:-translate-y-1/2">
        <p className="font-mono text-[11px] tracking-[0.3em] text-amber uppercase mb-4">
          <span className="text-ink/60 mr-3">{chapter.numeral}</span>
          {chapter.label}
        </p>
        <h2 className="font-display font-bold uppercase leading-[0.95] tracking-tight text-[clamp(2rem,4.6vw,4.2rem)] text-balance">
          {chapter.headline}
        </h2>
        <p className="mt-5 max-w-md text-[15px] leading-7 text-muted">{chapter.body}</p>
      </div>
    </div>
  );
}

export default function BuildSequence() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const scrolled = useScrollProgress(ref, "pin");
  const p = reduced ? 1 : scrolled;
  const { t, language } = useLanguage();
  const c = cinematic[language];

  const introVis = 1 - range(p, 0.07, 0.11);
  const machinedVis = windowed(p, WINDOWS.machined[0], WINDOWS.machined[1]);
  const wiredVis = windowed(p, WINDOWS.wired[0], WINDOWS.wired[1]);
  const thinksVis = windowed(p, WINDOWS.thinks[0], WINDOWS.thinks[1]);
  const finaleVis = range(p, WINDOWS.finale[0], WINDOWS.finale[0] + 0.04);

  const statsT = easeOut(range(p, 0.2, 0.34));
  const logLines = Math.round(range(p, 0.43, 0.57) * 7);
  const thinkLines = Math.round(range(p, 0.64, 0.79) * 5);

  const chapterIndex =
    p < WINDOWS.machined[0] ? 0 : p < WINDOWS.wired[0] ? 1 : p < WINDOWS.thinks[0] ? 2 : p < WINDOWS.finale[0] ? 3 : 4;
  const numerals = ["I", "II", "III", "IV", "V"];

  return (
    <section
      id="profile"
      ref={ref}
      className="relative"
      style={{ height: reduced ? "100svh" : "640svh" }}
      aria-label={t.profile.role}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-bg">
        {/* vignette */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.75)_100%)]" />

        {/* Device */}
        <div className="absolute inset-x-0 top-14 h-[58%] lg:top-0 lg:h-full lg:left-[34%] lg:right-0 flex items-center justify-center px-2 lg:px-8">
          <SorterDevice p={p} labels={c.parts} hud={c.hud} />
        </div>

        {/* HUD: build progress + chapter rail */}
        <div className="absolute z-20 top-20 inset-x-0 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.25em] text-muted">
            <div className="flex items-center gap-3">
              <span className="text-amber">{c.buildLabel}</span>
              <span className="tabular-nums text-ink">{String(Math.round(p * 100)).padStart(3, "0")}%</span>
              <span className="hidden sm:block h-px w-32 bg-line relative overflow-hidden">
                <span className="absolute inset-y-0 left-0 bg-amber" style={{ width: `${p * 100}%` }} />
              </span>
            </div>
            <div className="flex items-center gap-3 sm:gap-5">
              {numerals.map((n, i) => (
                <span key={n} className={i === chapterIndex ? "text-amber" : i < chapterIndex ? "text-ink/60" : "text-line"}>
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Text layer */}
        <div className="absolute z-20 inset-0 px-5 sm:px-8 pb-10 lg:pb-0">
          <div className="relative max-w-7xl mx-auto h-full">
            {/* Intro / hero */}
            <div
              className="absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2"
              style={{
                opacity: introVis,
                transform: `translateY(${(1 - introVis) * -30}px)`,
                pointerEvents: introVis > 0.5 ? "auto" : "none",
              }}
            >
              <p className="font-mono text-[11px] tracking-[0.3em] text-amber uppercase mb-4">
                <span className="text-ink/60 mr-3">{c.intro.numeral}</span>
                {c.intro.label} · {t.profile.location}
              </p>
              <h1 className="font-display font-bold uppercase leading-[0.86] tracking-tight text-[clamp(3rem,9vw,8.5rem)]">
                Atai
                <br />
                Beisheev<span className="text-amber">.</span>
              </h1>
              <p className="mt-5 font-display text-lg sm:text-2xl text-ink/90">{t.profile.role}</p>
              <p className="mt-3 max-w-md text-[14px] sm:text-[15px] leading-7 text-muted">{c.intro.body}</p>
              <div className="mt-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
                <ArrowDown size={14} className="text-amber animate-bounce" />
                {c.scrollHint}
              </div>
            </div>

            {/* Chapters */}
            <div className="absolute inset-0 lg:right-[52%]">
              <ChapterBlock chapter={c.machined} visible={machinedVis} />
              <ChapterBlock chapter={c.wired} visible={wiredVis} />
              <ChapterBlock chapter={c.thinks} visible={thinksVis} />
            </div>

            {/* Chapter II stats */}
            <div
              className="hidden lg:flex absolute right-0 bottom-16 gap-10"
              style={{ opacity: machinedVis }}
            >
              {c.stats.map((s) => (
                <div key={s.label} className="text-right">
                  <div className="font-display font-bold text-5xl tabular-nums">
                    {Math.round(s.value * statsT)}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted max-w-[9rem] ml-auto">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Chapter III serial monitor */}
            <div
              className="hidden lg:block absolute right-0 bottom-14 w-80 rounded border border-line bg-bg/80 backdrop-blur p-4 font-mono text-[11px] leading-6"
              style={{ opacity: wiredVis }}
            >
              <p className="text-muted mb-1">{t.terminal.title}</p>
              {bootLog.slice(0, 7).map((line, i) => (
                <p key={line} className={i < logLines ? (i === 0 ? "text-amber" : "text-ink/80") : "opacity-0"}>
                  {line}
                </p>
              ))}
            </div>

            {/* Chapter IV log */}
            <div
              className="hidden lg:block absolute right-0 bottom-14 w-80 rounded border border-amber/30 bg-bg/80 backdrop-blur p-4 font-mono text-[11px] leading-6"
              style={{ opacity: thinksVis }}
            >
              {bootLog.slice(7).map((line, i) => (
                <p
                  key={line}
                  className={
                    i < thinkLines ? (line.includes("PLASTIC") ? "text-amber" : line.includes("200") ? "text-teal" : "text-ink/80") : "opacity-0"
                  }
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Finale */}
            <div
              className="absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:right-[45%]"
              style={{ opacity: finaleVis, pointerEvents: finaleVis > 0.5 ? "auto" : "none" }}
            >
              <p className="font-mono text-[11px] tracking-[0.3em] text-amber uppercase mb-4">
                <span className="text-ink/60 mr-3">{c.finale.numeral}</span>
                {c.finale.label}
              </p>
              <div className="font-display font-bold uppercase leading-[0.9] tracking-tight text-[clamp(2.4rem,6vw,5.6rem)]">
                {c.finale.lines.map((line, i) => {
                  const lt = easeOut(range(p, 0.84 + i * 0.03, 0.88 + i * 0.03));
                  return (
                    <div key={line} className="overflow-hidden">
                      <div
                        className={i === 2 ? "text-amber" : ""}
                        style={{ transform: `translateY(${(1 - lt) * 105}%)`, opacity: lt }}
                      >
                        {line}
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-5 max-w-md text-[15px] leading-7 text-muted">{c.finale.body}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#sapargo"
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
                <div className="flex items-center gap-4 ml-2 text-muted">
                  <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-ink">
                    <Github size={18} />
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-ink">
                    <Linkedin size={18} />
                  </a>
                  <a href={profile.upwork} target="_blank" rel="noreferrer" aria-label="Upwork" className="hover:text-ink">
                    <Briefcase size={18} />
                  </a>
                  <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-ink">
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
