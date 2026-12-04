import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Compass, Flame, MapPin, CheckCircle2 } from 'lucide-react';
import { VALLEY_ZONES } from '../../config/paititiConfig';
import { SmartCaptureArt } from '../art/ProceduralAssets';
import { HiddenRelic } from '../hud/RelicHudWidget';

gsap.registerPlugin(ScrollTrigger);

/**
 * SECCIÓN 2: EL VIAJE DEL VALLE — SCROLL HORIZONTAL CINEMATOGRÁFICO
 * Sección fijada (pinned) con capas de paralaje y distorsión líquida SVG dinámica al cambiar de zona.
 */
export default function ValleyJourneySection({ discoveredIds, onCollectRelic }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const displacementRef = useRef(null);
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const dispEl = displacementRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    // En escritorio (≥1024px): Scroll Horizontal Fijado (Pinned) con paralaje y distorsión líquida
    mm.add('(min-width: 1024px)', () => {
      const panels = gsap.utils.toArray('.valley-zone-panel', track);
      const totalPanels = panels.length;

      const tween = gsap.to(track, {
        xPercent: -((totalPanels - 1) * 100) / totalPanels,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          end: () => `+=${window.innerWidth * 2.3}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // Índice de zona activa (0, 1, 2)
            const idx = Math.min(totalPanels - 1, Math.round(self.progress * (totalPanels - 1)));
            setActiveZoneIdx(idx);

            // Distorsión líquida proporcional a la velocidad de desplazamiento entre zonas
            if (dispEl) {
              const vel = Math.min(28, Math.abs(self.getVelocity()) / 145);
              dispEl.setAttribute('scale', vel.toFixed(1));
            }
          },
          onScrubComplete: () => {
            if (dispEl) {
              dispEl.setAttribute('scale', '0');
            }
          },
        },
      });

      // Capas internas de paralaje horizontal
      gsap.utils.toArray('.valley-parallax-bg', track).forEach((layer) => {
        gsap.fromTo(
          layer,
          { xPercent: -10 },
          {
            xPercent: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              containerAnimation: tween,
              scrub: true,
            },
          }
        );
      });

      return () => {
        if (dispEl) dispEl.setAttribute('scale', '0');
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="valle-paititi"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden py-16 lg:py-0"
    >
      {/* Filtro SVG de Distorsión Líquida acelerado para transiciones de zona */}
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="paititi-liquid-distortion" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.025"
              numOctaves="2"
              seed="8"
              result="noise"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Cabecera flotante de la expedición en Desktop / Estática en Mobile */}
      <div className="lg:absolute lg:top-20 lg:left-0 lg:right-0 z-20 max-w-7xl mx-auto px-4 sm:px-8 mb-10 lg:mb-0 pointer-events-none">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-hud tracking-[0.3em] uppercase text-[#22C55E] mb-1.5">
              <Compass className="w-3.5 h-3.5" />
              Cartografía Táctica · Progresión de Nivel
            </span>
            <h2 className="font-display-inca font-bold text-2xl sm:text-4xl text-liquid-gold">
              El Viaje del Valle
            </h2>
          </div>

          {/* Indicador de Zona Activa */}
          <div className="hidden lg:flex items-center gap-2 hud-panel px-4 py-2 rounded-full">
            {VALLEY_ZONES.map((z, idx) => (
              <div key={z.id} className="flex items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-hud font-bold tracking-[0.16em] transition-all ${
                    activeZoneIdx === idx
                      ? 'bg-[#FFE27A] text-[#030906] shadow-[0_0_16px_rgba(255,226,122,0.75)]'
                      : 'text-[#F5EFE0]/45'
                  }`}
                >
                  {z.code}
                </span>
                {idx < VALLEY_ZONES.length - 1 && (
                  <span className="w-6 h-px bg-[#E5B84B]/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PISTA HORIZONTAL DE LAS 3 ZONAS DEL VALLE */}
      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row lg:w-[300%] lg:h-screen gap-10 lg:gap-0 px-4 sm:px-8 lg:px-0"
        style={{ filter: 'url(#paititi-liquid-distortion)' }}
      >
        {VALLEY_ZONES.map((zone, index) => (
          <article
            key={zone.id}
            className="valley-zone-panel relative lg:w-screen lg:h-screen flex items-center justify-center lg:px-12 lg:pt-24 lg:pb-14 overflow-hidden"
          >
            {/* Escenografía de Paralaje de Fondo por Zona */}
            <div
              aria-hidden="true"
              className="valley-parallax-bg pointer-events-none absolute inset-4 lg:inset-y-24 lg:inset-x-10 rounded-3xl overflow-hidden opacity-45"
            >
              <ZoneBackdropArt variant={zone.sceneVariant} accent={zone.accent} />
            </div>

            {/* Contenedor Principal de la Zona */}
            <div className="relative z-10 max-w-6xl w-full hud-panel rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#E5B84B]/30 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Columna Izquierda: Narrativa, Amenaza y Puntos Clave */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="px-3.5 py-1 rounded-full text-xs font-hud font-bold tracking-[0.22em] uppercase text-[#030906]"
                    style={{ backgroundColor: zone.accent }}
                  >
                    {zone.code}
                  </span>
                  <span
                    className="px-3 py-1 rounded-full text-[11px] font-hud font-semibold tracking-[0.18em] uppercase border"
                    style={{
                      borderColor: `${zone.threatColor}66`,
                      color: zone.threatColor,
                      backgroundColor: 'rgba(3,9,6,0.7)',
                    }}
                  >
                    Amenaza: {zone.threatLevel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-hud text-[#F5EFE0]/60">
                    <MapPin className="w-3.5 h-3.5 text-[#E5B84B]" />
                    {zone.altitude}
                  </span>
                </div>

                <div>
                  <h3 className="font-display-inca font-bold text-2xl sm:text-4xl text-[#FFE27A] mb-1.5">
                    {zone.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-hud tracking-[0.16em] uppercase text-[#22C55E]">
                    {zone.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#F5EFE0]/80 leading-relaxed">
                  {zone.description}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {zone.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5EFE0]/85">
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: zone.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Reliquias Ocultas #4 (Zona 02) y #5 (Zona 03) */}
                {index === 1 && (
                  <div className="pt-2">
                    <HiddenRelic
                      relicId={4}
                      discoveredIds={discoveredIds}
                      onCollect={onCollectRelic}
                      label="Ídolo del Jaguar Guardián"
                    />
                  </div>
                )}
                {index === 2 && (
                  <div className="pt-2">
                    <HiddenRelic
                      relicId={5}
                      discoveredIds={discoveredIds}
                      onCollect={onCollectRelic}
                      label="Quipu de Hilos Áureos"
                    />
                  </div>
                )}
              </div>

              {/* Columna Derecha: Captura Real UE 5.8 de la Zona + Dossier Táctico de Fauna */}
              <div className="lg:col-span-5 space-y-4">
                <div className="group relative rounded-2xl overflow-hidden border border-[#E5B84B]/35 bg-[#040D09] h-56 sm:h-64 shadow-[0_14px_35px_rgba(0,0,0,0.75)]">
                  <SmartCaptureArt
                    src={zone.captureSrc}
                    variant={index + 1}
                    title={zone.name}
                    zone={zone.code}
                  />
                  <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded bg-[#030906]/85 border border-[#E5B84B]/40 text-[10px] font-hud tracking-[0.2em] text-[#FFE27A] uppercase">
                    {zone.relicsInZone}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#030906]/75 border border-white/10">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-hud font-bold tracking-[0.2em] uppercase text-[#E5B84B]">
                      {index === 0 ? (
                        <Shield className="w-3.5 h-3.5 text-[#22C55E]" />
                      ) : (
                        <Flame className="w-3.5 h-3.5 text-[#FFE27A]" />
                      )}
                      Presencia Biológica y Hostil
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {zone.fauna.map((creature) => (
                      <span
                        key={creature}
                        className="px-3 py-1 rounded-lg text-xs font-hud bg-[#081711] border border-[#E5B84B]/25 text-[#F5EFE0]/90"
                      >
                        {creature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ZoneBackdropArt({ variant, accent, detailed = false }) {
  return (
    <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <radialGradient id={`zoneGrad-${variant}-${detailed ? 'd' : 'b'}`} cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
          <stop offset="55%" stopColor="#081711" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#030906" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="600" height="360" fill={`url(#zoneGrad-${variant}-${detailed ? 'd' : 'b'})`} />

      {variant === 'clearing' && (
        <g>
          <circle cx="300" cy="115" r="54" fill="#FFE27A" fillOpacity="0.35" stroke="#FFE27A" strokeWidth="1.5" />
          <polygon points="270,175 330,175 348,305 252,305" fill="#05110C" stroke={accent} strokeWidth="2" />
          <path d="M0,295 Q160,260 300,295 T600,285 L600,360 L0,360 Z" fill="#030906" />
          <circle cx="195" cy="275" r="8" fill="#22C55E" />
          <circle cx="415" cy="280" r="7" fill="#22C55E" />
        </g>
      )}

      {variant === 'jungle' && (
        <g>
          <polygon points="180,75 420,75 460,320 140,320" fill="#05110C" stroke={accent} strokeWidth="2.4" />
          <polygon points="235,125 365,125 390,320 210,320" fill="#092117" stroke="#FFE27A" strokeWidth="1.4" />
          {/* Ojos de Jaguar, Leopardo y Ocelote */}
          <circle cx="105" cy="245" r="4" fill="#FFE27A" />
          <circle cx="122" cy="245" r="4" fill="#FFE27A" />
          <circle cx="478" cy="230" r="4" fill="#22C55E" />
          <circle cx="494" cy="230" r="4" fill="#22C55E" />
          <polygon points="300,175 320,210 300,245 280,210" fill="#FFE27A" />
          <rect x="0" y="310" width="600" height="50" fill="#030906" />
        </g>
      )}

      {variant === 'sanctuary' && (
        <g>
          <circle cx="300" cy="96" r="44" fill="#030906" stroke="#A855F7" strokeWidth="3" />
          <circle cx="300" cy="96" r="54" fill="none" stroke="#FFE27A" strokeWidth="1.5" strokeDasharray="5 4" />
          <polygon points="0,145 190,195 155,360 0,360" fill="#05110C" stroke="#E5B84B" strokeWidth="1.5" />
          <polygon points="600,130 410,190 445,360 600,360" fill="#05110C" stroke="#E5B84B" strokeWidth="1.5" />
          {/* Silueta Pantera Negra */}
          <polygon points="430,186 468,174 510,178 498,192 435,192" fill="#030906" stroke="#A855F7" strokeWidth="1.8" />
          {/* Laguna Sagrada Dorada */}
          <ellipse cx="300" cy="312" rx="160" ry="26" fill="#FFE27A" fillOpacity="0.3" stroke="#FFE27A" strokeWidth="1.2" />
        </g>
      )}
    </svg>
  );
}
