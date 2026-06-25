import { useState } from 'react';
import { Sparkles, Gamepad, Star, ArrowLeft, ZoomIn, ZoomOut, RotateCcw, Video, Cpu, ShieldCheck, ShoppingCart } from 'lucide-react';
import { GAMES } from '../../data';
import { Game } from '../../types';

interface ProductDetailProps {
  gameId: string;
  onBack: () => void;
  onSelectGame: (gameId: string) => void;
  onAddToCart: (game: Game, platform: string) => void;
}

export default function ProductDetail({ gameId, onBack, onSelectGame, onAddToCart }: ProductDetailProps) {
  const game = GAMES.find((g) => g.id === gameId) || GAMES[0];
  const [activePhoto, setActivePhoto] = useState(game.image);
  
  // Simulated 3D box holographic controls
  const [zoomLevel, setZoomLevel] = useState(1);
  const [rotateAngle, setRotateAngle] = useState(0);

  // Selected Platform state
  const [selectedPlatform, setSelectedPlatform] = useState(game.platforms[0]);

  // AI recommendations recommendations
  const relatedGames = GAMES.filter((g) => g.id !== game.id).slice(0, 3);

  const reset3D = () => {
    setZoomLevel(1);
    setRotateAngle(0);
  };

  return (
    <div className="space-y-12 animate-pageFade select-none font-sans" id="product-detail-view">
      {/* Back to listings trigger button */}
      <div>
        <button
          onClick={onBack}
          className="bg-surface-cyber hover:bg-surface-cyber/80 border border-primary/20 text-white font-buttons text-[11px] uppercase font-bold py-2 px-4 rounded-xl transition flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Volver al Catálogo
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: 3D zoom gallery & interactive photos selector */}
        <div className="lg:col-span-6 space-y-6">
          {/* Holographic interactive 3D box model */}
          <div className="bg-[#150B38] border-2 border-secondary/35 rounded-2xl overflow-hidden shadow-2xl relative h-[280px] sm:h-[350px] flex items-center justify-center bg-radial-glow px-4">
            <span className="absolute top-3 left-3 bg-secondary/15 text-pink-500 border border-secondary/30 px-2.5 py-0.5 rounded font-mono text-[9px] tracking-widest uppercase">
              • Galería 3D Estereoscópica Activa
            </span>

            {/* Simulated 3D Box canvas image container */}
            <div 
              style={{
                transform: `rotateY(${rotateAngle}deg) scale(${zoomLevel})`,
                transition: 'transform 0.15s ease-out',
                perspective: '1000px',
              }}
              className="w-52 h-72 sm:w-60 sm:h-80 shadow-fuchsia-800/20 shadow-2xl rounded-xl overflow-hidden relative border border-white/20"
            >
              <img
                src={activePhoto}
                alt={game.title}
                className="w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <div>
                  <h4 className="font-heading font-extrabold text-[11px] uppercase tracking-wider text-white">
                    {game.title}
                  </h4>
                  <span className="text-[9px] font-mono text-success-cyber">MODELO 3D OK</span>
                </div>
              </div>
            </div>

            {/* 3D control handles */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-surface-cyber/85 p-2 rounded-xl border border-primary/20 flex gap-2 shadow z-20">
              <button 
                onClick={() => setRotateAngle(prev => prev - 45)}
                className="p-1.5 bg-background-cyber/50 hover:bg-background-cyber text-text-secondary-cyber rounded transition"
                title="Girar Izquierda"
              >
                ← Rotar L
              </button>
              <button 
                onClick={() => setZoomLevel(prev => Math.min(prev + 0.15, 1.45))}
                className="p-1.5 bg-background-cyber/50 hover:bg-background-cyber text-text-secondary-cyber rounded transition"
                title="Acercar Zoom"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setZoomLevel(prev => Math.max(prev - 0.15, 0.7))}
                className="p-1.5 bg-background-cyber/50 hover:bg-background-cyber text-text-secondary-cyber rounded transition"
                title="Alejar Zoom"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setRotateAngle(prev => prev + 45)}
                className="p-1.5 bg-background-cyber/50 hover:bg-background-cyber text-text-secondary-cyber rounded transition"
                title="Girar Derecha"
              >
                Rotar R →
              </button>
              <button 
                onClick={reset3D}
                className="p-1.5 bg-background-cyber/50 hover:bg-background-cyber text-rose-400 rounded transition"
                title="Reiniciar Filtros"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Photo selectors list row */}
          <div className="grid grid-cols-4 gap-3">
            <button 
              onClick={() => setActivePhoto(game.image)} 
              className={`border-2 rounded-xl overflow-hidden aspect-video transition ${activePhoto === game.image ? 'border-secondary shadow-md' : 'border-primary/20'}`}
            >
              <img src={game.image} className="w-full h-full object-cover pointer-events-none" referrerPolicy="no-referrer" />
            </button>
            {game.gallery.map((photo, pidx) => (
              <button
                key={pidx}
                onClick={() => setActivePhoto(photo)}
                className={`border-2 rounded-xl overflow-hidden aspect-video transition ${activePhoto === photo ? 'border-secondary shadow-md' : 'border-primary/20'}`}
              >
                <img src={photo} className="w-full h-full object-cover pointer-events-none" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Right column: Specs, pricing details & Cart integration */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-primary/20 text-secondary border border-primary/25 text-[10px] font-mono px-2.5 py-0.5 rounded uppercase font-bold">
                {game.genre}
              </span>
              <span className="text-xs text-text-secondary-cyber/80 font-mono">
                Por: {game.developer}
              </span>
              <span className="text-xs text-success-cyber font-bold ml-auto flex items-center gap-1 font-mono">
                ★ {game.rating} ({game.reviewsCount} opiniones)
              </span>
            </div>

            <h2 className="font-heading text-xl sm:text-3xl font-extrabold text-white uppercase tracking-tight">
              {game.title}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-text-secondary-cyber/90 leading-relaxed font-light">
            {game.description}
          </p>

          {/* Platforms options */}
          <div className="bg-surface-cyber/70 p-4 rounded-xl border border-primary/20 space-y-2">
            <span className="text-[10px] font-mono text-text-secondary-cyber block uppercase">Licencia de Plataforma Comercial</span>
            <div className="flex flex-wrap gap-2">
              {game.platforms.map((plat) => (
                <button
                  key={plat}
                  onClick={() => setSelectedPlatform(plat)}
                  className={`text-xs font-mono px-3.5 py-2 rounded-lg border transition ${
                    selectedPlatform === plat
                      ? 'bg-secondary border-secondary text-white font-bold shadow-md'
                      : 'bg-background-cyber/50 border-primary/20 text-text-secondary-cyber/75 hover:bg-background-cyber'
                  }`}
                >
                  {plat}
                </button>
              ))}
            </div>
          </div>

          {/* Checkout controls */}
          <div className="glass-panel p-5 rounded-2xl flex items-center justify-between border-primary/20 bg-[#150B38]/60">
            <div>
              <span className="text-[10px] font-mono text-text-secondary-cyber block uppercase">Precio Comercial</span>
              <div className="flex items-baseline gap-2 mt-0.5">
                {game.originalPrice && (
                  <span className="text-xs line-through font-mono text-text-secondary-cyber/50">${game.originalPrice}</span>
                )}
                <span className="font-mono text-xl font-bold text-success-cyber">${game.price} USD</span>
              </div>
            </div>

            <button
              onClick={() => {
                onAddToCart(game, selectedPlatform);
              }}
              className="bg-gradient-to-r from-primary to-secondary hover:brightness-110 text-white font-buttons uppercase font-bold text-xs py-3.5 px-6 rounded-xl transition flex items-center gap-2 border-none"
            >
              <ShoppingCart className="w-4 h-4" /> Comprar Clave
            </button>
          </div>
        </div>
      </div>

      {/* TABS SPECS & GAMPELAY TRAILER SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-8 border-t border-primary/15">
        {/* Core specifications */}
        <div className="md:col-span-5 space-y-4">
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-white border-b border-primary/10 pb-2 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-secondary" /> Requisitos Técnicos
          </h3>
          <div className="space-y-3 text-xs bg-surface-cyber/50 p-4 rounded-xl border border-primary/10">
            <div>
              <strong className="text-secondary font-mono text-[9px] uppercase tracking-wider block">Dimensiones / Tamaño</strong>
              <span className="text-text-cyber font-mono font-bold">{game.size} Espacio Disco</span>
            </div>
            <div>
              <strong className="text-secondary font-mono text-[9px] uppercase tracking-wider block">Hardware Mínimo</strong>
              <p className="text-text-secondary-cyber text-[11px] leading-relaxed mt-0.5 font-light">
                {game.specs.minimum}
              </p>
            </div>
            <div>
              <strong className="text-success-cyber font-mono text-[9px] uppercase tracking-wider block">Hardware Recomendado</strong>
              <p className="text-text-secondary-cyber text-[11px] leading-relaxed mt-0.5 font-light">
                {game.specs.recommended}
              </p>
            </div>
          </div>
        </div>

        {/* Video Gameplay Trailer */}
        <div className="md:col-span-7 space-y-4">
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-white border-b border-primary/10 pb-2 flex items-center gap-2">
            <Video className="w-4 h-4 text-secondary" /> Streaming de Gameplay de Muestra
          </h3>
          <div className="rounded-xl overflow-hidden border border-primary/20 shadow bg-black/45 aspect-video relative">
            <video
              src={game.gameplayVideo}
              controls
              className="w-full h-full object-cover rounded-xl"
              poster={game.gallery[0] || game.image}
            />
          </div>
        </div>
      </section>

      {/* AI RECOMMENDATION SIDE RECOMMENDATIONS UNIT */}
      <section className="space-y-6 pt-5">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-warning-cyber" />
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-white">Recomendación de Juegos Relacionados por IA</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {relatedGames.map((rel) => (
            <div
              key={rel.id}
              onClick={() => onSelectGame(rel.id)}
              className="glass-panel glass-panel-hover rounded-2xl border border-primary/10 overflow-hidden cursor-pointer p-4 space-y-3"
            >
              <img
                src={rel.image}
                alt={rel.title}
                className="w-full h-24 object-cover rounded-xl border border-primary/10 pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="text-[9px] font-mono text-secondary uppercase block">{rel.genre}</span>
                <h4 className="font-heading font-extrabold text-xs uppercase text-white truncate mt-0.5">
                  {rel.title}
                </h4>
                <p className="text-xs font-mono text-success-cyber mt-1">
                  ${rel.price} USD
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
