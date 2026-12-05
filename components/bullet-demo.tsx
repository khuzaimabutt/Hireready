"use client";

import { useState } from "react";
import { mockRewriteBullet } from "@/lib/ai/mock";

const EXAMPLE = "Worked on the website redesign and helped users find what they needed";

/**
 * No-login bullet rewriter. Runs the built-in deterministic mock engine in the
 * browser: no account, no database, no network call. Demo mode only.
 */
export default function BulletDemo() {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState<{ variants: string[]; recommended: string } | null>(null);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    const v = text.trim().slice(0, 300);
    if (!v) return;
    setBusy(true);
    try {
      setOut(await mockRewriteBullet(v, "intermediate", { placeholderMetrics: true }));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-xl">Try it: paste a bullet</h3>
        <span className="rounded-full border border-white/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white/70">Demo</span>
      </div>
      <form onSubmit={run} className="mt-4">
        <label htmlFor="bullet-demo" className="sr-only">Resume bullet</label>
        <textarea
          id="bullet-demo"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={300}
          rows={3}
          placeholder={EXAMPLE}
          className="w-full resize-none rounded-lg border border-white/15 bg-white/5 px-3.5 py-3 text-[15px] text-white placeholder:text-white/40 focus:border-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-100/40"
        />
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button type="submit" disabled={busy || !text.trim()} className="btn-accent disabled:opacity-50">
            {busy ? "Rewriting..." : "Rewrite it"}
          </button>
          <button type="button" onClick={() => setText(EXAMPLE)} className="text-sm text-white/70 underline underline-offset-4 hover:text-white">Use an example</button>
        </div>
      </form>
      <p className="mt-3 text-xs text-white/60">
        Demo mode: a built-in mock engine rewrites the wording in your browser. It is not a live AI model, and it never invents numbers, it leaves a slot for yours.
      </p>
      {out && (
        <ol className="mt-4 space-y-2" aria-live="polite">
          {out.variants.map((v, i) => (
            <li key={i} className={`rounded-lg p-3.5 text-[15px] leading-snug ${v === out.recommended ? "bg-paper text-ink" : "bg-white/[0.06] text-white/80"}`}>
              {v === out.recommended && <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">Suggested</span>}
              {v}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
