import { LayoutDashboard, MonitorSmartphone, Settings2, Smartphone } from "lucide-react";
import type { CSSProperties } from "react";

import { Reveal, SectionHeading, SITE, TextLink, Tilt } from "./primitives";

const steps = [
  {
    title: "امکانات موردنیازتان را انتخاب کنید.",
    text: "از میان ماژول‌های موجود AppOn، امکاناتی مانند آموزش، فروشگاه، فرم‌ساز، باشگاه مشتریان، ارتباطات و سایر خدمات موردنیاز خود را انتخاب می‌کنید.",
  },
  {
    title: "لایسنس AppOn را تهیه کنید.",
    text: "محصول با نام، نشان تجاری، امکانات و تنظیمات اختصاصی کسب‌وکار شما آماده می‌شود.",
  },
  {
    title: "محصول اختصاصی خود را تحویل بگیرید.",
    text: "نسخه‌های اجرایی محصول و محیط مدیریتی اختصاصی برای شما آماده شده و زیرساخت لازم روی سرور شما مستقر می‌شود.",
  },
];

const deliverables = [
  { title: "APK", text: "فایل اپلیکیشن اندروید با هویت اختصاصی محصول", icon: Smartphone },
  { title: "PWA", text: "نسخه وب‌اپلیکیشن محصول، قابل استفاده از طریق مرورگر", icon: MonitorSmartphone },
  { title: "پنل مدیریت", text: "پنل مدیریت اختصاصی محصول", icon: Settings2 },
  { title: "داشبورد", text: "داشبورد راهبری و مدیریت محصول", icon: LayoutDashboard },
];

export function Journey() {
  return (
    <section id="home-journey" aria-labelledby="home-journey-title" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          id="home-journey-title"
          kicker="FROM PROBLEM TO PRODUCT"
          title="محصول شما چگونه متولد می‌شود؟"
          lead="برای داشتن یک اپلیکیشن اختصاصی، لازم نیست همه چیز را از ابتدا برنامه‌نویسی کنید."
          action={<TextLink href={`${SITE}/journey`}>مشاهده مسیر کامل ↗</TextLink>}
        />

        <ol className="grid gap-6 lg:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 140} className="h-full">
                <div
                  className="step-card glass relative h-full overflow-hidden rounded-3xl p-7"
                  style={{ "--tiltY": (1 - i) * 9 } as CSSProperties}
                >
                  <span className="absolute -top-4 left-4 text-8xl font-black text-primary/30" dir="ltr">
                    0{i + 1}
                  </span>
                  <span className="grid size-11 place-items-center rounded-xl bg-primary text-lg font-black text-primary-foreground shadow-[var(--shadow-glow)]" dir="ltr">
                    0{i + 1}
                  </span>
                  <h3 className="mt-6 text-xl font-extrabold leading-9">{step.title}</h3>
                  <p className="mt-3 leading-8 text-muted-foreground">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* identity and needs flow through AppOn into the delivered pieces */}
        <Reveal className="mt-10">
          <figure className="glass grid-floor rounded-3xl p-6 sm:p-10">
            <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
              <div className="rounded-2xl border border-cream/40 bg-cream/10 px-6 py-5 text-center font-bold">هویت و نیازها</div>
              <span className="flow-line max-lg:hidden" aria-hidden="true" />
              <div className="rounded-2xl bg-[image:var(--gradient-cobalt)] px-10 py-7 text-center text-2xl font-black text-primary-foreground shadow-[var(--shadow-glow)]" dir="ltr">
                AppOn
              </div>
              <span className="flow-line max-lg:hidden" aria-hidden="true" />
              <div className="grid flex-[2] gap-3 sm:grid-cols-3">
                {["APK", "PWA", "پنل و داشبورد"].map((label) => (
                  <div key={label} className="rounded-2xl border border-primary-glow/50 bg-primary/15 px-4 py-5 text-center font-bold">
                    {label}
                  </div>
                ))}
              </div>
            </div>
            <figcaption className="mt-6 text-sm leading-7 text-muted-foreground">
              خوانش تصویر از راست به چپ است: هویت و نیازها وارد AppOn می‌شوند و به APK، PWA و محیط مدیریتی می‌رسند. APK روی دستگاه کاربران نصب می‌شود و
              به بک‌اند پیکربندی‌شده متصل می‌گردد؛ زیرساخت اجرایی روی سرور مشتری مستقر می‌شود.
            </figcaption>
          </figure>
        </Reveal>

        <Reveal className="mt-12">
          <strong className="text-lg font-extrabold">آنچه تحویل می‌گیرید</strong>
        </Reveal>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {deliverables.map((d, i) => (
            <Reveal key={d.title} delay={i * 100}>
              <Tilt className="glass h-full rounded-2xl p-6" max={12}>
                <div className="preserve-3d">
                  <div className="z-pop-2 flex items-center justify-between">
                    <d.icon className="size-9 text-primary-glow" aria-hidden="true" />
                    <span className="text-sm font-bold text-muted-foreground" dir="ltr">0{i + 1}</span>
                  </div>
                  <h3 className="z-pop-1 mt-5 text-2xl font-black">{d.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{d.text}</p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-muted-foreground">
            پنل مدیریت و داشبورد می‌توانند بخشی از یک محیط مدیریتی واحد باشند؛ لزوماً دو سامانه مجزا نیستند. دامنه ماژول‌ها و حقوق قراردادی طبق
            توافق تعیین می‌شود.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
