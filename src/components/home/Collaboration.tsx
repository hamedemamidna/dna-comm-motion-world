import { useState } from "react";

import { collabNoteText } from "@/lib/genome";

import { ButtonLink, Reveal, SectionHeading } from "./primitives";

const CONSULT = "https://apptopus.net/consult-request/";
const CONTACT = "https://apptopus.net/contact/";

const paths = [
  {
    id: "consult",
    title: "مشاوره",
    short: "شروع از مسئله و نتیجه مورد انتظار",
    blurb: "مسئله و نتیجه مورد انتظار را مطرح کنید تا مسیر مناسب همکاری روشن شود.",
    prepare: "خلاصه مسئله، مخاطب اصلی و نتیجه مطلوب",
    cover: "انتخاب مسیر مناسب و گام‌های اولیه همکاری",
    href: CONSULT,
    cta: "فرم مشاوره Apptopus ↗",
  },
  {
    id: "product",
    title: "خلق محصول",
    short: "از تعریف محصول تا تحویل",
    blurb: "از تعریف مسئله تا طراحی و تحویل محصول دیجیتال.",
    prepare: "هدف محصول، کاربران و محدودیت‌های کلیدی",
    cover: "دامنه محصول، مسیر تحویل و نقاط تصمیم",
    href: CONTACT,
    cta: "فرم تماس Apptopus ↗",
  },
  {
    id: "trial",
    title: "اپ آزمایشی",
    short: "بررسی نسخه آزمایشی",
    blurb: "بررسی نسخه آزمایشی برای ارزیابی تناسب با نیاز شما.",
    prepare: "سناریوی ارزیابی و معیار موفقیت آزمایش",
    cover: "دسترسی آزمایشی و بازخورد اولیه",
    href: CONTACT,
    cta: "درخواست از Apptopus ↗",
  },
  {
    id: "enterprise",
    title: "تحول سازمانی",
    short: "هوشمندسازی و یکپارچه‌سازی",
    blurb: "هوشمندسازی و یکپارچه‌سازی فرآیندهای سازمانی.",
    prepare: "فرآیندهای فعلی، ذی‌نفعان و اولویت‌های سازمانی",
    cover: "نقشه تحول و نقاط یکپارچه‌سازی",
    href: CONSULT,
    cta: "مشاوره سازمانی ↗",
  },
  {
    id: "partner",
    title: "همکاری حرفه‌ای",
    short: "همکاری تخصصی",
    blurb: "همکاری تخصصی با تیم‌ها و متخصصان.",
    prepare: "حوزه تخصص و مدل همکاری موردنظر",
    cover: "چارچوب همکاری و نقش‌ها",
    href: CONTACT,
    cta: "تماس حرفه‌ای ↗",
  },
  {
    id: "commercial",
    title: "شراکت تجاری",
    short: "توسعه مشترک",
    blurb: "توسعه مشترک و شراکت تجاری.",
    prepare: "پیشنهاد ارزش مشترک و محدوده بازار",
    cover: "مدل شراکت و گام‌های بررسی اولیه",
    href: CONTACT,
    cta: "تماس تجاری ↗",
  },
] as const;

const field = "mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm";

export function Collaboration() {
  const [activeId, setActiveId] = useState<string>("consult");
  const [result, setResult] = useState("");
  const active = paths.find((p) => p.id === activeId) ?? paths[0];

  const copyNote = async (form: HTMLFormElement) => {
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const text = collabNoteText(active.id, {
      name: read("name"),
      phone: read("phone"),
      contact: read("contact"),
      message: read("message"),
    });
    try {
      await navigator.clipboard.writeText(text);
      setResult("متن یادداشت کپی شد؛ هنوز هیچ درخواستی ارسال نشده است.");
    } catch {
      setResult("کپی در دسترس نبود؛ از مسیر تماس رسمی استفاده کنید.");
    }
  };

  return (
    <section id="collaboration" className="relative py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:px-8">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <figure>
            <div aria-hidden="true" className="cube-scene grid h-80 place-items-center">
              <div className="cube">
                <div>مسئله</div>
                <div>همکاری</div>
                <div>راهکار</div>
                <div>محصول</div>
                <div />
                <div />
              </div>
            </div>
            <figcaption className="text-center text-sm leading-7 text-muted-foreground">
              مسئله، همکاری و راهکار تازه؛ تصویر مفهومی مکمل مسیرهای همکاری است.
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <SectionHeading
            kicker="COLLABORATION"
            title="مسئله بعدی چیست؟"
            lead="برای خلق یک محصول، تحول یک سازمان یا آغاز یک همکاری تازه، از گفت‌وگو شروع کنیم."
          />

          <Reveal>
            <div role="list" className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {paths.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  role="listitem"
                  aria-pressed={p.id === active.id}
                  onClick={() => {
                    setActiveId(p.id);
                    setResult("");
                  }}
                  className="press-3d rounded-2xl border border-border bg-card p-4 text-start"
                >
                  <span className="text-xs font-bold text-primary-glow" dir="ltr">0{i + 1}</span>
                  <strong className="mt-1 block text-lg font-extrabold">{p.title}</strong>
                  <span className="mt-1 block text-xs leading-6 text-muted-foreground">{p.short}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-8">
            <div className="glass rounded-3xl p-6 sm:p-8">
              <div key={active.id} className="fade-up">
                <h3 className="text-2xl font-black">{active.title}</h3>
                <p className="mt-2 leading-8 text-muted-foreground">{active.blurb}</p>
                <ul className="mt-4 grid gap-2 text-sm leading-7">
                  <li>
                    <strong>چه چیزی آماده کنید:</strong> {active.prepare}
                  </li>
                  <li>
                    <strong>موضوع گفتگو:</strong> {active.cover}
                  </li>
                </ul>
                <ButtonLink href={active.href} external className="mt-6">
                  {active.cta}
                </ButtonLink>

                <details className="mt-6 rounded-2xl border border-border p-4">
                  <summary className="text-sm font-bold">یادداشت اختیاری برای آماده‌سازی پیام</summary>
                  <form className="mt-4 grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
                    <label className="text-sm">
                      نام
                      <input name="name" required autoComplete="name" className={field} />
                    </label>
                    <label className="text-sm">
                      تلفن
                      <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" dir="ltr" className={field} />
                    </label>
                    <label className="text-sm sm:col-span-2">
                      ایمیل یا راه ارتباطی
                      <input name="contact" required autoComplete="email" dir="ltr" className={field} />
                    </label>
                    <label className="flex items-start gap-2 text-sm leading-7 sm:col-span-2">
                      <input name="privacy" type="checkbox" required className="mt-2 size-4 accent-[var(--primary)]" />
                      <span>با تماس از طریق کانال‌های رسمی Apptopus موافقم. درخواست از مسیرهای تأییدشده پیگیری می‌شود.</span>
                    </label>
                    <label className="text-sm sm:col-span-2">
                      شرح نیاز
                      <textarea name="message" rows={3} placeholder="اختیاری" className={field} />
                    </label>
                    <p className="text-xs leading-6 text-muted-foreground sm:col-span-2">
                      این بخش درخواست را ارسال نمی‌کند؛ برای پیگیری از دکمه‌های رسمی استفاده کنید یا متن را کپی کنید.
                    </p>
                    <div className="sm:col-span-2">
                      <button
                        type="button"
                        className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-bold transition-colors hover:border-primary-glow"
                        onClick={(e) => {
                          if (e.currentTarget.form) void copyNote(e.currentTarget.form);
                        }}
                      >
                        کپی متن یادداشت
                      </button>
                      <p role="status" className="mt-2 min-h-6 text-sm text-primary-glow">{result}</p>
                    </div>
                  </form>
                </details>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
