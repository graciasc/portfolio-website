import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP);

export function usePageMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = scope.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(root);

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const lines = root.querySelectorAll("[data-intro-line]");
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.from("[data-intro]", {
        opacity: 0.86,
        y: 12,
        duration: 0.56,
        stagger: 0.09,
        clearProps: "opacity,transform",
      }, 0);
      if (lines.length) {
        intro.from(lines, { y: 12, duration: 0.95, stagger: 0.12, clearProps: "transform" }, 0.09);
        intro.from("[data-signal-frame]", {
          opacity: 0,
          clipPath: "inset(0 100% 0 0)",
          duration: 1.06,
          clearProps: "opacity,clipPath",
        }, 0.18);
        intro.from("[data-signal-art] svg", {
          scale: 0.76,
          rotation: -14,
          transformOrigin: "50% 50%",
          duration: 1.45,
          clearProps: "transform,transformOrigin",
        }, 0.22);
        intro.fromTo("[data-signal-sweep]", { xPercent: -74, opacity: 0 }, {
          xPercent: 74,
          opacity: 0.8,
          duration: 1.18,
          ease: "power2.inOut",
          clearProps: "opacity,transform",
        }, 0.42);
      }

      const progress = root.querySelector("[data-scroll-progress]");
      if (progress) {
        gsap.to(progress, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
        });
      }

      for (const row of root.querySelectorAll("[data-project-row]")) {
        const preview = row.querySelector("[data-project-preview]");
        const reveal = gsap.timeline({
          scrollTrigger: { trigger: row, start: "top 90%", once: true },
          defaults: { ease: "power3.out", duration: 0.78 },
        });
        reveal.from(row.querySelectorAll("[data-row-copy]"), {
          opacity: 0.8,
          y: 24,
          stagger: 0.08,
          clearProps: "opacity,transform",
        }, 0);
        if (preview) {
          reveal.from(preview, {
            clipPath: "inset(0 0 15% 0)",
            y: 23,
            clearProps: "clipPath,transform",
          }, 0);
        }
      }
    });

    motion.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const frame = root.querySelector<HTMLElement>("[data-signal-frame]");
      const art = root.querySelector<HTMLElement>("[data-signal-art]");
      if (!frame || !art) return;

      const x = gsap.quickTo(art, "x", { duration: 0.55, ease: "power3.out" });
      const y = gsap.quickTo(art, "y", { duration: 0.55, ease: "power3.out" });
      const events = new AbortController();
      const options = { passive: true, signal: events.signal };
      let bounds: DOMRect | undefined;

      frame.addEventListener("pointerenter", () => { bounds = frame.getBoundingClientRect(); }, options);
      frame.addEventListener("pointermove", (event) => {
        if (!bounds) return;
        x(((event.clientX - bounds.left) / bounds.width - 0.5) * 18);
        y(((event.clientY - bounds.top) / bounds.height - 0.5) * 18);
      }, options);
      frame.addEventListener("pointerleave", () => {
        bounds = undefined;
        x(0);
        y(0);
      }, options);

      return () => events.abort();
    });

    return () => motion.revert();
  }, { scope });
}
