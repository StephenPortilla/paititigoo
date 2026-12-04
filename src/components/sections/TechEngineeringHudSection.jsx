import React, { useEffect, useState } from 'react';
import {
  Cpu,
  Gauge,
  CreditCard,
  Smartphone,
  Terminal,
  CheckCircle2,
  Layers,
  Zap,
} from 'lucide-react';
import { CHARACTER_SUITS, GAME_CONTROLS } from '../../config/paititiConfig';
import { HiddenRelic } from '../hud/RelicHudWidget';
import { soundEngine } from '../../utils/soundEngine';

/**
 * SECCIÓN 5: INGENIERÍA, OPTIMIZACIÓN Y MODELO DE NEGOCIO (PANEL HUD TÉCNICO)
 * - Arquitectura Unreal Engine 5.8 (C++ + Blueprints + WebUI HTML/JS).
 * - Optimización HISM, Distance Culling, Oodle y medidor ≥60 FPS.
 * - Tienda In-Game [T] simulada interactiva con Tarjeta y Yape.
 * - Teclado visual interactivo (WASD, Espacio, Clic Izq, 1-4, T, F1-F3) sensible a cursor y teclado real.
 */
export default function TechEngineeringHudSection({ discoveredIds, onCollectRelic }) {
  const [activeKey, setActiveKey] = useState(GAME_CONTROLS[10]); // [T] Tienda seleccionada inicialmente
  const [pressedCode, setPressedCode] = useState(null);

  // Estado para la demostración interactiva de la Tienda In-Game [T] (Yape / Tarjeta)
  const [payMethod, setPayMethod] = useState('yape'); // 'yape' | 'card'
  const [storeSuit, setStoreSuit] = useState(CHARACTER_SUITS[3]);
  const [simSuccess, setSimSuccess] = useState(false);

  // Iluminar las teclas cuando el usuario pulsa su teclado físico
  useEffect(() => {
    const onDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName || '')) return;
      const found = GAME_CONTROLS.find((k) => k.code === e.code);
      if (found) {
        if (e.code === 'Space' || e.code.startsWith('F')) {
          // No bloquear scroll normal salvo si estamos enfocados en el panel, así que solo iluminamos sin preventDefault intrusivo
        }
        setPressedCode(found.code);
        setActiveKey(found);
      }
    };
    const onUp = () => setPressedCode(null);

    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, []);

  const findControl = (keyLabel) => GAME_CONTROLS.find((c) => c.key === keyLabel);

  const handleSimulatePurchase = () => {
    soundEngine.playRelicChime(false);
    setSimSuccess(true);
    setTimeout(() => setSimSuccess(false), 3200);
  };

  return (
    <section id="hud-ingenieria" className="relative py-24 sm:py-32 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Cabecera Técnica */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-hud tracking-[0.32em] uppercase text-[#FFE27A] mb-2">
              <Terminal className="w-3.5 h-3.5 text-[#22C55E]" />
              Consola Táctica de Arquitectura & Telemetría
            </span>
            <h2 className="font-display-inca font-bold text-3xl sm:text-5xl text-liquid-gold">
              Ingeniería UE 5.8, Optimización & WebUI
            </h2>
          </div>

          <HiddenRelic
            relicId={11}
            discoveredIds={discoveredIds}
            onCollect={onCollectRelic}
            label="Sello Imperial del Cóndor"
          />
        </div>

        {/* FILA SUPERIOR: 3 MÓDULOS DE CONSOLA TÉCNICA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          {/* 1. Motor Híbrido Unreal Engine 5.8 */}
          <div className="lg:col-span-4 hud-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="p-2.5 rounded-xl bg-[#FFE27A]/10 border border-[#FFE27A]/30 text-[#FFE27A]">
                  <Cpu className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-hud tracking-[0.22em] uppercase text-[#22C55E]">
                  CORE ENGINE // 5.8
                </span>
              </div>

              <h3 className="font-display-inca font-bold text-xl text-[#FFE27A] mb-2">
                Arquitectura Híbrida UE 5.8
              </h3>
              <p className="text-xs sm:text-sm text-[#F5EFE0]/75 leading-relaxed mb-5">
                Diseñado con separación limpia de responsabilidades para combinar velocidad nativa de ejecución con iteración visual moderna:
              </p>

              <div className="space-y-2.5">
                {[
                  {
                    tag: 'C++ Nativo',
                    desc: 'Núcleo de combate, detección de impactos, IA de depredadores y gestión de vitalidad.',
                  },
                  {
                    tag: 'Blueprints',
                    desc: 'Dirección de cinemáticas, estados climáticos, spawners por zona y audio ambiental.',
                  },
                  {
                    tag: 'WebUI HTML/JS',
                    desc: 'HUD táctico reactivo y tienda embebida en tiempo real dentro del motor 3D.',
                  },
                ].map((layer) => (
                  <div
                    key={layer.tag}
                    className="p-3 rounded-xl bg-[#030906]/75 border border-white/10"
                  >
                    <span className="text-xs font-hud font-bold text-[#FFE27A] block mb-0.5">
                      {layer.tag}
                    </span>
                    <p className="text-xs text-[#F5EFE0]/70 leading-snug">{layer.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Optimización Extrema ≥60 FPS */}
          <div className="lg:col-span-4 hud-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="p-2.5 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E]">
                  <Gauge className="w-5 h-5" />
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#22C55E]/15 text-[#22C55E] text-[10px] font-hud font-bold tracking-[0.18em]">
                  ≥ 60 FPS ESTABLES
                </span>
              </div>

              <h3 className="font-display-inca font-bold text-xl text-[#FFE27A] mb-2">
                Pipeline de Optimización
              </h3>
              <p className="text-xs sm:text-sm text-[#F5EFE0]/75 leading-relaxed mb-5">
                Ingeniería enfocada en mantener fluidez competitiva incluso en la máxima densidad vegetal de la Selva Densa y Acantilados:
              </p>

              <ul className="space-y-3 text-xs sm:text-sm text-[#F5EFE0]/85">
                <li className="flex items-start gap-2.5">
                  <Layers className="w-4 h-4 text-[#FFE27A] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#FFE27A]">Instanciación HISM:</strong> Mallas estáticas jerárquicas para renderizar miles de árboles amazónicos con mínimas draw calls.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Zap className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#22C55E]">Distance Culling:</strong> Descarte inteligente por radio de visión en ruinas y rocas secundarias.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FFE27A] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#FFE27A]">Compresión Oodle & Telemetría:</strong> Empaquetado ligero de texturas y monitor integrado de FPS / ms (<code className="text-[#22C55E]">F1-F3</code>).
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-hud">
              <span className="text-[#F5EFE0]/60">Frame Budget Objetivo</span>
              <span className="text-[#22C55E] font-bold">≤ 16.6 ms (60+ FPS)</span>
            </div>
          </div>

          {/* 3. Monetización Simulada No Invasiva: Tienda In-Game [T] con Tarjeta y Yape */}
          <div className="lg:col-span-4 hud-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between border border-[#E5B84B]/40">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 rounded-lg bg-[#FFE27A] text-[#030906] font-hud font-bold text-xs">
                  TECLA [T]
                </span>
                <span className="text-[10px] font-hud tracking-[0.2em] uppercase text-[#FFE27A]">
                  MODELO DE NEGOCIO ÉTICO
                </span>
              </div>

              <h3 className="font-display-inca font-bold text-xl text-[#FFE27A] mb-1.5">
                Tienda In-Game Simulada
              </h3>
              <p className="text-xs text-[#F5EFE0]/70 leading-relaxed mb-4">
                Pasarela interactiva WebUI no invasiva (100% cosmética, cero pay-to-win) con soporte simulado para <strong className="text-[#FFE27A]">Yape</strong> y <strong className="text-[#FFE27A]">Tarjeta</strong>.
              </p>

              {/* Selector interactivo Yape vs Tarjeta */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#030906] border border-white/10 mb-4">
                <button
                  type="button"
                  onClick={() => setPayMethod('yape')}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-hud font-bold transition-all ${
                    payMethod === 'yape'
                      ? 'bg-[#A855F7] text-white shadow-[0_0_18px_rgba(168,85,247,0.55)]'
                      : 'text-[#F5EFE0]/60 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Yape QR</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPayMethod('card')}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-hud font-bold transition-all ${
                    payMethod === 'card'
                      ? 'bg-[#E5B84B] text-[#030906] shadow-[0_0_18px_rgba(229,184,75,0.55)]'
                      : 'text-[#F5EFE0]/60 hover:text-white'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Tarjeta</span>
                </button>
              </div>

              {/* Selección rápida de traje para probar pasarela */}
              <div className="flex gap-1.5 mb-3">
                {CHARACTER_SUITS.slice(1).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStoreSuit(s)}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-hud truncate border transition-colors ${
                      storeSuit.id === s.id
                        ? 'border-[#FFE27A] bg-[#FFE27A]/15 text-[#FFE27A] font-bold'
                        : 'border-white/10 bg-black/40 text-[#F5EFE0]/60'
                    }`}
                  >
                    {s.name.replace('Guardián ', 'G. ')}
                  </button>
                ))}
              </div>

              {/* Vista previa del método seleccionado */}
              <div className="p-3.5 rounded-2xl bg-[#030906]/85 border border-white/10 flex items-center gap-3.5 mb-4">
                {payMethod === 'yape' ? (
                  <>
                    {/* Mini QR Dorado/Violeta Procedural */}
                    <svg viewBox="0 0 48 48" className="w-12 h-12 shrink-0 rounded bg-white p-1">
                      <rect x="2" y="2" width="14" height="14" fill="#5B21B6" />
                      <rect x="5" y="5" width="8" height="8" fill="#FFF" />
                      <rect x="7" y="7" width="4" height="4" fill="#5B21B6" />
                      <rect x="32" y="2" width="14" height="14" fill="#5B21B6" />
                      <rect x="2" y="32" width="14" height="14" fill="#5B21B6" />
                      <rect x="20" y="20" width="8" height="8" fill="#A855F7" />
                      <rect x="32" y="30" width="6" height="6" fill="#5B21B6" />
                      <rect x="40" y="38" width="6" height="6" fill="#5B21B6" />
                      <rect x="20" y="6" width="6" height="8" fill="#5B21B6" />
                    </svg>
                    <div className="text-xs">
                      <p className="font-hud font-bold text-[#A855F7]">Pasarela Yape Instantánea</p>
                      <p className="text-[#F5EFE0]/75 text-[11px]">{storeSuit.name}</p>
                      <p className="text-[#FFE27A] font-hud font-semibold text-[11px]">{storeSuit.priceSim}</p>
                    </div>
                  </>
                ) : (
                  <div className="w-full text-xs space-y-1">
                    <div className="flex justify-between font-hud text-[#FFE27A]">
                      <span>•••• •••• •••• 5800</span>
                      <span>VISA / MC</span>
                    </div>
                    <p className="text-[#F5EFE0]/75 text-[11px]">
                      Ítem: <strong className="text-white">{storeSuit.name}</strong> ({storeSuit.priceSim})
                    </p>
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleSimulatePurchase}
              data-magnetic="true"
              className="w-full py-2.5 rounded-xl font-hud font-bold text-xs tracking-[0.18em] uppercase bg-gradient-to-r from-[#FFE27A] to-[#E5B84B] text-[#030906] hover:brightness-110 transition-all"
            >
              {simSuccess ? '✓ DESBLOQUEO SIMULADO EXITOSO' : 'PROBAR TRANSACCIÓN SIMULADA'}
            </button>
          </div>
        </div>

        {/* FILA INFERIOR: TECLADO VISUAL INTERACTIVO DE CONTROLES OFICIALES */}
        <div className="hud-panel rounded-3xl p-6 sm:p-10 border border-[#E5B84B]/35">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Disposición Visual de Teclas + Ratón */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-hud font-bold tracking-[0.22em] uppercase text-[#22C55E]">
                  Controles Oficiales PC · Pasa el Cursor o Pulsa las Teclas
                </span>
                <span className="text-[11px] font-hud text-[#F5EFE0]/50">
                  Respuesta Háptica Visual Activa
                </span>
              </div>

              {/* Fila 1: Telemetría F1 - F3 y Arsenal 1 - 4 */}
              <div className="flex flex-wrap items-center gap-2.5">
                {['F1', 'F2', 'F3'].map((k) => (
                  <KeyCap
                    key={k}
                    control={findControl(k)}
                    activeKey={activeKey}
                    pressedCode={pressedCode}
                    onSelect={setActiveKey}
                    sizeClass="w-12 h-11 text-xs"
                  />
                ))}
                <span className="w-3" />
                {['1', '2', '3', '4'].map((k) => (
                  <KeyCap
                    key={k}
                    control={findControl(k)}
                    activeKey={activeKey}
                    pressedCode={pressedCode}
                    onSelect={setActiveKey}
                    sizeClass="w-12 h-12 text-sm"
                  />
                ))}
                <span className="w-3" />
                <KeyCap
                  control={findControl('T')}
                  activeKey={activeKey}
                  pressedCode={pressedCode}
                  onSelect={setActiveKey}
                  sizeClass="w-14 h-12 text-sm"
                  highlightGold
                />
              </div>

              {/* Fila 2 & 3: Bloque WASD + ESPACIO + CLIC IZQUIERDO */}
              <div className="flex flex-wrap items-end gap-6 pt-2">
                {/* Bloque WASD */}
                <div className="space-y-2">
                  <div className="flex justify-center">
                    <KeyCap
                      control={findControl('W')}
                      activeKey={activeKey}
                      pressedCode={pressedCode}
                      onSelect={setActiveKey}
                      sizeClass="w-14 h-14 text-base"
                    />
                  </div>
                  <div className="flex gap-2">
                    {['A', 'S', 'D'].map((k) => (
                      <KeyCap
                        key={k}
                        control={findControl(k)}
                        activeKey={activeKey}
                        pressedCode={pressedCode}
                        onSelect={setActiveKey}
                        sizeClass="w-14 h-14 text-base"
                      />
                    ))}
                  </div>
                </div>

                {/* Barra Espaciadora */}
                <KeyCap
                  control={findControl('ESPACIO')}
                  activeKey={activeKey}
                  pressedCode={pressedCode}
                  onSelect={setActiveKey}
                  sizeClass="w-48 sm:w-56 h-14 text-xs tracking-[0.26em]"
                />

                {/* Botón Clic Izquierdo del Mouse */}
                <KeyCap
                  control={findControl('CLIC IZQ')}
                  activeKey={activeKey}
                  pressedCode={pressedCode}
                  onSelect={setActiveKey}
                  sizeClass="w-36 h-20 text-xs tracking-[0.18em]"
                  isMouse
                />
              </div>
            </div>

            {/* Pantalla de Diagnóstico de la Tecla Iluminada */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-[#030906]/90 border border-[#FFE27A]/40 shadow-[0_0_35px_rgba(229,184,75,0.16)]">
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 rounded-md bg-[#FFE27A]/15 border border-[#FFE27A]/50 font-hud font-bold text-xs text-[#FFE27A]">
                  [{activeKey.key}]
                </span>
                <span className="text-[10px] font-hud tracking-[0.22em] uppercase text-[#22C55E]">
                  {activeKey.group}
                </span>
              </div>
              <h4 className="font-display-inca font-bold text-lg text-[#FFE27A] mb-2">
                {activeKey.action}
              </h4>
              <p className="text-xs sm:text-sm text-[#F5EFE0]/80 leading-relaxed">
                {activeKey.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function KeyCap({
  control,
  activeKey,
  pressedCode,
  onSelect,
  sizeClass,
  highlightGold = false,
  isMouse = false,
}) {
  if (!control) return null;
  const isSelected = activeKey?.key === control.key;
  const isPressed = pressedCode === control.code;
  const lit = isSelected || isPressed;

  return (
    <button
      type="button"
      onPointerEnter={() => {
        soundEngine.playTick(620);
        onSelect(control);
      }}
      onClick={() => {
        soundEngine.playTick(780);
        onSelect(control);
      }}
      className={`relative rounded-xl font-hud font-bold uppercase transition-all duration-200 flex flex-col items-center justify-center select-none ${sizeClass} ${
        lit
          ? 'bg-gradient-to-b from-[#FFE27A] to-[#E5B84B] text-[#030906] border-2 border-[#FFF8D6] shadow-[0_0_28px_rgba(255,226,122,0.85)] -translate-y-0.5'
          : highlightGold
          ? 'bg-[#E5B84B]/15 text-[#FFE27A] border border-[#FFE27A]/55 hover:border-[#FFE27A]'
          : 'bg-[#071610] text-[#F5EFE0]/85 border border-[#E5B84B]/25 hover:border-[#FFE27A]/70 hover:text-[#FFE27A]'
      }`}
    >
      {isMouse && (
        <span
          className={`w-3 h-4 rounded-full border mb-1 ${
            lit ? 'border-[#030906] bg-[#030906]/25' : 'border-[#FFE27A]'
          }`}
        />
      )}
      <span>{control.key}</span>
    </button>
  );
}
