import { createFileRoute } from "@tanstack/react-router";

import { Backdrop } from "@/components/home/Backdrop";
import { Collaboration } from "@/components/home/Collaboration";
import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import { IndependentWorlds, Narrative, Pillars, TrustFaq, TrustHero } from "@/components/home/TrustCenter";

const title = "مرکز اعتماد — DNAcomm";
const description =
  "کسب‌وکار شما، متعلق به شماست. استقلال هویتی، مدیریتی، اطلاعاتی و تجاری محصول شما بر بستر فناوری AppOn و پاسخ پرسش‌های متداول.";

export const Route = createFileRoute("/trust")({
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
  component: TrustPage,
});

function TrustPage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        رفتن به محتوای اصلی
      </a>
      <Backdrop scene="worlds" />
      <Header current="/trust" />
      <main id="main-content">
        <TrustHero />
        <Pillars />
        <IndependentWorlds />
        <Narrative />
        <TrustFaq />
        <Collaboration />
      </main>
      <Footer />
    </>
  );
}
