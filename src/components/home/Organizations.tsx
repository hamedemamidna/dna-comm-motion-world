import { Reveal, SectionHeading, SITE, TextLink, Tilt } from "./primitives";

const featured = [
  {
    id: "culture",
    sector: "فرهنگ و رسانه",
    name: "وزارت فرهنگ و ارشاد اسلامی",
    product: "رسانه",
    summary: "اکوسیستم رسانه و جشنواره برای ثبت و بررسی آثار.",
  },
  {
    id: "nursing",
    sector: "سلامت و خدمات حرفه‌ای",
    name: "سازمان نظام پرستاری",
    product: "پرستار من",
    summary: "خدمات دیجیتال جامعه پرستاری؛ مدیریت شیفت و ابزارهای حرفه‌ای.",
  },
];

const others = [
  { id: "labor", name: "وزارت تعاون، کار و رفاه اجتماعی", sector: "تعاون و خدمات سازمانی" },
  { id: "interior", name: "وزارت کشور", sector: "حاکمیت و خدمات عمومی" },
  { id: "rural", name: "معاونت توسعه روستایی و محرومیت‌زدایی", sector: "توسعه منطقه‌ای" },
  { id: "education", name: "وزارت آموزش و پرورش", sector: "آموزش" },
];

export function Organizations() {
  return (
    <section id="organizations" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="تجربه سازمانی"
          title="مسائل بزرگ. راهکارهای واقعی."
          action={<TextLink href={`${SITE}/organizations`}>جزئیات بیشتر ←</TextLink>}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {featured.map((org, i) => (
            <Reveal key={org.id} delay={i * 140}>
              <Tilt className="glass h-full rounded-3xl shadow-[var(--shadow-deep)]">
                <a href={`${SITE}/organizations/${org.id}`} className="preserve-3d block h-full p-7 sm:p-9">
                  <div className="flex items-center justify-between">
                    <span className="z-pop-1 text-6xl font-black text-primary/50" dir="ltr">0{i + 1}</span>
                    <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{org.sector}</span>
                  </div>
                  <h3 className="z-pop-3 mt-6 text-2xl font-black leading-10 sm:text-3xl">{org.name}</h3>
                  <p className="z-pop-2 mt-2 text-lg font-bold text-primary-glow">{org.product}</p>
                  <dl className="z-pop-1 mt-6 grid gap-5 border-t border-border pt-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-sm font-bold">زمینه همکاری</dt>
                      <dd className="mt-1 text-sm leading-7 text-muted-foreground">{org.sector}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-bold">محصول مرتبط</dt>
                      <dd className="mt-1 text-sm leading-7 text-muted-foreground">{org.summary}</dd>
                    </div>
                  </dl>
                </a>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <h3 className="text-lg font-extrabold">سایر همکاری‌های سازمانی</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((org) => (
              <li key={org.id}>
                <a
                  href={`${SITE}/organizations/${org.id}`}
                  className="glass block h-full rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary-glow hover:shadow-[var(--shadow-glow)]"
                >
                  <span className="block font-bold leading-7">{org.name}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{org.sector}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
