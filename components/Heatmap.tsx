"use client";

import { useEffect, useRef } from "react";

const CELL = 18;
const BASE = "#dce3d8";

type Props = {
  mode: "follow" | "search";
  className?: string;
  children?: React.ReactNode;
};

/**
 * A grid of cells that light up like a vision model's attention map.
 * "follow" tracks the pointer (home hero); "search" wanders on its own (404).
 */
export function Heatmap({ mode, className, children }: Props) {
  const boxRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = useRef({ x: 0.72, y: 0.32 });

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos = { x: target.current.x, y: target.current.y };
    let t = 0;
    let raf = 0;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = box.clientWidth;
      const H = box.clientHeight;
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      let cx: number;
      let cy: number;
      let radius: number;
      if (mode === "follow") {
        const k = reduce ? 1 : 0.1;
        pos.x += (target.current.x - pos.x) * k;
        pos.y += (target.current.y - pos.y) * k;
        cx = pos.x * W;
        cy = pos.y * H;
        radius = 260;
      } else {
        if (!reduce) t += 0.006;
        cx = W * (0.68 + 0.22 * Math.sin(t * 1.3));
        cy = H * (0.45 + 0.3 * Math.sin(t * 2.1));
        radius = 200;
      }

      for (let y = 0; y < H; y += CELL) {
        for (let x = 0; x < W; x += CELL) {
          const v = Math.max(0, 1 - Math.hypot(x - cx, y - cy) / radius);
          if (v <= 0) {
            ctx.fillStyle = BASE;
          } else if (mode === "follow") {
            const rgb = v > 0.66 ? "208,74,34" : v > 0.33 ? "236,150,110" : "110,165,152";
            ctx.fillStyle = `rgba(${rgb},${(0.1 + v * 0.5).toFixed(2)})`;
          } else {
            ctx.fillStyle = `rgba(110,165,152,${(0.08 + v * 0.35).toFixed(2)})`;
          }
          ctx.fillRect(x + 1, y + 1, CELL - 2, CELL - 2);
        }
      }

      ctx.font = '13px "JetBrains Mono", ui-monospace, monospace';
      if (mode === "follow") {
        ctx.fillStyle = "#5a6e69";
        ctx.textAlign = "right";
        ctx.fillText(`attention (${pos.x.toFixed(2)}, ${pos.y.toFixed(2)})`, W - 32, 32);
      } else {
        ctx.strokeStyle = "#4e8f84";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 6]);
        ctx.strokeRect(cx - 70, cy - 50, 140, 100);
        ctx.setLineDash([]);
        ctx.fillStyle = "#2e6a60";
        ctx.textAlign = "left";
        ctx.fillText("searching… 0.00", cx - 70, cy - 58);
      }

      if (!(reduce && mode === "search")) raf = requestAnimationFrame(draw);
    };

    draw();
    const onResize = () => {
      if (reduce) draw();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [mode]);

  const handlers =
    mode === "follow"
      ? {
          onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
            const r = e.currentTarget.getBoundingClientRect();
            target.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
          },
          onMouseLeave: () => {
            target.current = { x: 0.72, y: 0.32 };
          },
        }
      : {};

  return (
    <section ref={boxRef} className={className} {...handlers}>
      <canvas ref={canvasRef} aria-hidden="true" />
      {children}
    </section>
  );
}
