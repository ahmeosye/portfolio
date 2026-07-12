"use client";

import { useEffect, useRef, useState } from "react";
import { fadeUp, gsap, prefersReducedMotion } from "@/lib/anim";

export default function About() {
  const rootRef = useRef<HTMLElement>(null);
  // falls back to the typographic placeholder until /public/portrait.jpg exists
  const [hasPortrait, setHasPortrait] = useState(true);

  useEffect(() => {
    const root = rootRef.current!;
    fadeUp(root, root.querySelectorAll(".about-item"));
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-portrait-inner",
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.5 },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="about"
      aria-label="About"
      className="relative border-t border-bone/10 px-6 py-32 md:px-10 md:py-44"
    >
      <p className="about-item mono mb-16 text-ash">
        <span className="text-cobalt">06</span> — ABOUT
      </p>

      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="about-item display mb-12 text-[clamp(2rem,4.6vw,4rem)] text-bone">
            SYSTEMS, NOT
            <br />
            EXPERIMENTS<span className="text-cobalt">.</span>
          </h2>
          <div className="flex max-w-xl flex-col gap-6 text-[15px] leading-relaxed text-ash md:text-base">
            <p className="about-item">
              Ahmeduddin works at the intersection of machine learning, software
              engineering, and AI platform development. His experience spans the
              complete AI lifecycle — from understanding ambiguous business
              problems and preparing data to developing models, deploying
              services, monitoring production behavior, and improving systems
              through evaluation.
            </p>
            <p className="about-item">
              He is particularly interested in building reliable agentic AI
              systems that can retrieve knowledge, use tools, retain context,
              and operate safely inside enterprise environments.
            </p>
            <p className="about-item">
              Based in Chicago, he is open to senior AI/ML engineering,
              Generative AI, agentic AI, and MLOps opportunities.
            </p>
          </div>

          <dl className="about-item mono mt-14 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6 text-ash">
            <div>
              <dt className="mb-1 text-cobalt">BASE</dt>
              <dd>CHICAGO, UNITED STATES</dd>
            </div>
            <div>
              <dt className="mb-1 text-cobalt">EXPERIENCE</dt>
              <dd>12+ YEARS</dd>
            </div>
            <div>
              <dt className="mb-1 text-cobalt">CURRENT</dt>
              <dd>SENIOR AI/ML ENGINEER</dd>
            </div>
            <div>
              <dt className="mb-1 text-cobalt">STATUS</dt>
              <dd>OPEN TO SENIOR ROLES</dd>
            </div>
          </dl>
        </div>

        {/* portrait placeholder — architectural, works before a photo exists */}
        <div className="about-item lg:col-span-5 lg:col-start-8">
          <div className="relative aspect-[3/4] overflow-hidden border border-bone/15 bg-[#0E0E0D]">
            <div className="about-portrait-inner absolute -inset-[6%]">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(115deg, rgba(241,239,232,0.05) 0px, rgba(241,239,232,0.05) 1px, transparent 1px, transparent 14px)",
                }}
              />
              <span
                aria-hidden="true"
                className="display absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[11rem] leading-none text-transparent md:text-[15rem]"
                style={{ WebkitTextStroke: "1px rgba(77,104,255,0.3)" }}
              >
                AS
              </span>
              {hasPortrait && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src="/portrait.jpg"
                  alt="Portrait of Ahmeduddin Syed"
                  onError={() => setHasPortrait(false)}
                  className="absolute inset-0 h-full w-full object-cover grayscale contrast-[1.06] brightness-[0.92]"
                />
              )}
            </div>
            <span className="mono absolute left-4 top-4 text-ash">FIG. 06 — PORTRAIT</span>
            {!hasPortrait && (
              <span className="mono absolute bottom-4 left-4 text-ash">
                [PORTRAIT — SAVE AS /public/portrait.jpg]
              </span>
            )}
            <span className="mono absolute bottom-4 right-4 text-cobalt">41.87°N</span>
          </div>
        </div>
      </div>
    </section>
  );
}
