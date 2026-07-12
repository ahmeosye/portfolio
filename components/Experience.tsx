"use client";

import { useEffect, useRef } from "react";
import { gsap, EASE_OUT, prefersReducedMotion, revealLines } from "@/lib/anim";
import { experience } from "@/lib/data";

export default function Experience() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    revealLines(root.querySelector(".exp-head") as HTMLElement);
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // traveling line through the career
      gsap.fromTo(
        ".exp-line-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".exp-list",
            start: "top 65%",
            end: "bottom 60%",
            scrub: 0.4,
          },
        }
      );
      // each company becomes dominant as it enters
      gsap.utils.toArray<HTMLElement>(".exp-entry").forEach((entry) => {
        const company = entry.querySelector(".exp-company");
        const meta = entry.querySelectorAll(".exp-meta");
        gsap.fromTo(
          company,
          { autoAlpha: 0.12, y: 70, scale: 0.96 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: entry, start: "top 85%", end: "top 40%", scrub: 0.5 },
          }
        );
        gsap.set(meta, { autoAlpha: 0, y: 20 });
        gsap.to(meta, {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: EASE_OUT,
          scrollTrigger: { trigger: entry, start: "top 55%" },
        });
        // marker dot lights as entry centers
        gsap.fromTo(
          entry.querySelector(".exp-dot"),
          { backgroundColor: "rgba(241,239,232,0.2)", scale: 1 },
          {
            backgroundColor: "#4D68FF",
            scale: 1.6,
            duration: 0.4,
            scrollTrigger: { trigger: entry, start: "top 55%", toggleActions: "play none none reverse" },
          }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="experience"
      aria-label="Experience"
      className="relative px-6 py-32 md:px-10 md:py-44"
    >
      <div className="exp-head mb-24 md:mb-32">
        <p className="mono mb-10 text-ash">
          <span className="text-cobalt">03</span> — EXPERIENCE
        </p>
        <h2 className="display text-[clamp(2.6rem,8.5vw,8.5rem)] text-bone">
          <span className="line-mask">
            <span className="line-inner">A DECADE ACROSS</span>
          </span>
          <span className="line-mask">
            <span className="line-inner">
              DATA & <span className="text-cobalt">PRODUCTION</span>
            </span>
          </span>
        </h2>
      </div>

      <div className="exp-list relative">
        {/* timeline rail */}
        <div aria-hidden="true" className="absolute bottom-0 left-[3px] top-0 w-px bg-bone/10 md:left-1/2">
          <div className="exp-line-fill h-full w-full origin-top bg-cobalt" style={{ transform: "scaleY(0)" }} />
        </div>

        {experience.map((e, i) => (
          <div
            key={e.company}
            className="exp-entry relative grid gap-6 py-20 pl-10 md:grid-cols-2 md:gap-16 md:py-28 md:pl-0"
          >
            <span
              aria-hidden="true"
              className="exp-dot absolute left-0 top-[92px] block h-[7px] w-[7px] rounded-full bg-bone/20 md:left-1/2 md:-translate-x-[3px]"
            />
            <div className={`${i % 2 === 1 ? "md:order-2 md:pl-16" : "md:pr-16 md:text-right"}`}>
              <p className="exp-meta mono mb-4 text-cobalt">{e.years}</p>
              <h3 className="exp-company display text-[clamp(2.6rem,8vw,7.5rem)] leading-none text-bone">
                {e.company}
              </h3>
              <p className="exp-meta mono mt-4 text-ash">{e.role}</p>
            </div>
            <div
              className={`flex flex-col justify-end gap-5 ${i % 2 === 1 ? "md:order-1 md:items-end md:pr-16 md:text-right" : "md:pl-16"}`}
            >
              <p className="exp-meta max-w-sm text-[15px] leading-relaxed text-ash">{e.note}</p>
              <ul className={`flex flex-wrap gap-2 ${i % 2 === 1 ? "md:justify-end" : ""}`} aria-label="Domains">
                {e.domains.map((d) => (
                  <li key={d} className="exp-meta mono border border-bone/15 px-3 py-1.5 text-ash">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
