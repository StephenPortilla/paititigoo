import React, { useEffect, useRef, useState } from 'react';
import { X, Play, Pause, Film, Sparkles } from 'lucide-react';
import { AVAILABLE_PUBLIC_ASSETS } from 'virtual:paititi-assets';
import { ASSET_PATHS, TRAILER_YOUTUBE_URL, STUDIO_INFO } from '../../config/paititiConfig';

function getYoutubeEmbedUrl(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  const regExp = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
  const match = trimmed.match(regExp);
  if (match && match[1]) {
    return `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0`;
  }
  return null;
}

const TEASER_ACTS = [
  {
    act: 'ACTO I // INSERCIÓN',
    title: 'EL DESPERTAR DEL VALLE ESCONDIDO',
    subtitle: 'La niebla amazónica se abre ante los primeros monolitos solares en Unreal Engine 5.8.',
    palette: ['#22C55E', '#FFE27A'],
  },
  {
    act: 'ACTO II // ACECHO',
    title: 'SELVA DENSA Y FAUNA HOSTIL',
    subtitle: 'Jaguares, Leopardos, Ocelotes y Guardianes Ancestrales defienden los portales de piedra.',
    palette: ['#E5B84B', '#22C55E'],
  },
  {
    act: 'ACTO III // ARSENAL SOLAR',
    title: 'EL FILO DE LA LANZA INCA DORADA',
    subtitle: 'Combate híbrido en C++ a más de 60 FPS estables y supervivencia con Pociones de Selva.',
    palette: ['#FFE27A', '#E5B84B'],
  },
  {
    act: 'ACTO IV // CLÍMAX',
    title: 'LA CIUDAD PERDIDA DE LAS 12 RELIQUIAS',
    subtitle: 'Desafía a la Pantera Negra en los acantilados de la Laguna Sagrada y reclama el oro de Paititi.',
    palette: ['#A855F7', '#FFE27A'],
  },
];

/**
 * Teaser Cinemático Procedural en Tiempo Real (Fallback dorado automático cuando aún no hay trailer.mp4 ni YouTube)
 */
function ProceduralTeaserReel() {
  const canvasRef = useRef(null);
  const progressRef = useRef(0);
  const [playing, setPlaying] = useState(true);
  const [actIndex, setActIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [seekEpoch, setSeekEpoch] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const duration = 16000; // 16s loop de 4 actos
    const start = performance.now() - progressRef.current * duration;
    let rafId;

    const updateTimer = (now) => {
      const elapsed = (now - start) % duration;
      const p = elapsed / duration;
      progressRef.current = p;
      setProgress(p);
      setActIndex(Math.min(3, Math.floor(p * 4)));
      rafId = requestAnimationFrame(updateTimer);
    };

    rafId = requestAnimationFrame(updateTimer);
    return () => cancelAnimationFrame(rafId);
  }, [playing, seekEpoch]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let t = 0;

    const embers = Array.from({ length: 85 }, () => ({
      x: Math.random() * 960,
      y: Math.random() * 540,
      r: 1 + Math.random() * 2.8,
      vx: (Math.random() - 0.5) * 0.9,
      vy: -0.4 - Math.random() * 1.1,
    }));

    const draw = () => {
      rafId = requestAnimationFrame(draw);
      if (playing) t += 0.018;

      const w = canvas.width;
      const h = canvas.height;
      const currentAct = TEASER_ACTS[actIndex];

      // Fondo radial dramático
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.44, 20, w * 0.5, h * 0.5, w * 0.65);
      grad.addColorStop(0, `${currentAct.palette[0]}44`);
      grad.addColorStop(0.45, '#081711');
      grad.addColorStop(1, '#030906');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Eclipse y anillos giratorios centrales
      ctx.save();
      ctx.translate(w / 2, h * 0.44);

      ctx.strokeStyle = currentAct.palette[1];
      ctx.lineWidth = 1.6;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, 118 + Math.sin(t * 2) * 5, t * 0.3, t * 0.3 + Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.strokeStyle = currentAct.palette[0];
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 74, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#030906';
      ctx.beginPath();
      ctx.arc(0, 0, 70, 0, Math.PI * 2);
      ctx.fill();

      // Monolitos laterales en perspectiva
      for (let i = -3; i <= 3; i++) {
        if (i === 0) continue;
        const mx = i * 115 + Math.sin(t + i) * 8;
        const my = 55 + Math.cos(t * 1.3 + i) * 14 + Math.abs(i) * 12;
        const mh = 110 - Math.abs(i) * 12;
        ctx.fillStyle = '#05110C';
        ctx.strokeStyle = '#E5B84B';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(mx - 16, my);
        ctx.lineTo(mx + 16, my);
        ctx.lineTo(mx + 24, my + mh);
        ctx.lineTo(mx - 24, my + mh);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // Partículas ascendentes doradas
      for (let i = 0; i < embers.length; i++) {
        const p = embers[i];
        if (playing) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < 0) p.y = h;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
        }
        ctx.fillStyle = i % 3 === 0 ? currentAct.palette[0] : '#FFE27A';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [playing, actIndex]);

  const currentAct = TEASER_ACTS[actIndex];

  return (
    <div className="relative w-full aspect-video bg-[#030906] overflow-hidden select-none">
      <canvas ref={canvasRef} width={960} height={540} className="w-full h-full object-cover" />

      {/* Franjas cinematográficas letterbox y subtítulos dinámicos */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5 sm:p-8 bg-gradient-to-t from-[#030906] via-transparent to-[#030906]/70">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#081711]/85 border border-[#E5B84B]/40 text-[10px] font-hud tracking-[0.22em] text-[#FFE27A] uppercase">
            <Sparkles className="w-3 h-3 text-[#22C55E]" />
            Vista Previa Cinemática en Tiempo Real · {STUDIO_INFO.engine}
          </span>
          <span className="text-[10px] font-hud tracking-[0.2em] text-[#F5EFE0]/55 uppercase hidden sm:inline">
            Coloca /public/assets/trailer.mp4 para video MP4 directo
          </span>
        </div>

        <div className="max-w-2xl">
          <p className="text-xs font-hud font-bold tracking-[0.28em] uppercase text-[#22C55E] mb-1">
            {currentAct.act}
          </p>
          <h4 className="font-display-inca font-bold text-xl sm:text-3xl text-liquid-gold mb-2">
            {currentAct.title}
          </h4>
          <p className="text-xs sm:text-sm text-[#F5EFE0]/85 leading-relaxed">
            {currentAct.subtitle}
          </p>
        </div>
      </div>

      {/* Controles del reproductor procedural */}
      <div className="absolute bottom-0 left-0 right-0 px-5 pb-3 pt-2 flex items-center gap-4 bg-[#030906]/85 border-t border-[#E5B84B]/20">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="p-1.5 rounded-lg text-[#FFE27A] hover:bg-white/10 transition-colors"
          aria-label={playing ? 'Pausar teaser' : 'Reproducir teaser'}
        >
          {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>

        <div className="flex-1 h-1.5 bg-white/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#22C55E] via-[#E5B84B] to-[#FFE27A]"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>

        <div className="hidden sm:flex items-center gap-1.5">
          {TEASER_ACTS.map((a, idx) => (
            <button
              key={a.act}
              type="button"
              onClick={() => {
                const nextP = idx * 0.25;
                progressRef.current = nextP;
                setActIndex(idx);
                setProgress(nextP);
                setSeekEpoch((n) => n + 1);
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-hud transition-colors ${
                actIndex === idx ? 'bg-[#FFE27A] text-[#030906] font-bold' : 'text-[#F5EFE0]/50 hover:text-white'
              }`}
            >
              0{idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * MODAL CINEMATOGRÁFICO DEL TRÁILER OFICIAL CON GLOW AMBIENTAL
 */
export default function TrailerModal({ isOpen, onClose }) {
  const [videoError, setVideoError] = useState(false);
  const resolvedTrailerSrc = AVAILABLE_PUBLIC_ASSETS?.trailerSrc || ASSET_PATHS.trailerMp4;
  const hasLocalMp4 = Boolean(AVAILABLE_PUBLIC_ASSETS?.trailerSrc) && !videoError;

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const ytEmbed = getYoutubeEmbedUrl(TRAILER_YOUTUBE_URL);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8 bg-[#030906]/88 backdrop-blur-xl"
      onClick={onClose}
    >
      {/* Glow Ambiental Dorado y Bioluminiscente */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[680px] h-[420px] rounded-full blur-[130px] opacity-45"
        style={{
          background: 'linear-gradient(135deg, #FFE27A 0%, #22C55E 50%, #A855F7 100%)',
        }}
      />

      <div
        className="relative z-10 max-w-5xl w-full hud-panel rounded-3xl overflow-hidden border border-[#FFE27A]/50 shadow-[0_0_100px_rgba(229,184,75,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Barra Superior del Modal */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5B84B]/25 bg-[#05110C]">
          <div className="flex items-center gap-2.5">
            <Film className="w-4 h-4 text-[#FFE27A]" />
            <span className="font-hud font-bold text-xs tracking-[0.22em] uppercase text-[#FFE27A]">
              PAITITI GO — Tráiler Oficial ({STUDIO_INFO.engine})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-magnetic="true"
            aria-label="Cerrar tráiler"
            className="p-1.5 rounded-full bg-white/5 text-[#F5EFE0]/75 hover:text-[#FFE27A] hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Contenedor de Video: MP4 Local -> YouTube -> Teaser Procedural Dorado */}
        <div className="bg-black">
          {hasLocalMp4 ? (
            <video
              src={resolvedTrailerSrc}
              controls
              autoPlay
              playsInline
              onError={() => setVideoError(true)}
              className="w-full aspect-video object-contain bg-black"
            />
          ) : ytEmbed ? (
            <iframe
              src={ytEmbed}
              title="PAITITI GO Tráiler Oficial"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full aspect-video border-0"
            />
          ) : (
            <ProceduralTeaserReel />
          )}
        </div>
      </div>
    </div>
  );
}
