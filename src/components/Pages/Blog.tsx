import React, { useState } from 'react';
import { BookOpen, Calendar, Clock, Heart, Search, ArrowLeft } from 'lucide-react';
import { BLOG_POSTS } from '../../data';
import { BlogPost } from '../../types';

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [search, setSearch] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const handleLikePost = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPosts(prev => prev.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
  };

  return (
    <div className="space-y-10 animate-pageFade select-none font-sans" id="blog-view">
      {/* Title */}
      {!selectedPost && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-lg sm:text-2xl font-extrabold text-white uppercase tracking-tight">
              G3D-Knd Blog
            </h2>
            <p className="font-mono text-xs text-text-secondary-cyber mt-0.5">Noticias de tecnología, parches de videojuegos y reseñas de hardware</p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar artículos..."
              className="w-full bg-background-cyber/80 text-xs text-white border border-primary/25 rounded-xl pl-9 pr-3 py-2 focus:outline-none focus:border-secondary"
            />
            <Search className="absolute left-3 top-2 w-4 h-4 text-text-secondary-cyber/70" />
          </div>
        </div>
      )}

      {/* Main post grid list view */}
      {!selectedPost ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts
            .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()) || p.summary.toLowerCase().includes(search.toLowerCase()))
            .map((post) => (
              <div
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="glass-panel glass-panel-hover rounded-2xl border border-primary/10 overflow-hidden flex flex-col h-full cursor-pointer relative group transition"
              >
                <div className="relative overflow-hidden max-h-[150px]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-36 object-cover referrerPolicy='no-referrer' transform group-hover:scale-105 transition duration-500 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-2.5 right-2.5 bg-secondary text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded border border-white/20">
                    {post.tag}
                  </span>
                </div>

                <div className="p-4 flex flex-col flex-1 space-y-3">
                  <div className="flex items-center gap-3 text-[10px] font-mono text-text-secondary-cyber/80">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                  </div>

                  <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white line-clamp-1 group-hover:text-secondary">
                    {post.title}
                  </h4>

                  <p className="text-[11px] text-text-secondary-cyber/85 line-clamp-3 leading-relaxed flex-1 font-light">
                    {post.summary}
                  </p>

                  <div className="pt-3 border-t border-primary/5 flex justify-between items-center text-[10px] font-mono text-text-secondary-cyber">
                    <span>Por {post.author}</span>
                    <button
                      onClick={(e) => handleLikePost(post.id, e)}
                      className="hover:text-secondary flex items-center gap-1.5"
                      title="Me gusta"
                    >
                      <Heart className="w-3.5 h-3.5 text-secondary fill-secondary" /> {post.likes}
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      ) : (
        /* Expanded Article view modal */
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-primary/20 bg-surface-cyber/30 max-w-3xl mx-auto space-y-6 animate-pageTransition">
          <div>
            <button
              onClick={() => setSelectedPost(null)}
              className="bg-[#150B38]/60 text-xs font-mono hover:text-secondary border border-primary/15 hover:border-primary/30 px-3.5 py-1.5 rounded-xl transition flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" /> Volver al Indice
            </button>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-primary/15 max-h-[250px] sm:max-h-[300px]">
            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              className="w-full h-48 sm:h-64 object-cover pointer-events-none"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-text-secondary-cyber">
              <span className="bg-primary/20 text-secondary border border-primary/25 px-2.5 py-0.5 rounded font-bold uppercase text-[9px]">
                {selectedPost.tag}
              </span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {selectedPost.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {selectedPost.readTime}</span>
              <span className="ml-auto">Por: {selectedPost.author}</span>
            </div>

            <h3 className="font-heading font-extrabold text-lg sm:text-2xl text-white uppercase tracking-tight">
              {selectedPost.title}
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-text-cyber italic leading-relaxed bg-[#150B38]/60 p-4 rounded-xl border border-primary/10">
            &ldquo;{selectedPost.summary}&rdquo;
          </p>

          <div className="space-y-4 text-xs sm:text-sm text-text-secondary-cyber leading-relaxed font-sans font-light">
            <p>Es un hecho establecido que el paradigma que rodea a {selectedPost.title} está madurando rápidamente. Con la adopción sistemática de aceleradores retinales y consolas de proyección Hologrid, el valor neto del flujo estático de renderizados se ha triplicado en esta temporada.</p>
            <p>Otro parámetro vital reside en los parches de optimización de memoria intermedia de la CPU. De acuerdo con informes filtrados por tripulaciones activas, la sintonización local de hilos de texturas a 4K con el motor v4 aumenta exponencialmente la fidelidad estereoscópica, eliminando por completo cualquier parpadeo de imagen e induciendo un espectro sensorial inmersivo.</p>
          </div>

          {/* Social likes bottom block */}
          <div className="pt-4 border-t border-primary/10 flex justify-between items-center text-xs font-mono">
            <span>¿Te ayudó esta guía?</span>
            <button
              onClick={(e) => handleLikePost(selectedPost.id, e)}
              className="bg-secondary/15 hover:bg-secondary text-white border border-secondary/30 rounded-xl px-4 py-2 font-bold uppercase transition flex items-center gap-2"
            >
              <Heart className="w-4 h-4 text-secondary fill-secondary" /> Liked ({selectedPost.likes})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
