import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

import { ButtonLink, Reveal, SectionHeading, SITE, TextLink, textLinkClass, Tilt } from "./primitives";

export const services = ["آموزشگاه", "فروشگاه", "مشاوره", "رزرواسیون", "باشگاه مشتریان", "خدمات سازمانی"];
const layers = ["قابلیت‌های بنیادی", "پیکربندی", "محیط اجرا", "مدیریت"];

/** The AppOn technology layers as a floating isometric stack. */
export function IsoStack({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("iso-scene grid h-72 place-items-center", className)}>
      <div className="iso-stack">
        {layers.map((label, n) => (
          <div key={label} className="iso-layer" style={{ "--n": n } as CSSProperties}>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Apptopus services circling one product core. */
export function ServiceOrbit({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("orbit-scene grid h-72 place-items-center", className)}>
      <div className="orbit">
        <div className="orbit-ring inner" />
        <div className="orbit-ring">
          {services.map((s, k) => (
            <div key={s} className="orbit-item" style={{ "--k": k } as CSSProperties}>
              <div className="orbit-chip" style={{ "--k": k } as CSSProperties}>
                <span>{s}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="orbit-core" />
      </div>
    </div>
  );
}

export function Platform() {
  return (
    <section id="technology" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="PLATFORM + STUDIO"
          title="AppOn و Apptopus"
          action={<Link to="/technology" className={textLinkClass}>جزئیات معماری ←</Link>}
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <Tilt className="glass h-full rounded-3xl p-7 shadow-[var(--shadow-deep)] sm:p-9">
              <div className="preserve-3d">
                <span className="z-pop-1 block text-6xl font-black text-foreground/10" dir="ltr">01</span>
                <h3 className="z-pop-2 -mt-6 text-4xl font-black" dir="ltr">AppOn</h3>
                <p className="z-pop-1 mt-3 text-xl font-extrabold text-primary-glow">فناوری ساختن را ساخته‌ایم.</p>
                <p className="mt-3 leading-8 text-muted-foreground">
                  قابلیت‌های بنیادی فناوری برای ساخت و پیکربندی محصولات دیجیتال.
                </p>

                <IsoStack className="z-pop-3 my-10" />

                <div className="z-pop-1 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <ButtonLink href="https://appon.dnacomm.ir/" external>
                    ورود به پنل AppOn ↗
                  </ButtonLink>
                  <Link to="/technology" hash="technology-universe" className={textLinkClass}>توانمندی‌های AppOn ←</Link>
                  <TextLink href={`${SITE}/journey`}>مسیر تحویل محصول ←</TextLink>
                </div>
              </div>
            </Tilt>
          </Reveal>

          <Reveal delay={150}>
            <Tilt className="glass h-full rounded-3xl p-7 shadow-[var(--shadow-deep)] sm:p-9">
              <div className="preserve-3d">
                <span className="z-pop-1 block text-6xl font-black text-foreground/10" dir="ltr">02</span>
                <h3 className="z-pop-2 -mt-6 text-4xl font-black" dir="ltr">Apptopus</h3>
                <p className="z-pop-1 mt-3 text-xl font-extrabold text-primary-glow">
                  شما مسئله را مطرح کنید؛ ما جهان دیجیتال آن را می‌سازیم.
                </p>
                <p className="mt-3 leading-8 text-muted-foreground">خدمات قابل‌تشخیص کسب‌وکار، نه تکرار مفهوم فناوری AppOn.</p>

                <ServiceOrbit className="z-pop-3 my-6" />
                <p className="text-xs leading-6 text-muted-foreground">
                  Apptopus — ترکیب مفهومی خدمات در یک محصول؛ تصویر مفهومی است و نمای واقعی محصول نیست.
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {services.map((s) => (
                    <li key={s} className="rounded-full border border-border bg-background/50 px-3 py-1 text-sm">
                      {s}
                    </li>
                  ))}
                </ul>

                <div className="z-pop-1 mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <ButtonLink href="https://apptopus.net/" external>
                    ورود به وب‌سایت اپتوپوس ↗
                  </ButtonLink>
                  <TextLink href={`${SITE}/solutions`}>کارخانه ترکیب خدمات ←</TextLink>
                </div>
              </div>
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
