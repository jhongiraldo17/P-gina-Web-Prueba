import React, { useState } from 'react';
import { Star, MessageSquare, ThumbsUp, Filter, CheckCircle, Award } from 'lucide-react';
import { REVIEWS } from '../../data';
import { Review } from '../../types';

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [filterVerified, setFilterVerified] = useState(false);
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);

  // Custom User Review input form state
  const [newName, setNewName] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newPlatform, setNewPlatform] = useState('PC');

  const filteredReviews = reviewsList.filter((rev) => {
    if (filterVerified && !rev.verified) return false;
    if (ratingFilter && rev.rating !== ratingFilter) return false;
    return true;
  });

  const averageRating = (reviewsList.reduce((sum, r) => sum + r.rating, 0) / reviewsList.length).toFixed(1);
  const recommendationPercent = Math.round(
    (reviewsList.filter((r) => r.rating >= 4).length / reviewsList.length) * 100
  );

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) return;

    const added: Review = {
      id: `rev-${Date.now()}`,
      author: newName,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&h=100&w=100',
      rating: newRating,
      comment: newComment,
      verified: true, // Auto-verified for logged client
      date: new Date().toISOString().split('T')[0],
      likes: 0,
      platform: newPlatform,
    };

    setReviewsList((prev) => [added, ...prev]);
    setNewName('');
    setNewComment('');
    alert('✨ ¡Tu reseña cuántica ha sido subida con éxito! Tu opinión forja el valor de nuestra comunidad.');
  };

  const handleLikeReview = (id: string) => {
    setReviewsList(prev => prev.map(r => r.id === id ? { ...r, likes: r.likes + 1 } : r));
  };

  return (
    <div className="space-y-10 animate-pageFade font-sans select-none" id="reviews-view">
      {/* Title */}
      <div>
        <h2 className="font-heading text-lg sm:text-2xl font-extrabold text-white uppercase tracking-tight">
          Opiniones de la Comunidad
        </h2>
        <p className="font-mono text-xs text-text-secondary-cyber mt-0.5">La retroalimentación táctica e imparcial de tripulaciones activas</p>
      </div>

      {/* RATING SPECS STATISTICS SUMMARY */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        <div className="md:col-span-4 glass-panel p-6 rounded-2xl border-primary/20 bg-surface-cyber/40 flex flex-col justify-center items-center text-center">
          <span className="text-[10px] font-mono text-text-secondary-cyber uppercase tracking-widest block mb-1">Calificación Promedio</span>
          <strong className="text-secondary font-heading text-4xl sm:text-5xl font-extrabold flex items-center gap-1.5 justify-center leading-none">
            {averageRating} <Star className="w-8 h-8 fill-secondary shrink-0 text-secondary" />
          </strong>
          <span className="text-[10px] font-mono text-text-secondary-cyber/80 mt-1 block">Rendimiento Cuántico Estable</span>
        </div>

        <div className="md:col-span-4 glass-panel p-6 rounded-2xl border-primary/20 bg-surface-cyber/40 flex flex-col justify-center items-center text-center">
          <span className="text-[10px] font-mono text-text-secondary-cyber uppercase tracking-widest block mb-1">Recomendación Directa</span>
          <strong className="text-success-cyber font-heading text-4xl sm:text-5xl font-extrabold leading-none">
            {recommendationPercent}%
          </strong>
          <span className="text-[10px] font-mono text-text-secondary-cyber/80 mt-1 block">Pilotos aconsejan el catálogo</span>
        </div>

        <div className="md:col-span-4 glass-panel p-6 rounded-2xl border-primary/20 bg-surface-cyber/40 flex flex-col justify-center items-center text-center">
          <span className="text-[10px] font-mono text-text-secondary-cyber uppercase tracking-widest block mb-1">Compras Verificadas</span>
          <strong className="text-white font-heading text-4xl sm:text-5xl font-extrabold leading-none">
            {reviewsList.filter(r => r.verified).length}
          </strong>
          <span className="text-[10px] font-mono text-success-cyber mt-1 block flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5" /> Enlaces de Cripto-Llaves Seguros
          </span>
        </div>
      </section>

      {/* MAIN VIEWGRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Submit Review Form */}
        <aside className="lg:col-span-4 glass-panel p-5 rounded-2xl border border-primary/20 space-y-4">
          <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-pink-500 border-b border-primary/10 pb-2">
            Escribir Reseña
          </h3>

          <form onSubmit={handleSubmitReview} className="space-y-4 text-xs font-sans">
            <div className="space-y-1">
              <label className="block text-text-secondary-cyber font-mono text-[10px] uppercase">Tu Chapa / Apodo Gamer</label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Ej. RootRunner_X"
                className="w-full bg-background-cyber/80 border border-primary/30 text-white p-2.5 rounded-xl focus:outline-none focus:border-secondary font-light"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-text-secondary-cyber font-mono text-[10px] uppercase">Calificación</label>
                <select
                  value={newRating}
                  onChange={(e) => setNewRating(parseInt(e.target.value))}
                  className="w-full bg-background-cyber/80 border border-primary/30 text-white p-2.5 rounded-xl focus:outline-none focus:border-secondary"
                >
                  <option value={5}>★ 5 Estrellas</option>
                  <option value={4}>★ 4 Estrellas</option>
                  <option value={3}>★ 3 Estrellas</option>
                  <option value={2}>★ 2 Estrellas</option>
                  <option value={1}>★ 1 Estrella</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-text-secondary-cyber font-mono text-[10px] uppercase">Plataforma</label>
                <select
                  value={newPlatform}
                  onChange={(e) => setNewPlatform(e.target.value)}
                  className="w-full bg-background-cyber/80 border border-primary/30 text-white p-2.5 rounded-xl focus:outline-none focus:border-secondary"
                >
                  <option value="PC">Giga-PC</option>
                  <option value="PS5">PlayStation 5</option>
                  <option value="XBOX">Xbox Series X</option>
                  <option value="Hologrid">Hologrid VR</option>
                  <option value="Switch">Switch</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-text-secondary-cyber font-mono text-[10px] uppercase">Tu Opinión Táctica</label>
              <textarea
                required
                rows={3}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Danos tu detallada reseña cyberpunk..."
                className="w-full bg-background-cyber/80 border border-primary/30 text-white p-2.5 rounded-xl focus:outline-none focus:border-secondary font-light resize-none leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-secondary text-white font-buttons uppercase font-bold tracking-wider py-3 rounded-xl transition border-none"
            >
              Publicar Opinión
            </button>
          </form>
        </aside>

        {/* Existing reviews with filters */}
        <div className="lg:col-span-8 space-y-4 w-full">
          {/* Filter row */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-cyber/40 px-4 py-2.5 rounded-xl border border-primary/10">
            <span className="text-[10px] font-mono text-text-secondary-cyber uppercase tracking-wider flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-secondary" /> Filtros Rápidos
            </span>
            <div className="flex flex-wrap gap-2.5 text-xs">
              <button
                onClick={() => setFilterVerified(v => !v)}
                className={`px-3 py-1 rounded-lg border font-mono text-[10px] tracking-tight transition ${
                  filterVerified
                    ? 'bg-secondary text-white border-secondary'
                    : 'bg-[#150B38]/60 text-text-secondary-cyber border-primary/15 hover:border-primary/40'
                }`}
              >
                Sólo Verificados
              </button>

              <button
                onClick={() => setRatingFilter(null)}
                className={`px-3 py-1 rounded-lg border font-mono text-[10px] transition ${
                  ratingFilter === null
                    ? 'bg-primary text-white border-primary'
                    : 'bg-[#150B38]/60 text-text-secondary-cyber border-primary/15'
                }`}
              >
                Todos
              </button>
              {[5, 4, 3].map((num) => (
                <button
                  key={num}
                  onClick={() => setRatingFilter(num)}
                  className={`px-3 py-1 rounded-lg border font-mono text-[10px] transition ${
                    ratingFilter === num
                      ? 'bg-primary text-white border-primary'
                      : 'bg-[#150B38]/60 text-text-secondary-cyber border-primary/15'
                  }`}
                >
                  ★ {num}
                </button>
              ))}
            </div>
          </div>

          {/* List reviews */}
          {filteredReviews.length === 0 ? (
            <div className="glass-panel p-10 text-center rounded-2xl border border-primary/10">
              <p className="text-xs font-mono text-text-secondary-cyber">No se encontraron reseñas con los filtros indicados.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="glass-panel p-5 rounded-2xl border border-primary/10 flex items-start gap-4"
                >
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-10 h-10 rounded-xl object-cover border border-primary/20 shrink-0 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-2">
                        <h4 className="font-heading font-extrabold text-xs text-white uppercase">{rev.author}</h4>
                        {rev.verified && (
                          <span className="text-[9px] font-mono text-success-cyber bg-success-cyber/10 rounded border border-success-cyber/25 px-1 font-bold flex items-center gap-0.5" title="Compra Real Certificada">
                            <CheckCircle className="w-2.5 h-2.5" /> Verificado
                          </span>
                        )}
                        <span className="bg-primary/25 border border-primary/20 rounded px-1.5 text-[9px] font-mono uppercase text-secondary">
                          {rev.platform}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-text-secondary-cyber/70">{rev.date}</span>
                    </div>

                    <div className="flex text-pink-500">
                      {Array.from({ length: rev.rating }).map((_, ridx) => (
                        <Star key={ridx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>

                    <p className="text-[11px] sm:text-xs text-text-secondary-cyber/95 leading-relaxed font-light">
                      {rev.comment}
                    </p>

                    <div className="pt-2 flex justify-between items-center border-t border-primary/5">
                      <button
                        onClick={() => handleLikeReview(rev.id)}
                        className="text-[10px] font-mono text-text-secondary-cyber/80 hover:text-secondary transition flex items-center gap-1.5 bg-background-cyber/40 px-2.5 py-1 rounded-lg border border-primary/10"
                      >
                        <ThumbsUp className="w-3 h-3 text-secondary" /> Likes • {rev.likes}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
