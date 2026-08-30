import { useEffect, useRef } from "react";

// A lightweight stand-in for the original site's three.js "PixelBlast" canvas:
// a field of drifting red-tinted pixels that react gently to the pointer.
export default function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;
    let width, height, dpr;
    let particles = [];
    const pointer = { x: -9999, y: -9999 };
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const GAP = 26;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = [];
      for (let x = GAP / 2; x < width; x += GAP) {
        for (let y = GAP / 2; y < height; y += GAP) {
          particles.push({
            x,
            y,
            baseX: x,
            baseY: y,
            phase: Math.random() * Math.PI * 2,
            size: Math.random() < 0.15 ? 2.4 : 1.4,
          });
        }
      }
    }

    function draw(t) {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        const drift = prefersReducedMotion
          ? 0
          : Math.sin(t / 2200 + p.phase) * 3;
        const dx = p.baseX - pointer.x;
        const dy = p.baseY - pointer.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const push = dist < 120 ? (120 - dist) / 120 : 0;
        const x = p.baseX + (dx / (dist || 1)) * push * 14;
        const y = p.baseY + (dy / (dist || 1)) * push * 14 + drift;

        const flicker = 0.15 + Math.abs(Math.sin(t / 1800 + p.phase)) * 0.25;
        const alpha = Math.min(0.55, flicker + push * 0.5);

        ctx.fillStyle = `rgba(235, 0, 40, ${alpha})`;
        ctx.fillRect(x, y, p.size, p.size);
      }
      raf = requestAnimationFrame(draw);
    }

    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    }
    function onPointerLeave() {
      pointer.x = -9999;
      pointer.y = -9999;
    }

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block"
    />
  );
}
