"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, EASE_INOUT, EASE_OUT, prefersReducedMotion } from "@/lib/anim";
import { navLinks } from "@/lib/data";
import { useShell } from "./Shell";

export default function Nav() {
  const { introDone, scrollTo, lockScroll } = useShell();
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef(open);
  openRef.current = open;

  // normalize the SSR inline transform into GSAP-tracked yPercent
  useEffect(() => {
    const overlay = overlayRef.current!;
    overlay.style.transform = "";
    gsap.set(overlay, { yPercent: -100 });
  }, []);

  // bar entrance after preloader
  useEffect(() => {
    if (!introDone || prefersReducedMotion()) return;
    const items = barRef.current!.querySelectorAll(".nav-item");
    gsap.fromTo(
      items,
      { y: -18, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.06, ease: EASE_OUT, delay: 0.4 }
    );
  }, [introDone]);

  const toggle = useCallback(
    (next: boolean) => {
      setOpen(next);
      lockScroll(next);
      const overlay = overlayRef.current!;
      const links = overlay.querySelectorAll(".menu-link");
      const meta = overlay.querySelectorAll(".menu-meta");
      if (prefersReducedMotion()) {
        gsap.set(overlay, { yPercent: next ? 0 : -100 });
        gsap.set([links, meta], { autoAlpha: next ? 1 : 0, y: 0 });
        return;
      }
      if (next) {
        gsap
          .timeline()
          .to(overlay, { yPercent: 0, duration: 0.85, ease: EASE_INOUT })
          .fromTo(
            links,
            { yPercent: 120 },
            { yPercent: 0, duration: 0.8, stagger: 0.07, ease: EASE_OUT },
            "-=0.35"
          )
          .fromTo(
            meta,
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.05 },
            "-=0.5"
          );
      } else {
        gsap.to(overlay, { yPercent: -100, duration: 0.7, ease: EASE_INOUT });
      }
    },
    [lockScroll]
  );

  // Esc closes the menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openRef.current) {
        toggle(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  const go = (href: string) => {
    if (openRef.current) toggle(false);
    // let the overlay start closing before the scroll begins
    setTimeout(() => scrollTo(href), 80);
  };

  return (
    <>
      <header
        ref={barRef}
        className="fixed inset-x-0 top-0 z-[60] flex items-center justify-between px-6 py-5 md:px-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,11,11,0.88) 0%, rgba(11,11,11,0.55) 55%, transparent 100%)",
        }}
      >
        <button
          onClick={() => go("#top")}
          data-cursor="nav"
          aria-label="Back to top — Ahmeduddin Syed"
          className="nav-item mono text-bone transition-colors hover:text-cobalt"
        >
          AHMEDUDDIN<span className="text-cobalt">—</span>SYED
        </button>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              data-cursor="nav"
              className="nav-item mono u-line text-ash transition-colors hover:text-bone"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <button
          ref={menuBtnRef}
          onClick={() => toggle(!open)}
          data-cursor="nav"
          aria-expanded={open}
          aria-controls="site-menu"
          className="nav-item mono flex items-center gap-3 text-bone md:hidden"
        >
          {open ? "CLOSE" : "MENU"}
          <span className="relative block h-[10px] w-6">
            <span
              className={`absolute left-0 top-0 block h-px w-full bg-bone transition-transform duration-300 ${open ? "translate-y-[4.5px] rotate-45" : ""}`}
            />
            <span
              className={`absolute bottom-0 left-0 block h-px w-full bg-bone transition-transform duration-300 ${open ? "-translate-y-[4.5px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </header>

      {/* fullscreen menu */}
      <div
        ref={overlayRef}
        id="site-menu"
        aria-hidden={!open}
        className="fixed inset-0 z-[55] flex flex-col justify-between bg-[#101010] px-6 pb-10 pt-28 md:px-10"
        style={{ transform: "translateY(-100%)" }}
      >
        <nav aria-label="Menu" className="flex flex-col gap-1">
          {navLinks.map((l) => (
            <div key={l.href} className="line-mask">
              <button
                onClick={() => go(l.href)}
                data-cursor="nav"
                tabIndex={open ? 0 : -1}
                className="menu-link group flex items-baseline gap-4 text-left"
              >
                <span className="mono text-cobalt">{l.index}</span>
                <span className="display text-[clamp(2.8rem,11vw,6.5rem)] text-bone transition-colors duration-300 group-hover:text-cobalt">
                  {l.label}
                </span>
              </button>
            </div>
          ))}
        </nav>
        <div className="flex items-end justify-between">
          <p className="menu-meta mono text-ash">
            CHICAGO, USA
            <br />
            SENIOR AI/ML ENGINEER
          </p>
          <p className="menu-meta mono text-ash">INTELLIGENCE, ENGINEERED.</p>
        </div>
      </div>
    </>
  );
}
