import type { CSSProperties } from "react";

import { ButtonLink, SITE, TextLink } from "./primitives";

const headline = "برای ساختن جهان‌های تازه، از صفر آغاز نمی‌کنیم.".split(" ");

const floating = [
  { symbol: "Id", name: "هویت", color: "#2847FF", top: "8%", left: "12%", delay: "0s" },
  { symbol: "Ms", name: "پیام", color: "#167E85", top: "62%", left: "4%", delay: "-2.5s" },
  { symbol: "Vi", name: "ویدئو", color: "#765F9E", top: "20%", left: "70%", delay: "-4s" },
  { symbol: "Py", name: "پرداخت", color: "#A25548", top: "74%", left: "62%", delay: "-6s" },
  { symbol: "Ge", name: "تولید", color: "#5441B5", top: "44%", left: "84%", delay: "-1.2s" },
];

export function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-8">
        <div>
          <span className="kicker fade-up">DNAcomm / DIGITAL PROBLEM-SOLVING STUDIO</span>
          <h1 className="mt-5 text-4xl font-black leading-[1.25] text-balance sm:text-6xl sm:leading-[1.2] lg:text-7xl lg:leading-[1.18]">
            {headline.map((word, i) => (
              <span key={i}>
                <span className="hero-word text-gradient" style={{ "--w": i } as CSSProperties}>
                  {word}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="fade-up mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9" style={{ "--d": "800ms" } as CSSProperties}>
            DNAcomm یک استودیوی حل مسئله، ارائه‌دهنده پلتفرم و کارخانه آفرینش محصولات دیجیتال است. ما با تکیه بر فناوری اختصاصی AppOn، مسائل پیچیده
            سازمان‌ها و ایده‌های کارآفرینان را به راهکارهای هوشمند و محصولات واقعی تبدیل می‌کنیم.
          </p>
          <p className="fade-up mt-5 text-sm text-muted-foreground" style={{ "--d": "950ms" } as CSSProperties}>
            <strong className="font-bold text-foreground" dir="ltr">The Genetics of Communication</strong> · مهندسی ژنتیک ارتباطات
          </p>
          <div className="fade-up mt-8" style={{ "--d": "1100ms" } as CSSProperties}>
            <span className="kicker text-foreground/80">ELEMENTAL</span>
            <p className="mt-2 text-2xl font-extrabold sm:text-3xl">عناصر محدود. امکان‌های نامحدود.</p>
          </div>
          <div className="fade-up mt-8 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ "--d": "1250ms" } as CSSProperties}>
            <ButtonLink href={`${SITE}/discovery`}>کشف جدول تناوبی اینترنت</ButtonLink>
            <TextLink href="https://story.dnacomm.ir/Apptopus/" external>
              داستان یک کشف ↗
            </TextLink>
            <TextLink href={`${SITE}/about`}>معنای DNAcomm ←</TextLink>
          </div>
        </div>

        {/* Free space for the 3D helix, with element tiles drifting in depth around it. */}
        <div aria-hidden="true" className="float-stage relative hidden h-[34rem] lg:block">
          {floating.map((f) => (
            <div
              key={f.symbol}
              className="float-tile"
              style={{ "--fam": f.color, "--delay": f.delay, top: f.top, left: f.left } as CSSProperties}
            >
              <span className="text-center leading-tight">
                <span className="block text-xl font-extrabold" dir="ltr">{f.symbol}</span>
                <span className="block text-[0.65rem] text-foreground/80">{f.name}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#periodic-table"
        aria-label="رفتن به جدول تناوبی اینترنت"
        className="absolute bottom-6 left-1/2 grid h-10 w-6 -translate-x-1/2 place-items-start justify-center rounded-full border border-foreground/40 pt-2"
      >
        <span className="block h-2 w-1 rounded-full bg-primary-glow [animation:scroll-hint_1.8s_ease-in-out_infinite]" />
      </a>
    </section>
  );
}
