"use client";

import { skillGroups } from "@/lib/data";
import SectionLabel from "./SectionLabel";
import { useLanguage } from "@/context/LanguageContext";

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-24 px-6 border-t border-line">
      <div className="max-w-6xl mx-auto">
        <SectionLabel address="0x01" title={t.sections.skills} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group) => (
            <div
              key={group.key}
              className="rounded-lg border border-line bg-surface p-6 hover:border-amber/40 transition-colors"
            >
              <p className="font-mono text-[11px] text-amber uppercase tracking-widest mb-4">
                // {t.skillGroups[group.key]}
              </p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-[14px] text-ink/90 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-muted" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
