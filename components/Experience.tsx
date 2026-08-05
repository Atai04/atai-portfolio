"use client";

import { experience, education } from "@/lib/data";
import SectionLabel from "./SectionLabel";
import { useLanguage } from "@/context/LanguageContext";

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="py-24 px-6 border-t border-line">
      <div className="max-w-6xl mx-auto">
        <SectionLabel address="0x03" title={t.sections.experienceEducation} />

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <p className="font-mono text-[11px] text-muted uppercase tracking-widest mb-4">
              {t.sections.experience}
            </p>
            {experience.map((job) => (
              <div key={job.company} className="border-l-2 border-line pl-5">
                <h3 className="font-display text-lg font-semibold">{t.experience.role}</h3>
                <p className="font-mono text-[12px] text-amber mt-1">{job.company}</p>
                <p className="font-mono text-[11px] text-muted mt-0.5">{t.experience.period}</p>
                <ul className="mt-4 space-y-2">
                  {t.experience.points.map((point) => (
                    <li key={point} className="text-[14px] leading-6 text-muted flex gap-2">
                      <span className="h-1 w-1 rounded-full bg-muted mt-2.5 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <p className="font-mono text-[11px] text-muted uppercase tracking-widest mb-4">
              {t.sections.education}
            </p>
            <div className="border-l-2 border-line pl-5">
              <h3 className="font-display text-lg font-semibold">{t.education.degree}</h3>
              <p className="font-mono text-[12px] text-teal mt-1">{education.school}</p>
              <p className="mt-4 text-[14px] leading-6 text-muted">{t.education.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
