import { createFileRoute } from "@tanstack/react-router";

import { Backdrop } from "@/components/home/Backdrop";
import { Collaboration } from "@/components/home/Collaboration";
import { Footer } from "@/components/home/Footer";
import { Header } from "@/components/home/Header";
import { CaseStudies, OrgHero, OtherOrganizations } from "@/components/home/OrganizationsPage";

const title = "تجربه سازمانی — DNAcomm";
const description =
  "مطالعات موردی تأییدشده و معرفی سازمان‌های همکار DNAcomm؛ از وزارت فرهنگ و ارشاد اسلامی و سازمان نظام پرستاری تا سایر همکاری‌های سازمانی.";

export const Route = createFileRoute("/organizations")({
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
  component: OrganizationsPage,
});

function OrganizationsPage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        رفتن به محتوای اصلی
      </a>
      <Backdrop scene="organizations" />
      <Header current="/organizations" />
      <main id="main-content">
        <OrgHero />
        <CaseStudies />
        <OtherOrganizations />
        <Collaboration />
      </main>
      <Footer />
    </>
  );
}
