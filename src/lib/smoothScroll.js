import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Adds the gliding wheel/trackpad scroll and keeps in-page anchors in sync.
 * Touch devices keep their native momentum, and reduced motion turns the
 * whole thing off in favour of instant jumps.
 */

let lenis = null;

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function navOffset() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--nav-h");
  return (Number.parseFloat(raw) || 72) + 16;
}

function scrollToElement(target) {
  const top = Math.max(
    0,
    window.scrollY + target.getBoundingClientRect().top - navOffset()
  );

  if (lenis) {
    lenis.scrollTo(top);
    return;
  }

  window.scrollTo({
    top,
    behavior: reducedMotion() ? "auto" : "smooth",
  });
}

function onClick(event) {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link =
    event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;

  // The skip link must keep its native focus behaviour.
  if (!link || link.classList.contains("skip-link")) return;

  const hash = link.getAttribute("href");
  if (!hash || hash.length < 2) return;

  const target = document.getElementById(hash.slice(1));
  if (!target) return;

  event.preventDefault();
  scrollToElement(target);

  if (window.location.hash !== hash) {
    window.history.pushState(null, "", hash);
  }

  // Keep keyboard focus following the jump without a second scroll.
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

export function startSmoothScroll() {
  if (lenis || reducedMotion()) return;

  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.085,
    wheelMultiplier: 1,
    smoothWheel: true,
    syncTouch: false,
  });

  document.addEventListener("click", onClick);
}

export function stopSmoothScroll() {
  document.removeEventListener("click", onClick);
  lenis?.destroy();
  lenis = null;
}

/** Pause while a modal owns the screen. */
export function pauseScroll() {
  lenis?.stop();
}

export function resumeScroll() {
  lenis?.start();
}
