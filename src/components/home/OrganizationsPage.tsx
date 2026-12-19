import { Clapperboard, GraduationCap, Handshake, HeartPulse, Landmark, Sprout } from "lucide-react";
import type { CSSProperties } from "react";

import { featured, orgFocus, others } from "@/data/organizations";

import { Reveal, SITE, Tilt } from "./primitives";

const featuredIcons = [Clapperboard, HeartPulse];
const otherIcons = [Handshake, Landmark, Sprout, GraduationCap];
const headline = "تجربه سازمانی".split(" ");

/** Lights the matching tower in the 3D backdrop while the visitor points at or focuses a card. */
const focusProps = (index: number) => ({
  onPointerEnter: () => {
    orgFocus.index = index;
  },
  onPointerLeave: () => {
    orgFocus.index = -1;
  },
  onFocus: () => {
    orgFocus.index = index;
  },
  onBlur: () => {
    orgFocus.index = -1;
  },
});

export function OrgHero() {
  return (
    <section id="org-hero" className="relative flex min-h-[72vh] items-center overflow-hidden pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-8">
        <div className="max-lg:pt-64">
          <span className="kicker fade-up">ENTERPRISE</span>
          <h1 className="mt-5 text-5xl font-black leading-[1.3] text-balance sm:text-7xl sm:leading-[1.25] lg:text-8xl lg:leading-[1.2]">
            {headline.map((word, i) => (
              <span key={i}>
                <span className="hero-word text-gradient" style={{ "--w": i } as CSSProperties}>
                  {word}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="fade-up mt-6 max-w-xl text-lg leading-9 text-muted-foreground sm:text-xl sm:leading-10" style={{ "--d": "500ms" } as CSSProperties}>
            مطالعات موردی تأییدشده و معرفی سازمان‌های همکار.
          </p>
          <div className="fade-up mt-9 flex flex-wrap gap-3" style={{ "--d": "680ms" } as CSSProperties}>
            <a href="#case-studies" className="press-3d rounded-xl border border-border bg-card/70 px-5 py-3 text-sm font-bold">
              مطالعات موردی
            </a>
            <a href="#other-organizations" className="press-3d rounded-xl border border-border bg-card/70 px-5 py-3 text-sm font-bold">
              سایر همکاری‌های سازمانی
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CaseStudies() {
  return (
    <section id="case-studies" aria-label="مطالعات موردی" className="relative scroll-mt-20 pb-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:px-8">
        {featured.map((org, i) => {
          const Icon = featuredIcons[i] ?? Landmark;
          return (
            <Reveal key={org.id} delay={i * 120}>
              <Tilt className="glass rounded-[2rem] shadow-[var(--shadow-deep)]" max={5}>
                <a
                  href={`${SITE}/organizations/${org.id}`}
                  {...focusProps(i)}
                  className="preserve-3d grid items-center gap-8 rounded-[2rem] p-7 sm:p-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-12"
                >
                  <div className="preserve-3d">
                    <div className="flex items-center justify-between gap-4">
                      <span className="z-pop-1 text-7xl font-black text-primary/50 sm:text-8xl" dir="ltr">0{i + 1}</span>
                      <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{org.sector}</span>
                    </div>
                    <h2 className="z-pop-3 mt-6 text-3xl font-black leading-[1.5] sm:text-4xl sm:leading-[1.5] lg:text-5xl lg:leading-[1.4]">{org.name}</h2>
                    <p className="z-pop-2 mt-3 text-xl font-bold text-primary-glow sm:text-2xl">{org.product}</p>
                    <dl className="z-pop-1 mt-7 grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
                      <div>
                        <dt className="text-sm font-bold">زمینه همکاری</dt>
                        <dd className="mt-1 text-sm leading-7 text-muted-foreground">{org.sector}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-bold">محصول مرتبط</dt>
                        <dd className="mt-1 text-sm leading-7 text-muted-foreground">{org.summary}</dd>
                      </div>
                    </dl>
                  </div>
                  <div aria-hidden="true" className="case-plates z-pop-2 hidden h-64 place-items-center lg:grid">
                    <div>
                      {[0, 1, 2].map((n) => (
                        <i key={n} style={{ "--n": n } as CSSProperties}>
                          {n === 2 ? <Icon className="size-12" /> : null}
                        </i>
                      ))}
                    </div>
                  </div>
                </a>
              </Tilt>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function OtherOrganizations() {
  return (
    <section id="other-organizations" aria-labelledby="other-organizations-title" className="relative scroll-mt-20 py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mb-10">
          <h2 id="other-organizations-title" className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            سایر همکاری‌های سازمانی
          </h2>
        </Reveal>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((org, i) => {
            const Icon = otherIcons[i] ?? Landmark;
            return (
              <li key={org.id}>
                <Reveal delay={i * 110} className="h-full">
                  <Tilt className="pillar glass h-full rounded-3xl" max={13}>
                    <a href={`${SITE}/organizations/${org.id}`} {...focusProps(featured.length + i)} className="preserve-3d block h-full rounded-3xl p-7">
                      <span className="flex items-start justify-between">
                        <span className="z-pop-3 grid size-14 place-items-center rounded-2xl bg-[image:var(--gradient-cobalt)] text-primary-foreground shadow-[var(--shadow-glow)]">
                          <Icon className="size-7" aria-hidden="true" />
                        </span>
                        <span aria-hidden="true" className="z-pop-1 text-5xl font-black text-foreground/15" dir="ltr">
                          0{featured.length + i + 1}
                        </span>
                      </span>
                      <span className="z-pop-2 mt-6 block text-xl font-black leading-9">{org.name}</span>
                      <span className="z-pop-1 mt-2 block text-sm leading-7 text-muted-foreground">{org.sector}</span>
                    </a>
                  </Tilt>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
