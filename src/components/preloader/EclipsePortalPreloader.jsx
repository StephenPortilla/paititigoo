import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Sparkles } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

/**
 * PRELOADER SURREALISTA: PORTAL DEL ECLIPSE Y PUERTAS MONOLÍTICAS DE PIEDRA INCA
 * 1. Disco Solar Inca geométrico girando en anillos concéntricos + contador 0% -> 100% + partículas atraídas al centro.
 * 2. Al llegar a 100%, aparece "ENTRAR AL VALLE DE PAITITI" (o clic en el disco / saltar).
 * 3. Dos puertas monolíticas gigantes con grietas de oro se fracturan y se abren en perspectiva 3D,
 *    disparando el warp de cámara WebGL y una onda de choque de luz.
 */
export default function EclipsePortalPreloader({ onTriggerWarp, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  // 'syncing' | 'ready' | 'fracturing' | 'opening' | 'done'
  const [stage, setStage] = useState('syncing');
  const canvasRef = useRef(null);

  // Secuencia de sincronización 0% -> 100%
  useEffect(() => {
    let frameId;
    const duration = 2200;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Curva cinematográfica easeInOutCubic
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const val = Math.round(eased * 100);
      setProgress(val);

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setReady(true);
        setStage('ready');
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Partículas doradas atraídas gravitacionalmente hacia el Disco Solar central
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const COUNT = 135;
    const particles = Array.from({ length: COUNT }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 90 + Math.random() * Math.max(window.innerWidth, window.innerHeight) * 0.65,
      speed: 1.1 + Math.random() * 2.4,
      spin: (Math.random() > 0.5 ? 1 : -1) * (0.005 + Math.random() * 0.012),
      size: 1.1 + Math.random() * 2.4,
      emerald: Math.random() > 0.78,
    }));

    const render = () => {
      rafId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.angle += p.spin;
        p.radius -= p.speed;

        if (p.radius < 28) {
          p.radius = Math.max(canvas.width, canvas.height) * 0.62 + Math.random() * 140;
          p.angle = Math.random() * Math.PI * 2;
        }

        const x = cx + Math.cos(p.angle) * p.radius;
        const y = cy + Math.sin(p.angle) * p.radius;
        const alpha = Math.min(1, p.radius / 220) * 0.85;

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.emerald
          ? `rgba(34, 197, 94, ${alpha})`
          : `rgba(255, 226, 122, ${alpha})`;
        ctx.fill();
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const activatePortal = useCallback(() => {
    if (stage === 'fracturing' || stage === 'opening' || stage === 'done') return;

    soundEngine.playPortalOpen();
    setStage('fracturing');

    // Tras 380ms de ignición de las grietas de oro, las puertas monolíticas se abren en 3D y la cámara hace warp
    setTimeout(() => {
      setStage('opening');
      if (onTriggerWarp) onTriggerWarp();
    }, 380);

    // Finaliza la transición revelando por completo el Hero
    setTimeout(() => {
      setStage('done');
      if (onComplete) onComplete();
    }, 1850);
  }, [stage, onTriggerWarp, onComplete]);

  // Permitir tecla ESC o Enter para abrir rápidamente
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        activatePortal();
      } else if (e.key === 'Enter' && ready) {
        activatePortal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activatePortal, ready]);

  if (stage === 'done') return null;

  const isFracturing = stage === 'fracturing' || stage === 'opening';
  const isOpening = stage === 'opening';

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden select-none portal-perspective ${
        isOpening ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Onda de Choque de Luz Dorada al abrirse el portal */}
      <div
        className={`pointer-events-none absolute inset-0 z-40 flex items-center justify-center transition-opacity duration-1000 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div
          className="rounded-full border-4 border-[#FFE27A] shadow-[0_0_140px_40px_rgba(255,226,122,0.75)] transition-transform duration-1000 ease-out"
          style={{
            width: '180px',
            height: '180px',
            transform: isOpening ? 'scale(18)' : 'scale(0)',
            opacity: isOpening ? 0.95 : 0,
          }}
        />
      </div>

      {/* PUERTA MONOLÍTICA IZQUIERDA (Piedra Inca + Grietas de Oro Brillante) */}
      <div
        className="absolute top-0 bottom-0 left-0 w-1/2 bg-[#040B08] border-r border-[#E5B84B]/40 origin-left transition-all duration-[1450ms] ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden"
        style={{
          transform: isOpening
            ? 'rotateY(68deg) translateX(-108%) scale(1.06)'
            : isFracturing
            ? 'translateX(-4px)'
            : 'rotateY(0deg) translateX(0%)',
          boxShadow: isFracturing ? '18px 0 90px rgba(255, 226, 122, 0.7)' : 'none',
        }}
      >
        {/* Neblina esmeralda viva */}
        <div
          className="absolute inset-0 opacity-65"
          style={{
            background:
              'radial-gradient(circle at 85% 50%, rgba(34, 197, 94, 0.16), rgba(8, 23, 17, 0.85) 55%, #030906 100%)',
          }}
        />
        {/* Relieve ciclópeo y grietas de oro líquido */}
        <svg viewBox="0 0 500 1000" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          {/* Bloques poligonales incas */}
          <g stroke="#E5B84B" strokeOpacity="0.13" strokeWidth="1.5" fill="none">
            <path d="M0,180 H320 L380,260 H500" />
            <path d="M0,410 H240 L310,350 H500" />
            <path d="M0,660 H350 L410,730 H500" />
            <path d="M180,0 V180 M290,260 V410 M210,410 V660 M340,730 V1000" />
          </g>
          {/* Grietas de oro incandescente que se encienden al fracturarse */}
          <g
            stroke="#FFE27A"
            strokeWidth={isFracturing ? '4' : '1.2'}
            strokeOpacity={isFracturing ? '1' : '0.28'}
            fill="none"
            className="transition-all duration-300"
            style={{
              filter: isFracturing ? 'drop-shadow(0 0 14px #FFE27A)' : 'none',
            }}
          >
            <path d="M500,480 L410,440 L345,465 L250,415 L170,435" />
            <path d="M500,535 L420,575 L330,560 L235,625 L130,610" />
            <path d="M500,310 L430,285 L370,315" />
            <path d="M500,700 L415,735 L350,715" />
          </g>
        </svg>
      </div>

      {/* PUERTA MONOLÍTICA DERECHA */}
      <div
        className="absolute top-0 bottom-0 right-0 w-1/2 bg-[#040B08] border-l border-[#E5B84B]/40 origin-right transition-all duration-[1450ms] ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden"
        style={{
          transform: isOpening
            ? 'rotateY(-68deg) translateX(108%) scale(1.06)'
            : isFracturing
            ? 'translateX(4px)'
            : 'rotateY(0deg) translateX(0%)',
          boxShadow: isFracturing ? '-18px 0 90px rgba(255, 226, 122, 0.7)' : 'none',
        }}
      >
        <div
          className="absolute inset-0 opacity-65"
          style={{
            background:
              'radial-gradient(circle at 15% 50%, rgba(168, 85, 247, 0.14), rgba(8, 23, 17, 0.85) 55%, #030906 100%)',
          }}
        />
        <svg viewBox="0 0 500 1000" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <g stroke="#E5B84B" strokeOpacity="0.13" strokeWidth="1.5" fill="none">
            <path d="M0,260 H140 L210,190 H500" />
            <path d="M0,350 H190 L260,430 H500" />
            <path d="M0,730 H160 L230,650 H500" />
            <path d="M210,0 V190 M190,350 V650 M280,650 V1000" />
          </g>
          <g
            stroke="#FFE27A"
            strokeWidth={isFracturing ? '4' : '1.2'}
            strokeOpacity={isFracturing ? '1' : '0.28'}
            fill="none"
            className="transition-all duration-300"
            style={{
              filter: isFracturing ? 'drop-shadow(0 0 14px #FFE27A)' : 'none',
            }}
          >
            <path d="M0,480 L95,445 L175,470 L280,410 L360,430" />
            <path d="M0,535 L85,580 L190,555 L290,620 L385,600" />
            <path d="M0,310 L75,280 L145,305" />
            <path d="M0,700 L90,740 L165,715" />
          </g>
        </svg>
      </div>

      {/* Costura vertical incandescente entre ambas puertas monolíticas */}
      <div
        className={`pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 transition-all duration-500 ${
          isOpening ? 'opacity-0 scale-y-150' : isFracturing ? 'w-2 bg-[#FFF8D6] shadow-[0_0_50px_16px_#FFE27A]' : 'w-px bg-[#E5B84B]/35'
        }`}
      />

      {/* Canvas de Partículas Doradas Atraídas al Centro */}
      <canvas
        ref={canvasRef}
        className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-500 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Botón sutil para saltar intro en cualquier instante */}
      <button
        type="button"
        onClick={activatePortal}
        data-magnetic="true"
        className={`absolute top-6 right-6 z-30 px-3.5 py-1.5 rounded-full text-[11px] font-hud tracking-[0.22em] uppercase border border-[#E5B84B]/30 bg-[#081711]/75 text-[#FFE27A]/75 hover:text-[#FFE27A] hover:border-[#FFE27A] transition-all ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Saltar Portal [ESC]
      </button>

      {/* NÚCLEO CENTRAL: DISCO SOLAR INCA GEOMÉTRICO EN MÚLTIPLES ANILLOS CONCÉNTRICOS */}
      <div
        className={`relative z-20 w-full h-full flex flex-col items-center justify-center px-6 transition-all duration-700 ${
          isOpening ? 'scale-150 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="mb-5 text-center">
          <p className="text-[11px] font-hud tracking-[0.38em] uppercase text-[#22C55E] mb-1">
            DEVLOGUEANDO STUDIOS · UNREAL ENGINE 5.8
          </p>
          <p className="text-xs font-hud tracking-[0.25em] uppercase text-[#E5B84B]/75">
            {ready ? 'PORTAL ASTRONÓMICO ALINEADO' : 'SINCRONIZANDO SELLO SOLAR DE PAITITI...'}
          </p>
        </div>

        {/* Disco Solar Interactivo (Clic en el disco también abre el portal cuando está listo) */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Disco Solar Inca de Paititi"
          onClick={() => {
            if (ready) activatePortal();
          }}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && ready) activatePortal();
          }}
          className={`relative w-72 h-72 sm:w-88 sm:h-88 flex items-center justify-center transition-transform duration-500 ${
            ready ? 'hover:scale-105 cursor-pointer' : ''
          }`}
        >
          {/* Resplandor místico de fondo */}
          <div
            className={`absolute inset-4 rounded-full blur-3xl transition-all duration-700 ${
              ready ? 'bg-[#E5B84B]/35 scale-110' : 'bg-[#22C55E]/20 scale-95'
            }`}
          />

          {/* Anillo Exterior 1 — Corona de 24 Rayos Solares */}
          <svg
            viewBox="0 0 320 320"
            className="absolute inset-0 w-full h-full animate-spin-slow drop-shadow-[0_0_24px_rgba(229,184,75,0.45)]"
          >
            <defs>
              <linearGradient id="portalSunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF7D6" />
                <stop offset="50%" stopColor="#FFE27A" />
                <stop offset="100%" stopColor="#B8821E" />
              </linearGradient>
            </defs>
            <circle
              cx="160"
              cy="160"
              r="148"
              fill="none"
              stroke="url(#portalSunGrad)"
              strokeWidth="1.2"
              strokeDasharray="6 6"
            />
            {Array.from({ length: 24 }).map((_, idx) => {
              const deg = idx * 15;
              const isMajor = idx % 2 === 0;
              return (
                <g key={idx} transform={`rotate(${deg} 160 160)`}>
                  <polygon
                    points={isMajor ? '160,4 165,24 155,24' : '160,12 163,24 157,24'}
                    fill="url(#portalSunGrad)"
                    opacity={isMajor ? '0.95' : '0.55'}
                  />
                </g>
              );
            })}
          </svg>

          {/* Anillo Medio 2 — Runa Escalonada Chakana (Giro inverso) */}
          <svg viewBox="0 0 320 320" className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] animate-spin-reverse-slow">
            <circle cx="160" cy="160" r="122" fill="none" stroke="#E5B84B" strokeWidth="2" strokeOpacity="0.65" />
            <circle
              cx="160"
              cy="160"
              r="112"
              fill="none"
              stroke="#22C55E"
              strokeWidth="1"
              strokeDasharray="14 8 3 8"
              strokeOpacity="0.6"
            />
            {Array.from({ length: 8 }).map((_, idx) => (
              <g key={idx} transform={`rotate(${idx * 45} 160 160)`}>
                <rect x="155" y="34" width="10" height="10" fill="#081711" stroke="#FFE27A" strokeWidth="1.5" />
              </g>
            ))}
          </svg>

          {/* Anillo de Progreso Circular Dinámico */}
          <svg viewBox="0 0 240 240" className="absolute w-52 h-52 sm:w-60 sm:h-60 -rotate-90">
            <circle cx="120" cy="120" r="92" fill="none" stroke="rgba(229,184,75,0.14)" strokeWidth="3" />
            <circle
              cx="120"
              cy="120"
              r="92"
              fill="none"
              stroke="#FFE27A"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 92}
              strokeDashoffset={2 * Math.PI * 92 * (1 - progress / 100)}
              style={{ filter: 'drop-shadow(0 0 10px rgba(255,226,122,0.85))' }}
            />
          </svg>

          {/* Núcleo del Eclipse con Contador 0% -> 100% */}
          <div className="relative z-10 w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-[#030906] border border-[#FFE27A]/55 shadow-[0_0_45px_rgba(229,184,75,0.35),inset_0_0_28px_rgba(168,85,247,0.28)] flex flex-col items-center justify-center">
            <span className="text-[10px] font-hud tracking-[0.28em] text-[#E5B84B]/70 uppercase">
              ECLIPSE
            </span>
            <span className="font-display-inca font-bold text-3xl sm:text-4xl text-liquid-gold tracking-wider my-0.5">
              {progress}%
            </span>
            <span className="text-[9px] font-hud tracking-[0.24em] text-[#22C55E] uppercase">
              {ready ? 'LISTO' : 'CARGANDO'}
            </span>
          </div>
        </div>

        {/* Despertar del Portal al 100%: Botón Magnético Brillante */}
        <div className="mt-8 h-16 flex flex-col items-center justify-center">
          {ready ? (
            <button
              type="button"
              onClick={activatePortal}
              data-magnetic="true"
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full font-hud font-semibold text-xs sm:text-sm tracking-[0.22em] uppercase text-[#030906] bg-gradient-to-r from-[#FFE27A] via-[#E5B84B] to-[#FFE27A] shadow-[0_0_45px_rgba(255,226,122,0.65)] hover:shadow-[0_0_75px_rgba(255,226,122,0.95)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <Sparkles className="w-4 h-4 text-[#030906] transition-transform duration-300 group-hover:rotate-45" />
              <span>ENTRAR AL VALLE DE PAITITI</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs font-hud tracking-[0.22em] text-[#F5EFE0]/50 uppercase">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-ping" />
              <span>Calibrando Ruinas y Bioluminiscencia...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
