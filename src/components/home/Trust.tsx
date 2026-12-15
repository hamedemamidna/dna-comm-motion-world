import { Building2, Database, Fingerprint, Plus, SlidersHorizontal } from "lucide-react";

import { Link } from "@tanstack/react-router";

import { Reveal, SectionHeading, textLinkClass, Tilt } from "./primitives";

const markers = [
  { label: "استقلال هویتی", icon: Fingerprint },
  { label: "استقلال مدیریتی", icon: SlidersHorizontal },
  { label: "استقلال اطلاعاتی", icon: Database },
  { label: "استقلال تجاری", icon: Building2 },
];

const faqs = [
  {
    q: "آیا سایر مشتریان DNAcomm به اطلاعات مجموعه من دسترسی دارند؟",
    a: "مدل ارائه محصول بر تفکیک منطقی محیط‌ها و کنترل دسترسی استوار است. حدود جداسازی داده‌ها و دسترسی‌های مجاز باید متناسب با معماری اجرایی پروژه مستند شوند.",
  },
  {
    q: "آیا من مالک اپلیکیشنی هستم که خریداری می‌کنم؟",
    a: "مالکیت یک محصول دیجیتال شامل حقوق متفاوتی است؛ از برند و محتوای اختصاصی تا حقوق بهره‌برداری از نرم‌افزار، توسعه‌های سفارشی و فایل‌های اجرایی. محدوده این حقوق در قرارداد مشخص می‌شود. دریافت یک نسخه اجرایی لزوماً به معنای انتقال مالکیت فناوری پایه AppOn نیست.",
  },
  {
    q: "آیا می‌توانم محصولم را در آینده توسعه دهم؟",
    a: "معماری ماژولار AppOn با هدف توسعه‌پذیری طراحی شده است. افزودن قابلیت‌های جدید براساس نیاز محصول، سازگاری فنی و شرایط همکاری بررسی و اجرا می‌شود.",
  },
  {
    q: "اگر همکاری من با DNAcomm پایان یابد چه اتفاقی می‌افتد؟",
    a: "شرایط ادامه بهره‌برداری از محصول، تمدید یا خاتمه خدمات، دریافت داده‌ها، انتقال دارایی‌ها و زمان‌بندی مهاجرت باید در قرارداد مشخص شوند.",
  },
  {
    q: "آیا DNAcomm می‌تواند از اطلاعات مشتریان من استفاده تجاری کند؟",
    a: "اهداف مجاز پردازش اطلاعات و حدود استفاده از داده‌ها باید به‌طور روشن تعیین شوند. هرگونه بهره‌برداری تجاری خارج از اهداف توافق‌شده نیازمند مجوز معتبر است. سیاست اختصاصی شرکت باید پیش از انتشار نهایی تأیید شود.",
  },
  {
    q: "AppOn زیرساخت مشترک است؛ استقلال محصول من چگونه حفظ می‌شود؟",
    a: "اشتراک در فناوری پایه به معنای اشتراک در برند، مشتریان، اطلاعات تجاری یا تصمیم‌گیری‌های کسب‌وکار نیست. هویت، مدیریت، داده و مسیر تجاری محصول در چارچوب قرارداد حفظ می‌شود.",
  },
];

export function Trust() {
  return (
    <section id="home-trust" aria-labelledby="home-trust-title" className="relative py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:px-8">
        <div>
          <SectionHeading
            id="home-trust-title"
            kicker="TRUST"
            title="کسب‌وکار شما، متعلق به شماست."
            lead="فناوری مشترک، به معنای کسب‌وکار مشترک نیست."
          />
          <ul className="grid grid-cols-2 gap-4">
            {markers.map((m, i) => (
              <li key={m.label}>
                <Reveal delay={i * 100}>
                  <Tilt className="glass rounded-2xl p-5" max={14}>
                    <div className="preserve-3d">
                      <m.icon className="z-pop-3 size-9 text-primary-glow" aria-hidden="true" />
                      <span className="z-pop-1 mt-4 block text-lg font-extrabold">{m.label}</span>
                    </div>
                  </Tilt>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="grid gap-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 70}>
                <details name="trust-faq" className="glass group rounded-2xl transition-colors open:border-primary-glow">
                  <summary className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-5 font-bold leading-8">
                    {f.q}
                    <Plus className="faq-plus size-5 shrink-0 text-primary-glow transition-transform duration-300" aria-hidden="true" />
                  </summary>
                  <p className="px-5 pb-5 leading-8 text-muted-foreground">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6">
            <Link to="/trust" className={textLinkClass}>مشاهده همه پرسش‌ها و پاسخ‌ها ←</Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
