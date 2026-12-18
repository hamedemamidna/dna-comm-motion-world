// Content mirrored from dnacomm.ir/technology.
export type CapabilityStatus = "available" | "developing" | "verify";

export const statusLegend: { status: CapabilityStatus; label: string; note: string }[] = [
  { status: "available", label: "موجود", note: "در فهرست توانمندی‌های AppOn ثبت شده است" },
  { status: "developing", label: "در حال توسعه", note: "در حال توسعه یا نیازمند تأیید نهایی مالک محصول" },
  { status: "verify", label: "نیازمند تأیید", note: "وضعیت عملیاتی نیازمند تأیید مالک" },
];

export const capabilityGroups: {
  id: string;
  title: string;
  en: string;
  intro: string;
  caps: { name: string; status: CapabilityStatus }[];
  uses: string[];
}[] = [
  {
    id: "data-process",
    title: "داده و فرآیند",
    en: "Data & Process",
    intro: "تبدیل اطلاعات پراکنده به ساختارهای قابل مدیریت و تعریف مسیرهای ارتباط و گردش اطلاعات.",
    caps: [
      { name: "فرم‌ها و جمع‌آوری داده", status: "available" },
      { name: "فرآیندها و گردش کار", status: "available" },
      { name: "قالب‌ها و الگوهای آماده", status: "available" },
      { name: "ساختار داده و موجودیت‌ها", status: "available" },
    ],
    uses: ["استانداردسازی ثبت اطلاعات", "اجرای فرآیندهای سازمانی پایدار"],
  },
  {
    id: "identity-access",
    title: "هویت و دسترسی",
    en: "Identity & Access",
    intro: "شناخت موجودیت‌ها، تعریف نقش‌ها، مدیریت عضویت و کنترل حدود دسترسی.",
    caps: [
      { name: "هویت کاربران و سازمان‌ها", status: "available" },
      { name: "نقش‌ها و سطوح دسترسی", status: "available" },
      { name: "ورود و احراز هویت", status: "available" },
    ],
    uses: ["تفکیک نقش مدیر، عضو و مهمان", "کنترل دسترسی به پنل و داده"],
  },
  {
    id: "communication",
    title: "ارتباطات",
    en: "Communication",
    intro: "ایجاد بستر تعامل و تبادل پیام، اطلاعات و ارتباطات هم‌زمان و غیرهم‌زمان.",
    caps: [
      { name: "چت خصوصی", status: "available" },
      { name: "چت گروهی", status: "available" },
      { name: "تماس تصویری", status: "available" },
      { name: "اعلان‌ها", status: "available" },
    ],
    uses: ["هماهنگی تیم‌ها و کلاس‌ها", "اطلاع‌رسانی رویدادها"],
  },
  {
    id: "automation",
    title: "خودکارسازی",
    en: "Automation",
    intro: "تبدیل قواعد و رخدادها به اقداماتی که بتوانند بدون مداخله دستی مداوم اجرا شوند.",
    caps: [
      { name: "خودکارسازی رویدادها", status: "available" },
      { name: "تریگرها و قواعد", status: "available" },
    ],
    uses: ["پیگیری و اعلان خودکار", "کاهش کار تکراری عملیاتی"],
  },
  {
    id: "content-media",
    title: "محتوا و دانش",
    en: "Content & Knowledge",
    intro: "سازمان‌دهی، ترکیب، انتشار و بازیابی اطلاعات، محتوا و دانش.",
    caps: [
      { name: "مدیریت محتوا", status: "available" },
      { name: "پخش‌کننده‌های رسانه", status: "available" },
    ],
    uses: ["انتشار منابع آموزشی", "سازمان‌دهی کتابخانه محتوا"],
  },
  {
    id: "learning",
    title: "یادگیری و سنجش",
    en: "Learning & Assessment",
    intro: "تعریف مسیرهای یادگیری، سنجش، ارزیابی عملکرد و مدیریت پیشرفت.",
    caps: [
      { name: "سامانه مدیریت یادگیری (LMS)", status: "available" },
      { name: "آزمون‌ها", status: "available" },
      { name: "تمرین‌ها", status: "available" },
      { name: "بانک سؤال", status: "available" },
    ],
    uses: ["دوره‌های آموزشی", "ارزیابی پیشرفت یادگیرنده"],
  },
  {
    id: "gamification",
    title: "تعامل و انگیزش",
    en: "Engagement & Motivation",
    intro: "طراحی سازوکارهایی برای مشارکت، تداوم تعامل، پاداش و وفاداری.",
    caps: [
      { name: "بازی‌وارسازی", status: "available" },
      { name: "چالش‌ها", status: "available" },
      { name: "امتیازدهی", status: "available" },
      { name: "پاداش‌ها", status: "available" },
    ],
    uses: ["مسیر رشد در محصولات آموزشی", "کمپین‌های مشارکتی"],
  },
  {
    id: "intelligence",
    title: "هوشمندی و شخصی‌سازی",
    en: "Intelligence & Personalization",
    intro: "شناخت زمینه و نیاز کاربران و متناسب‌سازی تجربه و پیشنهادها.",
    caps: [
      { name: "جست‌وجوی هوشمند", status: "available" },
      { name: "کشف محتوا", status: "available" },
      { name: "پیشنهادها", status: "available" },
      { name: "شخصی‌سازی", status: "available" },
    ],
    uses: ["یافتن سریع محتوا", "پیشنهاد مسیر متناسب با کاربر"],
  },
  {
    id: "commerce",
    title: "تراکنش و مبادله ارزش",
    en: "Transactions & Value Exchange",
    intro: "فراهم‌کردن قابلیت‌های موردنیاز مدیریت مبادلات، اعتبار و پرداخت در چارچوب امکانات و مجوزهای مربوط.",
    caps: [
      { name: "تجارت دیجیتال", status: "available" },
      { name: "کیف پول", status: "available" },
      { name: "باشگاه مشتریان و وفاداری", status: "available" },
    ],
    uses: ["فروش سرویس", "امتیاز وفاداری"],
  },
  {
    id: "service-management",
    title: "زمان و منابع",
    en: "Time & Resources",
    intro: "مدیریت زمان‌بندی، ظرفیت، تخصیص منابع و رویدادها.",
    caps: [
      { name: "رزرو", status: "available" },
      { name: "نوبت‌دهی", status: "available" },
      { name: "مدیریت خدمت", status: "available" },
    ],
    uses: ["نوبت خدمات حرفه‌ای", "پیگیری وضعیت خدمت"],
  },
  {
    id: "analytics",
    title: "داده‌کاوی و تحلیل",
    en: "Data Mining & Analytics",
    intro: "تبدیل داده‌های مجاز و در دسترس به شاخص‌ها، الگوها و اطلاعات قابل استفاده برای تصمیم‌گیری.",
    caps: [
      { name: "داشبوردها", status: "available" },
      { name: "گزارش‌گیری", status: "available" },
    ],
    uses: ["پایش عملکرد محصول", "گزارش‌های مدیریتی"],
  },
  {
    id: "application-factory",
    title: "ترکیب و تولید",
    en: "Composition & Generation",
    intro: "پیکربندی قابلیت‌ها و ایجاد محصولات قابل اجرا با هویت و ساختار اختصاصی.",
    caps: [
      { name: "تولید کاربرد", status: "available" },
      { name: "انتشار و توزیع", status: "available" },
    ],
    uses: ["راه‌اندازی محصول جدید", "انتشار نسخه‌های به‌روز"],
  },
];

/** The capability group the visitor is looking at; the 3D backdrop lights the matching node. */
export const capabilityFocus = { index: 0 };
