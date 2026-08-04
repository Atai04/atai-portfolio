import { experience, education } from "@/lib/data";
import SectionLabel from "./SectionLabel";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 border-t border-line">
      <div className="max-w-6xl mx-auto">
        <SectionLabel address="0x03" title="Experience & Education" />

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <p className="font-mono text-[11px] text-muted uppercase tracking-widest mb-4">
              Experience
            </p>
            {experience.map((job) => (
              <div key={job.company} className="border-l-2 border-line pl-5">
                <h3 className="font-display text-lg font-semibold">{job.role}</h3>
                <p className="font-mono text-[12px] text-amber mt-1">{job.company}</p>
                <p className="font-mono text-[11px] text-muted mt-0.5">{job.period}</p>
                <ul className="mt-4 space-y-2">
                  {job.points.map((point) => (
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
              Education
            </p>
            <div className="border-l-2 border-line pl-5">
              <h3 className="font-display text-lg font-semibold">{education.degree}</h3>
              <p className="font-mono text-[12px] text-teal mt-1">{education.school}</p>
              <p className="mt-4 text-[14px] leading-6 text-muted">{education.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
