// Content mirrored from dnacomm.ir/organizations.
export const featured = [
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

export const others = [
  { id: "labor", name: "وزارت تعاون، کار و رفاه اجتماعی", sector: "تعاون و خدمات سازمانی" },
  { id: "interior", name: "وزارت کشور", sector: "حاکمیت و خدمات عمومی" },
  { id: "rural", name: "معاونت توسعه روستایی و محرومیت‌زدایی", sector: "توسعه منطقه‌ای" },
  { id: "education", name: "وزارت آموزش و پرورش", sector: "آموزش" },
];

/** How many organizations the 3D backdrop draws a tower for. */
export const ORG_COUNT = featured.length + others.length;

/** The organization the visitor is pointing at (-1 for none); the 3D backdrop lights its tower. */
export const orgFocus = { index: -1 };
