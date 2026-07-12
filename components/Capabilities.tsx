"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, EASE_OUT, prefersReducedMotion, revealLines } from "@/lib/anim";
import { capabilities } from "@/lib/data";

export default function Capabilities() {
  const rootRef = useRef<HTMLElement>(null);
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  useEffect(() => {
    const root = rootRef.current!;
    revealLines(root.querySelector(".cap-head") as HTMLElement);
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const rows = root.querySelectorAll(".cap-item");
      gsap.set(rows, { autoAlpha: 0, y: 40 });
      gsap.to(rows, {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.07,
        ease: EASE_OUT,
        scrollTrigger: { trigger: ".cap-list", start: "top 78%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const ghost = openIdx !== null ? capabilities[openIdx].index : "AI";

  return (
    <section
      ref={rootRef}
      id="capabilities"
      aria-label="Capabilities"
      className="relative overflow-hidden px-6 py-32 md:px-10 md:py-44"
    >
      {/* ghost index backdrop */}
      <span
        aria-hidden="true"
        className="display pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 select-none text-[34rem] leading-none text-transparent transition-opacity duration-700 lg:block"
        style={{ WebkitTextStroke: "1px rgba(77,104,255,0.14)" }}
        key={ghost}
      >
        {ghost}
      </span>

      <div className="cap-head relative mb-20 md:mb-28">
        <p className="mono mb-10 text-ash">
          <span className="text-cobalt">04</span> — CAPABILITIES
        </p>
        <h2 className="display max-w-5xl text-[clamp(2.4rem,7vw,7rem)] text-bone">
          <span className="line-mask">
            <span className="line-inner">FROM MODEL DEVELOPMENT</span>
          </span>
          <span className="line-mask">
            <span className="line-inner">
              TO PRODUCTION <span className="text-cobalt">INTELLIGENCE.</span>
            </span>
          </span>
        </h2>
      </div>

      <ul className="cap-list relative">
        {capabilities.map((c, i) => {
          const open = openIdx === i;
          return (
            <li key={c.index} className="cap-item border-t border-bone/10 last:border-b">
              <button
                className="cap-row group flex w-full items-baseline gap-6 py-6 text-left md:gap-10 md:py-7"
                aria-expanded={open}
                data-cursor="nav"
                onClick={() => setOpenIdx(open ? null : i)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setOpenIdx(i);
                }}
              >
                <span className={`mono transition-colors duration-300 ${open ? "text-cobalt" : "text-ash"}`}>
                  {c.index}
                </span>
                <span
                  className={`display text-[clamp(1.7rem,4.6vw,4.3rem)] transition-all duration-500 ${
                    open ? "translate-x-3 text-bone md:translate-x-6" : "text-bone/60 group-hover:text-bone"
                  }`}
                >
                  {c.title}
                </span>
                <span
                  className={`mono ml-auto hidden transition-colors duration-300 sm:block ${open ? "text-cobalt" : "text-ash/50"}`}
                >
                  {open ? "−" : "+"}
                </span>
              </button>
              <div className={`cap-panel ${open ? "is-open" : ""}`} aria-hidden={!open}>
                <div>
                  <div className="flex flex-col gap-5 pb-8 pl-12 pr-2 md:flex-row md:items-end md:justify-between md:pl-[72px]">
                    <p className="max-w-md text-[15px] leading-relaxed text-ash">{c.blurb}</p>
                    <ul className="flex flex-wrap gap-2" aria-label={`${c.title} technologies`}>
                      {c.tech.map((t, ti) => (
                        <li
                          key={t}
                          className="mono border border-cobalt/30 px-3 py-1.5 text-bone/80"
                          style={{
                            transition: `opacity .5s ${ti * 70}ms, transform .5s ${ti * 70}ms`,
                            opacity: open ? 1 : 0,
                            transform: open ? "none" : "translateY(8px)",
                          }}
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
