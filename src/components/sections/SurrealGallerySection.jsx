import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Maximize2, ChevronLeft, ChevronRight, X, Eye } from 'lucide-react';
import { AVAILABLE_PUBLIC_ASSETS } from 'virtual:paititi-assets';
import { GALLERY_CAPTURES } from '../../config/paititiConfig';
import { SmartCaptureArt } from '../art/ProceduralAssets';
import { HiddenRelic } from '../hud/RelicHudWidget';

gsap.registerPlugin(ScrollTrigger);

/**
 * SECCIÓN 4: GALERÍA SURREALISTA Y TRÁILER
 * Grid asimétrico con paralaje inverso al scroll + visor Lightbox a pantalla completa.
 */
export default function SurrealGallerySection({
  onOpenTrailer,
  discoveredIds,
  onCollectRelic,
}) {
  const sectionRef = useRef(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  // Paralaje inverso entre columnas (unas suben y otras bajan suavemente con el scroll)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      gsap.to('.gallery-col-up', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to('.gallery-col-down', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    });

    return () => mm.revert();
  }, []);

  // Navegación por teclado cuando el Lightbox está abierto
  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % GALLERY_CAPTURES.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev - 1 + GALLERY_CAPTURES.length) % GALLERY_CAPTURES.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx]);

  const colLeft = [GALLERY_CAPTURES[0], GALLERY_CAPTURES[3]].filter(Boolean);
  const colCenter = [GALLERY_CAPTURES[1], GALLERY_CAPTURES[4]].filter(Boolean);
  const colRight = [GALLERY_CAPTURES[2], GALLERY_CAPTURES[5]].filter(Boolean);
  const trailerPreviewSrc = AVAILABLE_PUBLIC_ASSETS?.trailerSrc;

  return (
    <section
      id="galeria-surrealista"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Cabecera */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-hud tracking-[0.32em] uppercase text-[#22C55E] mb-2">
              <Eye className="w-3.5 h-3.5" />
              Registro Visual del Valle · Unreal Engine 5.8
            </span>
            <h2 className="font-display-inca font-bold text-3xl sm:text-5xl text-liquid-gold">
              Galería Surrealista & Tráiler
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <HiddenRelic
              relicId={9}
              discoveredIds={discoveredIds}
              onCollect={onCollectRelic}
              label="Estrella del Alba Amazónica"
            />
            <button
              type="button"
              onClick={onOpenTrailer}
              data-magnetic="true"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-hud font-bold text-xs tracking-[0.2em] uppercase text-[#030906] bg-gradient-to-r from-[#FFE27A] to-[#E5B84B] shadow-[0_0_30px_rgba(229,184,75,0.5)] hover:scale-105 transition-transform"
            >
              <Play className="w-4 h-4 fill-[#030906]" />
              <span>Reproducir Tráiler</span>
            </button>
          </div>
        </div>

        {/* GRID ASIMÉTRICO DE 3 COLUMNAS CON PARALAJE INVERSO */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Columna 1 (Sube al hacer scroll) */}
          <div className="md:col-span-4 space-y-6 gallery-col-up">
            {colLeft.map((cap) => {
              const globalIdx = GALLERY_CAPTURES.findIndex((c) => c.id === cap.id);
              return (
                <GalleryCard
                  key={cap.id}
                  capture={cap}
                  heightClass={cap.aspect === 'tall' ? 'h-80 sm:h-96' : 'h-64 sm:h-72'}
                  onOpen={() => setLightboxIdx(globalIdx)}
                />
              );
            })}
          </div>

          {/* Columna 2 Central (Baja al hacer scroll) */}
          <div className="md:col-span-5 space-y-6 gallery-col-down md:mt-10">
            {colCenter.map((cap) => {
              const globalIdx = GALLERY_CAPTURES.findIndex((c) => c.id === cap.id);
              return (
                <GalleryCard
                  key={cap.id}
                  capture={cap}
                  heightClass="h-72 sm:h-80"
                  onOpen={() => setLightboxIdx(globalIdx)}
                />
              );
            })}
          </div>

          {/* Columna 3 Derecha (Sube al hacer scroll + Portal directo al Tráiler) */}
          <div className="md:col-span-3 space-y-6 gallery-col-up">
            {colRight.map((cap) => {
              const globalIdx = GALLERY_CAPTURES.findIndex((c) => c.id === cap.id);
              return (
                <GalleryCard
                  key={cap.id}
                  capture={cap}
                  heightClass="h-80 sm:h-96"
                  onOpen={() => setLightboxIdx(globalIdx)}
                />
              );
            })}

            {/* Tarjeta Portal del Tráiler Oficial con Video Preview en Vivo */}
            <div
              role="button"
              tabIndex={0}
              onClick={onOpenTrailer}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onOpenTrailer();
              }}
              className="group hud-panel rounded-3xl p-6 h-64 flex flex-col justify-between border border-[#FFE27A]/55 hover:border-[#FFE27A] cursor-pointer relative overflow-hidden"
            >
              {trailerPreviewSrc && (
                <video
                  src={trailerPreviewSrc}
                  muted
                  loop
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-45 group-hover:opacity-65 group-hover:scale-105 transition-all duration-700"
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030906] via-[#030906]/55 to-transparent"
              />
              <div className="relative z-10">
                <span className="text-[10px] font-hud tracking-[0.24em] uppercase text-[#22C55E] block mb-1">
                  VIDEO PUBLICITARIO OFICIAL
                </span>
                <h3 className="font-display-inca font-bold text-xl text-[#FFE27A]">
                  Tráiler PAITITI GO
                </h3>
              </div>

              <div className="relative z-10 flex items-center gap-3">
                <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FFE27A] to-[#E5B84B] flex items-center justify-center text-[#030906] shadow-[0_0_25px_rgba(255,226,122,0.75)] group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 fill-[#030906] ml-0.5" />
                </span>
                <span className="text-xs font-hud tracking-[0.18em] uppercase text-[#F5EFE0]">
                  Reproducir con Audio
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* VISOR LIGHTBOX A PANTALLA COMPLETA */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[90] bg-[#030906]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-5xl w-full hud-panel rounded-3xl overflow-hidden border border-[#E5B84B]/50"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Controles superiores */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5B84B]/20 bg-[#05110C]">
              <span className="text-xs font-hud tracking-[0.24em] uppercase text-[#FFE27A]">
                {GALLERY_CAPTURES[lightboxIdx].code} — {lightboxIdx + 1} / {GALLERY_CAPTURES.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Cerrar visor"
                className="p-1.5 rounded-full bg-white/5 text-[#F5EFE0]/75 hover:text-[#FFE27A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Imagen o Arte Dorado Procedural a gran escala */}
            <div className="relative h-[54vh] sm:h-[64vh] bg-[#030906]">
              <SmartCaptureArt
                src={GALLERY_CAPTURES[lightboxIdx].src}
                variant={GALLERY_CAPTURES[lightboxIdx].variant}
                title={GALLERY_CAPTURES[lightboxIdx].title}
                zone={GALLERY_CAPTURES[lightboxIdx].zone}
              />

              {/* Flechas Anterior / Siguiente */}
              <button
                type="button"
                aria-label="Captura anterior"
                onClick={() =>
                  setLightboxIdx((prev) => (prev - 1 + GALLERY_CAPTURES.length) % GALLERY_CAPTURES.length)
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full hud-panel text-[#FFE27A] hover:scale-110 transition-transform z-20"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Captura siguiente"
                onClick={() => setLightboxIdx((prev) => (prev + 1) % GALLERY_CAPTURES.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full hud-panel text-[#FFE27A] hover:scale-110 transition-transform z-20"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Pie descriptivo */}
            <div className="p-5 sm:p-6 bg-[#05110C] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="font-display-inca font-bold text-xl text-[#FFE27A]">
                  {GALLERY_CAPTURES[lightboxIdx].title}
                </h4>
                <p className="text-xs sm:text-sm text-[#F5EFE0]/75 mt-1">
                  {GALLERY_CAPTURES[lightboxIdx].caption}
                </p>
              </div>
              <span className="text-[11px] font-hud tracking-[0.18em] uppercase text-[#22C55E] shrink-0">
                {GALLERY_CAPTURES[lightboxIdx].zone}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function GalleryCard({ capture, heightClass, onOpen }) {
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      className={`group relative rounded-3xl overflow-hidden hud-panel border border-[#E5B84B]/25 hover:border-[#FFE27A]/75 cursor-pointer transition-all duration-500 ${heightClass}`}
    >
      <SmartCaptureArt
        src={capture.src}
        variant={capture.variant}
        title={capture.title}
        zone={capture.zone}
      />

      {/* Degradado e Información en Hover */}
      <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#030906] via-[#030906]/25 to-transparent p-5 flex flex-col justify-end">
        <div className="flex items-end justify-between gap-3">
          <div>
            <span className="text-[10px] font-hud tracking-[0.22em] uppercase text-[#22C55E] block mb-1">
              {capture.code}
            </span>
            <h3 className="font-display-inca font-bold text-base sm:text-lg text-[#FFE27A] leading-snug">
              {capture.title}
            </h3>
            <p className="text-xs text-[#F5EFE0]/70 line-clamp-2 mt-1 opacity-90 group-hover:opacity-100">
              {capture.caption}
            </p>
          </div>

          <span className="p-2.5 rounded-full bg-[#081711]/90 border border-[#FFE27A]/40 text-[#FFE27A] group-hover:scale-110 transition-transform shrink-0">
            <Maximize2 className="w-4 h-4" />
          </span>
        </div>
      </div>
    </article>
  );
}
