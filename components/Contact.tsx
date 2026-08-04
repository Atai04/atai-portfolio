import { profile } from "@/lib/data";
import SectionLabel from "./SectionLabel";
import { Github, Linkedin, Mail, Phone, Briefcase } from "lucide-react";

const links = [
  { label: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Phone },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "Upwork", href: profile.upwork, icon: Briefcase },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 border-t border-line bg-dotgrid">
      <div className="max-w-6xl mx-auto">
        <SectionLabel address="0x04" title="Contact" />

        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-start">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-balance">
              Open to junior roles and freelance work in Python, AI integration, and web development.
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-muted max-w-md">
              Based in {profile.location} — happy to work remotely or on-site. Reach out and I'll get back to you shortly.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {links.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="flex items-center gap-3 rounded-lg border border-line bg-surface px-4 py-4 hover:border-amber/40 transition-colors"
              >
                <Icon size={16} className="text-amber shrink-0" />
                <span className="font-mono text-[13px] text-ink/90 truncate">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
