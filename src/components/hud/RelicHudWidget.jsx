import React, { useEffect, useState } from 'react';
import { Sparkles, Radar, X, Award, CheckCircle2 } from 'lucide-react';
import { TWELVE_RELICS } from '../../config/paititiConfig';
import { RelicGlyph } from '../art/ProceduralAssets';

/**
 * RELIQUIA OCULTA CLICABLE EN EL ESCENARIO WEB
 * Flota sutilmente en distintas secciones para que el usuario la descubra al hacer clic.
 */
export function HiddenRelic({ relicId, discoveredIds, onCollect, label = 'Reliquia Ancestral', className = '' }) {
  const isCollected = discoveredIds.includes(relicId);
  const relicInfo = TWELVE_RELICS.find((r) => r.id === relicId);

  return (
    <button
      type="button"
      data-magnetic="true"
      onClick={(e) => {
        e.stopPropagation();
        onCollect(relicId);
      }}
      title={isCollected ? `Descubierta: ${relicInfo?.name || label}` : '¡Haz clic para recolectar Reliquia Dorada!'}
      className={`group relative inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full transition-all duration-500 select-none ${
        isCollected
          ? 'bg-[#E5B84B]/10 border border-[#E5B84B]/30 opacity-65 scale-90'
          : 'bg-[#081711]/85 border border-[#FFE27A]/70 shadow-[0_0_26px_rgba(255,226,122,0.55)] hover:scale-110 hover:shadow-[0_0_40px_rgba(255,226,122,0.95)] animate-float-relic'
      } ${className}`}
    >
      {!isCollected && (
        <span className="absolute -inset-1 rounded-full bg-[#FFE27A]/20 blur-md animate-pulse pointer-events-none" />
      )}
      <RelicGlyph className={`w-5 h-5 transition-transform duration-500 ${isCollected ? '' : 'group-hover:rotate-45'}`} />
      <span className="text-[10px] font-hud uppercase tracking-[0.18em] text-[#FFE27A]">
        {isCollected ? `Reliquia #${String(relicId).padStart(2, '0')} ✓` : `Reliquia #${String(relicId).padStart(2, '0')}`}
      </span>
    </button>
  );
}

/**
 * MINI-JUEGO HUD FLOTANTE EN ESQUINA + MEDIDOR REAL DE FPS DEL NAVEGADOR
 * Rastrea "Reliquias Descubiertas: X / 12" y celebra el ¡GRAN TESORO DE PAITITI! al llegar a 12/12.
 */
export default function RelicHudWidget({
  discoveredIds,
  recentRelic,
  grandTreasureOpen,
  onCloseGrandTreasure,
}) {
  const [fps, setFps] = useState(60);
  const [frameMs, setFrameMs] = useState('16.6');
  const [radarOpen, setRadarOpen] = useState(false);

  // Medidor real de FPS y ms del navegador en tiempo real
  useEffect(() => {
    let frames = 0;
    let lastCheck = performance.now();
    let rafId;

    const measure = (now) => {
      frames += 1;
      const elapsed = now - lastCheck;
      if (elapsed >= 650) {
        const currentFps = Math.min(240, Math.max(1, Math.round((frames * 1000) / elapsed)));
        const currentMs = (elapsed / frames).toFixed(1);
        setFps(currentFps);
        setFrameMs(currentMs);
        frames = 0;
        lastCheck = now;
      }
      rafId = requestAnimationFrame(measure);
    };

    rafId = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const count = discoveredIds.length;
  const completed = count >= 12;

  return (
    <>
      {/* Notificación flotante al descubrir una reliquia */}
      {recentRelic && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-[75] pointer-events-none animate-bounce">
          <div className="hud-panel px-4 py-2.5 rounded-xl border-[#FFE27A]/70 shadow-[0_0_35px_rgba(255,226,122,0.45)] flex items-center gap-3">
            <RelicGlyph className="w-6 h-6 shrink-0" />
            <div>
              <p className="text-[10px] font-hud tracking-[0.24em] uppercase text-[#22C55E]">
                +1 Reliquia Sincronizada ({count}/12)
              </p>
              <p className="text-xs font-semibold text-[#FFE27A]">{recentRelic.name}</p>
            </div>
          </div>
        </div>
      )}

      {/* Panel Radar desplegable con pistas de las 12 reliquias */}
      {radarOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-[76] w-80 sm:w-96 max-h-[68vh] overflow-y-auto hud-panel rounded-2xl p-4 border border-[#E5B84B]/45">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E5B84B]/20">
            <div className="flex items-center gap-2">
              <Radar className="w-4 h-4 text-[#22C55E]" />
              <span className="text-xs font-hud font-bold tracking-[0.2em] uppercase text-[#FFE27A]">
                Códice de las 12 Reliquias
              </span>
            </div>
            <button
              type="button"
              onClick={() => setRadarOpen(false)}
              className="p-1 rounded-lg text-[#F5EFE0]/60 hover:text-[#FFE27A]"
              aria-label="Cerrar radar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[11px] text-[#F5EFE0]/70 mb-3 leading-relaxed">
            Algunas reliquias se iluminan automáticamente al explorar cada zona del valle y otras flotan ocultas en la página esperando tu clic.
          </p>
          <div className="space-y-1.5">
            {TWELVE_RELICS.map((r) => {
              const found = discoveredIds.includes(r.id);
              return (
                <div
                  key={r.id}
                  className={`flex items-start gap-2.5 p-2 rounded-lg border text-xs transition-colors ${
                    found
                      ? 'bg-[#E5B84B]/12 border-[#E5B84B]/40 text-[#FFE27A]'
                      : 'bg-[#030906]/55 border-white/5 text-[#F5EFE0]/60'
                  }`}
                >
                  <span className="font-hud text-[10px] px-1.5 py-0.5 rounded bg-black/50 border border-[#E5B84B]/25 shrink-0">
                    #{String(r.id).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[11px] truncate">
                      {found ? r.name : 'Reliquia sin reclamar'}
                    </p>
                    <p className="text-[10px] opacity-75 leading-snug">{r.hint}</p>
                  </div>
                  {found && <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* HUD Principal Flotante en Esquina */}
      <div className="fixed bottom-4 right-4 sm:right-6 z-[70] select-none">
        <button
          type="button"
          onClick={() => setRadarOpen((v) => !v)}
          data-magnetic="true"
          className={`hud-panel group rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-left transition-all duration-300 hover:border-[#FFE27A]/70 ${
            completed ? 'border-[#FFE27A] shadow-[0_0_40px_rgba(255,226,122,0.55)]' : ''
          }`}
        >
          <div className="flex items-center justify-between gap-4 mb-1.5">
            {/* Indicador Real de FPS del navegador */}
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E] animate-pulse" />
              <span className="text-[10px] font-hud font-semibold tracking-[0.16em] text-[#22C55E]">
                {fps} FPS
              </span>
              <span className="text-[10px] font-hud text-[#F5EFE0]/45">· {frameMs}ms</span>
            </div>

            <span className="text-[9px] font-hud tracking-[0.2em] uppercase text-[#E5B84B]/80 group-hover:text-[#FFE27A]">
              {radarOpen ? 'Cerrar Radar' : 'Ver Pistas'}
            </span>
          </div>

          {/* Contador Reliquias Descubiertas: X / 12 */}
          <div className="flex items-center gap-2.5">
            <RelicGlyph className="w-5 h-5 shrink-0" />
            <div>
              <div className="text-[11px] sm:text-xs font-hud font-semibold tracking-[0.08em] text-[#F5EFE0]">
                Reliquias Descubiertas:{' '}
                <span className="text-[#FFE27A] font-bold">
                  {count} / 12
                </span>
              </div>
              {/* 12 ranuras luminosas */}
              <div className="mt-1.5 grid grid-cols-12 gap-1">
                {TWELVE_RELICS.map((r) => {
                  const active = discoveredIds.includes(r.id);
                  return (
                    <span
                      key={r.id}
                      className={`h-1.5 w-2.5 rounded-sm transition-all duration-300 ${
                        active
                          ? 'bg-[#FFE27A] shadow-[0_0_8px_#FFE27A]'
                          : 'bg-white/15'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* DESTELLO DORADO DE RECOMPENSA AL LLEGAR A 12 / 12 */}
      {grandTreasureOpen && (
        <div
          className="fixed inset-0 z-[92] flex items-center justify-center p-6 bg-[#030906]/80 backdrop-blur-md"
          onClick={onCloseGrandTreasure}
        >
          <div
            className="relative max-w-lg w-full hud-panel rounded-3xl p-8 text-center border-2 border-[#FFE27A] shadow-[0_0_120px_rgba(255,226,122,0.65)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="pointer-events-none absolute -inset-12 opacity-40 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,226,122,0.85) 0%, rgba(34,197,94,0.25) 55%, transparent 75%)',
              }}
            />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-[#FFE27A]/15 border border-[#FFE27A] flex items-center justify-center mb-4 shadow-[0_0_40px_rgba(255,226,122,0.7)]">
                <Award className="w-10 h-10 text-[#FFE27A]" />
              </div>
              <span className="text-[11px] font-hud tracking-[0.34em] uppercase text-[#22C55E] mb-2">
                SINCRONIZACIÓN COMPLETA · 12 / 12 RELIQUIAS
              </span>
              <h3 className="font-display-inca font-black text-2xl sm:text-3xl text-liquid-gold mb-3">
                ¡GRAN TESORO DE PAITITI!
              </h3>
              <p className="text-sm text-[#F5EFE0]/85 leading-relaxed mb-6">
                Has desentrañado todos los sellos ancestrales ocultos en el valle sagrado. La Ciudad Perdida del Oro Inca te reconoce como{' '}
                <span className="text-[#FFE27A] font-semibold">Guardián Dorado Supremo</span>.
              </p>
              <button
                type="button"
                onClick={onCloseGrandTreasure}
                data-magnetic="true"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-hud font-bold text-xs tracking-[0.22em] uppercase text-[#030906] bg-gradient-to-r from-[#FFE27A] via-[#E5B84B] to-[#FFE27A] shadow-[0_0_35px_rgba(255,226,122,0.7)] hover:scale-105 transition-transform"
              >
                <Sparkles className="w-4 h-4" />
                <span>Continuar Exploración</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
