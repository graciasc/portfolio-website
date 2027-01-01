import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function usePageMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const root = scope.current;
    if (!root) return;

    const motion = gsap.matchMedia(root);

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.from("[data-intro]", {
        y: 10, duration: 0.55, stagger: 0.09, clearProps: "transform",
      }, 0);

      const stage = root.querySelector("[data-workbench-stage]");
      if (stage) {
        intro.from("[data-intro-line]", { y: 18, duration: 0.85, stagger: 0.1, clearProps: "transform" }, 0.08);
        intro.from("[data-workbench-editor]", {
          y: 20, duration: 0.9, clearProps: "transform",
        }, 0.15);
        intro.from("[data-code-line]", {
          opacity: 0.82, x: 8, duration: 0.42, stagger: 0.065, clearProps: "opacity,transform",
        }, 0.32);
        intro.from("[data-workbench-stamp]", {
          y: -18, scale: 1.13, opacity: 0.7, duration: 0.58, ease: "back.out(1.6)", clearProps: "opacity,transform",
        }, 0.8);
        intro.fromTo("[data-workbench-scan]", { xPercent: -100, opacity: 0 }, {
          keyframes: [{ opacity: 0.85, duration: 0.18 }, { opacity: 0, duration: 0.82 }],
          xPercent: 400,
          duration: 1,
          ease: "power1.inOut",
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

      for (const card of root.querySelectorAll("[data-project-card]")) {
        gsap.timeline({
          scrollTrigger: { trigger: card, start: "top 92%", once: true },
          defaults: { ease: "power3.out", duration: 0.68 },
        }).from(card.querySelectorAll("[data-preview-media]"), {
          clipPath: "inset(0 0 9% 0)",
          clearProps: "clipPath",
        }, 0).from(card.querySelectorAll("[data-project-copy]"), {
          y: 13,
          stagger: 0.045,
          clearProps: "transform",
        }, 0.06);
      }
    });

    motion.add("(prefers-reduced-motion: no-preference) and (width >= 64rem) and (hover: hover) and (pointer: fine)", () => {
      const stage = root.querySelector<HTMLElement>("[data-workbench-stage]");
      const tilt = root.querySelector<HTMLElement>("[data-workbench-tilt]");
      if (!stage || !tilt) return;

      const x = gsap.quickTo(tilt, "rotationY", { duration: 0.45, ease: "power3.out" });
      const y = gsap.quickTo(tilt, "rotationX", { duration: 0.45, ease: "power3.out" });
      const events = new AbortController();
      const options = { passive: true, signal: events.signal };

      stage.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        const { left, top, width, height } = stage.getBoundingClientRect();
        x(((event.clientX - left) / width - 0.5) * 8);
        y(((event.clientY - top) / height - 0.5) * -7);
      }, options);
      stage.addEventListener("pointerleave", () => {
        x(0);
        y(0);
      }, options);

      return () => events.abort();
    });

    return () => motion.revert();
  }, { scope });
}
