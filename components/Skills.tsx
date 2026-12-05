"use client";

import { skillGroups } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";
import { cinematic } from "@/lib/cinematic";
import { ChapterHeading, Reveal } from "./Reveal";

export default function Skills() {
  const { t, language } = useLanguage();
  const c = cinematic[language].toolkit;
  const marquee = skillGroups.flatMap((g) => g.items);

  return (
    <section id="skills" className="py-28 sm:py-36 border-t border-line overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ChapterHeading numeral={c.numeral} label={c.label} headline={c.headline} />
      </div>

      <div className="relative py-6 border-y border-line mb-16 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-10 font-display font-bold uppercase text-4xl sm:text-6xl tracking-tight text-ink/15">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={`${item}-${i}`} className="whitespace-nowrap">
              {item}
              <span className="text-amber/60 ml-10">/</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
        {skillGroups.map((group, i) => (
          <Reveal key={group.key} delay={i * 60}>
            <div className="border-t border-line pt-6">
              <p className="font-mono text-[11px] text-amber uppercase tracking-[0.25em] mb-5">
                0{i + 1} · {t.skillGroups[group.key]}
              </p>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="font-display text-lg text-ink/90">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
