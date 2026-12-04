import React, { useEffect, useRef, useState } from 'react';

/**
 * CURSOR MAGNÉTICO SOLAR PERSONALIZADO
 * - Anillo solar dorado con inercia suave (lerp) + núcleo estelar preciso.
 * - Deja micro-chispas de oro líquido al moverse en un canvas GPU ligero.
 * - Se expande con mix-blend-difference sobre botones, teclas y tarjetas interactivas.
 */
export default function SolarCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const sparkCanvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(pointer: fine)');
    const updateMedia = () => {
      setEnabled(media.matches);
      if (media.matches) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };
    updateMedia();
    media.addEventListener('change', updateMedia);
    return () => {
      media.removeEventListener('change', updateMedia);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = sparkCanvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: mouse.x, y: mouse.y };
    const prev = { x: mouse.x, y: mouse.y };
    const sparks = [];
    let activeMagneticEl = null;

    const handlePointerMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      const dx = mouse.x - prev.x;
      const dy = mouse.y - prev.y;
      const speed = Math.hypot(dx, dy);
      prev.x = mouse.x;
      prev.y = mouse.y;

      // Micro-chispas solares al desplazarse
      if (speed > 2.5 && sparks.length < 75) {
        const count = Math.min(3, Math.floor(speed / 9) + 1);
        for (let i = 0; i < count; i++) {
          sparks.push({
            x: mouse.x + (Math.random() - 0.5) * 8,
            y: mouse.y + (Math.random() - 0.5) * 8,
            vx: -dx * 0.08 + (Math.random() - 0.5) * 1.4,
            vy: -dy * 0.08 + (Math.random() - 0.5) * 1.4 - 0.35,
            life: 1.0,
            decay: 0.032 + Math.random() * 0.028,
            size: 1.1 + Math.random() * 1.9,
            emerald: Math.random() > 0.82,
          });
        }
      }

      // Detectar elementos interactivos y efecto magnético sutil
      const target = e.target instanceof Element
        ? e.target.closest('button, a, [role="button"], [data-magnetic], [data-interactive]')
        : null;

      setIsHovering(Boolean(target));

      const magTarget = e.target instanceof Element ? e.target.closest('[data-magnetic="true"]') : null;
      if (activeMagneticEl && activeMagneticEl !== magTarget) {
        activeMagneticEl.style.transform = '';
        activeMagneticEl = null;
      }
      if (magTarget && magTarget instanceof HTMLElement) {
        activeMagneticEl = magTarget;
        const rect = magTarget.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        magTarget.style.transform = `translate3d(${(relX * 0.18).toFixed(1)}px, ${(relY * 0.22).toFixed(1)}px, 0)`;
      }
    };

    const handlePointerLeaveWindow = () => {
      if (activeMagneticEl) {
        activeMagneticEl.style.transform = '';
        activeMagneticEl = null;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('blur', handlePointerLeaveWindow);

    let rafId;
    const render = () => {
      rafId = requestAnimationFrame(render);

      ring.x += (mouse.x - ring.x) * 0.16;
      ring.y += (mouse.y - ring.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.life -= s.decay;
          if (s.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
          ctx.fillStyle = s.emerald
            ? `rgba(34, 197, 94, ${s.life * 0.85})`
            : `rgba(255, 226, 122, ${s.life * 0.9})`;
          ctx.fill();
        }
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', resize);
      window.removeEventListener('blur', handlePointerLeaveWindow);
      if (activeMagneticEl) activeMagneticEl.style.transform = '';
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={sparkCanvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-[95] pointer-events-none select-none"
      />
      {/* Anillo Solar Exterior con Inercia y Blend-Mode */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[96] pointer-events-none rounded-full transition-[width,height,border-color,background-color] duration-200 ease-out flex items-center justify-center ${
          isHovering
            ? 'w-14 h-14 border-2 border-[#FFE27A] bg-[#FFE27A]/15 mix-blend-difference shadow-[0_0_30px_rgba(255,226,122,0.75)]'
            : 'w-9 h-9 border border-[#E5B84B]/80 bg-transparent shadow-[0_0_16px_rgba(229,184,75,0.35)]'
        }`}
      >
        <div className="w-full h-full rounded-full border border-dashed border-[#FFE27A]/40 animate-spin-slow" />
      </div>
      {/* Punto Solar Central */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[97] pointer-events-none rounded-full bg-[#FFE27A] shadow-[0_0_10px_#FFE27A] transition-transform duration-150 ${
          isHovering ? 'w-1.5 h-1.5 opacity-80' : 'w-2 h-2 opacity-100'
        }`}
      />
    </>
  );
}
