"use client";

import { projects } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cinematic } from "@/lib/cinematic";
import { ChapterHeading, Reveal } from "./Reveal";

export default function Projects() {
  const { t, language } = useLanguage();
  const c = cinematic[language].more;

  return (
    <section id="projects" className="py-28 sm:py-36 px-5 sm:px-8 border-t border-line">
      <div className="max-w-7xl mx-auto">
        <ChapterHeading numeral={c.numeral} label={c.label} headline={c.headline} />

        <div className="border-t border-line">
          {projects.map((project, i) => {
            const copy = t.projects[project.id];
            return (
              <Reveal key={project.id} delay={i * 60}>
                <a
                  href={project.link ?? "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid lg:grid-cols-[80px_1.1fr_1fr_40px] gap-4 lg:gap-10 items-start py-10 border-b border-line hover:bg-surface/60 transition-colors px-2 -mx-2"
                >
                  <span className="font-mono text-[12px] text-amber tracking-[0.2em] pt-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-mono text-[11px] text-teal uppercase tracking-[0.25em] mb-3">{copy.period}</p>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-tight leading-tight group-hover:text-amber transition-colors">
                      {copy.title}
                    </h3>
                  </div>
                  <div>
                    <p className="text-[15px] leading-7 text-muted">{copy.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="font-mono text-[11px] text-ink/70 border border-line rounded px-2 py-1">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ArrowUpRight
                    size={22}
                    className="hidden lg:block text-muted group-hover:text-amber group-hover:-translate-y-1 group-hover:translate-x-1 transition-all mt-2"
                    aria-label={t.projectsUi.openOnGitHub}
                  />
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
