"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Soap bubbles drifting up behind a section. Purely decorative. */
export function Bubbles({ count = 10 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      {Array.from({ length: count }, (_, i) => {
        const size = 8 + ((i * 37) % 26);
        return (
          <span
            key={i}
            className="bubble absolute bottom-[-60px] rounded-full"
            style={{ left: `${(i * 53) % 100}%`, width: size, height: size, animationDuration: `${9 + ((i * 7) % 9)}s`, animationDelay: `${-((i * 13) % 14)}s` }}
          />
        );
      })}
    </div>
  );
}

/** A soft light that follows the pointer over any element marked data-spotlight. */
export function SpotlightTracker() {
  const pathname = usePathname();
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    function onMove(event: PointerEvent) {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-spotlight]");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      target.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    }
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, [pathname]);
  return null;
}
