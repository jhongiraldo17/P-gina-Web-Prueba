import React, { useState } from 'react';
import { Users, MessageCircle, Heart, Send, Sparkles, Trophy, Cpu, LogIn, Award } from 'lucide-react';
import { FORUM_POSTS } from '../../data';
import { ForumPost } from '../../types';

export default function Community() {
  const [activeTab, setActiveTab] = useState<'foro' | 'chat' | 'equipos' | 'perfil'>('foro');
  
  // Forum active threads
  const [forumPosts, setForumPosts] = useState<ForumPost[]>(FORUM_POSTS);
  const [forumSearch, setForumSearch] = useState('');
  
  // Custom dialog replies states
  const [selectedThread, setSelectedThread] = useState<ForumPost | null>(null);
  const [threadReplyText, setThreadReplyText] = useState('');

  // Símulated Live Chat state list
  const [chatFeed, setChatFeed] = useState([
    { id: 1, user: 'NetRunner_Pink', text: '¿Quién se apunta hoy a unas arenas holográficas en Omega Strike?', time: '17:01' },
    { id: 2, user: 'Gamer_Titan', text: 'Sigo perfeccionando mis derrapes de antimateria en Tokyo Racer. ¡El motor táctico v4 vuela!', time: '17:03' },
    { id: 3, user: 'Cyborg_Samurai', text: 'RootInsurgents sigue liderando la cima con 4210 puntos, ¡están locos!', time: '17:05' },
  ]);
  const [chatInput, setChatInput] = useState('');

  // Mock Gamer Character profile attributes state
  const [gamerLevel, setGamerLevel] = useState(12);
  const [gamerBio, setGamerBio] = useState('Hackeando el ciberespacio por diversión, entusiasta de Synthetica y coleccionista de skins neon.');
  const [favoriteWeapon, setFavoriteWeapon] = useState('Espada Fractal');

  const handleLikeForum = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setForumPosts(prev => prev.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!threadReplyText.trim() || !selectedThread) return;

    // Simulate appending a reply count internally
    setForumPosts(prev => prev.map(p => p.id === selectedThread.id ? { ...p, replies: p.replies + 1 } : p));
    setThreadReplyText('');
    alert('💬 ¡Tu réplica se ha incrustado exitosamente en la base de datos del foro!');
    setSelectedThread(null);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMessage = {
      id: Date.now(),
      user: 'Tú (Piloto_Hacker)',
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatFeed(prev => [...prev, newMessage]);
    setChatInput('');

    // Simulated NPC response interval
    setTimeout(() => {
      const answers = [
        '👾 [NetRunner_Pink]: ¡Eso suena genial! Agrégame a la sala cuántica.',
        '🚀 [Cyborg_Samurai]: Sintonizando el mismo canal estratégico.',
        '⚡ [Gamer_Titan]: ¡Bzzzt! ¿Hablamos de la Copa de Julio?',
      ];
      const botMsg = {
        id: Date.now() + 1,
        user: answers[Math.floor(Math.random() * answers.length)].split(' ')[1].slice(1, -2),
        text: answers[Math.floor(Math.random() * answers.length)].split(']: ')[1],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatFeed(prev => [...prev, botMsg]);
    }, 1200);
  };

  return (
    <div className="space-y-8 animate-pageFade select-none font-sans" id="community-view">
      {/* Title */}
      <div>
        <h2 className="font-heading text-lg sm:text-2xl font-extrabold text-white uppercase tracking-tight">
          Comunidad Games3D-Knd
        </h2>
        <p className="font-mono text-xs text-text-secondary-cyber mt-0.5">Enlace social síncrono con escuadras operativas y células ciborgs</p>
      </div>

      {/* Navigation Sub-Tabs bar */}
      <div className="flex border-b border-primary/10 gap-2 select-none">
        {(['foro', 'chat', 'equipos', 'perfil'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              setSelectedThread(null);
            }}
            className={`px-4 py-2 text-xs font-buttons uppercase tracking-wider transition ${
              activeTab === tab
                ? 'border-b-2 border-secondary text-secondary font-bold'
                : 'text-text-secondary-cyber/75 hover:text-white'
            }`}
          >
            {tab === 'foro' ? 'Foro Gamer' : tab === 'chat' ? 'Chat Global' : tab === 'equipos' ? 'Equipos' : 'Mi Perfil'}
          </button>
        ))}
      </div>

      {/* SELECTED VIEWPORT INNER CONTAINER */}
      <div className="min-h-[400px]">
        
        {/* TAB 1: FORO GAMER */}
        {activeTab === 'foro' && !selectedThread && (
          <div className="space-y-5 animate-pageTransition">
            {/* Thread search */}
            <div className="flex justify-between items-center bg-surface-cyber/30 p-4 rounded-xl border border-primary/15">
              <input
                type="text"
                value={forumSearch}
                onChange={(e) => setForumSearch(e.target.value)}
                placeholder="Buscar hilos del foro o tácticas..."
                className="bg-background-cyber/80 text-xs border border-primary/25 rounded-lg px-3 py-2 text-white w-full sm:max-w-xs focus:outline-none"
              />
            </div>

            {/* List threads */}
            <div className="space-y-4">
              {forumPosts
                .filter(p => p.title.toLowerCase().includes(forumSearch.toLowerCase()))
                .map((post) => (
                  <div
                    key={post.id}
                    onClick={() => setSelectedThread(post)}
                    className="glass-panel p-5 rounded-2xl cursor-pointer hover:border-secondary border border-primary/10 flex items-start gap-4 transition duration-300"
                  >
                    <img
                      src={post.avatar}
                      alt={post.author}
                      className="w-10 h-10 rounded-xl object-cover shrink-0 pointer-events-none"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-mono text-text-secondary-cyber/85">
                        <div className="flex items-center gap-2">
                          <span className="font-heading font-bold text-white uppercase">{post.author}</span>
                          <span>• {post.date}</span>
                        </div>
                        <span className="bg-primary/20 text-secondary border border-primary/25 px-2 py-0.5 rounded font-bold uppercase">
                          {post.category}
                        </span>
                      </div>

                      <h4 className="font-heading font-extrabold text-xs sm:text-sm text-white uppercase tracking-tight hover:text-secondary">
                        {post.title}
                      </h4>

                      <p className="text-[11px] sm:text-xs text-text-secondary-cyber/80 line-clamp-2 leading-relaxed font-light">
                        {post.content}
                      </p>

                      <div className="pt-3 border-t border-primary/5 flex gap-4 text-[10px] font-mono text-text-secondary-cyber">
                        <button
                          onClick={(e) => handleLikeForum(post.id, e)}
                          className="hover:text-secondary flex items-center gap-1"
                          title="Me Gusta"
                        >
                          <Heart className="w-3.5 h-3.5 text-secondary fill-[#FF4FD8]" /> {post.likes} Likes
                        </button>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="w-3.5 h-3.5" /> {post.replies} Respuestas
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* FORO REPLY MODAL VIEWPORT */}
        {activeTab === 'foro' && selectedThread && (
          <div className="space-y-6 animate-pageTransition bg-surface-cyber/30 p-6 rounded-2xl border border-primary/20">
            <div>
              <button
                onClick={() => setSelectedThread(null)}
                className="text-text-secondary-cyber hover:text-secondary text-xs uppercase font-mono mb-4 block"
              >
                ← Volver al Foro General
              </button>

              <div className="flex gap-4 items-start border-b border-primary/10 pb-4">
                <img src={selectedThread.avatar} className="w-12 h-12 rounded-xl object-cover" />
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-secondary uppercase block">{selectedThread.category}</span>
                  <h3 className="font-heading font-bold text-sm text-white uppercase leading-normal">{selectedThread.title}</h3>
                  <span className="text-[10px] font-mono text-text-secondary-cyber/60 block">Por {selectedThread.author} • {selectedThread.date}</span>
                </div>
              </div>

              <p className="text-xs text-text-cyber/90 leading-relaxed mt-4 bg-background-cyber/45 p-4 rounded-xl border border-primary/10 font-light">
                {selectedThread.content}
              </p>
            </div>

            {/* Submit replies form */}
            <form onSubmit={handleSendReply} className="space-y-3 pt-4 border-t border-primary/10">
              <span className="text-[10px] font-mono text-secondary block uppercase">Componer Réplica al Foro</span>
              <textarea
                required
                rows={3}
                value={threadReplyText}
                onChange={(e) => setThreadReplyText(e.target.value)}
                placeholder="Escribe tu aporte encriptado..."
                className="w-full bg-background-cyber/80 text-xs text-white p-3 rounded-xl border border-primary/30 focus:outline-none focus:border-secondary font-light resize-none leading-relaxed"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-secondary text-white font-buttons text-[10px] uppercase font-bold py-2 px-5 rounded-xl transition border-none"
              >
                Enviar Respuesta
              </button>
            </form>
          </div>
        )}

        {/* TAB 2: CHAT GLOBAL */}
        {activeTab === 'chat' && (
          <div className="space-y-4 animate-pageTransition bg-surface-cyber/30 rounded-2xl border border-primary/20 p-5 flex flex-col h-[400px]">
            {/* Feed area */}
            <div className="flex-1 overflow-y-auto space-y-3.5 pr-2">
              <span className="text-[9px] font-mono text-success-cyber tracking-widest uppercase block border-b border-success-cyber/15 pb-1">
                📡 CONEXIÓN IRC ESTANTE • SALA_MULTIPLAYER_SECURE
              </span>

              {chatFeed.map((chat) => (
                <div key={chat.id} className="text-xs leading-relaxed flex items-start gap-2">
                  <span className="text-[10px] font-mono text-text-secondary-cyber/60">[{chat.time}]</span>
                  <span className="font-mono text-secondary font-bold font-heading uppercase text-[10px] shrink-0">
                    &lt;{chat.user}&gt;:
                  </span>
                  <span className="text-text-cyber/90 font-sans font-light">{chat.text}</span>
                </div>
              ))}
            </div>

            {/* Input form chat */}
            <form onSubmit={handleSendChat} className="flex gap-2 pt-4 border-t border-primary/10">
              <input
                type="text"
                required
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Escribe en el canal global..."
                className="flex-1 bg-background-cyber/85 border border-primary/20 text-white placeholder-text-secondary-cyber/50 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-secondary font-light"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-secondary text-white p-2.5 rounded-xl transition border-none"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* TAB 3: EQUIPOS e-SPORTS */}
        {activeTab === 'equipos' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pageTransition">
            {[
              { name: 'RootInsurgents', slogan: 'Pirateando la corona e-sports', logo: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=300', count: 5, status: 'Compitiendo' },
              { name: 'TokyoDrifters', slogan: 'Drifts supersónicos neon', logo: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=300', count: 4, status: 'Reclutando' },
              { name: 'NeonSamurais', slogan: 'Honor y plasma fractal', logo: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=300', count: 5, status: 'Establecido' },
            ].map((team, idx) => (
              <div key={idx} className="glass-panel p-5 rounded-2xl border border-primary/15 relative">
                <img src={team.logo} className="w-full h-24 object-cover rounded-xl border border-primary/10 mb-4" />
                <span className={`absolute top-3 right-3 text-[9px] font-mono px-2 py-0.5 rounded ${
                  team.status === 'Reclutando' ? 'bg-success-cyber/20 text-success-cyber border border-success-cyber/30' : 'bg-primary/25 text-pink-500'
                }`}>
                  {team.status}
                </span>

                <h4 className="font-heading font-extrabold text-sm text-white uppercase">{team.name}</h4>
                <p className="text-[11px] text-text-secondary-cyber/80 mt-1 block italic">{team.slogan}</p>
                
                <div className="pt-3 border-t border-primary/5 mt-3 flex justify-between items-center text-[10px] font-mono text-text-secondary-cyber">
                  <span>Filas: <strong>{team.count}/5</strong></span>
                  <button 
                    onClick={() => alert(`📩 Solicitud enviada a la junta del clan. ¡Tu perfil gamer será analizado por ${team.name}!`)} 
                    className="bg-surface-cyber hover:bg-secondary text-text-cyber transition px-2.5 py-1 rounded border border-primary/20 text-[9px] uppercase font-bold"
                  >
                    Unirse
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: MI PERFIL GAMER */}
        {activeTab === 'perfil' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start animate-pageTransition">
            {/* Left bio card stats */}
            <div className="md:col-span-5 glass-panel p-6 rounded-2xl border border-primary/25 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="w-20 h-20 rounded-2xl border-2 border-secondary overflow-hidden bg-background-cyber relative group">
                <img
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"
                  alt="Default user avatar"
                  className="w-full h-full object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              <h4 className="font-heading font-extrabold text-sm text-white uppercase mt-4">Piloto_Hacker_99</h4>
              <span className="text-[10px] font-mono text-success-cyber block mt-1 uppercase">Clase: Hacker_Insurgente</span>

              <div className="mt-5 w-full bg-background-cyber/50 p-4 rounded-xl border border-primary/10 space-y-3.5 text-xs">
                <div className="flex justify-between font-mono text-[10px] text-text-secondary-cyber">
                  <span>ESTADO DE ENLACE</span>
                  <strong className="text-secondary uppercase">ESTABLE (OK)</strong>
                </div>
                
                {/* Simulated Level bar */}
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-[10px] text-text-secondary-cyber">
                    <span>NIVEL NEURONAL</span>
                    <strong className="text-white">Lvl {gamerLevel}</strong>
                  </div>
                  <div className="w-full bg-background-cyber h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-primary to-secondary h-full rounded-full" style={{ width: '65%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Right tweak controls */}
            <div className="md:col-span-7 glass-panel p-5 rounded-2xl border border-primary/15 space-y-5">
              <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-secondary border-b border-primary/10 pb-2">
                Simulación de Especificaciones de Implante
              </h3>

              <div className="space-y-4 text-xs font-sans">
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-text-secondary-cyber uppercase">Biografía Neuronal</label>
                  <textarea
                    rows={3}
                    value={gamerBio}
                    onChange={(e) => setGamerBio(e.target.value)}
                    className="w-full bg-background-cyber border border-primary/30 text-white p-2.5 rounded-xl text-xs focus:outline-none focus:border-secondary font-light resize-none leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-mono text-text-secondary-cyber uppercase">Arma de Plasma Favorita</label>
                    <input
                      type="text"
                      value={favoriteWeapon}
                      onChange={(e) => setFavoriteWeapon(e.target.value)}
                      className="w-full bg-background-cyber border border-primary/30 text-white p-2.5 rounded-xl focus:outline-none focus:border-secondary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] font-mono text-text-secondary-cyber uppercase">Canales de Enfoque</label>
                    <button 
                      type="button" 
                      onClick={() => setGamerLevel(l => l + 1)}
                      className="bg-surface-cyber hover:bg-secondary font-buttons border border-primary/20 text-white p-2.5 rounded-xl w-full font-bold uppercase tracking-wide transition flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-4 h-4 text-warning-cyber animate-pulse" /> Subir Nivel Neuronal
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => alert('💾 Implantes biológicos reconfigurados con éxito en el servidor cuántico central.')}
                  className="bg-primary hover:bg-secondary text-white font-buttons uppercase font-bold py-3 px-6 rounded-xl transition border-none"
                >
                  Confirmar Perfil
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
