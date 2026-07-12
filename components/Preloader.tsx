"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, EASE_INOUT, prefersReducedMotion } from "@/lib/anim";
import { loaderLabels } from "@/lib/data";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [gone, setGone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const root = rootRef.current!;
    if (prefersReducedMotion()) {
      const t = setTimeout(() => {
        setGone(true);
        doneRef.current();
      }, 250);
      return () => clearTimeout(t);
    }

    const state = { p: 0 };
    let labelIdx = 0;
    const labelTimer = setInterval(() => {
      labelIdx = (labelIdx + 1) % loaderLabels.length;
      if (labelRef.current) labelRef.current.textContent = loaderLabels[labelIdx];
    }, 480);

    const tl = gsap.timeline({
      onComplete: () => {
        doneRef.current();
        setGone(true);
      },
    });

    tl.to(state, {
      p: 100,
      duration: 2.1,
      ease: "power2.inOut",
      onUpdate: () => {
        const v = Math.round(state.p);
        if (pctRef.current) pctRef.current.textContent = String(v);
        if (barRef.current) barRef.current.style.transform = `scaleX(${state.p / 100})`;
      },
    })
      .to(".pre-fade", { autoAlpha: 0, y: -22, duration: 0.5, ease: "power2.in", stagger: 0.05 }, ">-0.1")
      .to(root, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1,
        ease: EASE_INOUT,
      }, ">-0.05");

    return () => {
      clearInterval(labelTimer);
      tl.kill();
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[80] bg-ink"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div className="absolute inset-x-6 top-6 flex items-center justify-between md:inset-x-10">
        <span className="pre-fade mono text-ash">
          AS — <span ref={labelRef}>{loaderLabels[0]}</span>
        </span>
        <span className="pre-fade mono text-ash">INTELLIGENCE, ENGINEERED.</span>
      </div>

      <div className="absolute bottom-5 right-6 md:right-10">
        <span className="pre-fade display block text-[clamp(6rem,22vw,17rem)] leading-none text-bone">
          <span ref={pctRef}>0</span>
          <span className="text-cobalt">%</span>
        </span>
      </div>

      <div className="absolute inset-x-6 bottom-4 md:inset-x-10">
        <div
          ref={barRef}
          className="h-px w-full origin-left bg-cobalt"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </div>
  );
}
