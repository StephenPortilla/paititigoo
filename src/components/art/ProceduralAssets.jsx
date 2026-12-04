import React, { useState } from 'react';
import { AVAILABLE_PUBLIC_ASSETS } from 'virtual:paititi-assets';

/**
 * 1. LOGO MONUMENTAL CON BRILLO METÁLICO REACTIVO AL CURSOR + FALLBACK DORADO
 * Busca /assets/logo.png automáticamente. Si aún no existe, muestra el emblema sagrado
 * vectorial de PAITITI GO con geometría solar incaica y reflejo especular vivo.
 */
export function PaititiLogoArt({ src = '/assets/logo.jpeg', mousePos = { x: 0.5, y: 0.5 }, compact = false }) {
  const resolvedSrc = AVAILABLE_PUBLIC_ASSETS?.logoSrc || (AVAILABLE_PUBLIC_ASSETS?.files?.[src] ? src : null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(!resolvedSrc);

  const sheenX = Math.round(mousePos.x * 100);
  const sheenY = Math.round(mousePos.y * 100);

  if (compact) {
    return (
      <div className="relative inline-flex items-center gap-3 select-none">
        {!imgFailed && resolvedSrc ? (
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-[#FFE27A]/60 shadow-[0_0_14px_rgba(229,184,75,0.55)] bg-[#030906] shrink-0">
              <img
                src={resolvedSrc}
                alt="PAITITI GO"
                onLoad={(e) => {
                  if (e.currentTarget.naturalWidth > 0) setImgLoaded(true);
                }}
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover scale-125"
              />
            </div>
            <div className="leading-none">
              <span className="font-display-inca font-bold tracking-[0.18em] text-sm text-liquid-gold block">
                PAITITI GO
              </span>
              <span className="text-[9px] tracking-[0.28em] text-[#22C55E]/90 uppercase font-hud">
                UE 5.8 · DEVLOGUEANDO
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <svg viewBox="0 0 48 48" className="w-9 h-9 shrink-0 drop-shadow-[0_0_12px_rgba(229,184,75,0.6)]">
              <defs>
                <linearGradient id="navGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFE27A" />
                  <stop offset="50%" stopColor="#E5B84B" />
                  <stop offset="100%" stopColor="#9A6B16" />
                </linearGradient>
              </defs>
              <circle cx="24" cy="24" r="21" fill="#081711" stroke="url(#navGold)" strokeWidth="1.6" strokeDasharray="4 2" />
              <polygon
                points="24,5 28,17 41,17 30,25 34,38 24,30 14,38 18,25 7,17 20,17"
                fill="url(#navGold)"
                fillOpacity="0.22"
                stroke="url(#navGold)"
                strokeWidth="1.5"
              />
              <path d="M20,18 H28 V20 H30 V28 H28 V30 H20 V28 H18 V20 H20 Z" fill="url(#navGold)" />
              <circle cx="24" cy="24" r="3.5" fill="#030906" />
            </svg>
            <div className="leading-none">
              <span className="font-display-inca font-bold tracking-[0.18em] text-sm text-liquid-gold block">
                PAITITI GO
              </span>
              <span className="text-[9px] tracking-[0.28em] text-[#22C55E]/90 uppercase font-hud">
                UE 5.8 · DEVLOGUEANDO
              </span>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative inline-flex flex-col items-center select-none group">
      {/* Logo oficial en /public/assets/ integrado orgánicamente con fusión luminosa y brillo reactivo al cursor */}
      {!imgFailed && resolvedSrc && (
        <div
          className={`relative transition-all duration-700 ${
            imgLoaded ? 'opacity-100 scale-100' : 'opacity-0 h-0 overflow-hidden'
          }`}
        >
          {/* Halo solar posterior para fundir el disco dorado del logo con la escena 3D */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full bg-[#E5B84B]/25 blur-3xl animate-pulse-halo"
          />
          <div
            className="relative max-w-[92vw] sm:max-w-xl md:max-w-2xl overflow-hidden rounded-3xl"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 76% 74% at 50% 50%, #000 54%, rgba(0,0,0,0.65) 76%, transparent 100%)',
              maskImage:
                'radial-gradient(ellipse 76% 74% at 50% 50%, #000 54%, rgba(0,0,0,0.65) 76%, transparent 100%)',
            }}
          >
            <img
              src={resolvedSrc}
              alt="PAITITI GO — En busca de la Ciudad Perdida"
              onLoad={(e) => {
                if (e.currentTarget.naturalWidth > 0) setImgLoaded(true);
              }}
              onError={() => setImgFailed(true)}
              className="w-full max-h-60 sm:max-h-72 md:max-h-80 object-contain mix-blend-lighten drop-shadow-[0_14px_45px_rgba(229,184,75,0.45)]"
            />
            {/* Reflejo metálico vivo siguiendo al cursor */}
            <div
              className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-80"
              style={{
                background: `radial-gradient(circle 220px at ${sheenX}% ${sheenY}%, rgba(255,248,200,0.92), transparent 72%)`,
              }}
            />
          </div>
        </div>
      )}

      {/* Emblema Monumental Procedural Dorado (Fallback automático) */}
      {!imgLoaded && (
        <div className="relative flex flex-col items-center">
          {/* Corona Solar Superior */}
          <div className="relative mb-3 flex items-center justify-center">
            <div className="absolute w-28 h-28 rounded-full bg-[#E5B84B]/20 blur-2xl animate-pulse-halo" />
            <svg
              viewBox="0 0 160 92"
              className="w-36 sm:w-44 h-auto drop-shadow-[0_0_24px_rgba(255,226,122,0.5)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heroCrownGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF7D6" />
                  <stop offset="35%" stopColor="#FFE27A" />
                  <stop offset="70%" stopColor="#E5B84B" />
                  <stop offset="100%" stopColor="#8C5E12" />
                </linearGradient>
              </defs>
              {/* Rayos solares geométricos */}
              <path
                d="M80 6 L86 28 L104 12 L96 34 L122 26 L104 44 L136 46 L108 56 L146 68 L98 66 L62 66 L14 68 L52 56 L24 46 L56 44 L38 26 L64 34 L56 12 L74 28 Z"
                fill="url(#heroCrownGold)"
                fillOpacity="0.18"
                stroke="url(#heroCrownGold)"
                strokeWidth="1.4"
              />
              {/* Chakana escalonada sagrada */}
              <path
                d="M70 30 H90 V40 H100 V50 H110 V66 H50 V50 H60 V40 H70 Z"
                fill="#081711"
                stroke="url(#heroCrownGold)"
                strokeWidth="2"
              />
              <circle cx="80" cy="52" r="11" fill="url(#heroCrownGold)" />
              <circle cx="80" cy="52" r="6.5" fill="#030906" />
              <circle cx="83" cy="50" r="2" fill="#FFE27A" />
              {/* Líneas horizontales rituales */}
              <line x1="6" y1="78" x2="154" y2="78" stroke="url(#heroCrownGold)" strokeWidth="1.2" strokeOpacity="0.65" />
              <polygon points="80,73 86,78 80,83 74,78" fill="#FFE27A" />
            </svg>
          </div>

          {/* Título PAITITI GO con reflejo metálico reactivo al cursor */}
          <div className="relative px-4 py-1">
            <h1
              className="font-display-inca font-black text-5xl sm:text-7xl md:text-8xl lg:text-[6.4rem] tracking-[0.12em] leading-[0.95] text-center select-none"
              style={{
                backgroundImage: `radial-gradient(circle 280px at ${sheenX}% ${sheenY}%, #FFFFFF 0%, #FFE27A 24%, #E5B84B 55%, #8C5C11 85%, #FFE27A 100%)`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                filter: 'drop-shadow(0 12px 38px rgba(229, 184, 75, 0.34))',
              }}
            >
              PAITITI{' '}
              <span className="inline-block relative">
                GO
                <span className="absolute -top-2 -right-4 text-[11px] font-hud font-semibold tracking-[0.25em] px-2 py-0.5 rounded-full border border-[#22C55E]/50 bg-[#081711]/90 text-[#22C55E] shadow-[0_0_16px_rgba(34,197,94,0.4)]">
                  3D
                </span>
              </span>
            </h1>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 2. GALERÍA Y CAPTURAS CON FALLBACK PROCEDURAL DORADO IMPRESIONANTE
 * Intenta cargar /assets/cap1.jpg .. cap5.jpg. Mientras no existan, renderiza dioramas
 * vectoriales surrealistas del juego real con estética amazónico-incaica en UE 5.8.
 */
export function SmartCaptureArt({ src, variant = 1, title = '', zone = '', className = '' }) {
  const hasFile = Boolean(src && AVAILABLE_PUBLIC_ASSETS?.files?.[src]);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(!hasFile);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#05110C] ${className}`}>
      {!failed && src && (
        <img
          src={src}
          alt={title}
          loading="lazy"
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth > 0) setLoaded(true);
          }}
          onError={() => setFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
            loaded ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none'
          }`}
        />
      )}

      {/* Arte Procedural Dorado / Amazónico Surrealista de Respaldo */}
      {!loaded && (
        <div className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105">
          {variant === 1 && <CaptureSceneOne />}
          {variant === 2 && <CaptureSceneTwo />}
          {variant === 3 && <CaptureSceneThree />}
          {variant === 4 && <CaptureSceneFour />}
          {variant === 5 && <CaptureSceneFive />}

          {/* Telemetría estilo Viewport Unreal Engine 5.8 */}
          <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] font-hud tracking-[0.2em] text-[#FFE27A]/75 uppercase">
            <span className="px-2 py-0.5 rounded bg-[#030906]/70 border border-[#E5B84B]/30 backdrop-blur-sm">
              UE 5.8 · LUMEN / HISM
            </span>
            <span className="px-2 py-0.5 rounded bg-[#030906]/70 border border-[#22C55E]/30 text-[#22C55E]">
              60.0 FPS · 16.6ms
            </span>
          </div>
          {zone && (
            <div className="pointer-events-none absolute bottom-3 right-3 text-[9px] font-hud tracking-[0.22em] text-[#E5B84B]/60 uppercase">
              {zone}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function CaptureSceneOne() {
  // Claro Inicial al Amanecer
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <radialGradient id="c1Sun" cx="50%" cy="32%" r="55%">
          <stop offset="0%" stopColor="#FFE27A" stopOpacity="0.9" />
          <stop offset="35%" stopColor="#22C55E" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#030906" stopOpacity="1" />
        </radialGradient>
        <linearGradient id="c1Beam" x1="50%" y1="0%" x2="20%" y2="100%">
          <stop offset="0%" stopColor="#FFE27A" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#c1Sun)" />
      {/* Rayos volumétricos */}
      <polygon points="400,60 120,600 260,600" fill="url(#c1Beam)" />
      <polygon points="400,60 360,600 500,600" fill="url(#c1Beam)" />
      <polygon points="400,60 560,600 720,600" fill="url(#c1Beam)" />
      {/* Anillo solar inca */}
      <circle cx="400" cy="195" r="78" fill="none" stroke="#FFE27A" strokeWidth="2" strokeDasharray="8 5" opacity="0.7" />
      <circle cx="400" cy="195" r="46" fill="#FFE27A" opacity="0.88" />
      {/* Montañas andino-amazónicas */}
      <path d="M0,430 L160,290 L310,390 L480,260 L650,370 L800,280 L800,600 L0,600 Z" fill="#081711" opacity="0.85" />
      {/* Monolito de reconocimiento */}
      <polygon points="365,330 435,330 455,510 345,510" fill="#05110C" stroke="#E5B84B" strokeWidth="2.5" />
      <polygon points="385,365 415,365 424,460 376,460" fill="#E5B84B" fillOpacity="0.22" stroke="#FFE27A" strokeWidth="1.5" />
      {/* Suministros bioluminiscentes */}
      <circle cx="265" cy="485" r="14" fill="#22C55E" opacity="0.75" />
      <circle cx="530" cy="495" r="11" fill="#22C55E" opacity="0.65" />
      {/* Silueta primer plano selva */}
      <path d="M0,500 Q200,455 400,505 T800,485 L800,600 L0,600 Z" fill="#030906" />
    </svg>
  );
}

function CaptureSceneTwo() {
  // Selva Densa, Primeras Ruinas y Jaguar
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <linearGradient id="c2Bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#04130D" />
          <stop offset="55%" stopColor="#081F15" />
          <stop offset="100%" stopColor="#030906" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#c2Bg)" />
      {/* Portal trapezoidal inca entre lianas */}
      <polygon points="250,150 550,150 595,520 205,520" fill="#05100B" stroke="#E5B84B" strokeWidth="3" />
      <polygon points="305,215 495,215 525,520 275,520" fill="#0A2419" stroke="#FFE27A" strokeWidth="1.8" />
      {/* Reliquia flotando en el umbral */}
      <polygon points="400,285 430,335 400,385 370,335" fill="#FFE27A" stroke="#FFF" strokeWidth="1.5" />
      <circle cx="400" cy="335" r="56" fill="none" stroke="#E5B84B" strokeWidth="1.5" strokeDasharray="5 5" />
      {/* Ojos brillantes del Jaguar y Ocelote en la espesura */}
      <g transform="translate(135, 420)">
        <ellipse cx="0" cy="0" rx="9" ry="4" fill="#FFE27A" />
        <ellipse cx="28" cy="0" rx="9" ry="4" fill="#FFE27A" />
        <path d="M-22,-18 L14,-8 L50,-18 L38,24 L-10,24 Z" fill="none" stroke="#E5B84B" strokeOpacity="0.45" />
      </g>
      <g transform="translate(635, 395)">
        <ellipse cx="0" cy="0" rx="8" ry="3.5" fill="#22C55E" />
        <ellipse cx="24" cy="0" rx="8" ry="3.5" fill="#22C55E" />
      </g>
      {/* Follaje denso HISM */}
      <path d="M0,0 L190,0 L95,600 L0,600 Z" fill="#030906" opacity="0.82" />
      <path d="M800,0 L620,0 L710,600 L800,600 Z" fill="#030906" opacity="0.82" />
      <path d="M0,515 L800,515 L800,600 L0,600 Z" fill="#030906" />
    </svg>
  );
}

function CaptureSceneThree() {
  // Combate con Lanza Inca Dorada
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <radialGradient id="c3Clash" cx="52%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FFE27A" stopOpacity="0.7" />
          <stop offset="45%" stopColor="#E5B84B" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#030906" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#c3Clash)" />
      {/* Estela de energía de la Lanza Inca Dorada */}
      <path
        d="M120,470 Q390,140 675,235"
        fill="none"
        stroke="#FFE27A"
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M140,490 Q410,180 695,265"
        fill="none"
        stroke="#E5B84B"
        strokeWidth="2.5"
        strokeDasharray="12 8"
      />
      {/* Lanza Inca diagonal */}
      <line x1="150" y1="480" x2="630" y2="170" stroke="#FFE27A" strokeWidth="6" />
      <polygon points="685,134 615,156 642,196" fill="#FFF6C9" stroke="#E5B84B" strokeWidth="2" />
      {/* Guardián Ancestral Colosal */}
      <polygon points="480,190 610,190 645,490 455,490" fill="#081711" stroke="#E5B84B" strokeWidth="2.5" />
      <circle cx="548" cy="260" r="24" fill="none" stroke="#A855F7" strokeWidth="3" />
      <circle cx="548" cy="260" r="9" fill="#FFE27A" />
      <rect x="0" y="510" width="800" height="90" fill="#030906" />
    </svg>
  );
}

function CaptureSceneFour() {
  // Acantilados del Eclipse y Pantera Negra
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <radialGradient id="c4Eclipse" cx="50%" cy="28%" r="52%">
          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.65" />
          <stop offset="40%" stopColor="#E5B84B" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#030906" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#c4Eclipse)" />
      {/* Eclipse Místico */}
      <circle cx="400" cy="175" r="76" fill="none" stroke="#FFE27A" strokeWidth="3" />
      <circle cx="400" cy="175" r="92" fill="none" stroke="#A855F7" strokeWidth="1.5" strokeDasharray="6 4" />
      <circle cx="400" cy="175" r="70" fill="#030906" />
      {/* Acantilados escalonados */}
      <polygon points="0,260 270,330 220,600 0,600" fill="#06130E" stroke="#E5B84B" strokeWidth="1.5" />
      <polygon points="800,230 510,315 560,600 800,600" fill="#06130E" stroke="#E5B84B" strokeWidth="1.5" />
      {/* Silueta de la Pantera Negra Alfa sobre el risco */}
      <path
        d="M545,308 L585,292 L635,296 L675,280 L690,295 L665,315 L555,318 Z"
        fill="#030906"
        stroke="#A855F7"
        strokeWidth="2"
      />
      <circle cx="560" cy="299" r="3.5" fill="#FFE27A" />
      {/* Catarata dorada hacia la laguna */}
      <rect x="372" y="340" width="56" height="260" fill="#22C55E" fillOpacity="0.18" />
      <line x1="400" y1="330" x2="400" y2="600" stroke="#FFE27A" strokeWidth="2" strokeDasharray="10 8" />
    </svg>
  );
}

function CaptureSceneFive() {
  // Santuario de la Laguna y las 12 Reliquias Doradas
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <radialGradient id="c5Gold" cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#FFE27A" stopOpacity="0.85" />
          <stop offset="40%" stopColor="#E5B84B" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#030906" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#c5Gold)" />
      {/* Templo dorado central de Paititi */}
      <polygon points="310,160 490,160 550,390 250,390" fill="#081711" stroke="#FFE27A" strokeWidth="3" />
      <polygon points="350,210 450,210 480,390 320,390" fill="#E5B84B" fillOpacity="0.32" stroke="#FFE27A" strokeWidth="2" />
      {/* 12 Reliquias en órbita sobre el templo */}
      {Array.from({ length: 12 }).map((_, idx) => {
        const angle = (idx / 12) * Math.PI * 2;
        const x = 400 + Math.cos(angle) * 145;
        const y = 250 + Math.sin(angle) * 72;
        return (
          <g key={idx}>
            <circle cx={x} cy={y} r="7" fill="#FFE27A" />
            <circle cx={x} cy={y} r="12" fill="none" stroke="#FFE27A" strokeOpacity="0.5" />
          </g>
        );
      })}
      {/* Laguna sagrada espejada */}
      <rect x="0" y="390" width="800" height="210" fill="#04150F" opacity="0.9" />
      <ellipse cx="400" cy="465" rx="280" ry="44" fill="#FFE27A" fillOpacity="0.22" />
      <ellipse cx="400" cy="465" rx="170" ry="22" fill="#22C55E" fillOpacity="0.28" />
      <line x1="80" y1="390" x2="720" y2="390" stroke="#FFE27A" strokeWidth="2" />
    </svg>
  );
}

/**
 * 3. ILUSTRACIÓN HOLOGRÁFICA DEL ARSENAL ([1] - [4])
 */
export function ArsenalVectorArt({ id, accent = '#E5B84B' }) {
  return (
    <svg viewBox="0 0 160 120" className="w-full h-28 drop-shadow-[0_0_18px_rgba(229,184,75,0.35)]">
      <defs>
        <linearGradient id={`arsenal-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF6C9" />
          <stop offset="55%" stopColor={accent} />
          <stop offset="100%" stopColor="#8E6014" />
        </linearGradient>
      </defs>
      <circle cx="80" cy="60" r="46" fill="none" stroke={accent} strokeOpacity="0.22" strokeDasharray="4 4" />

      {id === 'fists' && (
        <g stroke={`url(#arsenal-${id})`} strokeWidth="2.4" fill="#081711">
          {/* Brazaletes tácticos de explorador */}
          <path d="M36,74 L48,42 L68,38 L76,52 L70,80 L44,84 Z" />
          <path d="M86,52 L94,38 L114,42 L126,74 L118,84 L92,80 Z" />
          <path d="M46,56 H68 M94,56 H116" stroke="#FFE27A" strokeWidth="2" />
          <polygon points="80,24 85,34 80,44 75,34" fill={accent} stroke="none" />
        </g>
      )}

      {id === 'machete' && (
        <g>
          <path
            d="M30,90 L48,74 L118,22 Q132,26 126,42 L62,86 L40,98 Z"
            fill="#081711"
            stroke={`url(#arsenal-${id})`}
            strokeWidth="2.6"
          />
          <line x1="54" y1="74" x2="120" y2="28" stroke="#FFF6C9" strokeWidth="1.6" />
          <rect x="25" y="84" width="24" height="10" rx="3" transform="rotate(-36 37 89)" fill={accent} />
        </g>
      )}

      {id === 'spear' && (
        <g>
          <line x1="22" y1="98" x2="116" y2="34" stroke={`url(#arsenal-${id})`} strokeWidth="4" strokeLinecap="round" />
          <polygon
            points="138,18 106,28 116,36 118,48"
            fill="#FFE27A"
            stroke="#FFF6C9"
            strokeWidth="1.6"
          />
          <polygon points="98,46 108,40 112,50 102,56" fill="none" stroke="#FFE27A" strokeWidth="1.5" />
          <circle cx="117" cy="33" r="16" fill="none" stroke="#FFE27A" strokeOpacity="0.5" strokeDasharray="3 3" />
        </g>
      )}

      {id === 'potion' && (
        <g>
          <path
            d="M68,24 H92 V36 L112,64 Q118,92 80,96 Q42,92 48,64 L68,36 Z"
            fill="#081711"
            stroke="#22C55E"
            strokeWidth="2.5"
          />
          <path d="M53,68 Q80,60 107,68 Q110,90 80,92 Q50,90 53,68 Z" fill="#22C55E" fillOpacity="0.55" />
          <path d="M76,58 V78 M66,68 H86" stroke="#FFE27A" strokeWidth="3" strokeLinecap="round" />
          <rect x="66" y="17" width="28" height="7" rx="2" fill="#E5B84B" />
        </g>
      )}
    </svg>
  );
}

/**
 * 4. HOLOGRAMA DE TRAJE INTERCAMBIABLE EN LA VITRINA 3D
 */
export function SuitHologramArt({ suit }) {
  const { auraColor, secondaryColor, id } = suit;

  return (
    <div className="relative w-full h-80 sm:h-96 flex items-center justify-center select-none">
      {/* Resplandor volumétrico reactivo al traje activo */}
      <div
        className="absolute w-60 h-60 rounded-full blur-3xl transition-colors duration-700 opacity-45"
        style={{ backgroundColor: auraColor }}
      />

      {/* Anillos de proyección en perspectiva */}
      <div
        className="absolute bottom-5 w-64 h-16 rounded-full border-2 transition-colors duration-500"
        style={{
          borderColor: auraColor,
          boxShadow: `0 0 35px ${auraColor}`,
          transform: 'rotateX(72deg)',
        }}
      />
      <div
        className="absolute bottom-7 w-44 h-11 rounded-full border border-dashed transition-colors duration-500"
        style={{
          borderColor: secondaryColor,
          transform: 'rotateX(72deg)',
        }}
      />

      {/* Avatar Holográfico Estilizado */}
      <svg viewBox="0 0 240 340" className="relative z-10 w-56 h-80 drop-shadow-[0_0_24px_rgba(255,226,122,0.35)]">
        <defs>
          <linearGradient id="suitBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={auraColor} stopOpacity="0.9" />
            <stop offset="55%" stopColor={secondaryColor} stopOpacity="0.45" />
            <stop offset="100%" stopColor="#081711" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Halo solar posterior (especialmente intenso en Guardián Dorado y Paladín) */}
        <circle
          cx="120"
          cy="86"
          r={id === 'guardian-dorado' ? '64' : '48'}
          fill="none"
          stroke={auraColor}
          strokeWidth={id === 'guardian-dorado' ? '2.5' : '1.4'}
          strokeDasharray="6 4"
          opacity="0.75"
        />

        {id === 'guardian-dorado' && (
          <polygon
            points="120,10 132,38 162,24 146,52 178,56 150,74 174,96 142,94 120,118 98,94 66,96 90,74 62,56 94,52 78,24 108,38"
            fill={auraColor}
            fillOpacity="0.22"
            stroke={auraColor}
            strokeWidth="1.5"
          />
        )}

        {/* Casco / Cabeza */}
        <polygon
          points="120,42 142,58 138,92 120,104 102,92 98,58"
          fill="#05110C"
          stroke={auraColor}
          strokeWidth="2.4"
        />
        {/* Visor luminoso según traje */}
        <polygon
          points="106,68 134,68 129,78 111,78"
          fill={auraColor}
        />

        {/* Hombreras y Torso */}
        <polygon
          points="66,114 102,102 138,102 174,114 162,196 142,208 98,208 78,196"
          fill="url(#suitBodyGrad)"
          stroke={auraColor}
          strokeWidth="2.2"
        />

        {/* Emblema pectoral Chakana */}
        <polygon
          points="120,124 132,140 120,156 108,140"
          fill="#FFE27A"
          stroke="#030906"
          strokeWidth="1.5"
        />

        {/* Brazos y Guanteletes */}
        <polygon points="64,118 78,192 58,218 48,184" fill="#081711" stroke={auraColor} strokeWidth="1.8" />
        <polygon points="176,118 162,192 182,218 192,184" fill="#081711" stroke={auraColor} strokeWidth="1.8" />

        {/* Grebas y Botas Tácticas */}
        <polygon points="96,210 117,210 112,306 88,306" fill="#081711" stroke={auraColor} strokeWidth="2" />
        <polygon points="123,210 144,210 152,306 128,306" fill="#081711" stroke={auraColor} strokeWidth="2" />

        {/* Lanza ceremonial lateral si es Paladín o Guardián Dorado */}
        {(id === 'guardian-paladin' || id === 'guardian-dorado') && (
          <g>
            <line x1="196" y1="36" x2="184" y2="308" stroke="#FFE27A" strokeWidth="3" />
            <polygon points="198,16 188,42 206,42" fill={auraColor} stroke="#FFF" strokeWidth="1" />
          </g>
        )}
      </svg>
    </div>
  );
}

/**
 * 5. GLIFO DE RELIQUIA DORADA PARA EL MINI-JUEGO HUD
 */
export function RelicGlyph({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 36 36" className={className}>
      <defs>
        <linearGradient id="relicGoldGlyph" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="50%" stopColor="#FFE27A" />
          <stop offset="100%" stopColor="#C99224" />
        </linearGradient>
      </defs>
      <polygon
        points="18,2 22,12 33,12 24,19 28,30 18,23 8,30 12,19 3,12 14,12"
        fill="url(#relicGoldGlyph)"
        stroke="#FFF6C9"
        strokeWidth="1.2"
      />
      <circle cx="18" cy="17" r="4.2" fill="#030906" />
      <circle cx="18" cy="17" r="2" fill="#22C55E" />
    </svg>
  );
}
