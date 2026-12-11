import React, { useEffect, useRef } from 'react';

/**
 * ParticleCloak - Interactive 2D Canvas particle cloak over the Hero background.
 * Parts smoothly around the pointer with spring-and-damper cloth physics,
 * fades displaced particles for a soft dissolve, and drifts on a slow Lissajous
 * curve before pointer entry (and permanently on touch devices).
 */
export default function ParticleCloak({ hostRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef?.current || canvas?.parentElement;
    if (!canvas || !host) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];

    const isTouchDevice =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0);

    let pointerActive = false;
    let hasEverEntered = false;
    let targetX = 0;
    let targetY = 0;
    let easedX = 0;
    let easedY = 0;
    let auraStrength = 0;

    const buildGrid = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const step = Math.max(14, Math.min(width, height) / 48);
      const nextParticles = [];

      for (let y = step * 0.5; y < height; y += step) {
        for (let x = step * 0.5; x < width; x += step) {
          nextParticles.push({
            homeX: x,
            homeY: y,
            x,
            y,
            vx: 0,
            vy: 0,
            r: 0.85 + Math.random() * 0.9, // fine crisp dots
          });
        }
      }

      particles = nextParticles;
      if (!pointerActive) {
        targetX = width * 0.5;
        targetY = height * 0.5;
        easedX = targetX;
        easedY = targetY;
      }
    };

    buildGrid();

    const resizeObserver = new ResizeObserver(buildGrid);
    resizeObserver.observe(host);

    const handleMouseMove = (e) => {
      if (isTouchDevice) return;
      const rect = host.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      pointerActive = true;
      hasEverEntered = true;
    };

    const handleMouseLeave = () => {
      if (isTouchDevice) return;
      pointerActive = false;
    };

    host.addEventListener('mousemove', handleMouseMove, { passive: true });
    host.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    let animId = 0;
    const startTime = performance.now();

    const render = (now) => {
      animId = requestAnimationFrame(render);
      const t = (now - startTime) * 0.001;

      // Lissajous drift only before pointer has ever entered (or permanently on touch)
      if ((!hasEverEntered && !pointerActive) || isTouchDevice) {
        targetX = width * (0.5 + 0.28 * Math.sin(t * 0.55));
        targetY = height * (0.5 + 0.24 * Math.sin(t * 0.85 + 1.1));
      }

      const activeRepulsion = pointerActive || !hasEverEntered || isTouchDevice;
      const targetAura = activeRepulsion ? 1 : 0;
      auraStrength += (targetAura - auraStrength) * 0.14;

      // Lerp eased pointer at 0.16
      easedX += (targetX - easedX) * 0.16;
      easedY += (targetY - easedY) * 0.16;

      ctx.clearRect(0, 0, width, height);

      // Tighter localized radius around cursor
      const R = Math.min(135, 0.16 * Math.min(width, height));

      // Soft radial cursor aura (localized spotlight)
      if (auraStrength > 0.01) {
        const auraRadius = Math.max(72, R * 0.95);
        const aura = ctx.createRadialGradient(easedX, easedY, 0, easedX, easedY, auraRadius);
        aura.addColorStop(0, `rgba(255, 255, 255, ${(0.28 * auraStrength).toFixed(3)})`);
        aura.addColorStop(0.45, `rgba(255, 210, 225, ${(0.12 * auraStrength).toFixed(3)})`);
        aura.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(easedX, easedY, auraRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const dx = p.x - easedX;
        const dy = p.y - easedY;
        const d = Math.hypot(dx, dy);

        if (activeRepulsion && d < R && d > 0.001) {
          const f = Math.pow(1 - d / R, 2) * 2.4;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }

        // Spring pull home + velocity damping
        p.vx += (p.homeX - p.x) * 0.024;
        p.vy += (p.homeY - p.y) * 0.024;
        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;

        // Mostly visible near cursor, subtle elsewhere, and fade if displaced far
        const nearCursor = auraStrength * Math.max(0, 1 - d / (R * 1.45));
        const baseAlpha = 0.14 + nearCursor * 0.66;
        const distFromHome = Math.hypot(p.x - p.homeX, p.y - p.homeY);
        const displacementFade = Math.max(0, 1 - distFromHome / 48);
        const alpha = baseAlpha * displacementFade;

        if (alpha > 0.01) {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Only draw the bright cursor dot when the pointer is actually inside the Hero
      if (pointerActive && !isTouchDevice) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
        ctx.beginPath();
        ctx.arc(targetX, targetY, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      host.removeEventListener('mousemove', handleMouseMove);
      host.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [hostRef]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    />
  );
}
