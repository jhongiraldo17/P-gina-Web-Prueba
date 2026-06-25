import { useState } from 'react';
import { ShoppingCart, Compass, HelpCircle, Flame, Gamepad, Newspaper, Users, Trophy, MessageSquare, PhoneCall, Sparkles, FolderHeart } from 'lucide-react';
import MinecraftCursor from './components/MinecraftCursor';
import MusicPlayer from './components/MusicPlayer';
import G3DBot from './components/G3DBot';
import Cart from './components/Cart';
import RecommendationAssistant from './components/RecommendationAssistant';
import ImageGenerator from './components/ImageGenerator';

// Pages
import Home from './components/Pages/Home';
import Products from './components/Pages/Products';
import ProductDetail from './components/Pages/ProductDetail';
import Reviews from './components/Pages/Reviews';
import Tournaments from './components/Pages/Tournaments';
import Community from './components/Pages/Community';
import Blog from './components/Pages/Blog';
import Contact from './components/Pages/Contact';

// Types and data
import { CartItem, Game } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<string>('Inicio');
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  
  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Toggle flags for AI side suites
  const [showAiRecommender, setShowAiRecommender] = useState(false);
  const [showAiArtStudio, setShowAiArtStudio] = useState(false);

  const handleNavigate = (page: string) => {
    setActivePage(page);
    setSelectedGameId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGame = (gameId: string) => {
    setSelectedGameId(gameId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (game: Game, platform: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.game.id === game.id && item.platform === platform);
      if (existing) {
        return prev.map((item) =>
          item.game.id === game.id && item.platform === platform
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { game, platform, quantity: 1 }];
    });
    alert(`🛒 ¡Agregado al Carro! "${game.title}" para [${platform}] ha sido cargado.`);
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background-cyber bg-grid text-text-cyber selection:bg-secondary select-none font-sans pb-16 relative overflow-x-hidden">
      <MinecraftCursor />

      {/* Floating immersive side character decorations (matching the GAMEX design exactly!) */}
      <div className="hidden xl:block absolute left-4 top-24 w-[280px] pointer-events-none opacity-40 select-none z-0">
        <img 
          src="/src/assets/images/left_character_banner_1782345988310.jpg" 
          alt="GAMEX Left Soldier Art"
          className="w-full object-contain mix-blend-screen select-none rounded-2xl border border-zinc-950/20 shadow-2xl"
        />
      </div>
      <div className="hidden xl:block absolute right-4 top-24 w-[280px] pointer-events-none opacity-40 select-none z-0">
        <img 
          src="/src/assets/images/right_character_banner_1782346000677.jpg" 
          alt="GAMEX Right Wizard Art"
          className="w-full object-contain mix-blend-screen select-none rounded-2xl border border-zinc-950/20 shadow-2xl"
        />
      </div>

      {/* 1. HEADER NAV BAR */}
      <header className="sticky top-0 z-30 bg-surface-cyber/80 backdrop-blur-md border-b border-primary/20 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavigate('Inicio')}>
            <span className="font-heading font-black text-xl sm:text-2xl tracking-tighter text-white flex items-center gap-1.5">
              <Gamepad className="w-6 h-6 text-secondary animate-pulse" />
              <span className="text-secondary tracking-widest font-black uppercase">GAMEX</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex gap-6">
            {[
              { label: 'Inicio', icon: Compass },
              { label: 'Productos', icon: Gamepad },
              { label: 'Reseñas', icon: MessageSquare },
              { label: 'Torneos', icon: Trophy },
              { label: 'Comunidad', icon: Users },
              { label: 'Blog', icon: Newspaper },
              { label: 'Contacto', icon: PhoneCall },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavigate(item.label)}
                className={`flex items-center gap-1.5 px-1 py-3 text-xs font-heading font-bold uppercase tracking-widest transition relative ${
                  activePage === item.label && !selectedGameId
                    ? 'text-secondary border-b-2 border-secondary'
                    : 'text-text-secondary-cyber hover:text-white'
                }`}
              >
                <item.icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Cart Icon & Mobile menu indicators */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="bg-surface-cyber hover:bg-surface-cyber/80 border border-primary/25 rounded-xl p-2.5 relative flex items-center gap-1.5 hover:border-secondary transition"
              title="Ver Carrito de compra"
            >
              <ShoppingCart className="w-4 h-4 text-white" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-secondary text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-full border border-surface-cyber animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 2. DYNAMICAL INNER CONTENT BODY */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8 select-none relative z-10">
        
        {/* COLLAPSIBLE SIDE AI MODULE SUITES PANEL */}
        <section className="flex flex-wrap gap-3 pb-4 border-b border-primary/10">
          <button
            onClick={() => {
              setShowAiRecommender(v => !v);
              setShowAiArtStudio(false);
            }}
            className={`px-4 py-2.5 rounded-xl text-[11px] font-buttons uppercase font-bold tracking-wider transition flex items-center gap-2 ${
              showAiRecommender 
                ? 'bg-secondary border-secondary text-white shadow-lg' 
                : 'bg-surface-cyber border border-primary/20 text-text-secondary-cyber hover:text-white hover:border-secondary'
            }`}
          >
            <Sparkles className="w-4 h-4 text-warning-cyber" />
            {showAiRecommender ? 'Ocultar Asistente IA' : 'Descubre juegos por IA (Gemini)'}
          </button>

          <button
            onClick={() => {
              setShowAiArtStudio(v => !v);
              setShowAiRecommender(false);
            }}
            className={`px-4 py-2.5 rounded-xl text-[11px] font-buttons uppercase font-bold tracking-wider transition flex items-center gap-2 ${
              showAiArtStudio 
                ? 'bg-primary border-primary text-white shadow-lg' 
                : 'bg-surface-cyber border border-primary/20 text-text-secondary-cyber hover:text-pink-500 hover:border-primary'
            }`}
          >
            <FolderHeart className="w-4 h-4 text-secondary animate-pulse" />
            {showAiArtStudio ? 'Ocultar Visual Studio' : 'Generar fondos de pantalla con IA'}
          </button>
        </section>

        {/* AI Suite displays dynamically */}
        {showAiRecommender && (
          <RecommendationAssistant onSelectGame={handleSelectGame} />
        )}

        {showAiArtStudio && (
          <ImageGenerator />
        )}

        {/* Route switcher */}
        <div className="relative">
          {selectedGameId ? (
            <ProductDetail
              gameId={selectedGameId}
              onBack={() => {
                setSelectedGameId(null);
                setActivePage('Productos');
              }}
              onSelectGame={handleSelectGame}
              onAddToCart={handleAddToCart}
            />
          ) : (
            <>
              {activePage === 'Inicio' && (
                <Home onNavigate={handleNavigate} onSelectGame={handleSelectGame} />
              )}
              {activePage === 'Productos' && (
                <Products onSelectGame={handleSelectGame} onAddToCart={handleAddToCart} />
              )}
              {activePage === 'Reseñas' && (
                <Reviews />
              )}
              {activePage === 'Torneos' && (
                <Tournaments />
              )}
              {activePage === 'Comunidad' && (
                <Community />
              )}
              {activePage === 'Blog' && (
                <Blog />
              )}
              {activePage === 'Contacto' && (
                <Contact />
              )}
            </>
          )}
        </div>
      </main>

      {/* 3. FLOAT SYSTEM AND MUSIC PLATFORMS */}
      <MusicPlayer />
      <G3DBot />

      {/* 4. CART SIDE DRAWER */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* 5. FOOTER FRAME */}
      <footer className="mt-20 border-t border-primary/10 select-none bg-surface-cyber/30 py-8 text-center text-xs text-text-secondary-cyber font-sans">
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <strong className="font-heading font-extrabold text-xs uppercase tracking-widest text-white">
            Games3D-Knd — Explora nuevas dimensiones del gaming
          </strong>
          <p className="font-light">
            Plataforma futurista para venta de videojuegos, accesorios gamer y experiencias digitales de última generación.
          </p>
          <div className="pt-2 flex justify-center gap-4 text-[10px] font-mono uppercase tracking-wider">
            <span className="text-secondary/80">Discord: GamesKnd_Net</span>
            <span className="text-secondary/80">X: @Games3D_Knd</span>
            <span className="text-secondary/80">YouTube: Games3D-Knd</span>
          </div>
          <p className="text-[10px] font-mono text-text-secondary-cyber/50 mt-4">
            Games3D-Knd © 2026. Todos los derechos reservados. Diseñado por y para Pilotos Retinales.
          </p>
        </div>
      </footer>
    </div>
  );
}
