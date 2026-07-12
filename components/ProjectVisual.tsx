"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/anim";

type Variant = "rag" | "fraud" | "eval" | "runtime";

const BONE = (a: number) => `rgba(241,239,232,${a})`;
const COBALT = (a: number) => `rgba(77,104,255,${a})`;
const ASH = (a: number) => `rgba(139,139,134,${a})`;

type P = { sx: number; sy: number; tx: number; ty: number; off: number; r: number; score: number; flag: boolean; lane: number; speed: number };

function makeParticles(n: number): P[] {
  const out: P[] = [];
  for (let i = 0; i < n; i++) {
    const edge = Math.floor(Math.random() * 4);
    const u = Math.random();
    out.push({
      sx: edge === 0 ? u : edge === 1 ? 1 : edge === 2 ? u : 0,
      sy: edge === 0 ? 0 : edge === 1 ? u : edge === 2 ? 1 : u,
      tx: 0,
      ty: 0,
      off: Math.random(),
      r: Math.random(),
      score: 0.8 + Math.random() * 0.19,
      flag: Math.random() < 0.14,
      lane: Math.random(),
      speed: 0.35 + Math.random() * 0.85,
    });
  }
  return out;
}

const ease = (p: number) => p * p * (3 - 2 * p);

export default function ProjectVisual({
  variant,
  progressRef,
}: {
  variant: Variant;
  progressRef?: React.MutableRefObject<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoverRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rm = prefersReducedMotion();
    const monoFam =
      getComputedStyle(document.body).getPropertyValue("--font-plex-mono").trim() || "monospace";
    const font = (s: number) => `${s}px ${monoFam}`;

    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      if (!rect.width) return;
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (rm) drawStatic(); // keep the single reduced-motion frame after any resize
    };
    let drawStatic = () => {};
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);

    const ps = makeParticles(variant === "fraud" ? 130 : 90);
    // response-block slots for the RAG variant
    ps.forEach((p, i) => {
      const row = i % 7;
      const col = Math.floor(i / 7);
      p.tx = 0.52 + (col % 9) * 0.045;
      p.ty = 0.3 + row * 0.062;
    });

    const rings: { x: number; y: number; life: number; blue: boolean }[] = [];
    let hoverV = 0;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      hoverV += (hoverRef.current - hoverV) * 0.06;
      const m = 1 + hoverV * 0.7;

      // shared coordinate grid
      ctx.strokeStyle = BONE(0.045);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = 0; gx <= 6; gx++) {
        ctx.moveTo((w / 6) * gx, 0);
        ctx.lineTo((w / 6) * gx, h);
      }
      for (let gy = 0; gy <= 4; gy++) {
        ctx.moveTo(0, (h / 4) * gy);
        ctx.lineTo(w, (h / 4) * gy);
      }
      ctx.stroke();

      if (variant === "rag") {
        // retrieval field
        const fx = w * 0.4;
        ctx.strokeStyle = COBALT(0.35);
        ctx.setLineDash([3, 6]);
        ctx.beginPath();
        ctx.moveTo(fx, h * 0.08);
        ctx.lineTo(fx, h * 0.92);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = ASH(0.9);
        ctx.font = font(9);
        ctx.fillText("RETRIEVAL FIELD", fx - 38, h * 0.14);
        ctx.fillText("GROUNDED RESPONSE", w * 0.52, h * 0.24);

        for (const p of ps) {
          const prog = ease(Math.min(((t * 0.05 * p.speed * m + p.off) % 1) * 1.35, 1));
          const midx = fx / w;
          const x = w * ((1 - prog) * (1 - prog) * p.sx + 2 * prog * (1 - prog) * midx + prog * prog * p.tx);
          const y = h * ((1 - prog) * (1 - prog) * p.sy + 2 * prog * (1 - prog) * (p.sy * 0.4 + 0.3) + prog * prog * p.ty);
          const settled = prog > 0.96;
          const blue = p.r > 0.86;
          ctx.fillStyle = blue ? COBALT(0.35 + prog * 0.6) : BONE(0.14 + prog * 0.5);
          const s = settled ? 3.2 : 1.6 + prog * 1.4;
          ctx.fillRect(x - s / 2, y - s / 2, s, settled ? 1.6 : s);
        }
      }

      if (variant === "fraud") {
        const cx = w * 0.72;
        const cy = h * 0.26;
        // lanes
        ctx.strokeStyle = BONE(0.06);
        ctx.beginPath();
        for (let i = 1; i <= 5; i++) {
          ctx.moveTo(0, (h / 6) * i + h / 12);
          ctx.lineTo(w, (h / 6) * i + h / 12);
        }
        ctx.stroke();
        // risk cluster boundary
        ctx.strokeStyle = COBALT(0.4);
        ctx.setLineDash([2, 5]);
        ctx.beginPath();
        ctx.arc(cx, cy, 34 + Math.sin(t * 2) * 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = COBALT(0.9);
        ctx.font = font(9);
        ctx.fillText("RISK ≥ 0.90", cx - 26, cy - 44);

        for (const p of ps) {
          const prog = (t * 0.09 * p.speed * m + p.off) % 1;
          let x = prog * (w + 40) - 20;
          let y = h * (0.12 + p.lane * 0.76);
          let a = 0.14 + p.r * 0.3;
          if (p.flag && x > w * 0.42) {
            const dp = ease(Math.min((x - w * 0.42) / (w * 0.34), 1));
            x = x * (1 - dp) + cx * dp + Math.sin(t * 3 + p.off * 9) * 4 * dp;
            y = y * (1 - dp) + cy * dp + Math.cos(t * 2.4 + p.off * 7) * 6 * dp;
            ctx.fillStyle = COBALT(0.35 + dp * 0.6);
            ctx.beginPath();
            ctx.arc(x, y, 1.8 + dp * 1.6, 0, Math.PI * 2);
            ctx.fill();
            if (dp > 0.9 && p.r > 0.7) {
              ctx.fillStyle = COBALT(0.85);
              ctx.font = font(8);
              ctx.fillText(p.score.toFixed(2), x + 6, y - 4);
            }
          } else {
            ctx.fillStyle = BONE(a);
            ctx.fillRect(x, y, 3, 1.2);
          }
        }
      }

      if (variant === "eval") {
        const checks = [0.2, 0.42, 0.64, 0.86];
        const labels = ["RETRIEVAL 0.91", "GROUNDING 0.87", "POLICY PASS", "QUALITY 0.93"];
        ctx.font = font(9);
        checks.forEach((c, i) => {
          const x = w * c;
          ctx.strokeStyle = BONE(0.12);
          ctx.beginPath();
          ctx.moveTo(x, h * 0.18);
          ctx.lineTo(x, h * 0.88);
          ctx.stroke();
          ctx.fillStyle = i === 2 ? COBALT(0.9) : ASH(0.95);
          ctx.fillText(labels[i], x - 28, h * 0.14);
        });
        const traces = 7;
        for (let i = 0; i < traces; i++) {
          const y = h * (0.2 + (i / (traces - 1)) * 0.6);
          ctx.strokeStyle = BONE(0.08);
          ctx.beginPath();
          ctx.moveTo(w * 0.06, y);
          ctx.lineTo(w * 0.94, y);
          ctx.stroke();
          const p = (t * 0.1 * (0.6 + (i % 3) * 0.25) * m + i * 0.13) % 1;
          const px = w * (0.06 + p * 0.88);
          const blue = i % 3 === 0;
          ctx.strokeStyle = blue ? COBALT(0.9) : BONE(0.65);
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(Math.max(w * 0.06, px - 26), y);
          ctx.lineTo(px, y);
          ctx.stroke();
          ctx.lineWidth = 1;
          for (const c of checks) {
            if (Math.abs(px - w * c) < 3 && Math.random() < 0.5) {
              rings.push({ x: w * c, y, life: 1, blue });
            }
          }
        }
        for (let i = rings.length - 1; i >= 0; i--) {
          const r = rings[i];
          r.life -= 0.03;
          if (r.life <= 0) {
            rings.splice(i, 1);
            continue;
          }
          ctx.strokeStyle = r.blue ? COBALT(r.life * 0.8) : BONE(r.life * 0.5);
          ctx.beginPath();
          ctx.arc(r.x, r.y, (1 - r.life) * 14 + 2, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (variant === "runtime") {
        const nodes = [
          { x: 0.5, y: 0.46, l: "RUNTIME", hub: true },
          { x: 0.14, y: 0.18, l: "GATEWAY" },
          { x: 0.86, y: 0.18, l: "TOOLS" },
          { x: 0.14, y: 0.8, l: "MEMORY" },
          { x: 0.86, y: 0.8, l: "EVALUATION" },
          { x: 0.5, y: 0.08, l: "MODEL" },
          { x: 0.5, y: 0.9, l: "OBSERVABILITY" },
        ];
        const edges = [1, 2, 3, 4, 5, 6];
        const prog = progressRef ? progressRef.current : Math.min(t * 0.12, 1);
        const hub = nodes[0];
        ctx.font = font(9);
        edges.forEach((ni, i) => {
          const lp = Math.max(0, Math.min(prog * edges.length - i, 1));
          const n = nodes[ni];
          if (lp > 0) {
            const x2 = hub.x + (n.x - hub.x) * (1 - ease(lp));
            const y2 = hub.y + (n.y - hub.y) * (1 - ease(lp));
            ctx.strokeStyle = lp === 1 ? COBALT(0.5) : BONE(0.3);
            ctx.beginPath();
            ctx.moveTo(n.x * w, n.y * h);
            ctx.lineTo((n.x + (x2 - n.x)) * w, (n.y + (y2 - n.y)) * h);
            ctx.stroke();
            // packet traveling the completed edge
            if (lp === 1) {
              const pp = (t * 0.4 + i * 0.17) % 1;
              const px = (n.x + (hub.x - n.x) * pp) * w;
              const py = (n.y + (hub.y - n.y) * pp) * h;
              ctx.fillStyle = COBALT(0.9);
              ctx.fillRect(px - 1.5, py - 1.5, 3, 3);
            }
          }
        });
        nodes.forEach((n, i) => {
          const on = i === 0 ? prog > 0.05 : prog * edges.length >= i;
          const s = n.hub ? 14 : 9;
          ctx.strokeStyle = on ? (n.hub ? COBALT(0.9) : BONE(0.7)) : BONE(0.2);
          ctx.strokeRect(n.x * w - s / 2, n.y * h - s / 2, s, s);
          if (on) {
            ctx.fillStyle = n.hub ? COBALT(0.9) : BONE(0.7);
            ctx.fillRect(n.x * w - 1.5, n.y * h - 1.5, 3, 3);
            ctx.fillStyle = n.hub ? COBALT(0.95) : ASH(0.95);
            ctx.fillText(n.l, n.x * w - n.l.length * 2.6, n.y * h + s / 2 + 14);
          }
        });
        if (prog >= 0.99) {
          ctx.strokeStyle = COBALT(0.25 + Math.sin(t * 2.4) * 0.15);
          const rr = 26 + Math.sin(t * 2.4) * 3;
          ctx.strokeRect(hub.x * w - rr / 2, hub.y * h - rr / 2, rr, rr);
        }
      }
    };

    if (rm) {
      // one static, fully-assembled frame
      if (progressRef) progressRef.current = 1;
      drawStatic = () => draw(4.2);
      drawStatic();
      return () => ro.disconnect();
    }

    let running = true;
    let raf = 0;
    const t0 = performance.now();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!running || !w) return;
      draw((performance.now() - t0) / 1000);
    };
    tick();
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [variant, progressRef]);

  return (
    <div
      className="absolute inset-0"
      onPointerEnter={() => (hoverRef.current = 1)}
      onPointerLeave={() => (hoverRef.current = 0)}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
    </div>
  );
}
