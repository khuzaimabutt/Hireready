import { calculateAtsScoreV2 } from "@/lib/ai/mock";
import type { GeneratedResume, ResumeContent } from "@/lib/types";

// One sample resume, scored by the same engine the app uses. The hero card and the
// sample report both read from here, so the number is never typed in by hand.
const content: ResumeContent = {
  personal: { full_name: "Alex Morgan", email: "alex@example.com", phone: "000 000 0000", summary: "Engineer building production web platforms." },
  skills: { technical: ["TypeScript", "React", "Next.js", "PostgreSQL", "AWS"] },
};

const generated: GeneratedResume = {
  headline: "Software Engineer",
  sections: [
    { title: "Summary", items: [{ body: "Software engineer building production web platforms." }] },
    {
      title: "Experience",
      items: [{
        heading: "Software Engineer, Example Co.",
        bullets: ["Led the move to containers, raising uptime to 99.9%.", "Cut API latency 42% across five services."],
      }],
    },
    { title: "Skills", items: [{ tags: ["TypeScript", "React", "Next.js", "PostgreSQL", "AWS"] }] },
  ],
};

export const SAMPLE = calculateAtsScoreV2(content, generated, "Software Engineer");

export function scoreLabel(score: number): string {
  return score >= 80 ? "Strong" : score >= 60 ? "Good, a few fixes left" : "Needs work";
}

// The same resume before the rewrite: vague bullets, no numbers. Scored by the same engine,
// so the before and after scores on the landing page are real engine output.
const contentBefore: ResumeContent = {
  personal: { full_name: "Alex Morgan", email: "alex@example.com", phone: "000 000 0000", summary: "Engineer building production web platforms." },
  skills: { technical: ["TypeScript", "React", "Next.js", "PostgreSQL", "AWS"] },
};

const generatedBefore: GeneratedResume = {
  headline: "Software Engineer",
  sections: [
    { title: "Summary", items: [{ body: "Software engineer building production web platforms." }] },
    {
      title: "Experience",
      items: [{
        heading: "Software Engineer, Example Co.",
        bullets: ["Worked on moving the services to containers", "Helped make the API faster"],
      }],
    },
    { title: "Skills", items: [{ tags: ["TypeScript", "React", "Next.js", "PostgreSQL", "AWS"] }] },
  ],
};

export const SAMPLE_BEFORE = calculateAtsScoreV2(contentBefore, generatedBefore, "Software Engineer");
