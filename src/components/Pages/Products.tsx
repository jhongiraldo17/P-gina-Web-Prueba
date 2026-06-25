import { useState } from 'react';
import { Search, SlidersHorizontal, Heart, Eye, ShoppingCart, Star, Check, Sparkles } from 'lucide-react';
import { GAMES } from '../../data';
import { Game } from '../../types';

interface ProductsProps {
  onSelectGame: (gameId: string) => void;
  onAddToCart: (game: Game, platform: string) => void;
}

export default function Products({ onSelectGame, onAddToCart }: ProductsProps) {
  const [search, setSearch] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const [platformFilter, setPlatformFilter] = useState('');
  const [priceRange, setPriceRange] = useState(60);
  const [sortBy, setSortBy] = useState('popularidad');

  // Favorites/Wishlist state tracker
  const [wishlist, setWishlist] = useState<string[]>([]);
  
  // Quick View Overlay modal state tracker
  const [quickViewGame, setQuickViewGame] = useState<Game | null>(null);
  const [selectedQuickPlatform, setSelectedQuickPlatform] = useState('');

  const toggleWishlist = (gameId: string) => {
    if (wishlist.includes(gameId)) {
      setWishlist((prev) => prev.filter((id) => id !== gameId));
    } else {
      setWishlist((prev) => [...prev, gameId]);
    }
  };

  // Filter algorithmic logic
  const filteredGames = GAMES.filter((g) => {
    const matchesSearch =
      g.title.toLowerCase().includes(search.toLowerCase()) ||
      g.description.toLowerCase().includes(search.toLowerCase()) ||
      g.genre.toLowerCase().includes(search.toLowerCase());
    
    const matchesGenre = genreFilter ? g.genre === genreFilter : true;
    const matchesPlatform = platformFilter ? g.platforms.includes(platformFilter) : true;
    const matchesPrice = g.price <= priceRange;

    return matchesSearch && matchesGenre && matchesPlatform && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'popularidad') return b.reviewsCount - a.reviewsCount;
    if (sortBy === 'calificacion') return b.rating - a.rating;
    if (sortBy === 'precio-asc') return a.price - b.price;
    if (sortBy === 'precio-desc') return b.price - a.price;
    return 0;
  });

  const openQuickView = (game: Game) => {
    setQuickViewGame(game);
    setSelectedQuickPlatform(game.platforms[0]);
  };

  return (
    <div className="space-y-8 animate-pageFade select-none font-sans" id="catalog-view">
      {/* Title */}
      <div>
        <h2 className="font-heading text-lg sm:text-2xl font-extrabold text-white uppercase tracking-tight">
          Catálogo de Productos
        </h2>
        <p className="font-mono text-xs text-text-secondary-cyber mt-0.5">Frecuencias digitales, claves criptográficas y accesorios en un clic</p>
      </div>

      {/* Search Bar & Smart filters indicators */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between border-primary/20 bg-surface-cyber/30">
        <div className="relative w-full md:max-w-md">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por título, género o especificación..."
            className="w-full bg-background-cyber/75 border border-primary/30 text-white placeholder-text-secondary-cyber/50 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-secondary font-light"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-secondary-cyber/60" />
        </div>

        {/* Sorting selection and Platform Filters */}
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <select
            value={genreFilter}
            onChange={(e) => setGenreFilter(e.target.value)}
            className="bg-background-cyber border border-primary/20 text-white rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
          >
            <option value="">Todos los Géneros</option>
            <option value="RPG">RPG</option>
            <option value="Acción">Acción</option>
            <option value="Carreras">Carreras</option>
            <option value="Shooter">Shooter</option>
            <option value="Simulación">Simulación</option>
            <option value="Aventura">Aventura</option>
            <option value="Deportes">Deportes</option>
          </select>

          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="bg-background-cyber border border-primary/20 text-white rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
          >
            <option value="">Todas las Plataformas</option>
            <option value="PC">PC</option>
            <option value="PS5">PlayStation 5</option>
            <option value="XBOX Series X">Xbox Series X</option>
            <option value="Hologrid">Hologrid</option>
            <option value="Nintendo Switch">Nintendo Switch</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-background-cyber border border-primary/20 text-white rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
          >
            <option value="popularidad">Popularidad</option>
            <option value="calificacion">Calificación</option>
            <option value="precio-asc">Precio: de Menor a Mayor</option>
            <option value="precio-desc">Precio: de Mayor a Menor</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left filter side controls */}
        <aside className="glass-panel p-5 rounded-2xl h-fit border border-primary/20 space-y-6">
          <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white border-b border-primary/10 pb-2 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-secondary" /> Parámetros Avanzados
          </h3>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono text-text-secondary-cyber">
              <span>Límite de precio</span>
              <strong className="text-secondary">${priceRange} USD</strong>
            </div>
            <input
              type="range"
              min="10"
              max="60"
              step="5"
              value={priceRange}
              onChange={(e) => setPriceRange(parseInt(e.target.value))}
              className="w-full h-1 bg-background-cyber rounded-lg appearance-none cursor-pointer accent-secondary border-none"
            />
          </div>

          <div className="pt-4 border-t border-primary/10">
            <span className="text-xs font-mono text-text-secondary-cyber block mb-2 uppercase">Marcado Rápido</span>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-text-secondary-cyber hover:text-white">
                <input type="checkbox" className="rounded accent-secondary" onChange={(e) => setPriceRange(e.target.checked ? 30 : 60)} />
                <span>Solo ofertas económicas (&lt;$30)</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Right product Cards grid */}
        <div className="lg:col-span-3">
          {filteredGames.length === 0 ? (
            <div className="glass-panel p-12 text-center rounded-2xl flex flex-col items-center justify-center space-y-4">
              <SlidersHorizontal className="w-10 h-10 text-text-secondary-cyber/50" />
              <div>
                <h4 className="font-heading text-sm font-bold text-white uppercase tracking-wider">Sin coincidencias</h4>
                <p className="text-xs text-text-secondary-cyber/75 max-w-[280px] mt-1 line-clamp-2 leading-relaxed">
                  Prueba ensanchando los límites de precio o desactivando filtros específicos para reconectar el catálogo.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGames.map((game) => (
                <div
                  key={game.id}
                  className="glass-panel glass-panel-hover rounded-2xl border border-primary/15 overflow-hidden flex flex-col h-full relative group transition duration-300"
                >
                  {/* Photo area with wishlist and quick view */}
                  <div className="relative overflow-hidden max-h-[160px]">
                    <img
                      src={game.image}
                      alt={game.title}
                      className="w-full h-40 object-cover referrerPolicy='no-referrer' transform group-hover:scale-105 transition duration-500 pointer-events-none"
                      referrerPolicy="no-referrer"
                    />
                    
                    {game.discount && (
                      <span className="absolute top-2.5 left-2.5 bg-secondary text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded border border-white/20">
                        -{game.discount}% OFF
                      </span>
                    )}

                    {/* Quick actions triggers */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center gap-3">
                      <button
                        onClick={() => openQuickView(game)}
                        className="bg-background-cyber/90 text-white rounded-xl p-2 border border-primary/20 hover:border-secondary transition active:scale-90"
                        title="Vista Rápida"
                      >
                        <Eye className="w-4 h-4 text-text-cyber" />
                      </button>
                      <button
                        onClick={() => toggleWishlist(game.id)}
                        className={`rounded-xl p-2 border transition active:scale-90 ${
                          wishlist.includes(game.id)
                            ? 'bg-secondary text-white border-secondary'
                            : 'bg-background-cyber/90 text-white border-primary/20 hover:border-pink-500'
                        }`}
                        title="Favoritos"
                      >
                        <Heart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Pricing parameters content */}
                  <div className="p-4 flex flex-col flex-1 space-y-3">
                    <div className="flex justify-between items-center text-[10px] font-mono text-text-secondary-cyber/80">
                      <span>{game.genre}</span>
                      <div className="flex items-center gap-0.5 text-success-cyber font-bold">
                        <Star className="w-3 h-3 fill-success-cyber" /> {game.rating}
                      </div>
                    </div>

                    <h4
                      onClick={() => onSelectGame(game.id)}
                      className="font-heading font-extrabold text-xs uppercase tracking-wider text-white truncate cursor-pointer hover:text-secondary"
                    >
                      {game.title}
                    </h4>

                    <p className="text-[11px] text-text-secondary-cyber/80 line-clamp-2 leading-relaxed flex-1">
                      {game.description}
                    </p>

                    <div className="pt-3 border-t border-primary/10 flex justify-between items-center">
                      <div className="flex items-center gap-1.5">
                        {game.originalPrice && (
                          <span className="text-[10px] line-through font-mono text-text-secondary-cyber/50">${game.originalPrice}</span>
                        )}
                        <span className="font-mono text-xs font-bold text-success-cyber">${game.price}</span>
                      </div>
                      <button
                        onClick={() => onSelectGame(game.id)}
                        className="bg-primary/80 hover:bg-secondary text-white text-[9px] font-buttons uppercase font-bold py-1.5 px-3 rounded-lg transition"
                      >
                        Ficha Técnica
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* QUICK VIEW ("Ficha Rápida") DIALOG MODAL LAYOUT */}
      {quickViewGame && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setQuickViewGame(null)} />

          <div className="glass-panel w-full max-w-lg rounded-2xl flex flex-col overflow-hidden shadow-2xl animate-pageTransition border border-secondary/40 relative z-10 max-h-[90vh]">
            <div className="p-5 border-b border-primary/20 flex items-center justify-between">
              <h3 className="font-heading text-xs font-bold tracking-widest text-white uppercase flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-warning-cyber animate-pulse" /> Vista Rápida del Juego
              </h3>
              <button
                onClick={() => setQuickViewGame(null)}
                className="text-text-secondary-cyber hover:text-secondary p-1"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                <img
                  src={quickViewGame.image}
                  alt={quickViewGame.title}
                  className="sm:col-span-5 w-full h-32 sm:h-40 object-cover rounded-xl border border-primary/20 shrink-0 pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <div className="sm:col-span-7 space-y-2">
                  <span className="bg-primary/20 text-secondary border border-primary/30 text-[9px] font-mono px-2 py-0.5 rounded uppercase font-bold">
                    {quickViewGame.genre}
                  </span>
                  <h4 className="font-heading font-bold text-base text-white uppercase tracking-tight">
                    {quickViewGame.title}
                  </h4>
                  <p className="text-[11px] font-mono text-text-secondary-cyber">
                    Desarrollado por: {quickViewGame.developer}
                  </p>
                  <p className="text-[11px] text-text-secondary-cyber/85 leading-relaxed line-clamp-3">
                    {quickViewGame.description}
                  </p>
                </div>
              </div>

              {/* Selection items platforms */}
              <div className="bg-background-cyber/50 p-4 rounded-xl border border-primary/15 space-y-3">
                <span className="text-[10px] font-mono text-text-secondary-cyber block uppercase">Selecciona tu Plataforma Giga-Deck</span>
                <div className="flex flex-wrap gap-2">
                  {quickViewGame.platforms.map((plat) => (
                    <button
                      key={plat}
                      type="button"
                      onClick={() => setSelectedQuickPlatform(plat)}
                      className={`text-[10px] font-mono px-3 py-1.5 rounded-lg border transition ${
                        selectedQuickPlatform === plat
                          ? 'bg-secondary border-secondary text-white font-bold shadow'
                          : 'bg-surface-cyber border-primary/20 text-text-secondary-cyber/75 hover:bg-surface-cyber/70'
                      }`}
                    >
                      {plat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-surface-cyber border-t border-primary/25 flex justify-between items-center">
              <div>
                <span className="text-[9px] font-mono text-text-secondary-cyber uppercase block">Licencia Comercial</span>
                <span className="font-mono text-sm font-bold text-success-cyber">${quickViewGame.price} USD</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onAddToCart(quickViewGame, selectedQuickPlatform);
                    setQuickViewGame(null);
                  }}
                  className="bg-gradient-to-r from-primary to-secondary text-white text-[11px] font-buttons uppercase font-bold py-2.5 px-5 rounded-xl transition flex items-center gap-2 border-none"
                >
                  <ShoppingCart className="w-3.5 h-3.5" /> Agregar al Carro
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
