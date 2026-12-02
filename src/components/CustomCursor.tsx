import React, { useEffect, useRef } from 'react';

interface GravityDot {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
  phase: number;
  speed: number;
}

const DOT_COLORS = [
  '255, 90, 0',   // --color-orange-primary
  '255, 106, 0',  // --color-orange-bright
  '255, 154, 53', // --color-amber
  '255, 255, 255',
];

export const CustomCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!hasFinePointer || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = {
      x: width / 2,
      y: height / 2,
      smoothX: width / 2,
      smoothY: height / 2,
      active: false,
      hovered: false,
      pulse: 0,
    };

    const dots: GravityDot[] = [];

    const createDots = () => {
      dots.length = 0;
      const count = Math.min(115, Math.max(55, Math.floor((width * height) / 14500)));
      for (let i = 0; i < count; i++) {
        const homeX = Math.random() * width;
        const homeY = Math.random() * height;
        const isWhite = Math.random() > 0.72;
        const color = isWhite
          ? DOT_COLORS[3]
          : DOT_COLORS[Math.floor(Math.random() * 3)];
        dots.push({
          x: homeX,
          y: homeY,
          homeX,
          homeY,
          vx: 0,
          vy: 0,
          radius: isWhite ? 1.3 + Math.random() * 1.2 : 1.7 + Math.random() * 1.8,
          alpha: isWhite ? 0.25 + Math.random() * 0.25 : 0.4 + Math.random() * 0.4,
          color,
          phase: Math.random() * Math.PI * 2,
          speed: 0.008 + Math.random() * 0.012,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createDots();
    };

    resize();

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseDown = () => {
      mouse.pulse = 1;
      // Outward gravity shockwave on click
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 220 && dist > 0.1) {
          const force = (1 - dist / 220) * 9;
          d.vx += (dx / dist) * force;
          d.vy += (dy / dist) * force;
        }
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      mouse.hovered = Boolean(
        target.closest('a, button, .btn-primary, .btn-secondary, .card-3d-wrapper, .nav-link, .hud-card')
      );
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.hovered = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseleave', onMouseLeave);

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor tracking
      mouse.smoothX += (mouse.x - mouse.smoothX) * 0.22;
      mouse.smoothY += (mouse.y - mouse.smoothY) * 0.22;
      mouse.pulse *= 0.88;

      const gravityRadius = mouse.hovered ? 230 : 175;
      const pullStrength = mouse.hovered ? 0.085 : 0.055;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.phase += d.speed;

        // Gentle ambient orbital drift around home position
        const driftX = d.homeX + Math.cos(d.phase) * 18;
        const driftY = d.homeY + Math.sin(d.phase * 0.9) * 18;

        // Spring back toward home drift
        d.vx += (driftX - d.x) * 0.018;
        d.vy += (driftY - d.y) * 0.018;

        // Cursor gravity well + subtle orbital swirl
        if (mouse.active) {
          const dx = mouse.smoothX - d.x;
          const dy = mouse.smoothY - d.y;
          const dist = Math.hypot(dx, dy);

          if (dist < gravityRadius && dist > 1) {
            const falloff = 1 - dist / gravityRadius;
            const force = falloff * falloff * pullStrength * 14;
            const nx = dx / dist;
            const ny = dy / dist;

            // Radial gravity pull + slight tangential swirl
            d.vx += nx * force - ny * force * 0.35;
            d.vy += ny * force + nx * force * 0.35;

            // Constellation line to cursor when close
            if (dist < gravityRadius * 0.72) {
              ctx.beginPath();
              ctx.moveTo(d.x, d.y);
              ctx.lineTo(mouse.smoothX, mouse.smoothY);
              ctx.strokeStyle = `rgba(255, 90, 0, ${falloff * (mouse.hovered ? 0.34 : 0.2)})`;
              ctx.lineWidth = 0.85;
              ctx.stroke();
            }
          }
        }

        // Damping & integration
        d.vx *= 0.88;
        d.vy *= 0.88;
        d.x += d.vx;
        d.y += d.vy;

        // Draw dot with subtle glow
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.color}, ${d.alpha})`;
        ctx.fill();
      }

      // Draw central precision cursor dot & gravity ring
      if (mouse.active) {
        const ringRadius = (mouse.hovered ? 24 : 15) + mouse.pulse * 18;
        ctx.beginPath();
        ctx.arc(mouse.smoothX, mouse.smoothY, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = mouse.hovered
          ? 'rgba(255, 106, 0, 0.75)'
          : 'rgba(255, 90, 0, 0.48)';
        ctx.lineWidth = mouse.hovered ? 1.5 : 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#FF6A00';
        ctx.shadowColor = 'rgba(255, 90, 0, 0.9)';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
};
