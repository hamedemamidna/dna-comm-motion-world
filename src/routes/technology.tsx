import { createFileRoute } from "@tanstack/react-router";

import { Backdrop } from "@/components/home/Backdrop";
import { Collaboration } from "@/components/home/Collaboration";
import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import { Capabilities, Delivery, Roles, TechHero } from "@/components/home/Technology";

const title = "فناوری و راه‌حل‌ها: AppOn و Apptopus — DNAcomm";
const description =
  "AppOn معماری فناوری را بیان می‌کند و Apptopus راه‌حل‌های کسب‌وکاری قابل‌تشخیص را می‌سازد. دوازده گروه توانمندی AppOn را ببینید.";

export const Route = createFileRoute("/technology")({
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
  component: TechnologyPage,
});

function TechnologyPage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        رفتن به محتوای اصلی
      </a>
      <Backdrop scene="capabilities" />
      <Header current="/technology" />
      <main id="main-content">
        <TechHero />
        <Roles />
        <Delivery />
        <Capabilities />
        <Collaboration />
      </main>
      <Footer />
    </>
  );
}
