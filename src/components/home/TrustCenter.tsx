import { Link } from "@tanstack/react-router";
import { Building2, Database, Fingerprint, Plus, SlidersHorizontal } from "lucide-react";
import type { CSSProperties } from "react";

import { disclaimer, faqs, narrative, pillars } from "@/data/trust";

import { ButtonLink, Reveal, SITE, Tilt } from "./primitives";

const pillarIcons = [Fingerprint, SlidersHorizontal, Database, Building2];
const headline = "کسب‌وکار شما، متعلق به شماست.".split(" ");

export function TrustHero() {
  return (
    <section id="trust-hero" className="relative flex min-h-[88vh] items-center overflow-hidden pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-8">
        <div className="max-lg:pt-64">
          <span className="kicker fade-up">TRUST CENTER</span>
          <h1 className="mt-5 text-4xl font-black leading-[1.3] text-balance sm:text-6xl sm:leading-[1.25] lg:text-7xl lg:leading-[1.2]">
            {headline.map((word, i) => (
              <span key={i}>
                <span className="hero-word text-gradient" style={{ "--w": i } as CSSProperties}>
                  {word}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="fade-up mt-6 text-xl font-extrabold sm:text-2xl" style={{ "--d": "600ms" } as CSSProperties}>
            فناوری مشترک، به معنای کسب‌وکار مشترک نیست.
          </p>
          <p className="fade-up mt-5 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9" style={{ "--d": "780ms" } as CSSProperties}>
            ما به‌خوبی می‌دانیم که تصمیم برای انتخاب یک زیرساخت دیجیتال، تنها یک تصمیم فناورانه نیست. این تصمیم با آینده کسب‌وکار،
            سرمایه‌گذاری، اعتبار برند، اطلاعات مشتریان و استقلال سازمان شما ارتباط دارد.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Pillars() {
  return (
    <section aria-label="چهار استقلال" className="relative pb-24">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {pillars.map((p, i) => {
          const Icon = pillarIcons[i] ?? Fingerprint;
          return (
            <Reveal key={p.title} delay={i * 110} className="h-full">
              <Tilt className="pillar glass h-full rounded-3xl p-7" max={13}>
                <article className="preserve-3d">
                  <div className="flex items-start justify-between">
                    <span className="z-pop-3 grid size-14 place-items-center rounded-2xl bg-[image:var(--gradient-cobalt)] text-primary-foreground shadow-[var(--shadow-glow)]">
                      <Icon className="size-7" aria-hidden="true" />
                    </span>
                    <span className="z-pop-1 text-5xl font-black text-foreground/15" dir="ltr">0{i + 1}</span>
                  </div>
                  <h2 className="z-pop-2 mt-6 text-2xl font-black">{p.title}</h2>
                  <p className="z-pop-1 mt-3 text-sm leading-8 text-muted-foreground">{p.text}</p>
                </article>
              </Tilt>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

const worlds = [
  { label: "محیط مشتری ۱", index: "۱", tone: "var(--primary-glow)", turn: -20, shape: "rounded-full" },
  { label: "محیط مشتری ۲", index: "۲", tone: "var(--cream)", turn: 0, shape: "rounded-xl" },
  { label: "محیط مشتری ۳", index: "۳", tone: "oklch(0.78 0.12 190)", turn: 20, shape: "rounded-tl-[2rem] rounded-br-[2rem]" },
];
const worldParts = ["هویت", "مدیریت", "داده", "مسیر تجاری"];

export function IndependentWorlds() {
  return (
    <section className="relative py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <figure aria-labelledby="trust-worlds-title" className="glass grid-floor rounded-[2rem] p-6 shadow-[var(--shadow-deep)] sm:p-10">
          <Reveal>
            <header className="text-center">
              <span className="kicker">ONE TECHNOLOGY</span>
              <h2 id="trust-worlds-title" className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                یک فناوری، کسب‌وکارهای مستقل
              </h2>
              <p className="mx-auto mt-8 w-fit rounded-2xl bg-[image:var(--gradient-cobalt)] px-8 py-4 text-lg font-black text-primary-foreground shadow-[var(--shadow-glow)]">
                <strong>فناوری و لایسنس AppOn</strong>
              </p>
            </header>
          </Reveal>

          {/* dashed licence lines fan out from the shared technology to each environment */}
          <svg aria-hidden="true" viewBox="0 0 600 90" preserveAspectRatio="none" className="mx-auto hidden h-24 w-full max-w-4xl md:block">
            <path className="license-dash" d="M300 0 C300 50 100 30 100 90" />
            <path className="license-dash" d="M300 0 L300 90" />
            <path className="license-dash" d="M300 0 C300 50 500 30 500 90" />
          </svg>

          <ol className="worlds-stage mx-auto mt-8 grid max-w-4xl gap-6 md:mt-0 md:grid-cols-3" dir="rtl">
            {worlds.map((w, n) => (
              <li
                key={w.label}
                className="world-card rounded-3xl p-6"
                style={{ "--tone": w.tone, "--turn": w.turn, "--n": n } as CSSProperties}
              >
                <div className="preserve-3d">
                  <div className="flex items-center justify-between">
                    <span aria-hidden="true" className={`world-mark z-pop-3 block size-12 ${w.shape}`} />
                    <span aria-hidden="true" className="text-4xl font-black text-foreground/20">{w.index}</span>
                  </div>
                  <span className="z-pop-2 mt-5 block text-xl font-black">{w.label}</span>
                  <div aria-hidden="true" className="z-pop-1 mt-4 grid grid-cols-2 gap-2">
                    {worldParts.map((part) => (
                      <span key={part} className="rounded-lg border border-border bg-background/60 px-2 py-1.5 text-center text-xs text-muted-foreground">
                        {part}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <figcaption className="mx-auto mt-10 max-w-3xl text-center text-sm leading-8 text-muted-foreground">
            خطوط نقطه‌چین نشان‌دهنده منشأ مشترک فناوری و لایسنس هستند، نه اتصال داده‌های مشتریان. در مدل استقرار روی سرور مشتری، محیط
            اجرایی هر محصول مطابق معماری توافق‌شده راه‌اندازی می‌شود.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Narrative() {
  return (
    <section className="relative py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:px-8">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <span className="kicker">OUR TECHNOLOGY, YOUR PRODUCT</span>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">فناوری ما، محصول شما</h2>
          <div aria-hidden="true" className="cube-scene mt-12 hidden h-56 place-items-center lg:grid">
            <div className="cube">
              <div>هویت</div>
              <div>مدیریت</div>
              <div>اطلاعات</div>
              <div>تجارت</div>
              <div />
              <div />
            </div>
          </div>
        </Reveal>
        <div className="grid gap-6">
          {narrative.map((n, i) =>
            n.claim ? (
              <Reveal key={i}>
                <Tilt className="claim-card rounded-3xl p-7 sm:p-9" max={6}>
                  <p className="text-2xl font-black leading-[1.7] sm:text-3xl sm:leading-[1.7]">{n.text}</p>
                </Tilt>
              </Reveal>
            ) : (
              <Reveal key={i}>
                <p className="border-r-2 border-primary-glow/40 pr-5 text-base leading-9 text-muted-foreground sm:text-lg sm:leading-10">{n.text}</p>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export function TrustFaq() {
  return (
    <section aria-label="پرسش‌های متداول اعتماد" className="relative py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <Reveal className="mb-10 text-center">
          <span className="kicker">FAQ</span>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">پرسش‌های متداول</h2>
          <p className="mt-4 text-muted-foreground">پاسخ‌ها عمومی هستند و جزئیات حقوقی هر پروژه در قرارداد مشخص می‌شود.</p>
        </Reveal>
        <div className="grid gap-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={(i % 4) * 60}>
              <details className="faq-item glass rounded-2xl transition-all duration-300 open:border-primary-glow open:shadow-[var(--shadow-glow)] hover:border-primary-glow/60">
                <summary className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 p-5 font-bold leading-8">
                  <span className="text-sm text-primary-glow" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                  {f.q}
                  <Plus className="faq-plus size-5 shrink-0 text-primary-glow transition-transform duration-300" aria-hidden="true" />
                </summary>
                <p className="px-5 pb-6 leading-8 text-muted-foreground sm:pr-14">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="rounded-2xl border border-dashed border-border p-5 text-sm leading-8 text-muted-foreground">{disclaimer}</p>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            hash="collaboration"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-glow hover:text-background"
          >
            آغاز گفتگو درباره همکاری
          </Link>
          <ButtonLink href={`${SITE}/dialogue?context=trust`}>گفتگو درباره استقلال کسب‌وکار</ButtonLink>
          <Link
            to="/organizations"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-card/60 px-5 py-3 text-sm font-bold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-glow"
          >
            تجربه سازمانی
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
