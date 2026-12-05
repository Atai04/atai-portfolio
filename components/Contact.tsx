"use client";

import { useRef } from "react";
import { profile } from "@/lib/data";
import { Github, Linkedin, Mail, Phone, Briefcase, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cinematic } from "@/lib/cinematic";
import { easeOut, range, useScrollProgress } from "@/hooks/useScrollProgress";
import { Reveal } from "./Reveal";

export default function Contact() {
  const { t, language } = useLanguage();
  const c = cinematic[language].contact;
  const ref = useRef<HTMLElement>(null);
  const p = useScrollProgress(ref, "view", 0.16);

  const links = [
    { label: profile.email, href: `mailto:${profile.email}`, icon: Mail },
    { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Phone },
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
    { label: "GitHub", href: profile.github, icon: Github },
    { label: "Upwork", href: profile.upwork, icon: Briefcase },
  ];

  return (
    <section ref={ref} id="contact" className="relative py-32 sm:py-44 px-5 sm:px-8 border-t border-line overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[420px] w-[1100px] rounded-full bg-amber/10 blur-[160px]" />

      <div className="relative max-w-7xl mx-auto">
        <p className="font-mono text-[11px] tracking-[0.3em] text-amber uppercase mb-6 flex items-center gap-4">
          <span className="text-ink/60">{c.numeral}</span>
          <span className="h-px w-10 bg-amber/50" />
          {c.label}
        </p>

        <div className="font-display font-bold uppercase leading-[0.88] tracking-tight text-[clamp(2.6rem,9vw,8.5rem)]">
          {c.lines.map((line, i) => {
            const lt = easeOut(range(p, 0.12 + i * 0.07, 0.32 + i * 0.07));
            return (
              <div key={line} className="overflow-hidden">
                <div className={i === 1 ? "text-amber" : ""} style={{ transform: `translateY(${(1 - lt) * 100}%)` }}>
                  {line}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid lg:grid-cols-[1fr_1.1fr] gap-12 items-start">
          <Reveal>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-balance">{t.contact.heading}</h3>
            <p className="mt-4 text-[15px] leading-7 text-muted max-w-md">{t.contact.subtext}</p>
          </Reveal>

          <Reveal delay={120}>
            <div className="border-t border-line">
              {links.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="group flex items-center justify-between gap-4 py-5 border-b border-line hover:pl-2 transition-all"
                >
                  <span className="flex items-center gap-4 min-w-0">
                    <Icon size={18} className="text-amber shrink-0" />
                    <span className="font-display text-lg sm:text-xl text-ink/90 group-hover:text-amber transition-colors truncate">
                      {label}
                    </span>
                  </span>
                  <ArrowUpRight size={18} className="text-muted group-hover:text-amber transition-colors shrink-0" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
