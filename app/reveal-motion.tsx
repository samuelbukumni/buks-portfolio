"use client";

import { useEffect } from "react";

const STAGGER_MS = [0, 65, 115, 150] as const;

export default function RevealMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motionQuery.matches) return;

    const selectors = [
      "#work > header",
      "#work article",
      "#story > div",
      "#learning > div",
      "#learning ol > li",
      "#contact > div",
    ];

    const targets = Array.from(document.querySelectorAll<HTMLElement>(selectors.join(", ")));
    if (!targets.length) return;

    // Assign capped non-uniform stagger offsets per sibling group so reveals read as a wave, not a queue.
    const parentCounts = new WeakMap<Element, number>();
    const pendingByTarget = new WeakMap<HTMLElement, number>();

    const cleanup = () => {
      targets.forEach((target) => {
        target.removeAttribute("data-reveal");
        target.style.removeProperty("--reveal-delay");
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let waveIdx = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const slot = Math.min(waveIdx, STAGGER_MS.length - 1);
          const groupSlot = pendingByTarget.get(el);
          const delay =
            groupSlot !== undefined
              ? STAGGER_MS[Math.min(groupSlot, STAGGER_MS.length - 1)]
              : STAGGER_MS[slot];
          el.style.setProperty("--reveal-delay", `${delay}ms`);
          el.setAttribute("data-reveal", "visible");
          observer.unobserve(el);
          waveIdx += 1;
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );

    const viewportGate = window.innerHeight * 0.94;
    targets.forEach((target) => {
      const rect = target.getBoundingClientRect();
      // Never hide elements already inside or above the viewport on initial load or hash jump.
      if (rect.top < viewportGate) {
        target.setAttribute("data-reveal", "visible");
        return;
      }
      const parent = target.parentElement;
      if (parent && (target.matches("#work article") || target.matches("#learning ol > li"))) {
        const count = parentCounts.get(parent) ?? 0;
        pendingByTarget.set(target, count % STAGGER_MS.length);
        parentCounts.set(parent, count + 1);
      }
      target.dataset.reveal = "waiting";
      observer.observe(target);
    });

    const onMotionChange = () => {
      if (!motionQuery.matches) {
        observer.disconnect();
        cleanup();
      }
    };
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      cleanup();
    };
  }, []);

  return null;
}
