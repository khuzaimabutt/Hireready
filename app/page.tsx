import Link from "next/link";
import Logo from "@/components/logo";
import AtsScoreRing from "@/components/ats-score-ring";
import BulletDemo from "@/components/bullet-demo";
import HeroCard from "@/components/hero-card";
import Reveal from "@/components/reveal";
import { SAMPLE, SAMPLE_BEFORE, scoreLabel } from "@/lib/sample";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Outcomes />
        <SampleReport />
        <Stages />
        <RewriteDemo />
        <HowItWorks />
        <Features />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

/* ---------------------------------------------------------------- Nav */

function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-ink-600 md:flex">
          <a href="#how" className="transition hover:text-ink">How it works</a>
          <a href="#features" className="transition hover:text-ink">Features</a>
          <a href="#pricing" className="transition hover:text-ink">Pricing</a>
          <a href="#faq" className="transition hover:text-ink">FAQ</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login" className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-ink-700 transition hover:text-ink sm:inline-flex">Sign in</Link>
          <Link href="/signup" className="btn-primary !px-4 !py-2">Start free</Link>
        </div>
      </div>
    </header>
  );
}

/* --------------------------------------------------------------- Hero */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="paper-grain absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-24 pt-12 sm:px-6 md:pt-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:pb-32">
        <div className="fade-in">
          <span className="chip">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            Resume builder for every career stage
          </span>
          <h1 className="mt-6 font-display text-[48px] font-medium leading-[0.98] tracking-tight sm:text-7xl lg:text-[80px]">
            Your experience,
            <br />
            written the way <em className="font-normal italic text-brand">recruiters read.</em>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-700 md:text-xl">
            Fill in a guided form, pick your level, and get a clean, ATS-friendly resume with a score and specific fixes. Edit every line, then export to PDF, DOCX or plain text.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/signup" className="btn-primary !px-6 !py-3 text-[15px]">
              Build my resume
              <Arrow />
            </Link>
            <Link href="/demo" className="btn-ghost !px-6 !py-3 text-[15px]">Free first step: try it, no account</Link>
          </div>
          <p className="mt-5 text-sm text-ink-500">Free plan includes one resume. No card needed.</p>
          <p className="mt-4 flex max-w-lg items-start gap-2 rounded-lg border border-line bg-white/70 px-3.5 py-2.5 text-[13px] leading-snug text-ink-600">
            <span className="mt-0.5 shrink-0 rounded bg-ink px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Demo</span>
            Portfolio demo. Resume wording comes from a built-in mock engine and checkout is simulated, so no real AI model or payment is used.
          </p>
        </div>

        <HeroCard before={SAMPLE_BEFORE.score} after={SAMPLE.score} beforeLabel={scoreLabel(SAMPLE_BEFORE.score)} afterLabel={scoreLabel(SAMPLE.score)} />
      </div>
    </section>
  );
}

/* ----------------------------------------------------- Outcome tiles */

function Outcomes() {
  // Every figure here is a fact about the product itself, not a customer result.
  const tiles = [
    ["100", "point ATS score with a ranked fix list"],
    ["3", "career levels that change the layout and wording"],
    ["1", "click to rewrite a bullet, you keep the final say"],
    ["3", "export formats: PDF, DOCX and plain text"],
  ];
  return (
    <section aria-label="What the product does in numbers" className="relative z-10 -mt-12 px-3 sm:px-6 md:-mt-16">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-brand-800 px-5 py-10 text-white shadow-sheet md:rounded-[56px] md:px-12 md:py-14">
        <div className="swipe md:grid-cols-4 md:gap-8">
          {tiles.map(([n, t], i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="h-full rounded-2xl border border-white/15 bg-white/[0.06] p-5 md:border-0 md:border-l md:rounded-none md:bg-transparent md:pl-6 md:pr-2 md:py-1">
                <div className="font-display text-[64px] font-medium leading-none md:text-[84px]">{n}</div>
                <p className="mt-3 max-w-[220px] text-[15px] leading-snug text-white/85">{t}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------ Sample score report */

function SampleReport() {
  const tips = SAMPLE.tips;
  const tone = { critical: "bg-rust", warning: "bg-gold", suggestion: "bg-brand" } as const;
  return (
    <section aria-label="Sample score report" className="mt-12 bg-white md:mt-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:py-24 md:gap-16">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">What you get</div>
          <h2 className="mt-3 font-display text-[34px] font-medium leading-[1.05] sm:text-4xl md:text-6xl">A score, and the fixes that move it.</h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-600">
            Every resume is scored out of 100 with a short list of fixes, most important first. The report on the right is a sample on a made-up resume, scored by the same demo engine the app uses.
          </p>
        </div>
        <Reveal className="rounded-2xl border border-line bg-paper p-6 shadow-sheet sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Sample report</span>
            <span className="text-xs text-ink-500">Made-up resume, not a real person</span>
          </div>
          <div className="mt-6 flex items-center gap-6">
            <AtsScoreRing score={SAMPLE.score} size={120} stroke={10} delay={150} onView />
            <div>
              <div className="font-display text-2xl font-medium">{scoreLabel(SAMPLE.score)}</div>
              <div className="mt-1 text-sm text-ink-600">ATS score out of 100</div>
            </div>
          </div>
          <h3 className="mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">Top fixes</h3>
          <ul className="mt-3 space-y-2.5">
            {tips.map((t) => (
              <li key={t.text} className="flex gap-3 rounded-lg border border-line bg-white p-3.5 text-[14px]">
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${tone[t.severity]}`} aria-hidden="true" />
                <span><span className="font-semibold text-ink">{t.text}</span>{t.fix && <span className="block text-ink-600">{t.fix}</span>}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Stages */

function Stages() {
  const stages = [
    {
      n: "01", title: "Fresh graduate", href: "/signup?type=fresher", cta: "Start as fresher",
      desc: "Little or no work history? Projects, education and skills move to the top and do the talking.",
      bullets: ["Projects-first layout", "Skills highlighted", "Entry-level language"],
    },
    {
      n: "02", title: "Working professional", href: "/signup?type=intermediate", cta: "Start as intermediate",
      desc: "One to five years in. Experience leads, rewritten with action verbs and measurable results.",
      bullets: ["Experience-first layout", "Achievement rewriting", "Clear progression"],
    },
    {
      n: "03", title: "Senior and executive", href: "/signup?type=professional", cta: "Start as professional",
      desc: "Five years or more of leadership. An executive summary that leads with impact, not duties.",
      bullets: ["Executive summary", "Metrics and scope", "Leadership focus"],
    },
  ];
  const order: Record<string, string[]> = {
    "01": ["Summary", "Projects", "Education", "Skills"],
    "02": ["Summary", "Experience", "Skills", "Education"],
    "03": ["Executive summary", "Impact", "Experience", "Skills"],
  };
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-32">
      <SectionHeader eyebrow="Who it is for" title="Tuned to where you are in your career" body="Choose a level at sign-up. The form, the section order and the wording all adapt to it. Hover or tap a card to see the section order." />
      <div className="swipe mt-12 md:mt-14 md:grid-cols-3 md:gap-6">
        {stages.map((s) => (
          <Reveal key={s.n} className="h-full">
            <div className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-sheet md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-display text-sm italic text-brand">{s.n}</div>
                  <h3 className="mt-2 font-display text-2xl font-medium md:text-[28px]">{s.title}</h3>
                </div>
                <div className="w-[88px] shrink-0 rounded-md border border-line bg-paper-50 p-2 transition duration-300 group-hover:-rotate-2 group-hover:scale-110 group-focus-within:scale-110" aria-hidden="true">
                  {order[s.n].map((o, i) => (
                    <div key={o} className={`mb-1 h-1.5 rounded-full last:mb-0 ${i === 0 ? "bg-brand" : "bg-ink-300"}`} style={{ width: `${92 - i * 14}%` }} />
                  ))}
                </div>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-600">{s.desc}</p>
              <div className="mt-5 flex flex-wrap gap-1.5 text-[11px] text-ink-600" aria-label="Section order">
                {order[s.n].map((o, i) => <span key={o} className="rounded-full border border-line px-2 py-0.5">{i + 1}. {o}</span>)}
              </div>
              <ul className="mt-5 space-y-2 text-sm text-ink-700">
                {s.bullets.map((b) => <li key={b} className="flex items-center gap-2.5"><Tick />{b}</li>)}
              </ul>
              <Link href={s.href} className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-semibold text-ink underline decoration-line decoration-2 underline-offset-4 transition group-hover:decoration-brand">
                {s.cta} <Arrow />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------- Rewrite demo */

function RewriteDemo() {
  return (
    <section className="rounded-t-[36px] bg-ink text-white md:rounded-t-[88px]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-100">The rewrite</div>
            <h2 className="mt-4 font-display text-[34px] font-medium leading-[1.05] sm:text-4xl md:text-6xl">From a vague line to one that earns the interview.</h2>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-white/80">
              Every bullet can be rewritten in one click: a strong verb up front, scope and result made explicit. You keep the final say on every word.
            </p>
            <p className="mt-6 text-xs text-white/75">Try it on the right, no account needed. Add your own real numbers where marked.</p>
          </div>
          <BulletDemo />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- How it works */

function HowItWorks() {
  const steps = [
    { t: "Choose your level", b: "Fresher, intermediate or professional. It sets the layout and the tone." },
    { t: "Fill a guided form", b: "Step by step: personal details, experience, education, skills. Drafts save as you go." },
    { t: "Generate and refine", b: "Get a formatted resume with an ATS score, fix what the tips flag, then export." },
  ];
  return (
    <section id="how" className="scroll-mt-20 bg-brand-100 py-12 md:py-32 md:rounded-b-[88px] rounded-b-[36px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="How it works" title="Three steps, about ten minutes" body="One short path from a blank page to a file you can send." />
        <ol className="swipe mt-12 md:mt-16 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => (
            <li key={s.t} className="relative">
              <Reveal delay={i * 90} className="h-full">
                <div className="relative h-full rounded-2xl border border-brand-800/15 bg-white p-7 shadow-paper transition duration-300 hover:-translate-y-1.5 hover:shadow-sheet md:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-800 font-display text-lg font-medium text-white">{i + 1}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-800">Step {i + 1} of 3</span>
                  </div>
                  <h3 className="mt-6 font-display text-[28px] font-medium leading-tight">{s.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-700">{s.b}</p>
                  {i < 2 && <span className="absolute -right-5 top-1/2 hidden h-px w-4 bg-brand-800/40 md:block" aria-hidden="true" />}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/demo" className="btn-primary !px-6 !py-3 text-[15px]">Try step 3 now, no account <Arrow /></Link>
          <span className="text-sm text-ink-700">The demo workspace skips straight to editing and scoring.</span>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- Features */

function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-32">
        <SectionHeader eyebrow="Features" title="Everything a serious application needs" />
        <div className="swipe mt-12 md:mt-14 md:grid-cols-3 md:gap-5">
          <Feature className="md:col-span-2 md:row-span-2" icon={<IconTarget />} title="ATS score and fix list"
            body="A 0 to 100 score that checks contact details, section structure, quantified bullets and keywords, with each tip labelled by severity so you know what to fix first.">
            <div className="mt-8 grid gap-2 lg:grid-cols-3" aria-hidden="true">
              {[["Critical", "Add a phone number", "bg-red-50 text-red-800 border-red-100"], ["Important", "Quantify 3 bullets", "bg-gold-50 text-gold-700 border-gold-50"], ["Nice to have", "Add a GitHub link", "bg-brand-50 text-brand-800 border-brand-100"]].map(([lvl, tip, cls]) => (
                <div key={lvl} className={`rounded-lg border p-3 text-xs ${cls}`}>
                  <div className="font-semibold">{lvl}</div>
                  <div className="mt-0.5 opacity-90">{tip}</div>
                </div>
              ))}
            </div>
          </Feature>
          <Feature icon={<IconSpark />} title="Bullet rewriter" body="One-click rewrites with action verbs and measurable results." />
          <Feature icon={<IconMatch />} title="Job match" body="Paste a job post to see which keywords your resume is missing." />
          <Feature icon={<IconLetter />} title="Cover letters" body="A first draft from your resume, in the tone you choose." />
          <Feature icon={<IconFile />} title="PDF, DOCX, TXT" body="Print-ready PDF, editable Word file, and plain text for strict portals." />
          <Feature icon={<IconLock />} title="Private by default" body="Stored behind row-level security. Export or delete your account any time." />
        </div>
      </div>
    </section>
  );
}

function Feature({ icon, title, body, className = "", children }: { icon: React.ReactNode; title: string; body: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`rounded-2xl border border-line bg-paper-50 p-7 transition duration-300 hover:-translate-y-1.5 hover:border-ink-300 hover:bg-white hover:shadow-sheet ${className}`}>
      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-brand">{icon}</div>
      <h3 className="mt-5 font-display text-xl font-medium">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{body}</p>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------ Pricing */

function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-32">
      <SectionHeader eyebrow="Pricing" title="Pay once, or monthly if you are actively applying" body="Start free. Upgrade only when you need more resumes or features." />
      <div className="swipe mt-12 md:mt-14 md:grid-cols-2 md:gap-5 lg:grid-cols-4">
        <PricingCard plan="Free" price="$0" note="forever" features={["1 resume", "Basic template", "PDF export"]} cta="Start free" />
        <PricingCard plan="Fresher Pack" price="$5" note="one-time" features={["3 resumes", "All templates", "Cover letters"]} badge="For students" cta="Choose Fresher" />
        <PricingCard plan="Pro Monthly" price="$12" note="per month" features={["Unlimited resumes", "Job matcher", "Priority AI", "All formats"]} badge="Most popular" highlight cta="Go Pro" />
        <PricingCard plan="Professional" price="$25" note="one-time" features={["5 executive resumes", "Priority AI", "All templates"]} cta="Choose Professional" />
      </div>
      <p className="mt-8 text-center text-sm text-ink-500">All plans include ATS-friendly output.</p>
    </section>
  );
}

function PricingCard({ plan, price, note, features, badge, highlight, cta }: {
  plan: string; price: string; note: string; features: string[]; badge?: string; highlight?: boolean; cta: string;
}) {
  return (
    <div className={`relative flex flex-col rounded-2xl p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-sheet ${highlight ? "bg-ink text-white shadow-sheet" : "border border-line bg-white"}`}>
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">{plan}</h3>
        {badge && (
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${highlight ? "bg-brand-100 text-brand-800" : "bg-gold-50 text-gold-700"}`}>{badge}</span>
        )}
      </div>
      <div className="mt-5 flex items-baseline gap-1.5">
        <span className="font-display text-5xl font-medium">{price}</span>
        <span className={`text-sm ${highlight ? "text-white/70" : "text-ink-500"}`}>{note}</span>
      </div>
      <ul className={`mt-6 flex-1 space-y-2.5 border-t pt-6 text-sm ${highlight ? "border-white/15 text-white/85" : "border-line text-ink-700"}`}>
        {features.map((f) => <li key={f} className="flex items-center gap-2.5"><Tick light={highlight} />{f}</li>)}
      </ul>
      <Link href="/signup" className={`mt-8 w-full ${highlight ? "btn-accent" : "btn-ghost"}`}>{cta}</Link>
    </div>
  );
}

/* ---------------------------------------------------------------- FAQ */

function Faq() {
  const items = [
    ["Is my data private?", "Resumes are stored in Supabase behind row-level security, so each account can only read its own rows. You can export everything or delete your account from Settings."],
    ["Will my resume pass applicant tracking systems?", "The output uses a clean single-column structure, standard section headings and real text (not images), which is what ATS parsers handle best. The built-in score flags what to fix, but no tool can guarantee how a specific employer's system behaves."],
    ["Can I edit what gets generated?", "Yes. You can edit every field, regenerate the resume, or rewrite single bullets."],
    ["How many resumes can I create?", "One on the free plan. Paid plans give 3, 5 or unlimited. Any resume can be duplicated and tailored to a different role."],
    ["Which formats can I download?", "PDF for applying, DOCX if you want to keep editing in Word, and plain TXT for portals that reject formatted files."],
      ];
  return (
    <section id="faq" className="scroll-mt-20 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:py-32 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <div className="eyebrow">FAQ</div>
          <h2 className="mt-4 font-display text-[34px] font-medium leading-[1.05] sm:text-4xl md:text-6xl">Questions, answered plainly.</h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {items.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-semibold">
                <span>{q}</span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-ink-600 transition group-open:rotate-45" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                </span>
              </summary>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- Final CTA */

function FinalCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-24">
      <div className="relative overflow-hidden rounded-[28px] bg-brand-800 px-6 py-12 text-center text-white sm:px-12 md:py-20">
        <div className="rule-lines absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl font-display text-5xl font-medium leading-[1.02] md:text-7xl">Start with one good resume.</h2>
          <p className="mx-auto mt-4 max-w-md text-white/80">The free plan is enough to build, score and export your first one.</p>
          <Link href="/signup" className="mt-9 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-[15px] font-semibold text-ink shadow-lift transition hover:bg-paper">
            Build my resume <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Footer */

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-3 text-sm text-ink-500">A resume builder for every career stage.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-600">
          <a href="#how" className="hover:text-ink">How it works</a>
          <a href="#features" className="hover:text-ink">Features</a>
          <a href="#pricing" className="hover:text-ink">Pricing</a>
          <a href="#faq" className="hover:text-ink">FAQ</a>
          <Link href="/login" className="hover:text-ink">Sign in</Link>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-5 text-xs text-ink-500 sm:px-6">
          &copy; {new Date().getFullYear()} ResumeAI Pro. Portfolio demo: resume content is generated by a built-in mock engine and checkout is simulated, so no real payments are taken.
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------- Shared */

function SectionHeader({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="max-w-3xl">
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="mt-4 font-display text-[34px] font-medium leading-[1.05] sm:text-4xl md:text-6xl">{title}</h2>
      {body && <p className="mt-4 text-[17px] leading-relaxed text-ink-700">{body}</p>}
    </div>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.5 11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function Tick({ muted, light }: { muted?: boolean; light?: boolean }) {
  const color = muted ? "#C58A1E" : light ? "#CFE6E0" : "#0F6E5E";
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" className="shrink-0" aria-hidden="true">
      {muted ? <circle cx="7" cy="7" r="5" fill="none" stroke={color} strokeWidth="1.6" /> : <path d="M2.5 7.3 5.5 10l6-6.5" stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

const ic = { width: 20, height: 20, viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
function IconTarget() { return <svg {...ic}><circle cx="10" cy="10" r="7" /><circle cx="10" cy="10" r="3.5" /><circle cx="10" cy="10" r="0.6" fill="currentColor" /></svg>; }
function IconSpark() { return <svg {...ic}><path d="M10 2.5v4M10 13.5v4M2.5 10h4M13.5 10h4M5 5l2 2M13 13l2 2M15 5l-2 2M7 13l-2 2" /></svg>; }
function IconMatch() { return <svg {...ic}><rect x="2.5" y="4" width="8" height="12" rx="1.5" /><rect x="9.5" y="4" width="8" height="12" rx="1.5" /></svg>; }
function IconLetter() { return <svg {...ic}><rect x="2.5" y="4.5" width="15" height="11" rx="1.5" /><path d="m3 5.5 7 5.5 7-5.5" /></svg>; }
function IconFile() { return <svg {...ic}><path d="M5 2.5h6.5L15 6v11a.5.5 0 0 1-.5.5h-9.5A.5.5 0 0 1 4.5 17V3a.5.5 0 0 1 .5-.5Z" /><path d="M11 2.5V6.5h4M7.5 11h5M7.5 14h5" /></svg>; }
function IconLock() { return <svg {...ic}><rect x="4" y="9" width="12" height="8.5" rx="1.5" /><path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9" /></svg>; }
