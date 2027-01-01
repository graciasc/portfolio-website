import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { MoonStar, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useLocation } from "react-router";
import { Button } from "./ui/button";

gsap.registerPlugin(useGSAP);

const reducedMotion = "(prefers-reduced-motion: reduce)";
const revealLayer = "::view-transition-new(root)";
type Theme = "light" | "dark";

function revealTheme(button: HTMLButtonElement, apply: () => void) {
  const media = window.matchMedia(reducedMotion);
  if (media.matches || !document.startViewTransition ||
      typeof KeyframeEffect === "undefined" || !("pseudoElement" in KeyframeEffect.prototype)) {
    apply();
    return;
  }

  const root = document.documentElement;
  const { left, top, width, height } = button.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
  let tween: gsap.core.Tween | undefined;
  let mask: Animation | undefined;

  root.classList.add("theme-reveal");
  const transition = document.startViewTransition(() => flushSync(apply));

  function stopForMotion() {
    if (media.matches) transition.skipTransition();
  }

  function finish() {
    tween?.kill();
    mask?.cancel();
    media.removeEventListener("change", stopForMotion);
  }

  media.addEventListener("change", stopForMotion);
  void transition.finished.then(finish, finish);
  void transition.ready.then(() => {
    if (media.matches) return;
    // WAAPI targets the browser's snapshot; GSAP drives the reveal's progress.
    const animation = root.animate([
      { clipPath: `circle(0px at ${x}px ${y}px)` },
      { clipPath: `circle(${radius}px at ${x}px ${y}px)` },
    ], { duration: 1000, fill: "both", pseudoElement: revealLayer });
    mask = animation;
    animation.pause();
    animation.currentTime = 0;
    tween = gsap.to(animation, {
      currentTime: 1000,
      duration: 0.65,
      ease: "power3.inOut",
      onComplete: () => animation.finish(),
    });
  }).catch(() => transition.skipTransition());

  return transition;
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { key } = useLocation();
  const [mounted, setMounted] = useState(false);
  const glyph = useRef<HTMLSpanElement>(null);
  const previousTheme = useRef<string | undefined>(undefined);
  const pending = useRef<{ theme: Theme } | null>(null);
  const active = useRef<ViewTransition | undefined>(undefined);
  const isDark = mounted && resolvedTheme === "dark";

  useEffect(() => setMounted(true), []);

  useGSAP(() => () => {
    if (!active.current) return;
    active.current.skipTransition();
    active.current = undefined;
    document.documentElement.classList.remove("theme-reveal");
  }, { dependencies: [key], revertOnUpdate: true });

  useGSAP(() => {
    if (!mounted || !glyph.current) return;
    const previous = previousTheme.current;
    previousTheme.current = resolvedTheme;
    if (!previous || previous === resolvedTheme || window.matchMedia(reducedMotion).matches) return;

    const media = gsap.matchMedia(glyph.current);
    const icon = glyph.current;
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(icon, { rotation: isDark ? -95 : 95, scale: 0.55, duration: 0.55, ease: "back.out(1.8)", clearProps: "transform" });
    });
    return () => media.revert();
  }, { scope: glyph, dependencies: [mounted, resolvedTheme], revertOnUpdate: true });

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const choice = { theme: (pending.current?.theme ?? resolvedTheme) === "dark" ? "light" : "dark" } as const;
    pending.current = choice;
    active.current?.skipTransition();

    const transition = revealTheme(event.currentTarget, () => {
      if (pending.current !== choice) return;
      pending.current = null;
      setTheme(choice.theme);
    });
    active.current = transition;
    if (!transition) {
      document.documentElement.classList.remove("theme-reveal");
      return;
    }

    function clear() {
      if (active.current !== transition) return;
      active.current = undefined;
      document.documentElement.classList.remove("theme-reveal");
    }

    void transition.finished.then(clear, clear);
  }

  return (
    <Button
      className="theme-toggle"
      variant="outline"
      size="icon"
      aria-label="Dark mode"
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      disabled={!mounted}
      onClick={toggle}
    >
      <span className="theme-glyph" ref={glyph} aria-hidden="true">
        <Sun size={19} className="theme-sun" />
        <MoonStar size={19} className="theme-moon" />
      </span>
    </Button>
  );
}
