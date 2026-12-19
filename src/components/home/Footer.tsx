import { Link } from "@tanstack/react-router";

import { Logo, SITE } from "./primitives";

const explore = [
  { label: "جدول تناوبی اینترنت", href: `${SITE}/discovery` },
  { label: "محصولات و اپلیکیشن‌ها", href: `${SITE}/apps` },
  { label: "راهکارهای Apptopus", href: `${SITE}/solutions` },
];

const info = [
  { label: "مسیر تحول و تحویل محصول", href: `${SITE}/journey` },
  { label: "اقتصاد پلتفرمی", href: `${SITE}/platform-economy` },
  { label: "درباره DNAcomm", href: `${SITE}/about` },
  { label: "همکاری و درخواست مشاوره", href: `${SITE}/contact` },
  { label: "ورود به پنل AppOn ↗", href: "https://appon.dnacomm.ir/", external: true },
  { label: "ورود به وب‌سایت اپتوپوس ↗", href: "https://apptopus.net/", external: true },
  { label: "داستان یک کشف ↗", href: "https://story.dnacomm.ir/Apptopus/", external: true },
];

const MAP =
  "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B4%D9%87%D8%AF%D8%8C%20%D9%87%D8%A7%D8%B4%D9%85%DB%8C%D9%87%2091%2F5%D8%8C%20%D9%BE%D9%84%D8%A7%DA%A9%2025";
const ENAMAD = "https://trustseal.enamad.ir/?id=194895&Code=KnshEnWFvIy6Vg52eRFA";

const link = "text-sm text-muted-foreground transition-colors hover:text-primary-glow";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link to="/" aria-label="DNAcomm — خانه">
            <Logo />
          </Link>
          <p className="mt-5 text-sm font-bold" dir="ltr">The Genetics of Communication</p>
          <p className="mt-2 text-lg font-extrabold">عناصر محدود. امکان‌های نامحدود.</p>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">استودیوی حل مسئله، پلتفرم و کارخانه آفرینش محصولات دیجیتال.</p>
        </div>

        <nav aria-label="کاوش">
          <h2 className="mb-4 text-sm font-extrabold">کاوش</h2>
          <ul className="grid gap-2.5">
            {explore.map((l) => (
              <li key={l.label}>
                <a href={l.href} className={link}>{l.label}</a>
              </li>
            ))}
            <li>
              <Link to="/organizations" className={link}>پروژه‌های سازمانی</Link>
            </li>
            <li>
              <Link to="/technology" className={link}>فناوری AppOn</Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="همکاری و اطلاعات">
          <h2 className="mb-4 text-sm font-extrabold">همکاری و اطلاعات</h2>
          <ul className="grid gap-2.5">
            <li>
              <Link to="/trust" className={link}>مرکز اعتماد</Link>
            </li>
            {info.map((l) => (
              <li key={l.label}>
                <a href={l.href} className={link} {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-extrabold">تماس با ما</h2>
          <ul className="grid gap-2.5">
            <li><a href="tel:+989122489778" dir="ltr" className={link}>0912 248 9778</a></li>
            <li><a href="tel:+989155211910" dir="ltr" className={link}>0915 521 1910</a></li>
            <li><a href="mailto:info@dnacomm.ir" dir="ltr" className={link}>info@dnacomm.ir</a></li>
            <li className="text-sm text-muted-foreground">مشهد، هاشمیه ۹۱/۵، پلاک ۲۵</li>
            <li>
              <a href={MAP} target="_blank" rel="noopener noreferrer" className={link}>مشاهده موقعیت دفتر روی نقشه ↗</a>
            </li>
            <li className="text-sm text-muted-foreground">شنبه تا پنج‌شنبه، ۰۸:۳۰ تا ۲۰:۴۵</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-extrabold">اعتبار و اعتماد</h2>
          <p className="text-sm text-muted-foreground">نماد اعتماد الکترونیکی</p>
          <a href={ENAMAD} target="_blank" rel="noopener noreferrer" className={`${link} mt-2.5 inline-block`}>
            مشاهده و استعلام اعتبار نماد ↗
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-muted-foreground lg:px-8">
          <span>© DNAcomm — تمامی حقوق محفوظ است.</span>
          <span dir="ltr">The Genetics of Communication</span>
        </div>
      </div>
    </footer>
  );
}
