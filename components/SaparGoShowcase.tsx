"use client";

import { useRef } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cinematic } from "@/lib/cinematic";
import { sapargo } from "@/lib/data";
import { easeOut, lerp, range, useScrollProgress } from "@/hooks/useScrollProgress";
import { ChapterHeading, Reveal } from "./Reveal";

export default function SaparGoShowcase() {
  const { language } = useLanguage();
  const s = cinematic[language].sapargo;
  const frameRef = useRef<HTMLDivElement>(null);
  const p = useScrollProgress(frameRef, "view", 0.18);

  const tilt = easeOut(range(p, 0.05, 0.42));
  const statsT = easeOut(range(p, 0.35, 0.6));

  return (
    <section id="sapargo" className="relative py-28 sm:py-36 px-5 sm:px-8 border-t border-line overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[900px] rounded-full bg-amber/10 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto">
        <ChapterHeading numeral={s.numeral} label={s.label} headline={s.headline} />

        <Reveal>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-10">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-teal">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-teal opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
              </span>
              {s.eyebrow}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">{s.role}</span>
          </div>
          <p className="max-w-3xl text-[16px] sm:text-[17px] leading-8 text-ink/80">{s.lead}</p>
        </Reveal>

        {/* Browser frame with scroll-linked perspective */}
        <div ref={frameRef} className="mt-16 [perspective:1600px]">
          <a
            href={sapargo.live}
            target="_blank"
            rel="noreferrer"
            className="group block rounded-xl border border-line bg-surface shadow-[0_40px_120px_-30px_rgba(255,176,32,0.25)] overflow-hidden will-change-transform"
            style={{
              transform: `rotateX(${lerp(26, 0, tilt)}deg) scale(${lerp(0.84, 1, tilt)}) translateY(${lerp(40, 0, tilt)}px)`,
              transformOrigin: "50% 0%",
            }}
            aria-label={s.live}
          >
            <div className="flex items-center gap-2 px-4 h-10 border-b border-line bg-surface2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-4 flex-1 max-w-md mx-auto text-center font-mono text-[11px] text-muted bg-bg/60 rounded px-3 py-1 truncate">
                sapargo-kg.vercel.app
              </span>
              <ArrowUpRight size={14} className="text-muted group-hover:text-amber transition-colors" />
            </div>
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sapargo.image}
                alt="SaparGo — Kel-Suu Lake hero on the live web app"
                className="w-full h-auto block transition-transform duration-[1200ms] group-hover:scale-[1.02]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
            </div>
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-lg overflow-hidden">
          {s.stats.map((stat) => (
            <div key={stat.label} className="bg-bg p-6 sm:p-8">
              <div className="font-display font-bold text-5xl sm:text-6xl tabular-nums">
                {Math.round(stat.value * statsT)}
                {stat.suffix}
              </div>
              <div className="mt-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mt-16 grid md:grid-cols-2 gap-x-12 gap-y-10">
          {s.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="border-t border-line pt-6">
                <p className="font-mono text-[11px] text-amber tracking-[0.25em] mb-3">0{i + 1}</p>
                <h3 className="font-display text-2xl font-semibold uppercase tracking-tight">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 flex flex-wrap gap-2">
            {sapargo.tags.map((tag) => (
              <span key={tag} className="font-mono text-[11px] text-ink/80 border border-line rounded px-2.5 py-1">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={sapargo.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest bg-amber text-bg px-5 py-3 rounded hover:bg-amber/90 transition-colors"
            >
              {s.live} <ArrowUpRight size={14} />
            </a>
            <a
              href={sapargo.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest border border-line text-ink px-5 py-3 rounded hover:border-amber/50 hover:text-amber transition-colors"
            >
              <Github size={14} /> {s.code}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
