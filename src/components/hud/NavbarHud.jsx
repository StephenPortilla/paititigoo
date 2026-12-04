import React from 'react';
import { Volume2, VolumeX, Download } from 'lucide-react';
import { ASSET_PATHS, DOWNLOAD_URL, STUDIO_INFO } from '../../config/paititiConfig';
import { PaititiLogoArt } from '../art/ProceduralAssets';

export default function NavbarHud({ soundEnabled, onToggleSound, onNavigate }) {
  const navLinks = [
    { label: 'El Valle', target: '#valle-paititi' },
    { label: 'Arsenal & Trajes', target: '#arsenal-trajes' },
    { label: 'Galería', target: '#galeria-surrealista' },
    { label: 'Motor UE 5.8', target: '#hud-ingenieria' },
    { label: 'Descargar', target: '#portal-descarga' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-3.5 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Marca PAITITI GO */}
        <a
          href="#hero-paititi"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#hero-paititi');
          }}
          data-magnetic="true"
          className="pointer-events-auto hud-panel px-4 py-2 rounded-full border-[#E5B84B]/30 hover:border-[#FFE27A]/70 transition-colors"
        >
          <PaititiLogoArt src={ASSET_PATHS.logo} compact />
        </a>

        {/* Navegación Central Táctica */}
        <nav
          aria-label="Secciones principales"
          className="hidden lg:flex items-center gap-1 pointer-events-auto hud-panel px-2.5 py-1.5 rounded-full"
        >
          {navLinks.map((item) => (
            <a
              key={item.target}
              href={item.target}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.target);
              }}
              className="px-3.5 py-1.5 rounded-full text-xs font-hud tracking-[0.15em] uppercase text-[#F5EFE0]/75 hover:text-[#FFE27A] hover:bg-[#E5B84B]/10 transition-all"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controles derechos: Coordenadas + Audio + Descarga rápida */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <span className="hidden xl:inline-block text-[10px] font-hud tracking-[0.2em] text-[#22C55E]/80 px-3 py-2 rounded-full bg-[#081711]/75 border border-[#22C55E]/25">
            {STUDIO_INFO.coordinates}
          </span>

          <button
            type="button"
            onClick={onToggleSound}
            data-magnetic="true"
            title={soundEnabled ? 'Silenciar resonancia solar' : 'Activar resonancia solar'}
            aria-label="Alternar audio interactivo"
            className="hud-panel p-2.5 rounded-full text-[#FFE27A] hover:border-[#FFE27A] transition-colors"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-50" />}
          </button>

          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic="true"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-hud font-bold text-[11px] tracking-[0.18em] uppercase text-[#030906] bg-gradient-to-r from-[#FFE27A] to-[#E5B84B] shadow-[0_0_24px_rgba(229,184,75,0.45)] hover:shadow-[0_0_36px_rgba(255,226,122,0.85)] transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Descargar PC</span>
          </a>
        </div>
      </div>
    </header>
  );
}
