"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, EASE_OUT, EASE_INOUT, prefersReducedMotion, revealLines } from "@/lib/anim";
import { projects, type Project } from "@/lib/data";
import { useShell } from "./Shell";
import ProjectVisual from "./ProjectVisual";

function ProjectPanel({
  project,
  flip,
  onOpen,
}: {
  project: Project;
  flip: boolean;
  onOpen: (p: Project) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const root = ref.current!;
    if (prefersReducedMotion()) {
      progressRef.current = 1;
      return;
    }
    const ctx = gsap.context(() => {
      // panel metadata cascade
      const meta = root.querySelectorAll(".pj-meta");
      gsap.set(meta, { autoAlpha: 0, y: 26 });
      gsap.to(meta, {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: EASE_OUT,
        scrollTrigger: { trigger: root, start: "top 72%" },
      });
      // tech tags in sequence
      const tags = root.querySelectorAll(".pj-tag");
      gsap.set(tags, { autoAlpha: 0, y: 12 });
      gsap.to(tags, {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: EASE_OUT,
        scrollTrigger: { trigger: root, start: "top 55%" },
      });
      // ghost index slides with scroll
      gsap.fromTo(
        root.querySelector(".pj-index"),
        { yPercent: 24 },
        {
          yPercent: -14,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.5 },
        }
      );
      // visual parallax
      gsap.fromTo(
        root.querySelector(".pj-visual-inner"),
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.5 },
        }
      );
      // drives the runtime diagram assembly
      gsap.to(progressRef, {
        current: 1,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top 75%", end: "center 40%", scrub: 0.4 },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <article
      ref={ref}
      className="relative border-t border-bone/10 px-6 py-24 md:px-10 md:py-32"
    >
      <span
        aria-hidden="true"
        className="pj-index display pointer-events-none absolute -top-6 right-4 select-none text-[clamp(8rem,24vw,22rem)] leading-none text-transparent md:right-10"
        style={{ WebkitTextStroke: "1px rgba(241,239,232,0.10)" }}
      >
        {project.index}
      </span>

      <div
        className={`relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10 ${flip ? "" : ""}`}
      >
        <div className={`lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
          <p className="pj-meta mono mb-4 text-cobalt">SYSTEM {project.index}</p>
          <p className="pj-meta mono mb-6 text-ash">{project.category}</p>
          <h3 className="pj-meta mb-6">
            <button
              onClick={() => onOpen(project)}
              data-cursor="view"
              className="display text-left text-[clamp(2.1rem,5vw,4.4rem)] text-bone transition-[letter-spacing,color] duration-500 hover:tracking-[0.035em] hover:text-cobalt focus-visible:text-cobalt"
            >
              {project.title}
            </button>
          </h3>
          <p className="pj-meta mb-8 max-w-md text-[15px] leading-relaxed text-ash">
            {project.description}
          </p>
          <ul className="mb-10 flex max-w-md flex-wrap gap-2" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t} className="pj-tag mono border border-bone/15 px-3 py-1.5 text-ash">
                {t}
              </li>
            ))}
          </ul>
          <button
            onClick={() => onOpen(project)}
            data-cursor="view"
            className="pj-meta mono u-line inline-flex items-center gap-3 text-bone"
          >
            EXPLORE CASE STUDY <span className="text-cobalt">→</span>
          </button>
        </div>

        <div className={`lg:col-span-6 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
          <button
            onClick={() => onOpen(project)}
            data-cursor="view"
            aria-label={`Open case study: ${project.title}`}
            className="group relative block aspect-[4/3] w-full overflow-hidden border border-bone/10 bg-[#0E0E0D] transition-colors duration-500 hover:border-cobalt/40"
          >
            <div className="pj-visual-inner absolute -inset-[8%]">
              <ProjectVisual variant={project.visual} progressRef={progressRef} />
            </div>
            <span className="mono absolute bottom-3 left-4 text-ash">
              FIG. {project.index} — {project.visual.toUpperCase()} FIELD
            </span>
            <span className="mono absolute right-4 top-3 text-ash opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="text-cobalt">●</span> LIVE
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

function CaseOverlay({ project, onClose }: { project: Project; onClose: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closingRef = useRef(false);

  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    if (prefersReducedMotion()) {
      onClose();
      return;
    }
    gsap.to(rootRef.current, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.65,
      ease: EASE_INOUT,
      onComplete: onClose,
    });
  }, [onClose]);

  useEffect(() => {
    const root = rootRef.current!;
    closeRef.current?.focus();
    if (!prefersReducedMotion()) {
      const tl = gsap.timeline();
      tl.fromTo(
        root,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: EASE_INOUT }
      ).fromTo(
        root.querySelectorAll(".ov-item"),
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06, ease: EASE_OUT },
        "-=0.25"
      );
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Case study: ${project.title}`}
      data-lenis-prevent
      className="fixed inset-0 z-[75] overflow-y-auto bg-[#0E0E0D]"
      style={{ clipPath: prefersReducedMotion() ? undefined : "inset(100% 0% 0% 0%)" }}
    >
      <div className="min-h-full border-t-2 border-cobalt px-6 pb-24 pt-24 md:px-10">
        <div className="ov-item mb-16 flex items-start justify-between">
          <p className="mono text-ash">
            <span className="text-cobalt">CASE {project.index}</span>
            <br />
            {project.category}
          </p>
          <button
            ref={closeRef}
            onClick={close}
            data-cursor="nav"
            className="mono border border-bone/20 px-4 py-2 text-bone transition-colors hover:border-cobalt hover:text-cobalt"
          >
            CLOSE ✕
          </button>
        </div>

        <h2 className="ov-item display mb-10 max-w-5xl text-[clamp(2.6rem,7vw,6.5rem)] text-bone">
          {project.title}
        </h2>

        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="ov-item mb-8 text-[15px] leading-relaxed text-ash md:text-base">
              {project.description}
            </p>
            <p className="ov-item mono mb-3 text-cobalt">ROLE</p>
            <p className="ov-item mb-10 text-[15px] text-bone">{project.detail.role}</p>
            <p className="ov-item mono mb-3 text-cobalt">STACK</p>
            <ul className="ov-item flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="mono border border-bone/15 px-3 py-1.5 text-ash">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="ov-item mono mb-6 text-cobalt">SYSTEM NOTES</p>
            <ul className="flex flex-col">
              {project.detail.focus.map((f, i) => (
                <li
                  key={i}
                  className="ov-item flex gap-5 border-t border-bone/10 py-5 text-[15px] leading-relaxed text-bone/90"
                >
                  <span className="mono pt-1 text-ash">{String(i + 1).padStart(2, "0")}</span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="ov-item relative mt-10 aspect-[16/7] overflow-hidden border border-bone/10">
              <ProjectVisual variant={project.visual} />
            </div>
            <p className="ov-item mono mt-8 text-ash">
              FULL WRITE-UP — <span className="text-cobalt">IN PREPARATION</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const { lockScroll } = useShell();
  const [active, setActive] = useState<Project | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headRef.current) revealLines(headRef.current);
  }, []);

  const open = (p: Project) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setActive(p);
    lockScroll(true);
  };
  const closeDone = () => {
    setActive(null);
    lockScroll(false);
    lastFocus.current?.focus();
  };

  return (
    <section id="work" aria-label="Selected work" className="relative pt-28 md:pt-40">
      <div ref={headRef} className="px-6 pb-20 md:px-10">
        <p className="mono mb-10 text-ash">
          <span className="text-cobalt">02</span> — SELECTED WORK
        </p>
        <h2 className="display text-[clamp(3rem,11vw,11rem)] text-bone">
          <span className="line-mask">
            <span className="line-inner">SELECTED</span>
          </span>
          <span className="line-mask">
            <span className="line-inner">
              SYSTEMS<span className="text-cobalt">.</span>
            </span>
          </span>
        </h2>
        <p className="mono mt-8 max-w-sm text-ash">
          FOUR PRODUCTION-MINDED SYSTEMS — FROM RETRIEVAL TO RISK, EVALUATION TO RUNTIME.
        </p>
      </div>

      {projects.map((p, i) => (
        <ProjectPanel key={p.id} project={p} flip={i % 2 === 1} onOpen={open} />
      ))}

      {active && <CaseOverlay project={active} onClose={closeDone} />}
    </section>
  );
}
