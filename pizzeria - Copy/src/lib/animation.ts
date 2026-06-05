import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Central GSAP setup + performance helpers.
 *
 * Everything here keeps the animations visually identical but cheaper to run,
 * so even older / weaker phones stay smooth:
 *   - `registerGsap()` registers ScrollTrigger once and applies a config that
 *     stops the mobile address-bar resize from constantly re-refreshing
 *     triggers (the #1 cause of scroll jank on phones).
 *   - `pauseOffscreen()` parks looping animations (marquees, spinning wheels,
 *     steam, rotating pizzas) whenever they scroll out of view, so the browser
 *     never burns frames on things nobody can see.
 *   - device / motion helpers let components trim purely decorative work on
 *     low-power devices without changing how anything looks when it runs.
 */

let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  registered = true;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({
    // Mobile browsers fire `resize` every time the URL bar shows/hides. Without
    // this, ScrollTrigger refreshes on every one of those → visible stutter.
    ignoreMobileResize: true,
  });
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Best-effort "is this a weak device?" check used only to trim decorative
 * extras (e.g. fewer steam puffs). Never removes a whole animation.
 */
export function isLowPowerDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4)
    return true;
  return false;
}

type Anim = gsap.core.Animation;

/**
 * Plays the given animation(s) only while `trigger` is in the viewport and
 * pauses them otherwise. Animations should be created with `paused: true`.
 * Returns the ScrollTrigger (auto-cleaned when created inside `useGSAP`).
 */
export function pauseOffscreen(
  trigger: Element | null,
  anims: Anim | Anim[],
): ScrollTrigger | undefined {
  if (!trigger) return;
  registerGsap();
  const list = Array.isArray(anims) ? anims : [anims];
  if (!list.length) return;

  const apply = (active: boolean) =>
    list.forEach((a) => (active ? a.play() : a.pause()));

  const st = ScrollTrigger.create({
    trigger,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => apply(self.isActive),
  });

  // ScrollTrigger's onToggle only fires on a *change*; seed the correct state
  // for elements that are already on/off screen at creation time.
  const rect = trigger.getBoundingClientRect();
  apply(rect.top < window.innerHeight && rect.bottom > 0);

  return st;
}
