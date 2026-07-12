"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/anim";

type CursorState = "default" | "view" | "drag" | "link" | "nav" | "hide";

const LABELS: Record<string, string> = { view: "VIEW", drag: "DRAG", link: "↗" };

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (prefersReducedMotion()) return;

    document.body.classList.add("has-custom-cursor");
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });

    let seen = false;
    const move = (e: PointerEvent) => {
      if (!seen) {
        seen = true;
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3 });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const setState = (s: CursorState) => {
      label.textContent = LABELS[s] ?? "";
      const cfg: Record<CursorState, { sx: number; sy: number; bg: string; bc: string }> = {
        default: { sx: 1, sy: 1, bg: "transparent", bc: "rgba(241,239,232,0.35)" },
        view: { sx: 3.1, sy: 3.1, bg: "rgba(77,104,255,0.92)", bc: "transparent" },
        drag: { sx: 2.6, sy: 2.6, bg: "rgba(11,11,11,0.75)", bc: "rgba(241,239,232,0.5)" },
        link: { sx: 1.9, sy: 1.9, bg: "rgba(77,104,255,0.92)", bc: "transparent" },
        nav: { sx: 2.1, sy: 0.55, bg: "rgba(241,239,232,0.14)", bc: "rgba(241,239,232,0.4)" },
        hide: { sx: 0.4, sy: 0.4, bg: "transparent", bc: "rgba(241,239,232,0.35)" },
      };
      const c = cfg[s];
      gsap.to(ring, {
        scaleX: c.sx,
        scaleY: c.sy,
        backgroundColor: c.bg,
        borderColor: c.bc,
        duration: 0.4,
        ease: "power3.out",
      });
      gsap.to(dot, { opacity: s === "view" || s === "link" || s === "drag" ? 0 : 1, duration: 0.25 });
      gsap.to(label, { opacity: LABELS[s] ? 1 : 0, duration: 0.25 });
    };

    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      setState((t?.dataset.cursor as CursorState) ?? "default");
    };
    const down = () => gsap.to(ring, { scale: "-=0.2", duration: 0.15 });
    const leaveWindow = () => gsap.to([dot, ring], { autoAlpha: 0, duration: 0.25 });
    const enterWindow = () => gsap.to([dot, ring], { autoAlpha: 1, duration: 0.25 });

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    document.documentElement.addEventListener("pointerleave", leaveWindow);
    document.documentElement.addEventListener("pointerenter", enterWindow);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      document.documentElement.removeEventListener("pointerleave", leaveWindow);
      document.documentElement.removeEventListener("pointerenter", enterWindow);
    };
  }, []);

  return (
    <div className="cursor-root" aria-hidden="true">
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[90] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bone opacity-0"
        style={{ marginLeft: "-3px", marginTop: "-3px" }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[89] flex h-9 w-9 items-center justify-center rounded-full border opacity-0"
        style={{ marginLeft: "-18px", marginTop: "-18px", borderColor: "rgba(241,239,232,0.35)" }}
      >
        <span
          ref={labelRef}
          className="mono select-none text-[9px] tracking-[0.08em] text-bone opacity-0"
        />
      </div>
    </div>
  );
}
