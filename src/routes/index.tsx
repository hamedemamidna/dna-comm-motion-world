import { createFileRoute } from "@tanstack/react-router";

import { Backdrop } from "@/components/home/Backdrop";
import { Collaboration } from "@/components/home/Collaboration";
import { Footer } from "@/components/home/Footer";
import { Gallery } from "@/components/home/Gallery";
import { Header, SectionDots } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { Journey } from "@/components/home/Journey";
import { Organizations } from "@/components/home/Organizations";
import { PeriodicLab } from "@/components/home/PeriodicLab";
import { Platform } from "@/components/home/Platform";
import { Trust } from "@/components/home/Trust";

const title = "DNAcomm — استودیوی حل مسئله و آفرینش محصولات دیجیتال";
const description =
  "برای ساختن جهان‌های تازه، از صفر آغاز نمی‌کنیم. DNAcomm با فناوری اختصاصی AppOn مسائل سازمان‌ها و ایده‌های کارآفرینان را به محصولات واقعی تبدیل می‌کند.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        رفتن به محتوای اصلی
      </a>
      <Backdrop />
      <Header />
      <SectionDots />
      <main id="main-content">
        <Hero />
        <PeriodicLab />
        <Platform />
        <Journey />
        <Gallery />
        <Organizations />
        <Trust />
        <Collaboration />
      </main>
      <Footer />
    </>
  );
}
