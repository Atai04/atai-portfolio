"use client";

import { projects } from "@/lib/data";
import SectionLabel from "./SectionLabel";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Projects() {
  const { t } = useLanguage();
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 px-6 border-t border-line">
      <div className="max-w-6xl mx-auto">
        <SectionLabel address="0x02" title={t.sections.projects} />

        {featured && (
          <div className="rounded-lg border border-amber/30 bg-surface p-8 mb-6">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <p className="font-mono text-[11px] text-amber uppercase tracking-widest mb-2">
                  {t.projectsUi.featured} — {t.projects[featured.id].period}
                </p>
                <h3 className="font-display text-2xl font-semibold">
                  {t.projects[featured.id].title}
                </h3>
              </div>
              {featured.link && (
                <a
                  href={featured.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest border border-line text-ink px-4 py-2.5 rounded hover:border-amber/50 hover:text-amber transition-colors shrink-0"
                >
                  {t.projectsUi.viewOnGitHub}
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
            <p className="text-[15px] leading-7 text-muted max-w-3xl mb-5">
              {t.projects[featured.id].description}
            </p>
            <div className="flex flex-wrap gap-2">
              {featured.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] text-ink/80 border border-line rounded px-2 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-5">
          {rest.map((project) => (
            <div
              key={project.id}
              className="rounded-lg border border-line bg-surface p-6 hover:border-teal/40 transition-colors flex flex-col"
            >
              <p className="font-mono text-[11px] text-teal uppercase tracking-widest mb-2">
                {t.projects[project.id].period}
              </p>
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold mb-2">
                  {t.projects[project.id].title}
                </h3>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t.projectsUi.openOnGitHub}: ${t.projects[project.id].title}`}
                    className="text-muted hover:text-ink transition-colors shrink-0 mt-1"
                  >
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
              <p className="text-[14px] leading-6 text-muted mb-5">
                {t.projects[project.id].description}
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] text-ink/70 border border-line rounded px-2 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
