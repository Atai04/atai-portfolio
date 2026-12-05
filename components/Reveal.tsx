"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-[900ms] ease-[cubic-bezier(0.2,0.7,0.1,1)] ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function ChapterHeading({
  numeral,
  label,
  headline,
}: {
  numeral: string;
  label: string;
  headline: string;
}) {
  return (
    <Reveal className="mb-14">
      <p className="font-mono text-[11px] tracking-[0.3em] text-amber uppercase mb-4 flex items-center gap-4">
        <span className="text-ink/60">{numeral}</span>
        <span className="h-px w-10 bg-amber/50" />
        {label}
      </p>
      <h2 className="font-display font-bold uppercase leading-[0.95] tracking-tight text-[clamp(2.2rem,5.4vw,4.8rem)] text-balance">
        {headline}
      </h2>
    </Reveal>
  );
}
