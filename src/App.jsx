import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { TWELVE_RELICS } from './config/paititiConfig';
import { soundEngine } from './utils/soundEngine';

import PaititiWorldCanvas from './components/three/PaititiWorldCanvas';
import EclipsePortalPreloader from './components/preloader/EclipsePortalPreloader';
import SolarCursor from './components/ui/SolarCursor';
import NavbarHud from './components/hud/NavbarHud';
import RelicHudWidget from './components/hud/RelicHudWidget';

import HeroMonumental from './components/sections/HeroMonumental';
import ValleyJourneySection from './components/sections/ValleyJourneySection';
import ArsenalVitrinaSection from './components/sections/ArsenalVitrinaSection';
import SurrealGallerySection from './components/sections/SurrealGallerySection';
import TechEngineeringHudSection from './components/sections/TechEngineeringHudSection';
import FinalDownloadPortal from './components/sections/FinalDownloadPortal';
import TrailerModal from './components/modals/TrailerModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const scrollProgressRef = useRef(0);
  const lenisRef = useRef(null);

  const [warpSignal, setWarpSignal] = useState(0);
  const [portalOpened, setPortalOpened] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [trailerOpen, setTrailerOpen] = useState(false);

  // Estado del Mini-Juego de las 12 Reliquias Doradas
  const [discoveredIds, setDiscoveredIds] = useState([]);
  const [recentRelic, setRecentRelic] = useState(null);
  const [grandTreasureOpen, setGrandTreasureOpen] = useState(false);
  const recentTimerRef = useRef(null);

  const collectRelic = useCallback((id, silent = false) => {
    setDiscoveredIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      const info = TWELVE_RELICS.find((r) => r.id === id);

      if (info) {
        setRecentRelic(info);
        if (recentTimerRef.current) clearTimeout(recentTimerRef.current);
        recentTimerRef.current = setTimeout(() => setRecentRelic(null), 3200);
      }

      if (next.length === 12) {
        soundEngine.playRelicChime(true);
        setTimeout(() => setGrandTreasureOpen(true), 350);
      } else if (!silent) {
        soundEngine.playRelicChime(false);
      }

      return next;
    });
  }, []);

  // Inicialización de Lenis Smooth Scroll sincronizado con GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    const handleLenisScroll = (e) => {
      const limit = e.limit || document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current = limit > 0 ? Math.min(1, Math.max(0, e.scroll / limit)) : 0;
      ScrollTrigger.update();
    };

    lenis.on('scroll', handleLenisScroll);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off('scroll', handleLenisScroll);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Controlar bloqueo de scroll durante el Preloader o Modales abiertos
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (!portalOpened || trailerOpen || grandTreasureOpen) {
      lenis.stop();
    } else {
      lenis.start();
      ScrollTrigger.refresh();
    }
  }, [portalOpened, trailerOpen, grandTreasureOpen]);

  // Reliquias automáticas por hitos de exploración al hacer scroll (#3, #6, #8, #10)
  useEffect(() => {
    if (!portalOpened) return;

    const milestones = [
      { selector: '#valle-paititi', relicId: 3 },
      { selector: '#arsenal-trajes', relicId: 6 },
      { selector: '#galeria-surrealista', relicId: 8 },
      { selector: '#hud-ingenieria', relicId: 10 },
    ];

    const triggers = milestones.map((m) =>
      ScrollTrigger.create({
        trigger: m.selector,
        start: 'top 68%',
        once: true,
        onEnter: () => collectRelic(m.relicId, true),
      })
    );

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [portalOpened, collectRelic]);

  const handleTriggerWarp = useCallback(() => {
    setWarpSignal((n) => n + 1);
    setPortalOpened(true);
    // Desbloquea la Reliquia #1 (Disco Solar de Inti) al cruzar el Portal
    collectRelic(1, true);
  }, [collectRelic]);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  };

  const handleNavigate = (selector) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(selector, { offset: -40, duration: 1.35 });
    } else {
      const target = document.querySelector(selector);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#030906] text-[#F5EFE0] stone-grid-overlay">
      {/* 1. Escena 3D WebGL Persistente (Three.js: Eclipse Solar + Monolitos + 1,800 Partículas) */}
      <PaititiWorldCanvas scrollProgressRef={scrollProgressRef} warpSignal={warpSignal} />

      {/* 2. Cursor Magnético Solar Personalizado con Micro-Chispas */}
      <SolarCursor />

      {/* 3. Secuencia Cinematográfica de Entrada: Portal del Eclipse & Puertas Monolíticas */}
      <EclipsePortalPreloader
        onTriggerWarp={handleTriggerWarp}
        onComplete={() => ScrollTrigger.refresh()}
      />

      {/* 4. Barra Superior HUD & Mini-Juego Flotante de 12 Reliquias + FPS */}
      <NavbarHud
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onNavigate={handleNavigate}
      />

      <RelicHudWidget
        discoveredIds={discoveredIds}
        recentRelic={recentRelic}
        grandTreasureOpen={grandTreasureOpen}
        onCloseGrandTreasure={() => setGrandTreasureOpen(false)}
      />

      {/* 5. Contenido Principal Coreografiado */}
      <main className="relative z-10">
        <HeroMonumental
          portalOpened={portalOpened}
          onOpenTrailer={() => setTrailerOpen(true)}
          discoveredIds={discoveredIds}
          onCollectRelic={collectRelic}
        />

        <ValleyJourneySection
          discoveredIds={discoveredIds}
          onCollectRelic={collectRelic}
        />

        <ArsenalVitrinaSection
          discoveredIds={discoveredIds}
          onCollectRelic={collectRelic}
        />

        <SurrealGallerySection
          onOpenTrailer={() => setTrailerOpen(true)}
          discoveredIds={discoveredIds}
          onCollectRelic={collectRelic}
        />

        <TechEngineeringHudSection
          discoveredIds={discoveredIds}
          onCollectRelic={collectRelic}
        />

        <FinalDownloadPortal
          discoveredIds={discoveredIds}
          onCollectRelic={collectRelic}
        />
      </main>

      {/* 6. Modal Cinematográfico del Tráiler Oficial */}
      <TrailerModal isOpen={trailerOpen} onClose={() => setTrailerOpen(false)} />
    </div>
  );
}
