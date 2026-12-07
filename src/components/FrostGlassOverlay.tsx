/* ==========================================================================
   ONDA OS // 2003 — Interactive Wipable Frost Glass Overlay
   Inspired by «wata wata» («Стекло запотевает, срочно нужен воздух»):
   Crystalline frost gathers around the viewport edges; sweeping the cursor
   physically wipes clear trails through the condensation without blocking UI!
   ========================================================================== */

import React, { useEffect, useRef } from 'react';

interface Props {
  active: boolean;
  onWipedEnough: () => void;
}

export const FrostGlassOverlay: React.FC<Props> = ({ active, onWipedEnough }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wipedRef = useRef(0);
  const triggeredRef = useRef(false);
  const onWipedRef = useRef(onWipedEnough);

  useEffect(() => {
    onWipedRef.current = onWipedEnough;
  }, [onWipedEnough]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const paintFrost = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const w = canvas.width;
      const h = canvas.height;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, w, h);

      const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.22, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      grad.addColorStop(0, 'rgba(198, 232, 248, 0.14)');
      grad.addColorStop(0.55, 'rgba(182, 224, 246, 0.34)');
      grad.addColorStop(1, 'rgba(218, 242, 255, 0.62)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      for (let i = 0; i < 650; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const r = Math.random() * 1.8 + 0.4;
        ctx.fillRect(x, y, r, r);
      }
    };

    paintFrost();
    window.addEventListener('resize', paintFrost);

    let lastX: number | null = null;
    let lastY: number | null = null;

    const wipeAt = (x: number, y: number) => {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      const rad = 52;
      const g = ctx.createRadialGradient(x, y, 6, x, y, rad);
      g.addColorStop(0, 'rgba(0,0,0,0.85)');
      g.addColorStop(0.6, 'rgba(0,0,0,0.38)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const onMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      if (lastX !== null && lastY !== null) {
        const dist = Math.hypot(x - lastX, y - lastY);
        const steps = Math.min(12, Math.max(1, Math.floor(dist / 14)));
        for (let i = 1; i <= steps; i++) {
          wipeAt(lastX + ((x - lastX) * i) / steps, lastY + ((y - lastY) * i) / steps);
        }
        wipedRef.current += dist;
        if (!triggeredRef.current && wipedRef.current > 950) {
          triggeredRef.current = true;
          onWipedRef.current();
        }
      } else {
        wipeAt(x, y);
      }
      lastX = x;
      lastY = y;
    };

    const refog = setInterval(() => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      const g = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.3, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      g.addColorStop(0, 'rgba(198, 232, 248, 0.012)');
      g.addColorStop(1, 'rgba(218, 242, 255, 0.045)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }, 1200);

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      clearInterval(refog);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', paintFrost);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 420,
        pointerEvents: 'none',
        backdropFilter: 'blur(0.6px)'
      }}
      aria-hidden="true"
    />
  );
};
