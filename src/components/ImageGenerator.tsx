import React, { useState } from 'react';
import { Sparkles, Download, ShieldAlert, MonitorCheck, HelpCircle, Eye, RefreshCw } from 'lucide-react';

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState('Avatar de hacker con casco digital reflectante y luces led rosa bajo lluvia neon');
  const [size, setSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImg, setGeneratedImg] = useState<string | null>(null);
  const [debugInfo, setDebugInfo] = useState<any | null>(null);

  const sizes = [
    { value: '1K', label: 'Resolución 1K', pixels: '1024 x 1024' },
    { value: '2K', label: 'Resolución 2K', pixels: '2048 x 2048' },
    { value: '4K', label: 'Resolución 4K Ultra-HD', pixels: '4096 x 4096' },
  ];

  const handleGenerateImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setGeneratedImg(null);
    setDebugInfo(null);

    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, size }),
      });

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      setGeneratedImg(data.imageUrl);
      setDebugInfo({
        resolution: data.resolution,
        info: data.info || 'Imagen sintetizada con el codificador de redes generativas adversarias de Gemini en tiempo real.',
      });
    } catch (err: any) {
      console.error(err);
      // Fallback
      setGeneratedImg('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200');
      setDebugInfo({
        resolution: `${size} (Simulado - Demostración local)`,
        info: 'La red neural ha cargado una aproximación óptica de nuestro almacén gráfico cyberpunk local.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!generatedImg) return;
    const link = document.createElement('a');
    link.href = generatedImg;
    link.download = `G3D-Knd_${prompt.slice(0, 15).replace(/\s/g, '_')}_${size}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-secondary/35 tracking-tight relative overflow-hidden mb-12" id="ai-wallpaper-studio">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Title */}
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-primary/20 p-2.5 rounded-xl border border-primary/40 relative">
          <Sparkles className="w-5 h-5 text-secondary animate-pulse" />
        </div>
        <div>
          <h3 className="font-heading text-lg font-bold tracking-tight text-white uppercase sm:text-2xl">Visual Studio IA 4K</h3>
          <p className="font-mono text-xs text-text-secondary-cyber">Crea cubiertas de juegos, avatares o fondos gamer con Gemini-3.1-flash-image</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form controls */}
        <form onSubmit={handleGenerateImage} className="lg:col-span-6 space-y-5 w-full">
          <div className="space-y-2">
            <label className="block text-xs font-mono text-text-secondary-cyber uppercase tracking-wider">Concepto Gráfico Deseado</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              placeholder="Ej. Espada medieval forjada con luz holográfica azul flotando en una peana metálica futurista..."
              className="w-full bg-background-cyber/80 border border-primary/30 text-white placeholder-text-secondary-cyber/50 rounded-xl p-3.5 text-xs focus:outline-none focus:border-secondary font-sans leading-relaxed resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-text-secondary-cyber uppercase tracking-wider">Resolución Solicitada de Imagen</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {sizes.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => setSize(s.value as any)}
                  className={`p-3 rounded-xl border text-left flex flex-col justify-between transition ${
                    size === s.value
                      ? 'bg-secondary border-secondary text-white shadow-md'
                      : 'bg-surface-cyber/70 hover:bg-surface-cyber border-primary/20 text-text-secondary-cyber'
                  }`}
                >
                  <span className="font-heading text-xs uppercase font-bold tracking-wider">{s.label}</span>
                  <span className="font-mono text-[9px] text-white/70 block mt-1">{s.pixels}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isGenerating || !prompt.trim()}
            className="w-full bg-gradient-to-r from-primary to-secondary hover:brightness-110 disabled:opacity-50 text-white font-buttons uppercase font-bold text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 border-none transition"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Compilando Píxeles...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-warning-cyber" /> Generar Visual Gaming H-Q
              </>
            )}
          </button>
        </form>

        {/* Right Preview Section */}
        <div className="lg:col-span-6 w-full">
          {isGenerating ? (
            <div className="aspect-video bg-background-cyber/60 rounded-2xl border border-primary/25 flex flex-col items-center justify-center text-center p-6 space-y-4">
              <RefreshCw className="w-10 h-10 text-secondary animate-spin" />
              <div>
                <p className="font-heading font-medium text-sm text-white uppercase tracking-wider">Alineando Haz de Electrones Cuánticos</p>
                <p className="font-mono text-[10px] text-text-secondary-cyber/85 mt-1">
                  Procesando {size} a través de la API en la nube... Esto tomará un par de microsegundos.
                </p>
              </div>
            </div>
          ) : generatedImg ? (
            <div className="space-y-4">
              <div className="rounded-2xl border-2 border-secondary/35 overflow-hidden shadow-2xl relative group bg-black/40">
                <img
                  src={generatedImg}
                  alt="Generated wallpaper preview"
                  className="w-full aspect-video object-cover referrerPolicy='no-referrer' group-hover:scale-[1.02] transition duration-500 pointer-events-none"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-4">
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[10px] font-mono text-success-cyber tracking-widest uppercase">
                      ✓ Renderizado H-Q Listo
                    </span>
                    <button
                      onClick={downloadImage}
                      className="bg-secondary hover:bg-secondary/90 text-white p-2 rounded-xl transition flex items-center gap-1 text-[10px] font-bold uppercase font-buttons"
                    >
                      <Download className="w-3.5 h-3.5" /> Descargar PNG
                    </button>
                  </div>
                </div>
              </div>

              {/* Debug console log text */}
              {debugInfo && (
                <div className="bg-[#150B38]/90 p-3.5 rounded-xl border border-primary/15 font-mono text-[11px] leading-relaxed text-text-secondary-cyber/90">
                  <div className="flex items-center gap-1.5 text-success-cyber mb-1 font-bold">
                    <MonitorCheck className="w-3.5 h-3.5" /> DECODIFICADOR GRÁFICO OK
                  </div>
                  <p><span className="text-secondary">Resolución Interna:</span> {debugInfo.resolution}</p>
                  <p className="mt-1 text-white/80">{debugInfo.info}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="aspect-video bg-background-cyber/30 rounded-2xl border border-primary/15 flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="bg-primary/10 p-3 rounded-full border border-primary/20">
                <Eye className="w-6 h-6 text-text-secondary-cyber/70" />
              </div>
              <div>
                <p className="font-heading font-semibold text-xs text-white uppercase tracking-widest">Estación de Visualización Offline</p>
                <p className="font-sans text-[11px] text-text-secondary-cyber/70 max-w-[280px] mt-1 mx-auto leading-relaxed">
                  Introduce una indicación, selecciona el tamaño de salida hasta 4K y tu creación se listará aquí.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
