"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion, revealLines, fadeUp, isTouch } from "@/lib/anim";
import { contact } from "@/lib/data";
import { useShell } from "./Shell";

const MARQUEE = "AVAILABLE FOR SENIOR AI/ML · GENERATIVE AI · AGENTIC AI · MLOPS OPPORTUNITIES — ";

function ScatterHeadline() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (prefersReducedMotion() || isTouch()) return;
    const chars = Array.from(el.querySelectorAll<HTMLElement>(".scatter-char"));
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        for (const c of chars) {
          const r = c.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          const dx = cx - e.clientX;
          const dy = cy - e.clientY;
          const d = Math.hypot(dx, dy);
          const radius = 180;
          if (d < radius) {
            const f = (1 - d / radius) * 26;
            c.style.transform = `translate(${(dx / (d || 1)) * f}px, ${(dy / (d || 1)) * f}px)`;
            c.style.color = d < radius * 0.45 ? "#4D68FF" : "";
          } else {
            c.style.transform = "";
            c.style.color = "";
          }
        }
      });
    };
    const onLeave = () => {
      chars.forEach((c) => {
        c.style.transform = "";
        c.style.color = "";
      });
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const lines = ["LET’S BUILD", "WHAT AI", "BECOMES NEXT."];
  return (
    <h2
      ref={ref}
      aria-label="Let’s build what AI becomes next."
      className="display text-[clamp(3rem,11.5vw,11.5rem)] text-bone"
    >
      {lines.map((line) => (
        <span key={line} className="line-mask" aria-hidden="true">
          <span className="line-inner">
            {Array.from(line).map((ch, i) => (
              <span key={i} className="scatter-char">
                {ch === " " ? " " : ch}
              </span>
            ))}
          </span>
        </span>
      ))}
    </h2>
  );
}

export default function Contact() {
  const rootRef = useRef<HTMLElement>(null);
  const { scrollTo } = useShell();

  useEffect(() => {
    const root = rootRef.current!;
    revealLines(root.querySelector(".contact-head") as HTMLElement);
    fadeUp(root.querySelector(".contact-body") as HTMLElement, ".contact-item");
  }, []);

  return (
    <section
      ref={rootRef}
      id="contact"
      aria-label="Contact"
      className="relative border-t border-bone/10 pt-32 md:pt-44"
    >
      <div className="px-6 md:px-10">
        <p className="mono mb-14 text-ash">
          <span className="text-cobalt">07</span> — CONTACT
        </p>

        <div className="contact-head">
          <ScatterHeadline />
        </div>

        <div className="contact-body mt-16 grid gap-14 pb-28 md:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="contact-item mb-10 max-w-md text-[15px] leading-relaxed text-ash md:text-base">
              Available for senior AI/ML, Generative AI, agentic AI, and MLOps
              opportunities.
            </p>
            <a
              href={`mailto:${contact.email}`}
              data-cursor="link"
              className="contact-item u-line display inline-block text-[clamp(1.5rem,3.4vw,3.2rem)] text-bone transition-colors duration-300 hover:text-cobalt"
            >
              {contact.email}
              <span className="ml-3 text-cobalt">↗</span>
            </a>
            <p className="contact-item mono mt-4 text-ash/60">// PRIMARY CHANNEL</p>
          </div>

          <ul className="flex flex-col gap-1 lg:col-span-5 lg:col-start-8" aria-label="Profiles">
            {[
              // LINKEDIN and RESUME are placeholders until real URLs are supplied
              { label: "LINKEDIN", value: contact.linkedin, href: null },
              { label: "GITHUB", value: contact.githubLabel, href: contact.github },
              { label: "RESUME", value: contact.resume, href: null },
            ].map((l) => (
              <li key={l.label} className="contact-item border-t border-bone/10 last:border-b">
                <a
                  href={l.href ?? "#contact"}
                  {...(l.href ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                  data-cursor="link"
                  className="group flex items-baseline justify-between gap-4 py-5"
                  aria-description={l.href ? undefined : "Placeholder — real URL to be added"}
                >
                  <span className="display text-[clamp(1.4rem,3vw,2.4rem)] text-bone/70 transition-colors duration-300 group-hover:text-bone">
                    {l.label}
                  </span>
                  <span className="mono text-right text-ash transition-colors duration-300 group-hover:text-cobalt">
                    {l.value} ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* marquee */}
      <div className="overflow-hidden border-t border-bone/10 py-5" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <span key={k} className="mono whitespace-nowrap pr-2 text-ash">
              {MARQUEE}
              <span className="text-cobalt">{MARQUEE}</span>
            </span>
          ))}
        </div>
      </div>

      {/* footer scene */}
      <footer className="relative border-t border-bone/10 px-6 py-12 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <p className="mono text-ash">
            AHMEDUDDIN SYED © 2026
            <br />
            CHICAGO, UNITED STATES
          </p>
          <p className="mono text-ash">DESIGNED AROUND INTELLIGENCE, SYSTEMS, AND MOTION.</p>
          <button
            onClick={() => scrollTo("#top")}
            data-cursor="nav"
            className="mono u-line self-start text-bone md:self-auto"
          >
            BACK TO TOP ↑
          </button>
        </div>
      </footer>
    </section>
  );
}
