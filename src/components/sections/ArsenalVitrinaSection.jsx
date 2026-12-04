import React, { useEffect, useState } from 'react';
import { Sword, Shield, Sparkles } from 'lucide-react';
import { ARSENAL_ITEMS, CHARACTER_SUITS } from '../../config/paititiConfig';
import { ArsenalVectorArt, SuitHologramArt } from '../art/ProceduralAssets';
import { HiddenRelic } from '../hud/RelicHudWidget';
import { soundEngine } from '../../utils/soundEngine';

/**
 * Tarjeta con inclinación 3D (3D Tilt) y reflejo de oro líquido reactivo al mouse
 */
function TiltGoldCard({ children, active = false, accentColor = '#E5B84B', onClick, className = '' }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 16;
    const rx = (0.5 - py) * 16;
    setTilt({ rx, ry, gx: Math.round(px * 100), gy: Math.round(py * 100), hovering: true });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });
  };

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative rounded-2xl transition-shadow duration-300 select-none overflow-hidden ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(
          2
        )}deg) scale3d(${tilt.hovering ? 1.02 : 1}, ${tilt.hovering ? 1.02 : 1}, 1)`,
        transition: tilt.hovering ? 'transform 80ms ease-out' : 'transform 450ms cubic-bezier(0.22,1,0.36,1)',
        border: active ? `1.5px solid ${accentColor}` : '1px solid rgba(229, 184, 75, 0.22)',
        boxShadow: active
          ? `0 18px 50px -12px ${accentColor}55, inset 0 1px 0 rgba(255,226,122,0.35)`
          : '0 18px 40px -15px rgba(0,0,0,0.8)',
      }}
    >
      {/* Reflejo especular de oro líquido siguiendo al puntero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: tilt.hovering ? 1 : 0,
          background: `radial-gradient(circle 210px at ${tilt.gx}% ${tilt.gy}%, rgba(255, 226, 122, 0.22), transparent 72%)`,
        }}
      />
      {children}
    </div>
  );
}

/**
 * SECCIÓN 3: ARSENAL, SUPERVIVENCIA Y TRAJES (VITRINA HOLOGRÁFICA 3D)
 */
export default function ArsenalVitrinaSection({ discoveredIds, onCollectRelic }) {
  const [selectedWeapon, setSelectedWeapon] = useState(ARSENAL_ITEMS[2]); // Lanza Inca Dorada por defecto
  const [selectedSuit, setSelectedSuit] = useState(CHARACTER_SUITS[3]); // Guardián Dorado destacado

  // Soportar atajos reales [1] - [4] del inventario del juego cuando el usuario navega
  useEffect(() => {
    const onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName || '')) return;
      const match = ARSENAL_ITEMS.find((item) => item.slot === e.key);
      if (match) {
        soundEngine.playTick(740);
        setSelectedWeapon(match);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="arsenal-trajes" className="relative py-24 sm:py-32 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado de Sección */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 text-[11px] font-hud tracking-[0.32em] uppercase text-[#FFE27A] mb-2">
            <Sword className="w-3.5 h-3.5 text-[#E5B84B]" />
            Equipamiento Táctico & Personalización WebUI
          </span>
          <h2 className="font-display-inca font-bold text-3xl sm:text-5xl text-liquid-gold mb-4">
            Arsenal, Supervivencia y Trajes
          </h2>
          <p className="text-sm sm:text-base text-[#F5EFE0]/75">
            Alterna en tiempo real entre las ranuras rápidas <span className="text-[#FFE27A] font-hud">[1] — [4]</span> para adaptarte a cada depredador del valle e inspecciona los trajes intercambiables en la vitrina holográfica.
          </p>
        </div>

        {/* BLOQUE 1: ARSENAL Y SUPERVIVENCIA (4 TARJETAS 3D TILT + FICHA ACTIVA) */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-hud font-bold text-xs sm:text-sm tracking-[0.24em] uppercase text-[#22C55E]">
              Ranuras de Inventario Rápido · Pulsa [1] [2] [3] [4] o Haz Clic
            </h3>
            <span className="hidden sm:inline text-xs font-hud text-[#F5EFE0]/50">
              Seleccionado: <strong className="text-[#FFE27A]">{selectedWeapon.name}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ARSENAL_ITEMS.map((item) => {
              const isSelected = selectedWeapon.id === item.id;
              return (
                <TiltGoldCard
                  key={item.id}
                  active={isSelected}
                  accentColor={item.accent}
                  onClick={() => {
                    soundEngine.playTick(700);
                    setSelectedWeapon(item);
                  }}
                  className="hud-panel p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="px-2.5 py-1 rounded-md font-hud font-bold text-xs"
                        style={{
                          backgroundColor: isSelected ? item.accent : 'rgba(229,184,75,0.12)',
                          color: isSelected ? '#030906' : '#FFE27A',
                        }}
                      >
                        {item.keyLabel}
                      </span>
                      <span className="text-[10px] font-hud tracking-[0.18em] uppercase text-[#F5EFE0]/60">
                        {item.tag}
                      </span>
                    </div>

                    <div className="my-2">
                      <ArsenalVectorArt id={item.id} accent={item.accent} />
                    </div>

                    <h4 className="font-display-inca font-bold text-lg text-[#FFE27A] mb-1">
                      {item.name}
                    </h4>
                    <p className="text-[11px] font-hud uppercase tracking-[0.15em] text-[#22C55E] mb-2.5">
                      {item.category}
                    </p>
                    <p className="text-xs text-[#F5EFE0]/75 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Barras de Telemetría del Arma / Poción */}
                  <div className="space-y-2 pt-3 border-t border-white/10">
                    {item.stats.map((st) => (
                      <div key={st.label}>
                        <div className="flex justify-between text-[10px] font-hud text-[#F5EFE0]/70 mb-0.5">
                          <span>{st.label}</span>
                          <span className="text-[#FFE27A]">{st.value}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${st.value}%`,
                              backgroundColor: item.accent,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </TiltGoldCard>
              );
            })}
          </div>
        </div>

        {/* BLOQUE 2: VITRINA HOLOGRÁFICA 3D DE TRAJES INTERCAMBIABLES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Cámara Holográfica Izquierda con Aura Dinámica */}
          <TiltGoldCard
            active
            accentColor={selectedSuit.auraColor}
            className="lg:col-span-6 hud-panel p-6 sm:p-8 flex flex-col justify-between relative"
          >
            {/* Iluminación Ambiental Reactiva al Traje */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-all duration-700"
              style={{
                background: `radial-gradient(circle at 50% 52%, ${selectedSuit.glowRgba} 0%, transparent 68%)`,
              }}
            />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-hud tracking-[0.26em] uppercase text-[#F5EFE0]/60 block">
                  CÁMARA HOLOGRÁFICA · MODELO 3D
                </span>
                <h3
                  className="font-display-inca font-bold text-2xl sm:text-3xl transition-colors duration-500"
                  style={{ color: selectedSuit.auraColor }}
                >
                  {selectedSuit.name}
                </h3>
              </div>

              <span
                className="px-3 py-1 rounded-full text-[10px] font-hud font-bold tracking-[0.18em] uppercase border"
                style={{
                  borderColor: selectedSuit.auraColor,
                  color: selectedSuit.auraColor,
                  backgroundColor: 'rgba(3,9,6,0.75)',
                }}
              >
                {selectedSuit.priceSim}
              </span>
            </div>

            {/* Proyección 3D del Traje */}
            <div className="relative z-10 my-2">
              <SuitHologramArt suit={selectedSuit} />
            </div>

            {/* Pedestal Inferior + Reliquia Oculta #7 */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
              <span className="text-[11px] font-hud text-[#F5EFE0]/70">
                {selectedSuit.unlockMethod}
              </span>
              <HiddenRelic
                relicId={7}
                discoveredIds={discoveredIds}
                onCollect={onCollectRelic}
                label="Máscara Funeraria Solar"
              />
            </div>
          </TiltGoldCard>

          {/* Selector y Ficha Táctica Derecha */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="hud-panel rounded-3xl p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-hud tracking-[0.24em] uppercase text-[#FFE27A] mb-4">
                  <Shield className="w-4 h-4 text-[#E5B84B]" />
                  <span>Selector de Trajes Intercambiables</span>
                </div>

                {/* Botones de los 4 Trajes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {CHARACTER_SUITS.map((suit) => {
                    const active = selectedSuit.id === suit.id;
                    return (
                      <button
                        key={suit.id}
                        type="button"
                        data-magnetic="true"
                        onClick={() => {
                          soundEngine.playTick(820);
                          setSelectedSuit(suit);
                        }}
                        className={`p-4 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between gap-3 ${
                          active
                            ? 'bg-[#081711] shadow-lg scale-[1.01]'
                            : 'bg-[#030906]/65 border-white/10 hover:border-[#E5B84B]/45'
                        }`}
                        style={{
                          borderColor: active ? suit.auraColor : undefined,
                          boxShadow: active ? `0 0 28px ${suit.glowRgba}` : undefined,
                        }}
                      >
                        <div>
                          <p className="font-display-inca font-bold text-sm text-[#F5EFE0]">
                            {suit.name}
                          </p>
                          <p className="text-[10px] font-hud text-[#F5EFE0]/55 mt-0.5">
                            {suit.priceSim}
                          </p>
                        </div>
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: suit.auraColor,
                            boxShadow: `0 0 12px ${suit.auraColor}`,
                          }}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Ficha Técnica del Traje Activo */}
                <div className="p-5 rounded-2xl bg-[#030906]/70 border border-white/10 mb-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4" style={{ color: selectedSuit.auraColor }} />
                    <span className="text-xs font-hud font-bold uppercase tracking-[0.18em] text-[#FFE27A]">
                      {selectedSuit.role}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#F5EFE0]/80 leading-relaxed">
                    {selectedSuit.lore}
                  </p>
                </div>
              </div>

              {/* Atributos comparativos del traje */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Movilidad en Selva', val: selectedSuit.specs.mobility },
                  { label: 'Blindaje Ancestral', val: selectedSuit.specs.resilience },
                  { label: 'Sigilo Táctico', val: selectedSuit.specs.stealth },
                  { label: 'Resonancia Solar', val: selectedSuit.specs.solarResonance },
                ].map((metric) => (
                  <div key={metric.label} className="p-3 rounded-xl bg-[#05110C] border border-white/5">
                    <div className="flex items-center justify-between text-[11px] font-hud mb-1.5">
                      <span className="text-[#F5EFE0]/70">{metric.label}</span>
                      <span className="font-bold" style={{ color: selectedSuit.auraColor }}>
                        {metric.val}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${metric.val}%`,
                          backgroundColor: selectedSuit.auraColor,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
