"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

export const EASE_OUT = "power3.out";
export const EASE_INOUT = "power3.inOut";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isTouch = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

/** Wrap every character of an element in a .char span. Keeps a11y via aria-label. */
export function splitChars(el: HTMLElement): HTMLElement[] {
  const text = el.textContent ?? "";
  el.setAttribute("aria-label", text);
  el.textContent = "";
  const frag = document.createDocumentFragment();
  const spans: HTMLElement[] = [];
  for (const ch of text) {
    const s = document.createElement("span");
    s.className = "char";
    s.textContent = ch === " " ? " " : ch;
    s.setAttribute("aria-hidden", "true");
    frag.appendChild(s);
    spans.push(s);
  }
  el.appendChild(frag);
  return spans;
}

/** Scroll-triggered rise of `.line-inner` elements inside a scope. */
export function revealLines(
  scope: HTMLElement,
  selector = ".line-inner",
  vars: gsap.TweenVars = {}
) {
  const targets = scope.querySelectorAll(selector);
  if (!targets.length) return;
  if (prefersReducedMotion()) return;
  gsap.set(targets, { yPercent: 115 });
  gsap.to(targets, {
    yPercent: 0,
    duration: 1.1,
    ease: EASE_OUT,
    stagger: 0.09,
    scrollTrigger: { trigger: scope, start: "top 82%" },
    ...vars,
  });
}

/** Simple fade-up reveal for a set of elements when scope enters viewport. */
export function fadeUp(
  scope: HTMLElement,
  targets: gsap.TweenTarget,
  vars: gsap.TweenVars = {}
) {
  if (prefersReducedMotion()) return;
  gsap.set(targets, { autoAlpha: 0, y: 36 });
  gsap.to(targets, {
    autoAlpha: 1,
    y: 0,
    duration: 1,
    ease: EASE_OUT,
    stagger: 0.08,
    scrollTrigger: { trigger: scope, start: "top 80%" },
    ...vars,
  });
}
