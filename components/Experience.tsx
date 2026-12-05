"use client";

import { experience, education } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";
import { cinematic } from "@/lib/cinematic";
import { ChapterHeading, Reveal } from "./Reveal";

export default function Experience() {
  const { t, language } = useLanguage();
  const c = cinematic[language].record;

  return (
    <section id="experience" className="py-28 sm:py-36 px-5 sm:px-8 border-t border-line">
      <div className="max-w-7xl mx-auto">
        <ChapterHeading numeral={c.numeral} label={c.label} headline={c.headline} />

        <div className="grid md:grid-cols-2 gap-px bg-line border border-line rounded-lg overflow-hidden">
          {experience.map((job) => (
            <Reveal key={job.company} className="bg-bg p-8 sm:p-10 h-full">
              <p className="font-mono text-[11px] text-muted uppercase tracking-[0.25em] mb-6">{t.sections.experience}</p>
              <h3 className="font-display text-3xl font-semibold uppercase tracking-tight">{t.experience.role}</h3>
              <p className="font-mono text-[12px] text-amber mt-2">{job.company}</p>
              <p className="font-mono text-[11px] text-muted mt-1">{t.experience.period}</p>
              <ul className="mt-6 space-y-3">
                {t.experience.points.map((point) => (
                  <li key={point} className="text-[15px] leading-7 text-muted flex gap-3">
                    <span className="h-px w-4 bg-amber mt-3.5 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal delay={100} className="bg-bg p-8 sm:p-10 h-full">
            <p className="font-mono text-[11px] text-muted uppercase tracking-[0.25em] mb-6">{t.sections.education}</p>
            <h3 className="font-display text-3xl font-semibold uppercase tracking-tight">{t.education.degree}</h3>
            <p className="font-mono text-[12px] text-teal mt-2">{education.school}</p>
            <p className="mt-6 text-[15px] leading-7 text-muted">{t.education.detail}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
