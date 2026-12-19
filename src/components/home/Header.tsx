import { ChevronDown, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import { Logo, SITE } from "./primitives";

type Page = "/" | "/trust" | "/technology" | "/organizations";
type NavItem = { label: string; href?: string; to?: Page; children?: NavItem[] };

const techLinks: NavItem[] = [
  { label: "AppOn", to: "/technology" },
  { label: "راه‌حل‌های Apptopus", href: `${SITE}/solutions` },
  { label: "مسیر تحویل", href: `${SITE}/journey` },
  { label: "اقتصاد پلتفرمی", href: `${SITE}/platform-economy` },
];

const navLinks: NavItem[] = [
  { label: "خانه", to: "/" },
  { label: "جدول تناوبی", href: `${SITE}/discovery` },
  { label: "محصولات", href: `${SITE}/apps` },
  { label: "سازمان‌ها", to: "/organizations" },
  { label: "فناوری و راه‌حل‌ها", children: techLinks },
  { label: "مرکز اعتماد", to: "/trust" },
  { label: "درباره ما", href: `${SITE}/about` },
];

export function Header({ current = "/" }: { current?: Page }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open ? "glass border-x-0 border-t-0 shadow-[var(--shadow-deep)]" : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Link to="/" aria-label="DNAcomm — خانه">
          <Logo />
        </Link>

        <nav aria-label="ناوبری اصلی" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                  <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />
                </button>
                <div className="invisible absolute right-0 top-full w-56 origin-top translate-y-2 rounded-xl p-2 opacity-0 transition-all duration-300 glass [transform:perspective(600px)_rotateX(-12deg)] group-focus-within:visible group-focus-within:opacity-100 group-focus-within:[transform:none] group-hover:visible group-hover:opacity-100 group-hover:[transform:none]">
                  {item.children.map((child) =>
                    child.to ? (
                      <Link
                        key={child.label}
                        to={child.to}
                        {...(child.to === current ? { "aria-current": "page" as const } : {})}
                        className="block rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=page]:font-bold aria-[current=page]:text-primary-glow"
                      >
                        {child.label}
                      </Link>
                    ) : (
                      <a
                        key={child.label}
                        href={child.href}
                        className="block rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      >
                        {child.label}
                      </a>
                    ),
                  )}
                </div>
              </div>
            ) : item.to ? (
              <Link
                key={item.label}
                to={item.to}
                {...(item.to === current ? { "aria-current": "page" as const } : {})}
                className={cn(
                  "rounded-md px-3 py-2 text-sm transition-colors hover:text-foreground",
                  item.to === current ? "font-bold text-primary-glow" : "text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#collaboration"
            className="rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:bg-primary-glow hover:text-background"
          >
            همکاری با ما
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg border border-border lg:hidden"
            aria-label={open ? "بستن منو" : "باز کردن منو"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav aria-label="ناوبری موبایل" className="max-h-[75vh] overflow-y-auto border-t border-border px-5 py-4 lg:hidden">
          <ul className="grid gap-1">
            {navLinks
              .flatMap((item): NavItem[] => item.children ?? [item])
              .map((item) => (
                <li key={item.label}>
                  {item.to ? (
                    <Link
                      to={item.to}
                      onClick={() => setOpen(false)}
                      {...(item.to === current ? { "aria-current": "page" as const } : {})}
                      className="block rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-accent hover:text-foreground aria-[current=page]:font-bold aria-[current=page]:text-primary-glow"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

const sections = [
  { id: "hero", label: "آغاز" },
  { id: "periodic-table", label: "جدول تناوبی اینترنت" },
  { id: "technology", label: "AppOn و Apptopus" },
  { id: "home-journey", label: "مسیر تولد محصول" },
  { id: "products", label: "محصولات" },
  { id: "organizations", label: "سازمان‌ها" },
  { id: "home-trust", label: "اعتماد" },
  { id: "collaboration", label: "همکاری" },
];

/** Side dots that jump between the page's sections and show the current one. */
export function SectionDots() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="بخش‌های صفحه" className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          aria-label={s.label}
          {...(active === s.id ? { "aria-current": "true" as const } : {})}
          className="group relative grid size-4 place-items-center"
        >
          <span
            className={cn(
              "block rounded-full transition-all duration-300",
              active === s.id ? "size-3 bg-primary-glow shadow-[0_0_14px_var(--primary-glow)]" : "size-2 bg-foreground/50 group-hover:bg-foreground",
            )}
          />
          <span className="pointer-events-none absolute left-6 whitespace-nowrap rounded-md px-2 py-1 text-xs opacity-0 transition-opacity glass group-hover:opacity-100">
            {s.label}
          </span>
        </a>
      ))}
    </nav>
  );
}
