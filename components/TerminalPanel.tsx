"use client";

import { bootLog } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";

export default function TerminalPanel() {
  const { t } = useLanguage();

  return (
    <div className="rounded-lg border border-line bg-surface overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-surface2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#4a4f58]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#4a4f58]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#4a4f58]" />
        <span className="ml-2 font-mono text-[11px] text-muted truncate">
          {t.terminal.title}
        </span>
      </div>
      <div className="px-5 py-5 font-mono text-[12.5px] leading-6">
        {bootLog.map((line, i) => (
          <div
            key={line}
            className="opacity-0 animate-fadeUp"
            style={{ animationDelay: `${0.35 + i * 0.22}s` }}
          >
            <span
              className={
                line.startsWith("$")
                  ? "text-ink"
                  : line.includes("OK") || line.includes("found") || line.includes("enabled")
                  ? "text-teal"
                  : line.includes("READY") || line.includes("PLASTIC")
                  ? "text-amber"
                  : "text-muted"
              }
            >
              {line}
            </span>
          </div>
        ))}
        <div
          className="opacity-0 animate-fadeUp inline-block"
          style={{ animationDelay: `${0.35 + bootLog.length * 0.22}s` }}
        >
          <span className="inline-block w-2 h-3.5 bg-amber ml-0.5 animate-blink align-middle" />
        </div>
      </div>
    </div>
  );
}
