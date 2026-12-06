"use client";

import { useEffect, useMemo, useState } from "react";
import ResumeRenderer, { TEMPLATES, type Template } from "@/components/resume-renderer";
import AtsScoreRing from "@/components/ats-score-ring";
import { calculateAtsScoreV2, mockRewriteBullet } from "@/lib/ai/mock";
import type { GeneratedResume, ResumeContent } from "@/lib/types";

/**
 * The demo workspace: edit a resume, score it, rewrite bullets and export it with no
 * account. Everything runs in the browser and is saved in localStorage, so it keeps
 * working when the database is unavailable. The resume is built from the visitor's own
 * words; nothing is invented.
 */
const KEY = "resumeai-demo-v1";

type Draft = {
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  summary: string;
  jobTitle: string;
  company: string;
  dates: string;
  bullets: string;
  skills: string;
  template: Template;
};

const SAMPLE_DRAFT: Draft = {
  name: "Alex Morgan",
  role: "Software Engineer",
  email: "alex@example.com",
  phone: "000 000 0000",
  location: "City, Country",
  linkedin: "",
  summary: "Software engineer building production web platforms. Turns loose requirements into reliable, well-tested systems.",
  jobTitle: "Software Engineer",
  company: "Example Co.",
  dates: "2021 to now",
  bullets: "Worked on moving the services to containers\nHelped make the API faster across five services\nWrote the tests the team relies on",
  skills: "TypeScript, React, Next.js, PostgreSQL, AWS",
  template: "modern",
};

const lines = (v: string) => v.split("\n").map((s) => s.trim()).filter(Boolean);
const list = (v: string) => v.split(",").map((s) => s.trim()).filter(Boolean);

function build(d: Draft): { content: ResumeContent; generated: GeneratedResume } {
  const bullets = lines(d.bullets);
  const skills = list(d.skills);
  const content: ResumeContent = {
    personal: { full_name: d.name, email: d.email, phone: d.phone, location: d.location, linkedin: d.linkedin, summary: d.summary },
    experiences: d.company || d.jobTitle ? [{ company: d.company, title: d.jobTitle, bullets }] : [],
    skills: { technical: skills },
  };
  const sections: GeneratedResume["sections"] = [];
  if (d.summary.trim()) sections.push({ title: "Summary", items: [{ body: d.summary.trim() }] });
  if (d.jobTitle || d.company || bullets.length)
    sections.push({ title: "Experience", items: [{ heading: d.jobTitle, subheading: d.company, meta: d.dates, bullets }] });
  if (skills.length) sections.push({ title: "Skills", items: [{ tags: skills }] });
  return { content, generated: { headline: d.role, sections } };
}

function asText(d: Draft): string {
  const contact = [d.email, d.phone, d.location, d.linkedin].filter(Boolean).join(" | ");
  return [
    d.name, d.role, contact, "",
    "SUMMARY", d.summary, "",
    "EXPERIENCE", [d.jobTitle, d.company, d.dates].filter(Boolean).join(", "), ...lines(d.bullets).map((b) => `- ${b}`), "",
    "SKILLS", list(d.skills).join(", "),
  ].join("\n");
}

export default function DemoWorkspace() {
  const [d, setD] = useState<Draft>(SAMPLE_DRAFT);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState<number | null>(null);
  const [suggestion, setSuggestion] = useState<{ index: number; text: string } | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setD({ ...SAMPLE_DRAFT, ...JSON.parse(saved) });
    } catch {
      /* private mode or a damaged value: keep the sample */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(d));
    } catch {
      /* storage full or blocked: the page still works for this visit */
    }
  }, [d, loaded]);

  const { content, generated } = useMemo(() => build(d), [d]);
  const ats = useMemo(() => calculateAtsScoreV2(content, generated, d.role), [content, generated, d.role]);
  const bullets = lines(d.bullets);

  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSuggestion(null);
    setD((v) => ({ ...v, [k]: e.target.value }));
  };

  async function rewrite(index: number) {
    setBusy(index);
    try {
      const out = await mockRewriteBullet(bullets[index], "intermediate", { targetRole: d.role, placeholderMetrics: true });
      setSuggestion({ index, text: out.recommended });
    } finally {
      setBusy(null);
    }
  }

  function accept() {
    if (!suggestion) return;
    const next = bullets.slice();
    next[suggestion.index] = suggestion.text;
    setD((v) => ({ ...v, bullets: next.join("\n") }));
    setSuggestion(null);
  }

  function download() {
    const url = URL.createObjectURL(new Blob([asText(d)], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "resume.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  const field = (label: string, k: keyof Draft, rows?: number) => (
    <label className="block">
      <span className="mb-1 block text-[13px] font-semibold text-ink-700">{label}</span>
      {rows ? (
        <textarea className="input text-ink" rows={rows} value={d[k]} onChange={set(k)} />
      ) : (
        <input className="input text-ink" value={d[k]} onChange={set(k)} />
      )}
    </label>
  );

  const tone = ats.score >= 80 ? "text-brand" : ats.score >= 60 ? "text-gold-700" : "text-rust";
  const verdict = ats.score >= 80 ? "Strong" : ats.score >= 60 ? "Good, a few fixes left" : "Needs work";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="print:hidden">
        <a href="/" className="text-sm font-medium text-brand hover:underline">Back to the home page</a>
        <h1 className="mt-3 font-display text-5xl leading-[1.02] sm:text-6xl">Demo workspace</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink-700">
          No account needed. Edit the sample resume and watch the score change. Your edits stay in this browser. Rewrites come from a built-in mock engine, not a live AI model.
        </p>
        <ol className="mt-6 flex flex-wrap gap-2 text-sm font-semibold" aria-label="Steps">
          {["Edit", "Score", "Export"].map((t, i) => (
            <li key={t} className="flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-ink-700">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-800 text-[11px] text-white">{i + 1}</span>{t}
            </li>
          ))}
        </ol>
      </div>

      {/* Phones: the score stays pinned while you edit */}
      <div className="sticky top-0 z-20 -mx-4 mt-6 flex items-center justify-between gap-3 border-b border-line bg-paper/95 px-4 py-2 backdrop-blur lg:hidden print:hidden" aria-live="polite">
        <span className="text-sm font-semibold text-ink-700">ATS score</span>
        <span className="flex items-baseline gap-2"><span className={`font-display text-2xl font-semibold tabular-nums ${tone}`}>{ats.score}</span><span className="text-xs text-ink-500">/ 100, {verdict}</span></span>
      </div>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10 print:mt-0 print:block">
        <div className="space-y-4 rounded-2xl border border-line bg-white p-5 shadow-paper sm:p-6 print:hidden">
          <h2 className="font-display text-2xl font-medium"><span className="mr-2 text-brand">1</span>Edit your resume</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {field("Full name", "name")}
            {field("Target role", "role")}
            {field("Email", "email")}
            {field("Phone", "phone")}
            {field("Location", "location")}
            {field("LinkedIn URL", "linkedin")}
          </div>
          {field("Summary", "summary", 3)}
          <div className="grid gap-3 sm:grid-cols-3">
            {field("Job title", "jobTitle")}
            {field("Company", "company")}
            {field("Dates", "dates")}
          </div>
          {field("Experience bullets, one per line", "bullets", 5)}
          {bullets.length > 0 && (
            <ul className="space-y-2">
              {bullets.map((b, i) => (
                <li key={`${i}-${b}`} className="rounded-lg border border-line bg-paper-50 p-3 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <span className="min-w-0 break-words">{b}</span>
                    <button type="button" onClick={() => rewrite(i)} disabled={busy !== null} className="shrink-0 font-semibold text-brand hover:underline disabled:opacity-50">
                      {busy === i ? "Rewriting..." : "Rewrite"}
                    </button>
                  </div>
                  {suggestion?.index === i && (
                    <div className="mt-2 rounded-md bg-brand-50 p-2.5" aria-live="polite">
                      <p className="break-words">{suggestion.text}</p>
                      <button type="button" onClick={accept} className="mt-1.5 font-semibold text-brand hover:underline">Use this wording</button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
          {field("Skills, separated by commas", "skills", 2)}
          <button type="button" onClick={() => { setD(SAMPLE_DRAFT); setSuggestion(null); }} className="text-sm text-ink-600 underline underline-offset-4">
            Reset to the sample
          </button>
        </div>

        <div className="min-w-0 space-y-4">
          <div className="space-y-3 lg:sticky lg:top-4 lg:z-10 print:hidden">
            <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 shadow-lift sm:flex-row sm:items-start">
              <AtsScoreRing key={ats.score} score={ats.score} size={104} delay={0} />
              <div className="min-w-0">
                <h2 className="font-display text-2xl font-medium"><span className="mr-2 text-brand">2</span>Your score: <span className={tone}>{verdict}</span></h2>
                <ul className="mt-2 space-y-1.5 text-sm text-ink-700">
                  {ats.tips.length === 0 && <li>No fixes suggested.</li>}
                  {ats.tips.slice(0, 3).map((t) => (
                    <li key={t.text}>{t.fix || t.text}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-white p-3">
              <span className="px-1 text-sm font-semibold"><span className="mr-1.5 text-brand">3</span>Export</span>
              {TEMPLATES.map((t) => (
                <button key={t.id} type="button" aria-pressed={d.template === t.id} onClick={() => setD((v) => ({ ...v, template: t.id }))}
                  className={`rounded-lg border px-3 py-1.5 text-sm ${d.template === t.id ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-700"}`}>
                  {t.name}
                </button>
              ))}
              <span className="flex-1" />
              <button type="button" onClick={() => window.print()} className="btn-primary">Save as PDF</button>
              <button type="button" onClick={download} className="rounded-lg border border-ink px-3 py-2 text-sm font-semibold">Download text</button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-line bg-white shadow-sm print:overflow-visible print:border-0 print:shadow-none">
            <ResumeRenderer
              generated={generated}
              fullName={d.name}
              targetRole={d.role}
              template={d.template}
              contact={{ email: d.email, phone: d.phone, location: d.location, linkedin: d.linkedin }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
