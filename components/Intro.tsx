"use client";

import { useEffect, useRef } from "react";
import { gsap, EASE_OUT, prefersReducedMotion, fadeUp } from "@/lib/anim";

const STATEMENT: Array<Array<{ t: string; kw?: boolean }>> = [
  [{ t: "I " }, { t: "ENGINEER", kw: true }, { t: " AI" }],
  [{ t: "SYSTEMS THAT MOVE" }],
  [{ t: "FROM EXPERIMENTATION" }],
  [{ t: "TO " }, { t: "PRODUCTION", kw: true }, { t: "." }],
];

const PIPELINE = ["DATA", "MODELS", "AGENTS", "DEPLOYMENT", "EVALUATION"];

export default function Intro() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // oversized statement, line by line
      const inners = root.querySelectorAll<HTMLElement>(".stmt .line-inner");
      gsap.set(inners, { yPercent: 115 });
      inners.forEach((inner) => {
        gsap.to(inner, {
          yPercent: 0,
          duration: 1.15,
          ease: EASE_OUT,
          scrollTrigger: { trigger: inner.parentElement, start: "top 86%" },
          onComplete: () => {
            // keywords flash cobalt as they land, then settle
            inner.querySelectorAll(".kw").forEach((kw) => {
              kw.classList.add("is-lit");
              setTimeout(() => kw.classList.remove("is-lit"), 1400);
            });
          },
        });
      });

      fadeUp(root.querySelector(".intro-copy") as HTMLElement, ".intro-copy p", {});

      // pipeline assembles as it scrolls into view
      const nodes = root.querySelectorAll(".pipe-node");
      const links = root.querySelectorAll(".pipe-link span");
      gsap.set(nodes, { autoAlpha: 0, y: 18 });
      gsap.set(links, { scaleX: 0 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".pipeline", start: "top 80%" },
      });
      nodes.forEach((n, i) => {
        tl.to(n, { autoAlpha: 1, y: 0, duration: 0.5, ease: EASE_OUT }, i * 0.28);
        if (links[i]) tl.to(links[i], { scaleX: 1, duration: 0.34, ease: "power2.inOut" }, i * 0.28 + 0.3);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} aria-label="Introduction statement" className="relative px-6 py-32 md:px-10 md:py-44">
      <p className="mono mb-14 text-ash">
        <span className="text-cobalt">01</span> — INTRODUCTION
      </p>

      <h2 className="stmt display text-[clamp(2.6rem,8.2vw,8rem)] text-bone" aria-label="I engineer AI systems that move from experimentation to production.">
        {STATEMENT.map((line, i) => (
          <span key={i} className="line-mask" aria-hidden="true">
            <span className="line-inner">
              {line.map((seg, j) =>
                seg.kw ? (
                  <span key={j} className="kw">
                    {seg.t}
                  </span>
                ) : (
                  <span key={j}>{seg.t}</span>
                )
              )}
            </span>
          </span>
        ))}
      </h2>

      <div className="intro-copy mt-20 grid gap-10 md:grid-cols-2 md:gap-16 lg:ml-[38%] lg:grid-cols-1 lg:gap-8 lg:max-w-xl">
        <p className="text-[15px] leading-relaxed text-ash md:text-base">
          Ahmeduddin Syed is a Senior AI/ML Engineer with 12+ years of experience
          across machine learning, software engineering, financial services,
          healthcare, telecommunications, and cloud AI platforms.
        </p>
        <p className="text-[15px] leading-relaxed text-ash md:text-base">
          His work spans predictive modeling, real-time fraud intelligence,
          agentic AI, retrieval-augmented generation, model deployment,
          evaluation, observability, and production MLOps.
        </p>
      </div>

      {/* system pipeline */}
      <div className="pipeline mt-28 md:mt-36">
        <p className="mono mb-6 text-ash">SYSTEM / END-TO-END</p>
        <div className="flex flex-wrap items-center gap-y-5">
          {PIPELINE.map((label, i) => (
            <span key={label} className="flex items-center">
              <span className="pipe-node mono border border-bone/20 px-4 py-3 text-bone">
                <span className="mr-2 text-cobalt">{String(i + 1).padStart(2, "0")}</span>
                {label}
              </span>
              {i < PIPELINE.length - 1 && (
                <span className="pipe-link mx-2 hidden w-10 sm:block md:w-16 lg:w-24">
                  <span className="block h-px w-full origin-left bg-cobalt" />
                </span>
              )}
              {i < PIPELINE.length - 1 && (
                <span className="mx-2 text-ash sm:hidden">→</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
