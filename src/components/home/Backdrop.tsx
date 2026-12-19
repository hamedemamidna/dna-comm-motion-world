import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef } from "react";

const HelixScene = lazy(() => import("./HelixScene"));
const WorldsScene = lazy(() => import("./WorldsScene"));
const CapabilityScene = lazy(() => import("./CapabilityScene"));
const OrgScene = lazy(() => import("./OrgScene"));

/** Fixed 3D scene behind the whole page; it dims once the visitor scrolls past the hero. */
export function Backdrop({ scene = "helix" }: { scene?: "helix" | "worlds" | "capabilities" | "organizations" }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const progress = Math.min(1, window.scrollY / (window.innerHeight * 0.9));
      el.style.opacity = String(1 - progress * 0.72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,color-mix(in_oklab,var(--primary)_32%,transparent),transparent_55%),radial-gradient(ellipse_at_90%_90%,color-mix(in_oklab,var(--primary-glow)_14%,transparent),transparent_50%)]" />
      <div ref={ref} className="absolute inset-0 max-lg:opacity-60">
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            {scene === "worlds" ? <WorldsScene /> : scene === "capabilities" ? <CapabilityScene /> : scene === "organizations" ? <OrgScene /> : <HelixScene />}
          </Suspense>
        </ClientOnly>
      </div>
    </div>
  );
}
