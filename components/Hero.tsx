"use client";

import { useEffect, useRef } from "react";
import { gsap, EASE_OUT, prefersReducedMotion, splitChars } from "@/lib/anim";
import { roles } from "@/lib/data";
import { useShell } from "./Shell";
import HeroCanvas from "./HeroCanvas";

export default function Hero() {
  const { introDone } = useShell();
  const rootRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);

  // entrance choreography, released by the preloader
  useEffect(() => {
    if (!introDone) return;
    const root = rootRef.current!;
    if (prefersReducedMotion()) {
      gsap.set(root.querySelectorAll(".hero-meta, .hero-sub, .hero-role"), { autoAlpha: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      const lines = nameRef.current!.querySelectorAll<HTMLElement>(".hero-line");
      const tl = gsap.timeline({ delay: 0.15 });
      lines.forEach((line, i) => {
        const chars = splitChars(line);
        gsap.set(chars, { yPercent: 115 });
        tl.to(
          chars,
          { yPercent: 0, duration: 1.15, ease: EASE_OUT, stagger: 0.035 },
          i * 0.14
        );
      });
      tl.fromTo(
        ".hero-sub",
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 1, ease: EASE_OUT },
        0.7
      )
        .fromTo(
          ".hero-role",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE_OUT },
          0.85
        )
        .fromTo(
          ".hero-meta",
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE_OUT, stagger: 0.08 },
          1.0
        );

      // content drifts up slightly as the visitor leaves the hero
      gsap.to(".hero-content", {
        yPercent: -12,
        autoAlpha: 0.25,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom 30%", scrub: 0.6 },
      });
    }, root);
    return () => ctx.revert();
  }, [introDone]);

  // rotating discipline line
  useEffect(() => {
    if (!introDone) return;
    const el = roleRef.current!;
    let i = 0;
    const rm = prefersReducedMotion();
    const timer = setInterval(() => {
      i = (i + 1) % roles.length;
      if (rm) {
        el.textContent = roles[i];
        return;
      }
      gsap.to(el, {
        yPercent: -115,
        duration: 0.45,
        ease: "power2.in",
        onComplete: () => {
          el.textContent = roles[i];
          gsap.set(el, { yPercent: 115 });
          gsap.to(el, { yPercent: 0, duration: 0.45, ease: "power2.out" });
        },
      });
    }, 2600);
    return () => clearInterval(timer);
  }, [introDone]);

  const energize = (on: boolean) => () =>
    window.dispatchEvent(new CustomEvent("hero-energy", { detail: { on } }));

  return (
    <section
      ref={rootRef}
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden"
    >
      {/* CSS fallback field + WebGL layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 68% 42%, rgba(77,104,255,0.07), transparent 42%), radial-gradient(rgba(241,239,232,0.05) 1px, transparent 1px)",
          backgroundSize: "auto, 44px 44px",
        }}
      />
      <HeroCanvas introDone={introDone} />

      <div className="hero-content relative z-10 px-6 md:px-10">
        <p className="hero-meta mono mb-6 text-ash opacity-0">
          <span className="mr-2 inline-block h-[7px] w-[7px] animate-pulse rounded-full bg-cobalt align-middle" />
          AVAILABLE FOR SENIOR AI/ML OPPORTUNITIES
        </p>

        <h1 ref={nameRef} aria-label="Ahmeduddin Syed" className="display text-bone">
          <span className="line-mask">
            <span className="hero-line block text-[clamp(3.4rem,14.5vw,13.5rem)]">AHMEDUDDIN</span>
          </span>
          <span className="line-mask">
            <span className="hero-line block text-[clamp(3.4rem,14.5vw,13.5rem)]">
              SYED<span className="text-cobalt">.</span>
            </span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
          <p className="hero-sub max-w-md text-[15px] leading-relaxed text-ash opacity-0 md:text-base">
            Senior AI/ML Engineer building production-grade machine learning,
            Generative&nbsp;AI, and agentic systems.
          </p>

          <div
            className="hero-role opacity-0"
            onPointerEnter={energize(true)}
            onPointerLeave={energize(false)}
          >
            <p className="mono mb-2 text-ash">FOCUS /</p>
            <span className="line-mask">
              <span
                ref={roleRef}
                className="display block text-[clamp(1.6rem,4vw,2.9rem)] text-cobalt"
              >
                {roles[0]}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* corner metadata */}
      <div className="pointer-events-none absolute inset-x-6 bottom-6 z-10 flex items-end justify-between md:inset-x-10">
        <p className="hero-meta mono text-ash opacity-0">
          CHICAGO, USA
          <br />
          41.8781° N — 87.6298° W
        </p>
        <p className="hero-meta mono hidden text-center text-ash opacity-0 md:block">
          12+ YEARS
          <br />
          OF EXPERIENCE
        </p>
        <p className="hero-meta mono flex items-center gap-3 text-ash opacity-0">
          SCROLL TO EXPLORE
          <span className="relative block h-10 w-px overflow-hidden bg-bone/15">
            <span className="absolute left-0 top-0 block h-1/2 w-full animate-[scrollhint_1.8s_ease-in-out_infinite] bg-cobalt" />
          </span>
        </p>
      </div>
    </section>
  );
}
