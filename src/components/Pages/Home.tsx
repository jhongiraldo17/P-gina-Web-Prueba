import React, { useState } from 'react';
import { Gamepad, ArrowRight, ArrowLeft, Play, Square, Mic, Calendar, Flame, Eye, ShoppingCart } from 'lucide-react';
import { GAMES, CATEGORIES } from '../../data';
import { Game } from '../../types';

interface HomeProps {
  onNavigate: (page: string) => void;
  onSelectGame: (gameId: string) => void;
}

export default function Home({ onNavigate, onSelectGame }: HomeProps) {
  // Carousel featured index state tracker
  const featuredGames = GAMES.filter(g => g.rating >= 4.7);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [isPlayingPodcast, setIsPlayingPodcast] = useState(false);

  // Specials offers list
  const specialOffers = GAMES.filter(g => g.discount !== undefined);

  const prevSlide = () => {
    setCarouselIdx((prev) => (prev === 0 ? featuredGames.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCarouselIdx((prev) => (prev === featuredGames.length - 1 ? 0 : prev + 1));
  };

  // Mock articles for the Articles Column (matching the shared layout!)
  const articles = [
    {
      id: 'art-1',
      title: '¿Qué tan bueno es Witcher 3: Blood & Wine tras su parche en Steam?',
      date: '24 JUN, 2026',
      author: 'Zero_Knd',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600',
      excerpt: 'Analizamos en profundidad la optimización de texturas, soporte de raytracing integrado y tiempos de carga reducidos para el clásico RPG en plataformas de nueva generación.'
    },
    {
      id: 'art-2',
      title: 'CyberNexus 2099 rompe récords con su nuevo DLC de expansión táctica',
      date: '18 JUN, 2026',
      author: 'MatrixHunter',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600',
      excerpt: 'El parche Alpha 4.2 introduce un nuevo distrito subterráneo habitable, misiones cooperativas de sabotaje de red y mecánicas de combate de esgrima fractal avanzadas.'
    }
  ];

  // Mock news for the News Column (matching the shared layout!)
  const newsItems = [
    {
      day: '31',
      month: 'ENE',
      badge: '#SORTEO DOMINICAL',
      isLive: true,
      text: '¡SORTEO ACTIVO de claves Beta para AetherBlade Chronicles en vivo por Twitch! No te quedes sin tu enlace.'
    },
    {
      day: '24',
      month: 'JUN',
      badge: '#ACTUALIZACIÓN',
      isLive: false,
      text: 'La guía técnica sobre por qué un videojuego no solo debe ser terrorífico sino narrativamente inmersivo ya está online.'
    },
    {
      day: '15',
      month: 'MAY',
      badge: '#COMUNIDAD',
      isLive: false,
      text: 'Se registran más de 45 clanes activos inscritos en la primera copa nacional de Speedrun cuántico.'
    }
  ];

  return (
    <div className="space-y-12 animate-pageFade border-none" id="home-view">
      
      {/* EPIC CINEMATIC INTRO ANIMATION BANNER */}
      <section className="relative rounded-xl overflow-hidden border border-zinc-800 bg-black h-[350px] sm:h-[450px] flex items-center justify-center">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        >
          <source src="https://mpclsyydxovoqemqwusg.supabase.co/storage/v1/object/sign/Videos%20o%20imagenes/6a9a9442-6796-4f39-8cda-427c302ee42d.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zN2ZmNDVhNy1lZWJmLTQ3YzktOTIzNS0yMGViYzEzN2UzYTkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJWaWRlb3MgbyBpbWFnZW5lcy82YTlhOTQ0Mi02Nzk2LTRmMzktOGNkYS00MjdjMzAyZWU0MmQubXA0Iiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc4MjM0NjE5MywiZXhwIjoxODEzODgyMTkzfQ.wJPtT4EZRzcJO5Uewkb2Hm_61AsTUw2P11PYph3TbNA" type="video/mp4" />
          Tu navegador no soporta la reproducción de video.
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-radial-glow opacity-60" />
        
        {/* Absolute glowing overlays */}
        <div className="relative z-10 text-center max-w-2xl px-4 space-y-4">
          <div className="inline-flex items-center gap-2 bg-secondary/80 text-white font-mono text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-red-500 shadow-[0_0_15px_rgba(255,30,39,0.5)]">
            <span className="w-2 h-2 bg-white rounded-full animate-ping" />
            LIVE CINEMATIC STREAMING
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tighter text-white uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            BIENVENIDO A <span className="text-secondary">GAMEX</span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-300 font-sans tracking-wide max-w-lg mx-auto drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-relaxed">
            Explora las últimas novedades de videojuegos en 3D, descarga mods épicos, participa en sorteos dominicales y potencia tu setup gaming.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button 
              onClick={() => onNavigate('Productos')}
              className="bg-secondary hover:bg-red-700 text-white font-heading font-black text-xs uppercase tracking-widest px-6 py-3 rounded-lg shadow-[0_0_20px_rgba(255,30,39,0.5)] transition transform hover:-translate-y-0.5 active:scale-95"
            >
              EXPLORAR JUEGOS
            </button>
            <button 
              onClick={() => onNavigate('Soporte')}
              className="bg-black/60 hover:bg-zinc-900 text-white font-heading font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-lg border border-zinc-700 transition transform hover:-translate-y-0.5 active:scale-95"
            >
              SOPORTE TÉCNICO
            </button>
          </div>
        </div>
      </section>

      {/* 1. COMPOSITE HERO SLIDER SYSTEM (MATCHING THE GAMEX IMAGE EXACTLY!) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Slider Column (Featured Game Art & Promos) */}
        <div className="lg:col-span-8 relative rounded-xl overflow-hidden border border-zinc-800 bg-black min-h-[380px] group">
          
          {/* Main Slide Image */}
          <div className="absolute inset-0">
            <img 
              src={featuredGames[carouselIdx].image} 
              alt={featuredGames[carouselIdx].title}
              className="w-full h-full object-cover opacity-60 transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-secondary text-white p-2 rounded-lg border border-zinc-800 transition active:scale-90"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-secondary text-white p-2 rounded-lg border border-zinc-800 transition active:scale-90"
          >
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Bottom Overlay containing Title, Info & red "BUY NOW" style action */}
          <div className="absolute bottom-6 left-6 right-6 space-y-4">
            
            {/* COMPRAR AHORA / BUY NOW Red Button */}
            <button 
              onClick={() => onSelectGame(featuredGames[carouselIdx].id)}
              className="bg-secondary hover:bg-red-700 text-white font-heading font-black text-xs uppercase tracking-widest px-6 py-2.5 rounded-md shadow-[0_0_15px_rgba(255,30,39,0.4)] transition transform hover:-translate-y-0.5 active:scale-95"
            >
              COMPRAR AHORA
            </button>

            {/* Game Info Title */}
            <div className="space-y-1">
              <h1 className="font-heading font-black text-xl sm:text-2xl lg:text-3xl tracking-tight text-white uppercase">
                DISPONIBLE AHORA: {featuredGames[carouselIdx].title}
              </h1>
              <p className="font-mono text-[10px] text-zinc-400 tracking-wider">
                {featuredGames[carouselIdx].platforms.join(' • ').toUpperCase()}
              </p>
            </div>
          </div>

          {/* Top category label */}
          <div className="absolute top-4 left-4 bg-black/70 border border-zinc-800 px-3 py-1 rounded text-[10px] font-mono text-secondary font-bold uppercase tracking-widest">
            {featuredGames[carouselIdx].genre} ★ {featuredGames[carouselIdx].rating}
          </div>
        </div>

        {/* Right Slider Column (Giveaways / Sorteos Block - Matches GAMEX Giveaways pane) */}
        <div className="lg:col-span-4 relative rounded-xl overflow-hidden border border-zinc-800 bg-[#121217] flex flex-col justify-between p-6">
          <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
          
          <div className="space-y-4 relative z-10">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <span className="font-heading font-black text-xs uppercase tracking-widest text-secondary flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-secondary animate-pulse" /> SORTEOS GAMEX
              </span>
              <span className="text-[10px] font-mono bg-zinc-800 px-2 py-0.5 rounded text-zinc-300">ACTIVO</span>
            </div>

            {/* Graphic thumbnail */}
            <div className="relative rounded-lg overflow-hidden h-36 border border-zinc-800">
              <img 
                src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=400" 
                alt="Sorteos de juegos" 
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121217] to-transparent" />
            </div>

            {/* Details */}
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
                DROP DE LLAVES DE ACCESO
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Consigue códigos promocionales para CyberNexus, AetherBlade, Zork, Arcanum y expansiones épicas.
              </p>
            </div>
          </div>

          {/* Action button */}
          <button 
            onClick={() => onNavigate('Comunidad')}
            className="w-full bg-zinc-800 hover:bg-secondary text-white font-heading font-bold text-xs uppercase tracking-widest py-2.5 rounded transition relative z-10 border border-zinc-700 hover:border-secondary"
          >
            PARTICIPAR EN SORTEOS
          </button>
        </div>
      </section>

      {/* 2. CRIMSON PODCAST BANNER (MATCHING THE IMAGED RED BANNER DIRECTLY!) */}
      <section className="bg-secondary text-white rounded-xl overflow-hidden shadow-lg p-5 flex flex-col md:flex-row items-center justify-between gap-4 border border-red-700">
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="bg-white/20 p-3 rounded-full animate-bounce shrink-0">
            <Mic className="w-5 h-5 text-white" />
          </div>
          <div className="space-y-0.5">
            <h2 className="font-heading font-black text-sm sm:text-base uppercase tracking-widest text-white flex items-center justify-center md:justify-start gap-2">
              <span className="w-2.5 h-2.5 bg-white rounded-full animate-ping shrink-0" />
              ESCUCHA NUESTRO PODCAST OFICIAL
            </h2>
            <p className="text-xs text-red-100 font-sans font-light">
              Debatimos lanzamientos, especificaciones, hardware cuántico y parches de la semana en vivo.
            </p>
          </div>
        </div>

        {/* Audio mock controls matching the images buttons exactly! */}
        <div className="flex items-center gap-4 bg-black/20 px-5 py-2.5 rounded-lg border border-white/10">
          <button 
            onClick={() => {
              setIsPlayingPodcast(!isPlayingPodcast);
              if (!isPlayingPodcast) {
                alert("📻 Iniciando streaming de podcast 'GamesKnd-Radio'... ¡Señal sintonizada!");
              }
            }}
            className={`p-2 rounded-full transition ${isPlayingPodcast ? 'bg-white text-secondary' : 'hover:bg-white/20 text-white'}`}
            title="Reproducir"
          >
            <Play className="w-4 h-4" />
          </button>
          
          <button 
            onClick={() => {
              if (isPlayingPodcast) {
                setIsPlayingPodcast(false);
                alert("⏹️ Podcast detenido.");
              }
            }}
            className="p-2 hover:bg-white/20 text-white rounded-full transition"
            title="Detener"
          >
            <Square className="w-4 h-4 fill-white" />
          </button>

          <span className="text-[10px] font-mono tracking-widest text-red-200 border-l border-white/20 pl-4">
            {isPlayingPodcast ? 'LIVE_STREAMING' : 'OFFLINE'}
          </span>
        </div>
      </section>

      {/* 3. LATEST GAMES GRID (MATCHING THE IMAGED CARDS GRID) */}
      <section className="space-y-6">
        <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
          <h2 className="font-heading text-lg sm:text-xl font-black text-white uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-6 bg-secondary inline-block rounded" />
            ÚLTIMOS JUEGOS LANZADOS
          </h2>
          <button 
            onClick={() => onNavigate('Productos')}
            className="text-xs text-secondary hover:text-white font-bold uppercase tracking-wider transition"
          >
            VER TODOS JUEGOS →
          </button>
        </div>

        {/* Grid layout of exact dark styled cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {GAMES.slice(0, 6).map((game) => (
            <div 
              key={game.id}
              onClick={() => onSelectGame(game.id)}
              className="bg-[#111116] border border-zinc-800 hover:border-secondary rounded-lg overflow-hidden cursor-pointer flex flex-col justify-between group transition transform hover:-translate-y-1"
            >
              {/* Card visual cover */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img 
                  src={game.image} 
                  alt={game.title}
                  className="w-full h-full object-cover transition duration-300 group-hover:scale-105 pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                
                {game.discount && (
                  <span className="absolute top-2 left-2 bg-secondary text-white font-mono text-[9px] font-black px-1.5 py-0.5 rounded">
                    -{game.discount}%
                  </span>
                )}
              </div>

              {/* Game details */}
              <div className="p-3 space-y-2 flex-1 flex flex-col justify-between bg-black/40">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block">
                    {game.genre}
                  </span>
                  <h4 className="font-heading font-black text-xs text-white uppercase tracking-wider line-clamp-1 group-hover:text-secondary transition">
                    {game.title}
                  </h4>
                </div>

                {/* Price and bonus Points in bright red - matching the image exactly! */}
                <div className="pt-2 border-t border-zinc-800/80 text-[10px] font-mono flex flex-col space-y-0.5">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">PRECIO:</span>
                    <span className="text-white font-bold">${game.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">PUNTOS:</span>
                    <span className="text-secondary font-bold font-mono">+{Math.floor(game.price * 25)} PTS</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ARTICLES & NEWS TWO-COLUMN LAYOUT (MATCHING THE IMAGED FOOTER CONTENT DIRECTLY!) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-zinc-800">
        
        {/* Left column: Articles (Col-span-8) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="border-b border-zinc-800 pb-3">
            <h3 className="font-heading text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-5 bg-secondary inline-block rounded" />
              ARTÍCULOS RECIENTES
            </h3>
          </div>

          <div className="space-y-6">
            {articles.map((art) => (
              <div 
                key={art.id} 
                className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#111116] border border-zinc-800 p-4 rounded-lg group hover:border-zinc-700 transition"
              >
                {/* Article Image */}
                <div className="sm:col-span-4 rounded-lg overflow-hidden h-32 border border-zinc-800">
                  <img 
                    src={art.image} 
                    alt={art.title}
                    className="w-full h-full object-cover transition group-hover:scale-105 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Article Details */}
                <div className="sm:col-span-8 space-y-2 text-left">
                  <div className="flex items-center gap-3 text-[10px] font-mono text-zinc-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {art.date}
                    </span>
                    <span>•</span>
                    <span>POR {art.author.toUpperCase()}</span>
                  </div>

                  <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wide group-hover:text-secondary transition line-clamp-1">
                    {art.title}
                  </h4>

                  <p className="text-xs text-zinc-400 font-sans font-light leading-relaxed line-clamp-2">
                    {art.excerpt}
                  </p>

                  <button 
                    onClick={() => onNavigate('Blog')}
                    className="text-[10px] font-heading font-black text-secondary hover:text-white uppercase tracking-widest flex items-center gap-1 transition pt-1"
                  >
                    LEER MÁS →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: News & Updates widgets (Col-span-4) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="border-b border-zinc-800 pb-3">
            <h3 className="font-heading text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-5 bg-secondary inline-block rounded" />
              NOTICIAS & NOVEDADES
            </h3>
          </div>

          <div className="space-y-4">
            {newsItems.map((news, idx) => (
              <div 
                key={idx} 
                className="flex items-start gap-4 bg-[#111116] border border-zinc-800 p-4 rounded-lg hover:border-zinc-700 transition"
              >
                {/* Date crimson box matching news blocks in the image */}
                <div className="bg-secondary text-white flex flex-col items-center justify-center shrink-0 w-12 h-14 rounded-md border border-red-700 font-heading">
                  <span className="text-sm font-black tracking-tighter">{news.day}</span>
                  <span className="text-[9px] font-bold tracking-wider">{news.month}</span>
                </div>

                {/* News Details */}
                <div className="space-y-1 text-left">
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${news.isLive ? 'bg-green-900/50 text-green-400 border border-green-800' : 'bg-zinc-800 text-zinc-300'}`}>
                      {news.badge}
                    </span>
                    {news.isLive && (
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                    )}
                  </div>
                  <p className="text-xs text-zinc-300 font-sans leading-relaxed">
                    {news.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* 5. TOP CATEGORIES SLIDESHOW */}
      <section className="space-y-6">
        <div className="border-b border-zinc-800 pb-3">
          <h2 className="font-heading text-lg sm:text-xl font-black text-white uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-6 bg-secondary inline-block rounded" />
            CATEGORÍAS DE JUEGO
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {CATEGORIES.slice(0, 8).map((cat) => (
            <div
              key={cat.slug}
              onClick={() => onNavigate('Productos')}
              className="bg-[#111116] border border-zinc-800 hover:border-secondary p-4 rounded-lg cursor-pointer flex flex-col items-center justify-center text-center hover:-translate-y-1 transition duration-300"
            >
              <h4 className="font-heading font-black text-[10px] uppercase tracking-wider text-white">
                {cat.name}
              </h4>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
