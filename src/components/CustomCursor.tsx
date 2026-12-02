import React, { useEffect, useRef } from 'react';

interface GridDot {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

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

    const GRID_SPACING = 34;
    const BASE_RADIUS = 1.35;
    const MAX_RADIUS = 4.6;
    const GRAVITY_RADIUS = 175;

    const mouse = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      active: false,
      hovered: false,
      pulse: 0,
    };

    const dots: GridDot[] = [];

    const buildGrid = () => {
      dots.length = 0;
      const cols = Math.ceil(width / GRID_SPACING) + 1;
      const rows = Math.ceil(height / GRID_SPACING) + 1;
      const offsetX = (width - (cols - 1) * GRID_SPACING) / 2;
      const offsetY = (height - (rows - 1) * GRID_SPACING) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const hx = offsetX + c * GRID_SPACING;
          const hy = offsetY + r * GRID_SPACING;
          dots.push({
            homeX: hx,
            homeY: hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            radius: BASE_RADIUS,
          });
        }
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
      buildGrid();
    };

    resize();

    const onMouseMove = (e: MouseEvent) => {
      if (!mouse.active) {
        mouse.smoothX = e.clientX;
        mouse.smoothY = e.clientY;
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseDown = () => {
      mouse.pulse = 1;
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

      if (mouse.active) {
        mouse.smoothX += (mouse.x - mouse.smoothX) * 0.25;
        mouse.smoothY += (mouse.y - mouse.smoothY) * 0.25;
      }
      mouse.pulse *= 0.86;

      const activeRadius = (mouse.hovered ? GRAVITY_RADIUS + 35 : GRAVITY_RADIUS) + mouse.pulse * 35;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let targetX = d.homeX;
        let targetY = d.homeY;
        let influence = 0;

        if (mouse.active) {
          const dx = mouse.smoothX - d.homeX;
          const dy = mouse.smoothY - d.homeY;
          const dist = Math.hypot(dx, dy);

          if (dist < activeRadius) {
            // Smooth cubic falloff from cursor center
            const t = 1 - dist / activeRadius;
            influence = t * t * (3 - 2 * t);

            // Pull dot inward toward cursor (gravity well warp)
            const pull = influence * (mouse.hovered ? 0.42 : 0.34);
            targetX = d.homeX + dx * pull;
            targetY = d.homeY + dy * pull;
          }
        }

        // Spring physics toward target warped grid position
        d.vx = (d.vx + (targetX - d.x) * 0.18) * 0.72;
        d.vy = (d.vy + (targetY - d.y) * 0.18) * 0.72;
        d.x += d.vx;
        d.y += d.vy;

        const targetRadius = BASE_RADIUS + influence * (MAX_RADIUS - BASE_RADIUS);
        d.radius += (targetRadius - d.radius) * 0.22;

        if (influence > 0.02) {
          // Color gradient: subtle cyan/amber outer ring -> vibrant orange-pink core
          const r = Math.round(90 + influence * 165);
          const g = Math.round(170 - influence * 80);
          const b = Math.round(255 - influence * 255);
          const alpha = 0.16 + influence * 0.84;

          ctx.beginPath();
          ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          if (influence > 0.35) {
            ctx.shadowColor = `rgba(255, 90, 0, ${influence * 0.75})`;
            ctx.shadowBlur = 10 * influence;
          } else {
            ctx.shadowBlur = 0;
          }
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          // Dim uniform background grid dot
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.11)';
          ctx.fill();
        }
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
        zIndex: 9998,
      }}
    />
  );
};
