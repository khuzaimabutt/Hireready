"use client";

import { useState } from "react";
import AtsScoreRing from "@/components/ats-score-ring";

type Side = "before" | "after";

/**
 * Hero product card with a Before / After switch. Both scores are real output of the
 * built-in scoring engine on the same made-up resume (see lib/sample.ts).
 */
export default function HeroCard({ before, after, afterLabel, beforeLabel }: { before: number; after: number; afterLabel: string; beforeLabel: string }) {
  const [side, setSide] = useState<Side>("after");
  const isAfter = side === "after";
  const bullets = isAfter
    ? ["Led the move to containers, raising uptime to 99.9%.", "Cut API latency 42% across five services."]
    : ["Worked on moving the services to containers", "Helped make the API faster"];
  const score = isAfter ? after : before;

  return (
    <div className="fade-in-delay-2 mx-auto w-full max-w-[560px]">
      <div role="group" aria-label="Compare the sample resume before and after" className="mb-4 inline-flex rounded-full border border-line bg-white p-1 text-sm font-semibold shadow-paper">
        {(["before", "after"] as const).map((s) => (
          <button key={s} type="button" aria-pressed={side === s} onClick={() => setSide(s)}
            className={`rounded-full px-4 py-1.5 capitalize transition-colors duration-150 ${side === s ? "bg-ink text-white" : "text-ink-600 hover:text-ink"}`}>
            {s === "before" ? "Before" : "After"}
          </button>
        ))}
      </div>

      <div className="relative">
        <div className="absolute inset-x-6 -bottom-3 top-6 rotate-[2.5deg] rounded-xl border border-line bg-paper-50 shadow-lift" aria-hidden="true" />
        <div className="relative rounded-xl border border-line bg-white p-6 shadow-sheet sm:p-8">
          <div className="flex items-end justify-between gap-4 border-b border-ink pb-4">
            <div>
              <div className="font-display text-3xl font-semibold leading-none">Alex Morgan</div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Software Engineer</div>
            </div>
            <div className="text-right text-xs leading-5 text-ink-500">
              <div>Sample resume</div>
              <div>City, Country</div>
            </div>
          </div>
          <div className="mb-1.5 mt-5 text-[10px] font-bold uppercase tracking-[0.2em]">Experience</div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-[14px]">
            <span className="font-semibold">Software Engineer, Example Co.</span>
            <span className="text-ink-500">2021 to now</span>
          </div>
          <ul className="mt-2 min-h-[84px] space-y-1.5 text-[14px] leading-relaxed text-ink-700" aria-live="polite">
            {bullets.map((b) => (
              <li key={`${side}-${b}`} className={`pop-in -mx-1.5 flex gap-2.5 rounded px-1.5 ${isAfter ? "bg-brand-50" : "bg-rust-50"}`}>
                <span className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${isAfter ? "bg-brand" : "bg-rust"}`} />
                {b}
              </li>
            ))}
          </ul>
          <div className="mb-1.5 mt-5 text-[10px] font-bold uppercase tracking-[0.2em]">Skills</div>
          <div className="flex flex-wrap gap-2 text-[13px]">
            {["TypeScript", "React", "Next.js", "PostgreSQL", "AWS"].map((s) => (
              <span key={s} className="rounded border border-line px-2.5 py-1 text-ink-700">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mt-5 flex items-center gap-4 rounded-xl border border-line bg-white p-4 shadow-lift sm:ml-auto sm:max-w-[360px]">
        <AtsScoreRing key={side} score={score} size={72} stroke={7} caption={false} delay={80} onView />
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">ATS score, sample</div>
          <div className={`text-base font-semibold ${isAfter ? "text-brand" : "text-rust"}`}>{isAfter ? afterLabel : beforeLabel}</div>
          <div className="text-xs text-ink-500">{isAfter ? "After rewriting two bullets" : "Before: vague bullets, no numbers"}</div>
        </div>
      </div>
    </div>
  );
}
