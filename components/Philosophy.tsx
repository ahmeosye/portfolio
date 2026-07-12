"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/anim";
import { principles } from "@/lib/data";

export default function Philosophy() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = rootRef.current!;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".ph-block").forEach((block) => {
        gsap.fromTo(
          block,
          { autoAlpha: 0, y: 44 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: block, start: "top 82%" },
          }
        );
      });
      gsap.fromTo(
        ".ph-marker",
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 1.4,
          scrollTrigger: { trigger: root, start: "top 75%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Working philosophy"
      className="relative border-t border-bone/10 bg-[#0E0E0D] px-6 py-36 md:px-10 md:py-52"
    >
      <p className="ph-marker mono mb-24 text-ash md:mb-32">
        <span className="text-cobalt">05</span> — WORKING PHILOSOPHY
      </p>

      <div className="mx-auto flex max-w-4xl flex-col gap-24 md:gap-32">
        {principles.map((p, i) => (
          <div key={p.title} className="ph-block">
            <p className="mono mb-6 text-cobalt">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="display mb-5 text-[clamp(1.9rem,4.6vw,3.8rem)] text-bone">{p.title}</h3>
            <p className="max-w-lg text-[15px] leading-relaxed text-ash md:text-base">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
