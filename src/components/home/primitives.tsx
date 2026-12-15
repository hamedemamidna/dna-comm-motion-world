import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export const SITE = "https://dnacomm.ir";

/** Fades and swings its children into place the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible}
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/** Tilts toward the pointer; children with z-pop-* classes float above the surface. */
export function Tilt({
  children,
  className,
  max = 9,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={cn("tilt", className)}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--ry", `${(px - 0.5) * max * 2}deg`);
        el.style.setProperty("--rx", `${(0.5 - py) * max * 2}deg`);
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
        el.style.setProperty("--glare", "1");
      }}
      onPointerLeave={() => {
        const el = ref.current;
        if (!el) return;
        el.style.setProperty("--ry", "0deg");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--glare", "0");
      }}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  kicker,
  title,
  lead,
  action,
  id,
}: {
  kicker: string;
  title: string;
  lead?: string;
  action?: ReactNode;
  id?: string;
}) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-2xl">
        <span className="kicker">{kicker}</span>
        <h2 id={id} className="mt-3 text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {lead ? <p className="mt-4 text-base leading-8 text-muted-foreground sm:text-lg">{lead}</p> : null}
      </div>
      {action}
    </Reveal>
  );
}

export const textLinkClass =
  "inline-flex items-center gap-1 border-b border-primary-glow/50 pb-0.5 text-sm font-semibold text-foreground transition-colors hover:border-primary-glow hover:text-primary-glow";

export function TextLink({
  href,
  children,
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(textLinkClass, className)}
    >
      {children}
    </a>
  );
}

export function ButtonLink({
  href,
  children,
  external,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5",
        variant === "primary"
          ? "bg-primary text-primary-foreground shadow-[var(--shadow-glow)] hover:bg-primary-glow hover:text-background"
          : "border border-border bg-card/60 text-foreground hover:border-primary-glow",
        className,
      )}
    >
      {children}
    </a>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)} dir="ltr">
      <svg viewBox="0 0 64 64" className="size-8" aria-hidden="true">
        <path d="M22 8c0 12 20 12 20 24S22 44 22 56" fill="none" stroke="var(--primary-glow)" strokeWidth="6" strokeLinecap="round" />
        <path d="M42 8c0 12-20 12-20 24s20 12 20 24" fill="none" stroke="var(--cream)" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-xl font-extrabold tracking-tight">
          DNA<span className="font-normal">comm</span>
        </span>
        <span className="mt-1 text-[0.55rem] font-semibold tracking-[0.32em] text-muted-foreground">ELEMENTAL</span>
      </span>
    </span>
  );
}
