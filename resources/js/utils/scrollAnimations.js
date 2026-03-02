/**
 * Scroll animation utilities for About page.
 * Uses GSAP + ScrollTrigger. Import gsap and ScrollTrigger in the page and register before use.
 *
 * Usage: pass gsap and ScrollTrigger from the component, or ensure they are registered globally.
 */

/**
 * Create a from-animation with ScrollTrigger for reveal on scroll.
 * @param {typeof import('gsap').gsap} gsap - GSAP instance
 * @param {string | Element} target - Selector or element
 * @param {object} options - gsap.from options (y, opacity, stagger, duration, ease)
 * @param {object} scrollTrigger - ScrollTrigger config (trigger, start, end, etc.)
 * @returns {import('gsap').core.Tween} tween
 */
export function revealOnScroll(gsap, target, options = {}, scrollTrigger = {}) {
  const defaults = {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    ...options,
  };
  return gsap.from(target, {
    ...defaults,
    scrollTrigger: {
      markers: false,
      once: false,
      ...scrollTrigger,
    },
  });
}

/**
 * Kill all ScrollTrigger instances (call in onBeforeUnmount).
 * @param {import('gsap').ScrollTrigger} ScrollTrigger
 */
export function killAllTriggers(ScrollTrigger) {
  ScrollTrigger.getAll().forEach((t) => t.kill());
}
