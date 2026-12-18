import {
  BookOpen,
  Boxes,
  CalendarClock,
  ChartColumn,
  Database,
  Fingerprint,
  Globe,
  GraduationCap,
  LayoutDashboard,
  MessagesSquare,
  Smartphone,
  Sparkles,
  Trophy,
  Wallet,
  Workflow,
} from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";

import { capabilityFocus, capabilityGroups, statusLegend } from "@/data/technology";
import { cn } from "@/lib/utils";

import { IsoStack, ServiceOrbit, services } from "./Platform";
import { ButtonLink, Reveal, SITE, TextLink, Tilt } from "./primitives";

const headline = "AppOn و Apptopus؛ دو نقش متمایز".split(" ");

export function TechHero() {
  return (
    <section id="tech-hero" className="relative flex min-h-[80vh] items-center overflow-hidden pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-8">
        <div className="max-lg:pt-64">
          <span className="kicker fade-up">TECHNOLOGY &amp; SOLUTIONS</span>
          <h1 className="mt-5 text-4xl font-black leading-[1.3] text-balance sm:text-6xl sm:leading-[1.25] lg:text-7xl lg:leading-[1.2]">
            {headline.map((word, i) => (
              <span key={i}>
                <span className="hero-word text-gradient" style={{ "--w": i } as CSSProperties}>
                  {word}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="fade-up mt-6 max-w-xl text-lg leading-9 text-muted-foreground sm:text-xl sm:leading-10" style={{ "--d": "650ms" } as CSSProperties}>
            AppOn معماری فناوری را بیان می‌کند. Apptopus راه‌حل‌های کسب‌وکاری قابل‌تشخیص را می‌سازد.
          </p>
          <div className="fade-up mt-9 flex flex-wrap gap-3" style={{ "--d": "820ms" } as CSSProperties}>
            <a href="#appon" className="press-3d rounded-xl border border-border bg-card/70 px-5 py-3 text-sm font-bold" dir="ltr">
              01 · AppOn
            </a>
            <a href="#apptopus" className="press-3d rounded-xl border border-border bg-card/70 px-5 py-3 text-sm font-bold" dir="ltr">
              02 · Apptopus
            </a>
            <a href="#technology-universe" className="press-3d rounded-xl border border-border bg-card/70 px-5 py-3 text-sm font-bold">
              توانمندی‌های AppOn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const apponText = [
  "AppOn تنها یک اپلیکیشن‌ساز نیست؛ زیرساختی برای ترکیب قابلیت‌های بنیادی جهان دیجیتال و تبدیل آن‌ها به محصولات قابل استفاده است.",
  "هر محصول دیجیتال، صرف‌نظر از حوزه فعالیت خود، به مجموعه‌ای از قابلیت‌ها نیاز دارد: شناخت کاربران، مدیریت اطلاعات، برقراری ارتباط، تعریف فرآیندها، ارائه محتوا، مدیریت تعاملات، انجام تراکنش‌ها و تحلیل رفتار.",
  "ما این قابلیت‌ها را به‌صورت مجموعه‌ای از امکانات و ماژول‌های قابل ترکیب توسعه داده‌ایم تا برای خلق هر محصول، نیازی به بازآفرینی تمام فناوری‌های پایه نباشد.",
  "AppOn بستری است که دانش و تجربه حاصل از ساخت محصولات پیشین را به ظرفیت آفرینش محصولات آینده تبدیل می‌کند.",
  "در این معماری، ارزش هر قابلیت تنها به عملکرد مستقل آن محدود نیست؛ بخش بزرگی از قدرت آن در امکان ترکیب با سایر قابلیت‌ها نهفته است.",
];

export function Roles() {
  return (
    <section aria-label="AppOn و Apptopus" className="relative pb-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:px-8">
        <Reveal>
          <article id="appon" className="role-card scroll-mt-24 rounded-[2rem] p-6 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <div>
                <span aria-hidden="true" className="role-num block">01</span>
                <h2 className="mt-4 text-5xl font-black sm:text-6xl" dir="ltr">AppOn</h2>
                <p className="mt-4 text-2xl font-extrabold text-primary-glow">
                  <strong>فناوری ساختن را ساخته‌ایم.</strong>
                </p>
                <div className="mt-6 grid gap-4">
                  {apponText.map((text) => (
                    <p key={text} className="leading-9 text-muted-foreground">{text}</p>
                  ))}
                </div>
                <p className="claim-card mt-8 rounded-2xl p-5 text-xl font-black leading-9">
                  AppOn — یک زیرساخت، برای آفرینش محصولاتی بی‌شمار.
                </p>
              </div>
              <div className="lg:sticky lg:top-28 lg:self-start">
                <Tilt className="glass grid-floor rounded-3xl p-6" max={10}>
                  <div className="preserve-3d">
                    <IsoStack className="z-pop-3 my-8" />
                    <p className="z-pop-1 text-xs leading-6 text-muted-foreground">
                      AppOn — نمای مفهومی ترکیب قابلیت‌های فناوری؛ تصویر مفهومی است و نمای واقعی پنل نیست.
                    </p>
                  </div>
                </Tilt>
                <ButtonLink href="https://appon.dnacomm.ir/" external className="mt-6">
                  ورود به پنل AppOn ↗
                </ButtonLink>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal>
          <article id="apptopus" className="role-card scroll-mt-24 rounded-[2rem] p-6 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div className="max-lg:order-2">
                <Tilt className="glass grid-floor rounded-3xl p-6" max={10}>
                  <div className="preserve-3d">
                    <ServiceOrbit className="z-pop-3 my-4" />
                    <p className="z-pop-1 text-xs leading-6 text-muted-foreground">
                      Apptopus — ترکیب مفهومی خدمات؛ تصویر مفهومی است و نمای واقعی محصول نیست.
                    </p>
                  </div>
                </Tilt>
              </div>
              <div>
                <span aria-hidden="true" className="role-num block">02</span>
                <h2 className="mt-4 text-5xl font-black sm:text-6xl" dir="ltr">Apptopus</h2>
                <p className="mt-4 text-2xl font-extrabold leading-10 text-primary-glow">
                  <strong>شما مسئله را مطرح کنید؛ ما جهان دیجیتال آن را می‌سازیم.</strong>
                </p>
                <p className="mt-6 leading-9 text-muted-foreground">
                  Apptopus کارخانه آفرینش راهکارهای دیجیتال DNAcomm است. شما برای داشتن یک محصول دیجیتال، الزاماً نیازی ندارید زبان
                  برنامه‌نویسی، معماری نرم‌افزار یا جزئیات فناوری‌های موردنیاز آن را بشناسید. کافی است بدانید چه مسئله‌ای دارید، چه خدمتی
                  می‌خواهید ارائه دهید و چه تجربه‌ای برای مخاطبان خود در نظر گرفته‌اید.
                </p>
                <ul aria-hidden="true" className="mt-6 flex flex-wrap gap-2">
                  {services.map((s) => (
                    <li key={s} className="rounded-full border border-border bg-background/50 px-3 py-1 text-sm">{s}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <ButtonLink href={`${SITE}/solutions`}>کارخانه ترکیب خدمات</ButtonLink>
                  <ButtonLink href="https://apptopus.net/" external variant="ghost">
                    apptopus.net ↗
                  </ButtonLink>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

const outputs = [
  { label: "APK", Icon: Smartphone },
  { label: "PWA", Icon: Globe },
  { label: "محیط مدیریت", Icon: LayoutDashboard },
];

export function Delivery() {
  return (
    <section aria-labelledby="delivery-title" className="relative pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="glass grid items-center gap-8 rounded-[2rem] p-6 shadow-[var(--shadow-deep)] sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <h2 id="delivery-title" className="text-3xl font-extrabold sm:text-4xl">تحویل محصول</h2>
              <p className="mt-4 max-w-xl text-lg leading-9 text-muted-foreground">
                خروجی‌ها می‌توانند شامل APK، PWA و محیط مدیریت محصول باشند؛ جزئیات طبق توافق.
              </p>
              <TextLink href={`${SITE}/journey`} className="mt-6">مسیر تولد محصول ←</TextLink>
            </div>
            <div aria-hidden="true" className="out-stage flex flex-wrap justify-center gap-5 py-4">
              {outputs.map(({ label, Icon }, n) => (
                <div key={label} className="out-chip grid size-28 place-items-center rounded-2xl" style={{ "--n": n } as CSSProperties}>
                  <div className="grid place-items-center gap-2 text-center">
                    <Icon className="size-8 text-primary-glow" />
                    <span className="text-sm font-black">{label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const groupIcons = [Database, Fingerprint, MessagesSquare, Workflow, BookOpen, GraduationCap, Trophy, Sparkles, Wallet, CalendarClock, ChartColumn, Boxes];
const statusLabel = Object.fromEntries(statusLegend.map((s) => [s.status, s.label]));

export function Capabilities() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    capabilityFocus.index = active;
  }, [active]);

  return (
    <section id="technology-universe" aria-label="توانمندی‌های AppOn" className="relative scroll-mt-20 py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="max-w-2xl">
            <span className="kicker">APPON CAPABILITIES</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">فناوری ساختن را ساخته‌ایم.</h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground sm:text-lg">
              AppOn تنها یک اپلیکیشن‌ساز نیست؛ زیرساختی برای ترکیب قابلیت‌های بنیادی جهان دیجیتال و تبدیل آن‌ها به محصولات قابل استفاده
              است.
            </p>
          </div>
          <ButtonLink href="https://appon.dnacomm.ir/" external>
            AppOn ↗
          </ButtonLink>
        </Reveal>

        <Reveal>
          <ul className="mb-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            {statusLegend.map((s) => (
              <li key={s.status} className="flex items-center gap-2">
                <i className="status-dot" data-status={s.status} />
                <span>
                  <b className="text-foreground">{s.label}</b> — {s.note}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="cap-stage grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <Reveal>
            <div role="group" aria-label="گروه‌های توانمندی" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {capabilityGroups.map((g, i) => {
                const Icon = groupIcons[i] ?? Boxes;
                return (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={active === i}
                    aria-controls={`tech-panel-${g.id}`}
                    onClick={() => setActive(i)}
                    className="cap-tile press-3d grid min-h-28 content-between gap-3 rounded-2xl p-4 text-right"
                  >
                    <span className="flex items-center justify-between">
                      <Icon className={cn("size-6", active === i ? "text-cream" : "text-primary-glow")} aria-hidden="true" />
                      <span className="text-xs font-bold text-muted-foreground" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                    </span>
                    <span className="text-sm font-extrabold leading-6">{g.title}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="cap-stage lg:sticky lg:top-24 lg:self-start">
            {capabilityGroups.map((g, i) => {
              const Icon = groupIcons[i] ?? Boxes;
              return (
                <article
                  key={g.id}
                  id={`tech-panel-${g.id}`}
                  hidden={active !== i}
                  className="cap-panel glass rounded-[2rem] p-6 shadow-[var(--shadow-deep)] sm:p-9"
                >
                  <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
                    <span className="grid size-14 place-items-center rounded-2xl bg-[image:var(--gradient-cobalt)] text-primary-foreground shadow-[var(--shadow-glow)]">
                      <Icon className="size-7" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-2xl font-black sm:text-3xl">{g.title}</h3>
                      <p lang="en" dir="ltr" className="mt-1 text-right text-sm text-muted-foreground">{g.en}</p>
                    </div>
                    <span aria-hidden="true" className="text-5xl font-black text-foreground/15" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                  </header>
                  <p className="mt-6 text-lg leading-9">{g.intro}</p>

                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    <section>
                      <h4 className="kicker">توانمندی‌ها</h4>
                      <ul className="mt-4 grid gap-2.5">
                        {g.caps.map((c, n) => (
                          <li
                            key={c.name}
                            className="cap-row flex items-center gap-3 rounded-xl border border-border bg-background/50 px-3 py-2.5"
                            style={{ "--i": n } as CSSProperties}
                          >
                            <i className="status-dot" data-status={c.status} aria-hidden="true" />
                            <strong className="min-w-0 flex-1 text-sm">{c.name}</strong>
                            <small className="shrink-0 text-xs text-muted-foreground">{statusLabel[c.status]}</small>
                          </li>
                        ))}
                      </ul>
                    </section>
                    <section>
                      <h4 className="kicker">نمونه کاربرد</h4>
                      <ul className="mt-4 grid gap-2.5">
                        {g.uses.map((u, n) => (
                          <li
                            key={u}
                            className="cap-row border-r-2 border-primary-glow/50 pr-3 text-sm leading-7 text-muted-foreground"
                            style={{ "--i": n + g.caps.length } as CSSProperties}
                          >
                            {u}
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
