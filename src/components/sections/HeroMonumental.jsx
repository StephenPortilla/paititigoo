import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Download, Play, Compass, Sparkles } from 'lucide-react';
import { ASSET_PATHS, DOWNLOAD_URL, STUDIO_INFO } from '../../config/paititiConfig';
import { PaititiLogoArt } from '../art/ProceduralAssets';
import { HiddenRelic } from '../hud/RelicHudWidget';

const SUBTITLE_TEXT = 'En busca de la Ciudad Perdida del Oro Inca';
const MARQUEE_ITEMS = [
  'UNREAL ENGINE 5.8',
  '12 RELIQUIAS DORADAS',
  '60+ FPS OPTIMIZADO',
  'C++ & WEBUI',
  'DEVLOGUEANDO STUDIOS',
];

export default function HeroMonumental({
  portalOpened,
  onOpenTrailer,
  discoveredIds,
  onCollectRelic,
}) {
  const heroRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  // Seguimiento suave del cursor para el brillo metálico reactivo del logo
  useEffect(() => {
    const handleMove = (e) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  // Texto cinético animado letra por letra emergiendo de la niebla
  useEffect(() => {
    if (!portalOpened || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-badge-reveal',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', delay: 0.1 }
      );

      gsap.fromTo(
        '.hero-logo-reveal',
        { opacity: 0, scale: 0.9, y: 28 },
        { opacity: 1, scale: 1, y: 0, duration: 1.15, ease: 'expo.out', delay: 0.18 }
      );

      gsap.fromTo(
        '.kinetic-char',
        {
          opacity: 0,
          y: 26,
          filter: 'blur(10px)',
        },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.7,
          stagger: 0.022,
          ease: 'power3.out',
          delay: 0.35,
        }
      );

      gsap.fromTo(
        '.hero-cta-reveal',
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.85 }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [portalOpened]);

  return (
    <section
      id="hero-paititi"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 overflow-hidden"
    >
      {/* Viñeta y niebla esmeralda inferior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, transparent 15%, rgba(3, 9, 6, 0.45) 68%, #030906 100%)',
        }}
      />

      {/* Reliquia Oculta #2 flotando entre la bruma del Hero */}
      <div className="hidden md:block absolute top-32 left-8 lg:left-16 z-20">
        <HiddenRelic
          relicId={2}
          discoveredIds={discoveredIds}
          onCollect={onCollectRelic}
          label="Tumi Ceremonial de Oro"
        />
      </div>

      {/* Contenido Monumental Central */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-8 my-auto flex flex-col items-center text-center py-10">
        {/* Insignia Superior del Estudio y Motor */}
        <div className="hero-badge-reveal inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full hud-panel border-[#E5B84B]/35 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#FFE27A]" />
          <span className="text-[11px] font-hud font-semibold tracking-[0.26em] uppercase text-[#FFE27A]">
            {STUDIO_INFO.studio} · {STUDIO_INFO.engine}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E]" />
        </div>

        {/* Logo de PAITITI GO con brillo metálico reactivo al cursor */}
        <div className="hero-logo-reveal mb-5">
          <PaititiLogoArt src={ASSET_PATHS.logo} mousePos={mousePos} />
        </div>

        {/* Subtítulo Cinético Letra por Letra emergiendo de la niebla */}
        <h2
          aria-label={SUBTITLE_TEXT}
          className="font-display-inca text-lg sm:text-2xl md:text-3xl text-[#F5EFE0] tracking-[0.1em] max-w-3xl mb-5 leading-relaxed"
        >
          {SUBTITLE_TEXT.split('').map((char, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="kinetic-char inline-block will-change-transform"
              style={{
                color: idx > 28 ? '#FFE27A' : '#F5EFE0',
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h2>

        {/* Sinopsis inmersiva breve */}
        <p className="hero-cta-reveal max-w-2xl text-sm sm:text-base text-[#F5EFE0]/75 leading-relaxed mb-9 font-light">
          Adéntrate en una selva amazónica surrealista impulsada por{' '}
          <span className="text-[#FFE27A] font-medium">Unreal Engine 5.8</span>. Sobrevive a depredadores letales y guardianes ancestrales mientras reúnes las{' '}
          <span className="text-[#22C55E] font-medium">12 Reliquias Doradas</span> del Tahuantinsuyo.
        </p>

        {/* Dos Botones Magnéticos con Borde de Energía Dorada */}
        <div className="hero-cta-reveal flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto">
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic="true"
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-hud font-bold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#030906] bg-gradient-to-r from-[#FFE27A] via-[#E5B84B] to-[#FFE27A] shadow-[0_0_40px_rgba(229,184,75,0.55)] hover:shadow-[0_0_65px_rgba(255,226,122,0.95)] transition-all duration-300 overflow-hidden"
          >
            <span className="absolute inset-0 bg-white/25 translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-700 skew-x-12" />
            <Download className="w-4 h-4 relative z-10" />
            <span className="relative z-10">DESCARGAR BUILD OFICIAL (PC)</span>
          </a>

          <button
            type="button"
            onClick={onOpenTrailer}
            data-magnetic="true"
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-hud font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#FFE27A] hud-panel border border-[#FFE27A]/60 hover:border-[#FFE27A] hover:bg-[#E5B84B]/15 shadow-[0_0_30px_rgba(229,184,75,0.2)] hover:shadow-[0_0_50px_rgba(255,226,122,0.45)] transition-all duration-300"
          >
            <span className="w-7 h-7 rounded-full bg-[#FFE27A]/20 border border-[#FFE27A] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-3.5 h-3.5 fill-[#FFE27A] text-[#FFE27A] ml-0.5" />
            </span>
            <span>VER TRÁILER OFICIAL</span>
          </button>
        </div>

        {/* Reliquia #2 visible en móvil */}
        <div className="md:hidden mt-6">
          <HiddenRelic
            relicId={2}
            discoveredIds={discoveredIds}
            onCollect={onCollectRelic}
            label="Tumi Ceremonial de Oro"
          />
        </div>

        {/* Indicador de descenso al Valle */}
        <div className="hero-cta-reveal mt-10 flex items-center gap-2 text-[11px] font-hud tracking-[0.28em] uppercase text-[#F5EFE0]/45">
          <Compass className="w-4 h-4 text-[#E5B84B] animate-spin-slow" />
          <span>Desliza para iniciar la expedición al Valle</span>
        </div>
      </div>

      {/* BARRA DIAGONAL MARQUEE INFINITA */}
      <div className="relative z-20 mt-4 -mx-6 transform -rotate-[1.6deg] bg-gradient-to-r from-[#06150E] via-[#0B2318] to-[#06150E] border-y border-[#E5B84B]/45 py-3.5 shadow-[0_10px_40px_rgba(0,0,0,0.85)] overflow-hidden">
        <div className="animate-marquee flex items-center">
          {[0, 1, 2, 3].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((phrase, idx) => (
                <React.Fragment key={`${loopIdx}-${idx}`}>
                  <span className="px-6 text-xs sm:text-sm font-hud font-bold tracking-[0.26em] uppercase text-[#FFE27A]">
                    {phrase}
                  </span>
                  <span className="text-[#22C55E] text-base leading-none">•</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
