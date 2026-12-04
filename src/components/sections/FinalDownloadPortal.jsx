import React, { useState } from 'react';
import {
  Download,
  FileArchive,
  ExternalLink,
  Mail,
  MapPin,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { AVAILABLE_PUBLIC_ASSETS } from 'virtual:paititi-assets';
import {
  ASSET_PATHS,
  CONTACT_EMAIL,
  DOWNLOAD_URL,
  STUDIO_INFO,
} from '../../config/paititiConfig';
import { HiddenRelic } from '../hud/RelicHudWidget';

/**
 * SECCIÓN 6: PORTAL FINAL DE DESCARGA, KIT DE PRENSA Y FOOTER OFICIAL
 * Escena de cierre con un anillo solar gigante latiendo detrás de los dos bloques principales.
 */
export default function FinalDownloadPortal({ discoveredIds, onCollectRelic }) {
  const [pressKitNotice, setPressKitNotice] = useState('');

  // Descarga directa de /assets/PaititiGO_PressKit.zip; si aún no se subió el archivo físico,
  // genera al instante un Dossier Oficial descargable en Markdown sin romper jamás el flujo.
  const handlePressKitDownload = (e) => {
    if (AVAILABLE_PUBLIC_ASSETS?.pressKitSrc) {
      setPressKitNotice('Descargando PaititiGO_PressKit.zip oficial...');
      return; // Permite la descarga directa nativa del enlace <a download>
    }
    e.preventDefault();

    const dossierContent = `# PAITITI GO — KIT DE PRENSA OFICIAL (FICHA TÉCNICA)
## ${STUDIO_INFO.subtitle}

- **Estudio:** ${STUDIO_INFO.studio}
- **Creador / Desarrollador:** ${STUDIO_INFO.author}
- **Origen:** ${STUDIO_INFO.location}
- **Motor Gráfico:** ${STUDIO_INFO.engine}
- **Arquitectura:** ${STUDIO_INFO.architecture}
- **Plataforma:** ${STUDIO_INFO.platform}
- **Rendimiento:** ${STUDIO_INFO.targetFps}
- **Descarga Oficial (PC Windows 64-bit):** ${DOWNLOAD_URL}
- **Contacto de Prensa:** ${CONTACT_EMAIL}

### Sinopsis Oficial
PAITITI GO es una experiencia de acción, exploración y supervivencia 3D desarrollada en Unreal Engine 5.8. El jugador se adentra en tres zonas progresivas del valle amazónico —Claro Inicial, Selva Densa y Ruinas Profundas con Laguna Sagrada— enfrentándose a jaguares, leopardos, ocelotes, guardianes ancestrales y la letal Pantera Negra para recolectar las 12 Reliquias Doradas.
`;

    const blob = new Blob([dossierContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'PaititiGO_Ficha_Prensa_Oficial.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setPressKitNotice(
      'Dossier Oficial descargado (Coloca PaititiGO_PressKit.zip en /public/assets/ cuando desees servir el paquete ZIP completo).'
    );
  };

  return (
    <section
      id="portal-descarga"
      className="relative pt-28 pb-14 px-4 sm:px-8 overflow-hidden"
    >
      {/* ANILLO SOLAR GIGANTE LATIENDO DETRÁS DE LOS DOS BLOQUES PRINCIPALES */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] sm:w-[780px] sm:h-[780px] flex items-center justify-center opacity-45"
      >
        <div className="absolute inset-10 rounded-full bg-[#E5B84B]/20 blur-3xl animate-pulse-halo" />
        <svg viewBox="0 0 400 400" className="w-full h-full animate-spin-slow">
          <circle
            cx="200"
            cy="200"
            r="190"
            fill="none"
            stroke="#FFE27A"
            strokeWidth="1.2"
            strokeDasharray="10 8"
          />
          <circle
            cx="200"
            cy="200"
            r="158"
            fill="none"
            stroke="#E5B84B"
            strokeWidth="2"
            strokeOpacity="0.6"
          />
          <circle
            cx="200"
            cy="200"
            r="125"
            fill="none"
            stroke="#22C55E"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          {Array.from({ length: 16 }).map((_, idx) => (
            <g key={idx} transform={`rotate(${idx * 22.5} 200 200)`}>
              <polygon points="200,2 205,18 195,18" fill="#FFE27A" opacity="0.7" />
            </g>
          ))}
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Encabezado de Cierre + Reliquia #12 */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex mb-4">
            <HiddenRelic
              relicId={12}
              discoveredIds={discoveredIds}
              onCollect={onCollectRelic}
              label="Corazón Dorado de Paititi"
            />
          </div>
          <h2 className="font-display-inca font-black text-3xl sm:text-5xl md:text-6xl text-liquid-gold mb-4">
            La Ciudad Perdida Aguarda
          </h2>
          <p className="text-sm sm:text-base text-[#F5EFE0]/80">
            Descarga la build ejecutable optimizada para Windows 64-bit o accede al paquete oficial de prensa para jurados, medios y creadores de contenido.
          </p>
        </div>

        {/* DOS BLOQUES MONOLÍTICOS PRINCIPALES */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          {/* BLOQUE 1: JUGAR EN PC (WINDOWS 64-BIT) */}
          <div className="hud-panel rounded-3xl p-8 sm:p-10 border-2 border-[#FFE27A]/60 shadow-[0_0_70px_rgba(229,184,75,0.22)] flex flex-col justify-between relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#FFE27A]/20 blur-3xl"
            />

            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="px-3.5 py-1 rounded-full bg-[#22C55E]/15 border border-[#22C55E]/40 text-[#22C55E] text-[11px] font-hud font-bold tracking-[0.2em] uppercase">
                  DISPONIBLE AHORA
                </span>
                <span className="text-xs font-hud text-[#FFE27A]/80">{STUDIO_INFO.version}</span>
              </div>

              <h3 className="font-display-inca font-bold text-2xl sm:text-3xl text-[#FFE27A] mb-3">
                Jugar en PC (Windows 64-bit)
              </h3>
              <p className="text-sm text-[#F5EFE0]/80 leading-relaxed mb-6">
                Experimenta el valle completo de Paititi, domina la Lanza Inca Dorada, desbloquea los 4 trajes y sobrevive hasta reunir las 12 Reliquias Doradas a más de 60 FPS.
              </p>

              <ul className="space-y-2.5 mb-8 text-xs sm:text-sm text-[#F5EFE0]/85">
                {[
                  'Ejecutable nativo Windows 10 / 11 (64-bit) · DirectX 12',
                  'Empaquetado optimizado con compresión Oodle e HISM',
                  'Incluye las 3 Zonas, Tienda Simulada [T] y Telemetría [F1-F3]',
                ].map((spec) => (
                  <li key={spec} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic="true"
              className="group w-full inline-flex items-center justify-center gap-3 px-8 py-4.5 rounded-2xl font-hud font-bold text-xs sm:text-sm tracking-[0.22em] uppercase text-[#030906] bg-gradient-to-r from-[#FFE27A] via-[#E5B84B] to-[#FFE27A] shadow-[0_0_45px_rgba(255,226,122,0.6)] hover:shadow-[0_0_70px_rgba(255,226,122,0.95)] hover:scale-[1.01] transition-all"
            >
              <Download className="w-4 h-4" />
              <span>DESCARGAR JUEGO OFICIAL (PC)</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-75" />
            </a>
          </div>

          {/* BLOQUE 2: KIT DE PRENSA (PRESS KIT) + RESUMEN FICHA TÉCNICA */}
          <div className="hud-panel rounded-3xl p-8 sm:p-10 border border-[#E5B84B]/35 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="px-3.5 py-1 rounded-full bg-[#E5B84B]/15 border border-[#E5B84B]/40 text-[#FFE27A] text-[11px] font-hud font-bold tracking-[0.2em] uppercase">
                  MEDIA & JURADO
                </span>
                <span className="text-xs font-hud text-[#F5EFE0]/55">/assets/PaititiGO_PressKit.zip</span>
              </div>

              <h3 className="font-display-inca font-bold text-2xl sm:text-3xl text-[#F5EFE0] mb-3">
                Kit de Prensa Oficial
              </h3>
              <p className="text-sm text-[#F5EFE0]/75 leading-relaxed mb-6">
                Recursos oficiales en alta resolución, logotipos, capturas sin compresión y memoria técnica de arquitectura para difusión académica y periodística.
              </p>

              {/* Resumen de Ficha Técnica */}
              <div className="rounded-2xl bg-[#030906]/80 border border-white/10 p-4 mb-6 grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
                <div>
                  <span className="text-[#F5EFE0]/45 font-hud block text-[10px] uppercase">Título</span>
                  <strong className="text-[#FFE27A]">{STUDIO_INFO.gameTitle}</strong>
                </div>
                <div>
                  <span className="text-[#F5EFE0]/45 font-hud block text-[10px] uppercase">Motor</span>
                  <strong className="text-[#22C55E]">{STUDIO_INFO.engine}</strong>
                </div>
                <div>
                  <span className="text-[#F5EFE0]/45 font-hud block text-[10px] uppercase">Estudio</span>
                  <strong className="text-[#F5EFE0]">{STUDIO_INFO.studio}</strong>
                </div>
                <div>
                  <span className="text-[#F5EFE0]/45 font-hud block text-[10px] uppercase">Autor</span>
                  <strong className="text-[#F5EFE0]">{STUDIO_INFO.author}</strong>
                </div>
              </div>
            </div>

            <div>
              <a
                href={ASSET_PATHS.pressKitZip}
                download="PaititiGO_PressKit.zip"
                onClick={handlePressKitDownload}
                data-magnetic="true"
                className="w-full inline-flex items-center justify-center gap-3 px-8 py-4.5 rounded-2xl font-hud font-bold text-xs sm:text-sm tracking-[0.2em] uppercase text-[#FFE27A] bg-[#081711] border border-[#FFE27A]/55 hover:bg-[#E5B84B]/15 hover:border-[#FFE27A] transition-all"
              >
                <FileArchive className="w-4 h-4 text-[#FFE27A]" />
                <span>DESCARGAR PRESS KIT (.ZIP)</span>
              </a>
              {pressKitNotice && (
                <p className="mt-3 text-[11px] font-hud text-[#22C55E] text-center leading-snug">
                  {pressKitNotice}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* FOOTER LIMPIO Y ELEGANTE */}
        <footer className="pt-8 border-t border-[#E5B84B]/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-hud text-[#F5EFE0]/65">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-center md:text-left">
            <Sparkles className="w-3.5 h-3.5 text-[#FFE27A]" />
            <strong className="text-[#FFE27A] tracking-[0.12em]">{STUDIO_INFO.studio}</strong>
            <span>·</span>
            <span>
              Desarrollado por <strong className="text-[#F5EFE0]">{STUDIO_INFO.author}</strong>
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 text-[#22C55E]">
              <MapPin className="w-3 h-3" />
              {STUDIO_INFO.location}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-1.5 hover:text-[#FFE27A] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#E5B84B]" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
