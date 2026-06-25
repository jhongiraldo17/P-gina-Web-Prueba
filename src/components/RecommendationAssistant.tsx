import { useState } from 'react';
import { Sparkles, Gamepad, RefreshCw, Layers, CheckCircle, Percent } from 'lucide-react';
import { GAMES } from '../data';
import { Game } from '../types';

interface RecommendedResult {
  recommendedGameId: string;
  matchPercentage: number;
  explanation: string;
  suggestedPlatform: string;
  aiAnalysis: string;
}

export default function RecommendationAssistant({ onSelectGame }: { onSelectGame: (gameId: string) => void }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [genre, setGenre] = useState('');
  const [platform, setPlatform] = useState('');
  const [budget, setBudget] = useState('60');
  const [mood, setMood] = useState('Desafiante');
  
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<RecommendedResult | null>(null);

  const moods = ['Desafiante', 'Futurista', 'Cinematográfico', 'Relajante', 'Cooperativo', 'Competitivo'];
  const budgets = [
    { value: '25', label: 'Económico (<$25)' },
    { value: '45', label: 'Estándar (<$45)' },
    { value: '100', label: 'Cualquier presupuesto' },
  ];

  const handleRecommendation = async () => {
    setIsLoading(true);
    setStep(2);

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ genre, platform, budget, mood }),
      });

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const resetAssistant = () => {
    setGenre('');
    setPlatform('');
    setBudget('60');
    setMood('Desafiante');
    setResult(null);
    setStep(1);
  };

  // Encontrar el juego recomendado en nuestro catálogo local para mostrar su renderizado
  const matchedGame: Game | undefined = GAMES.find(g => g.id === result?.recommendedGameId) || GAMES[0];

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-primary/30 relative overflow-hidden mb-12" id="ai-recommender">
      {/* Background neon orb effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      {step === 1 ? (
        <div>
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-secondary/15 p-2 rounded-xl border border-secondary/30">
              <Sparkles className="w-6 h-6 text-secondary animate-pulse" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold tracking-tight text-white uppercase sm:text-2xl">Asistente de Recomendación IA</h3>
              <p className="font-mono text-xs text-text-secondary-cyber">Consulte con Gemini para encajar su implante cerebral con el juego perfecto</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Genre */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-text-secondary-cyber uppercase tracking-wider">¿Qué género prefieres hoy?</label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full bg-surface-cyber text-white px-3.5 py-3 rounded-xl border border-primary/20 text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
              >
                <option value="">Cualquier género</option>
                <option value="RPG">RPG (Historia y Decisiones)</option>
                <option value="Acción">Acción pura (Combates acelerados)</option>
                <option value="Carreras">Carreras (Alta velocidad neon)</option>
                <option value="Shooter">Shooter (Combate táctico)</option>
                <option value="Simulación">Simulación Espacial</option>
                <option value="Aventura">Aventura (Exploración)</option>
                <option value="Deportes">Deportes de gravedad extrema</option>
              </select>
            </div>

            {/* Platform */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-text-secondary-cyber uppercase tracking-wider">¿En qué plataforma juegas?</label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full bg-surface-cyber text-white px-3.5 py-3 rounded-xl border border-primary/20 text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
              >
                <option value="">Cualquier plataforma</option>
                <option value="PC">PC Giga-Deck</option>
                <option value="PS5">PlayStation 5 Neon Edition</option>
                <option value="XBOX Series X">Xbox Series X</option>
                <option value="Hologrid">Hologrid Proyectores Retinales</option>
                <option value="Nintendo Switch">Nintendo Switch</option>
              </select>
            </div>

            {/* Budget */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-text-secondary-cyber uppercase tracking-wider">Presupuesto Máximo Comercial</label>
              <div className="grid grid-cols-3 gap-2">
                {budgets.map((b) => (
                  <button
                    key={b.value}
                    type="button"
                    onClick={() => setBudget(b.value)}
                    className={`px-3 py-2.5 rounded-xl border text-[11px] font-buttons uppercase font-medium transition ${
                      budget === b.value
                        ? 'bg-secondary border-secondary text-white shadow-md'
                        : 'bg-surface-cyber/70 hover:bg-surface-cyber border-primary/20 text-text-secondary-cyber'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mood selector */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-text-secondary-cyber uppercase tracking-wider">Estilo de experiencia de juego</label>
              <div className="flex flex-wrap gap-2">
                {moods.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMood(m)}
                    className={`px-3 py-2 rounded-lg border text-[11px] font-mono transition ${
                      mood === m
                        ? 'bg-primary border-primary text-white'
                        : 'bg-surface-cyber/40 border-primary/10 text-text-secondary-cyber/70 hover:bg-surface-cyber'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={handleRecommendation}
              className="bg-gradient-to-r from-primary to-secondary hover:brightness-110 text-white font-buttons uppercase font-bold text-xs px-6 py-3.5 rounded-xl flex items-center gap-2 border-none shadow-lg shadow-fuchsia-800/10 active:scale-95 transition"
            >
              <Sparkles className="w-4 h-4 text-warning-cyber animate-spin" />
              Sintonizar Recomendación Neuronal
            </button>
          </div>
        </div>
      ) : (
        <div>
          {/* Loading Screen */}
          {isLoading ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <RefreshCw className="w-12 h-12 text-secondary animate-spin" />
              <div>
                <h4 className="font-heading font-semibold text-lg uppercase tracking-wider text-white">Consultando Enlace Inteligente a Gemini</h4>
                <p className="font-mono text-xs text-text-secondary-cyber mt-1">
                  Decodificando compatibilidad molecular... {genre && `[${genre}]`} {platform && `-[${platform}]`}
                </p>
              </div>
            </div>
          ) : (
            <div>
              {/* Back trigger */}
              <div className="flex justify-between items-center mb-6">
                <span className="bg-success-cyber/20 text-success-cyber border border-success-cyber/30 px-3 py-1 rounded-full font-mono text-[10px] tracking-widest uppercase">
                  ✓ Análisis de Compatibilidad Finalizado
                </span>
                <button
                  onClick={resetAssistant}
                  className="bg-surface-cyber hover:bg-surface-cyber/80 text-text-cyber border border-primary/20 hover:border-primary/40 px-3.5 py-1.5 rounded-xl font-buttons text-[10px] uppercase font-semibold transition flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3 h-3" /> Reiniciar Test
                </button>
              </div>

              {/* Score and recommendations details */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Visual game card match */}
                <div className="lg:col-span-5 bg-gradient-to-tr from-[#150B38] to-surface-cyber rounded-2xl border border-secondary/30 p-5 shadow-2xl relative group overflow-hidden">
                  <div className="absolute top-3 right-3 bg-secondary text-white font-mono text-[11px] font-bold px-2 py-0.5 rounded border border-white/20 z-10">
                    MATCH {result?.matchPercentage}%
                  </div>
                  
                  <img
                    src={matchedGame.image}
                    alt={matchedGame.title}
                    className="w-full h-44 object-cover rounded-xl border border-primary/20 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />

                  <div className="mt-4">
                    <span className="font-mono text-[10px] text-secondary uppercase tracking-wider">{matchedGame.genre}</span>
                    <h4 className="font-heading font-bold text-lg text-text-cyber mt-0.5">{matchedGame.title}</h4>
                    <p className="text-xs text-text-secondary-cyber/85 line-clamp-2 mt-1.5 leading-relaxed">
                      {matchedGame.description}
                    </p>

                    <div className="mt-4 pt-4 border-t border-primary/15 flex justify-between items-center">
                      <div>
                        {matchedGame.discount ? (
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono line-through text-text-secondary-cyber/50">${matchedGame.originalPrice}</span>
                            <span className="font-mono text-base font-bold text-success-cyber">${matchedGame.price}</span>
                          </div>
                        ) : (
                          <span className="font-mono text-base font-bold text-text-main">${matchedGame.price} USD</span>
                        )}
                      </div>
                      <button
                        onClick={() => onSelectGame(matchedGame.id)}
                        className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg font-buttons text-[10px] font-bold uppercase transition"
                      >
                        Ver Ficha Completa
                      </button>
                    </div>
                  </div>
                </div>

                {/* AI explanations */}
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <h4 className="font-heading font-semibold text-lg text-white uppercase tracking-tight flex items-center gap-2">
                      <Gamepad className="w-5 h-5 text-secondary animate-bounce" /> Explicación del Match Inteligente
                    </h4>
                    <p className="text-xs text-text-cyber italic leading-relaxed bg-surface-cyber/40 p-3.5 rounded-xl border border-primary/10 mt-2">
                      &ldquo;{result?.explanation}&rdquo;
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-surface-cyber/70 p-4 rounded-xl border border-primary/20">
                      <span className="font-mono text-[10px] text-text-secondary-cyber uppercase tracking-wider block">Canal Recomendado</span>
                      <strong className="text-white text-xs font-heading font-bold uppercase tracking-widest block mt-0.5">
                        {result?.suggestedPlatform || platform || 'Giga-PC'}
                      </strong>
                    </div>
                    <div className="bg-surface-cyber/70 p-4 rounded-xl border border-primary/20 flex items-center gap-3">
                      <div className="bg-success-cyber/10 p-2 rounded-lg border border-success-cyber/30">
                        <CheckCircle className="w-5 h-5 text-success-cyber" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] text-text-secondary-cyber uppercase">Grado de Afinidad</span>
                        <strong className="text-success-cyber font-mono text-base block font-bold leading-none">
                          {result?.matchPercentage}% COMPATIBILIDAD
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div className="bg-background-cyber/50 p-4 rounded-xl border border-primary/10">
                    <span className="font-mono text-[10px] text-secondary uppercase tracking-widest font-bold block mb-1">Análisis Cuántico Neuronal</span>
                    <p className="text-xs text-text-secondary-cyber leading-relaxed">
                      {result?.aiAnalysis}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
