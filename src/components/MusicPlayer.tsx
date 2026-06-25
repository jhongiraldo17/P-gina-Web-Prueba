import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause, Music, Sparkles, AlertCircle, RefreshCw, Gamepad, Flame, Compass } from 'lucide-react';

type TrackType = 'mario' | 'techno' | 'casual' | 'ai';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.25); // Default 25% volume
  const [selectedTrack, setSelectedTrack] = useState<TrackType>('mario');
  const [currentTrackName, setCurrentTrackName] = useState('Retro Mario (8-Bit Chiptune)');
  const [soundEffectsEnabled, setSoundEffectsEnabled] = useState(true);

  const [aiPrompt, setAiPrompt] = useState('Episodio de batalla neon, ritmo rapido de sintetizadores de 16-bits, industrial, cyberpunk loop');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiAudioUrl, setAiAudioUrl] = useState<string | null>(null);
  const [generationMsg, setGenerationMsg] = useState<string | null>(null);

  // Web Audio Context & Synthesizer Nodes
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const synthIntervalRef = useRef<any>(null);
  
  // HTML Audio element for AI Lyria generated track
  const aiAudioElementRef = useRef<HTMLAudioElement | null>(null);

  // Equalizer canvas
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  // Procedure to play Mario Jump sound
  const playMarioJumpSound = (vol: number) => {
    try {
      if (vol <= 0) return;
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtxClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle'; // Classic 8-bit NES sound
      const now = ctx.currentTime;
      
      // Mario jump sound sweeps rapidly from ~150Hz to ~800Hz
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(850, now + 0.16);
      
      // Volume envelope
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.17);
    } catch (err) {
      // Audio context block handling
    }
  };

  // Setup Global Click Listener for Mario Jump sound
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      if (!soundEffectsEnabled) return;
      
      const target = e.target as HTMLElement;
      // Exclude standard volume sliders, text inputs, textareas to prevent annoyance
      if (
        target.closest('input[type="range"]') || 
        target.closest('input[type="text"]') || 
        target.closest('textarea') ||
        target.closest('select')
      ) {
        return;
      }
      
      // Play retro jump sound scaled by volume setting
      playMarioJumpSound(volume * 0.45);
    };

    window.addEventListener('click', handleGlobalClick);
    return () => {
      window.removeEventListener('click', handleGlobalClick);
    };
  }, [soundEffectsEnabled, volume]);

  // Initialize Web Audio Synth
  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtxClass();
      audioCtxRef.current = ctx;

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(volume, ctx.currentTime);
      gainNode.connect(ctx.destination);
      masterGainRef.current = gainNode;
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  // Adjust volume dynamically
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.linearRampToValueAtTime(volume, audioCtxRef.current.currentTime + 0.1);
    }
    if (aiAudioElementRef.current) {
      aiAudioElementRef.current.volume = volume;
    }
  }, [volume]);

  // Restart synthesizer loop whenever selected track changes
  useEffect(() => {
    if (isPlaying) {
      if (selectedTrack !== 'ai') {
        // Stop any current HTML audio
        if (aiAudioElementRef.current) {
          aiAudioElementRef.current.pause();
        }
        initAudio();
        startProceduralSynth(selectedTrack);
      } else {
        // If AI is selected and we have an audio URL, play it
        if (synthIntervalRef.current) {
          clearInterval(synthIntervalRef.current);
          synthIntervalRef.current = null;
        }
        if (aiAudioUrl && aiAudioElementRef.current) {
          aiAudioElementRef.current.play().catch(e => console.error(e));
        }
      }
    }
  }, [selectedTrack]);

  // Handle Play/Pause
  const togglePlay = () => {
    initAudio();

    if (isPlaying) {
      // Pause
      if (synthIntervalRef.current) {
        clearInterval(synthIntervalRef.current);
        synthIntervalRef.current = null;
      }
      if (aiAudioElementRef.current) {
        aiAudioElementRef.current.pause();
      }
      setIsPlaying(false);
    } else {
      // Play
      setIsPlaying(true);
      if (selectedTrack === 'ai' && aiAudioUrl) {
        if (aiAudioElementRef.current) {
          aiAudioElementRef.current.play().catch(e => console.error(e));
        }
      } else {
        startProceduralSynth(selectedTrack);
      }
    }
  };

  // High-fidelity multi-theme real-time chiptune synthesizer using Web Audio API!
  const startProceduralSynth = (track: TrackType) => {
    if (synthIntervalRef.current) clearInterval(synthIntervalRef.current);
    if (!audioCtxRef.current || !masterGainRef.current) return;

    const ctx = audioCtxRef.current;
    const dest = masterGainRef.current;
    let index = 0;

    if (track === 'mario') {
      // Frequencies for Mario Theme intro melody
      const E5 = 659.25, C5 = 523.25, G5 = 783.99, G4 = 392.00, E4 = 329.63, A4 = 440.00, B4 = 493.88, Bb4 = 466.16;
      const melody = [
        E5, E5, 0, E5, 0, C5, E5, 0, G5, 0, 0, 0, G4, 0, 0, 0,
        C5, 0, 0, G4, 0, 0, E4, 0, 0, A4, 0, B4, 0, Bb4, A4, 0
      ];
      
      synthIntervalRef.current = setInterval(() => {
        if (ctx.state === 'suspended') return;
        const time = ctx.currentTime;
        const note = melody[index];

        if (note > 0) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square'; // Iconic retro 8-bit pulse
          osc.frequency.setValueAtTime(note, time);
          
          osc.connect(gain);
          gain.connect(dest);

          gain.gain.setValueAtTime(0.01, time);
          gain.gain.linearRampToValueAtTime(0.12, time + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);

          osc.start(time);
          osc.stop(time + 0.15);
        }

        // 8-bit drum kick/tap simulator
        if (index % 4 === 0) {
          const tap = ctx.createOscillator();
          const tapGain = ctx.createGain();
          tap.type = 'triangle';
          tap.frequency.setValueAtTime(120, time);
          tap.frequency.linearRampToValueAtTime(30, time + 0.05);
          
          tap.connect(tapGain);
          tapGain.connect(dest);
          
          tapGain.gain.setValueAtTime(0.12, time);
          tapGain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
          
          tap.start(time);
          tap.stop(time + 0.06);
        }

        index = (index + 1) % 32;
      }, 150); // fast retro chiptune 150ms step length

    } else if (track === 'techno') {
      // Cyberpunk techno notes sequence (C dorian: C3, D#3, F3, G3, A#3, C4)
      const scale = [130.81, 155.56, 174.61, 196.00, 233.08, 261.63, 311.13, 349.23, 392.00];
      
      synthIntervalRef.current = setInterval(() => {
        if (ctx.state === 'suspended') return;
        const time = ctx.currentTime;
        
        // Drum kick simulator (sine sweep)
        if (index % 4 === 0) {
          const oscKick = ctx.createOscillator();
          const gainKick = ctx.createGain();
          oscKick.connect(gainKick);
          gainKick.connect(dest);

          oscKick.frequency.setValueAtTime(150, time);
          oscKick.frequency.exponentialRampToValueAtTime(0.01, time + 0.3);
          
          gainKick.gain.setValueAtTime(0.8, time);
          gainKick.gain.exponentialRampToValueAtTime(0.01, time + 0.3);

          oscKick.start(time);
          oscKick.stop(time + 0.35);
        }

        // Synth bass melody (triangle/sawtooth wave with short envelope)
        if (index % 2 !== 0 || Math.random() > 0.4) {
          const freq = scale[Math.floor(Math.random() * scale.length)];
          const oscBass = ctx.createOscillator();
          const gainBass = ctx.createGain();

          oscBass.type = Math.random() > 0.6 ? 'sawtooth' : 'triangle';
          oscBass.frequency.setValueAtTime(freq, time);

          // lowpass filter for 303 acid vibe
          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(200 + Math.random() * 800, time);
          filter.Q.setValueAtTime(5, time);

          oscBass.connect(filter);
          filter.connect(gainBass);
          gainBass.connect(dest);

          gainBass.gain.setValueAtTime(0.01, time);
          gainBass.gain.linearRampToValueAtTime(0.18, time + 0.05);
          gainBass.gain.exponentialRampToValueAtTime(0.01, time + 0.25);

          oscBass.start(time);
          oscBass.stop(time + 0.3);
        }

        // Retro Sci-Fi bell sound on accents
        if (index % 8 === 4) {
          const bellOsc = ctx.createOscillator();
          const bellGain = ctx.createGain();
          bellOsc.type = 'sine';
          bellOsc.frequency.setValueAtTime(1046.50, time); // C6 bell
          bellOsc.connect(bellGain);
          bellGain.connect(dest);

          bellGain.gain.setValueAtTime(0.1, time);
          bellGain.gain.exponentialRampToValueAtTime(0.001, time + 0.8);
          bellOsc.start(time);
          bellOsc.stop(time + 0.9);
        }

        index = (index + 1) % 16;
      }, 180); // 180ms beats (approx 166 BPM cyberpunk)

    } else if (track === 'casual') {
      // Relaxing major pentatonic chords and melody
      const chords = [
        [130.81, 164.81, 196.00, 261.63], // C major (C3, E3, G3, C4)
        [146.83, 174.61, 220.00, 293.66], // D minor (D3, F3, A3, D4)
        [164.81, 196.00, 246.94, 329.63], // E minor (E3, G3, B3, E4)
        [174.61, 220.00, 261.63, 349.23], // F major (F3, A3, C4, F4)
      ];
      const melodyPool = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25]; // C major pentatonic
      
      synthIntervalRef.current = setInterval(() => {
        if (ctx.state === 'suspended') return;
        const time = ctx.currentTime;

        // Play a warm, slow chord pad on step 0, 8, 16, 24
        if (index % 8 === 0) {
          const chordIndex = Math.floor(index / 8) % chords.length;
          const chordFreqs = chords[chordIndex];
          chordFreqs.forEach((freq) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle'; // Soft and warm wave
            osc.frequency.setValueAtTime(freq, time);

            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(450, time);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(dest);

            gain.gain.setValueAtTime(0.001, time);
            gain.gain.linearRampToValueAtTime(0.06, time + 0.2); // Soft slow attack
            gain.gain.exponentialRampToValueAtTime(0.001, time + 2.2);

            osc.start(time);
            osc.stop(time + 2.4);
          });
        }

        // Play gentle chime melody notes on offbeats occasionally
        if (index % 2 === 1 && Math.random() > 0.45) {
          const freq = melodyPool[Math.floor(Math.random() * melodyPool.length)];
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine'; // pure crystal clear bell chime
          osc.frequency.setValueAtTime(freq, time);

          osc.connect(gain);
          gain.connect(dest);

          gain.gain.setValueAtTime(0.001, time);
          gain.gain.linearRampToValueAtTime(0.05, time + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 1.2);

          osc.start(time);
          osc.stop(time + 1.3);
        }

        // Soft, deep lofi drum thud on step 0 and 4
        if (index % 4 === 0) {
          const kick = ctx.createOscillator();
          const kickGain = ctx.createGain();
          kick.type = 'sine';
          kick.frequency.setValueAtTime(75, time);
          kick.frequency.exponentialRampToValueAtTime(0.1, time + 0.15);
          
          kick.connect(kickGain);
          kickGain.connect(dest);

          kickGain.gain.setValueAtTime(0.2, time);
          kickGain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);

          kick.start(time);
          kick.stop(time + 0.2);
        }

        index = (index + 1) % 16;
      }, 333); // Relaxed lofi tempo
    }
  };

  // Generate Music using secure server-side endpoint with Lyria model
  const handleGenerateAiMusic = async (e: React.FormEvent) => {
    e.preventDefault();
    initAudio();
    setIsGenerating(true);
    setGenerationMsg('Enlazando con el mainframe de música cuántica Lyria de Google DeepMind...');
    setAiAudioUrl(null);

    // Stop synth procedural playback temporarily
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }

    try {
      const resp = await fetch('/api/generate-music', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt }),
      });

      const data = await resp.json();

      if (data.syntheticFallback) {
        setGenerationMsg('Modo Demo Activo. Cargando nuevo arpegio generativo retro offline.');
        setSelectedTrack('mario');
        setCurrentTrackName('Arpegio IA "Knd-Nexus" (Offline Synth)');
        if (isPlaying) {
          startProceduralSynth('mario');
        } else {
          setIsPlaying(true);
          startProceduralSynth('mario');
        }
      } else if (data.audioData) {
        const binary = atob(data.audioData);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: data.mimeType || 'audio/wav' });
        const url = URL.createObjectURL(blob);
        
        setAiAudioUrl(url);
        setSelectedTrack('ai');
        setCurrentTrackName(`IA Lyria: ${aiPrompt.slice(0, 25)}...`);
        setGenerationMsg('¡Música generada con éxito por Google Lyria!');

        if (isPlaying) {
          setTimeout(() => {
            if (aiAudioElementRef.current) {
              aiAudioElementRef.current.play().catch(e => console.error(e));
            }
          }, 100);
        }
      } else {
        throw new Error('Formato de audio no reconocido');
      }
    } catch (err) {
      console.error(err);
      setGenerationMsg('El canal Lyria local está simulado. Reproduciendo arpegio retro.');
      setSelectedTrack('mario');
      setCurrentTrackName('Arpegiador Procedural IA');
      startProceduralSynth('mario');
      setIsPlaying(true);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEnded = () => {
    if (aiAudioElementRef.current) {
      aiAudioElementRef.current.currentTime = 0;
      aiAudioElementRef.current.play().catch(() => {});
    }
  };

  // Equalizer Animation Loop (pure canvas magic)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const barCount = 18;
      const barWidth = canvas.width / barCount - 2;

      for (let i = 0; i < barCount; i++) {
        let height = 0;
        if (isPlaying) {
          // Different track styles have unique animation speeds and shapes
          if (selectedTrack === 'mario') {
            height = Math.sin((Date.now() / 100) + i * 1.5) * 10 + 15 + Math.random() * 12;
          } else if (selectedTrack === 'casual') {
            height = Math.sin((Date.now() / 300) + i * 0.5) * 6 + 10 + Math.random() * 4;
          } else {
            height = Math.sin((Date.now() / 150) + i) * 12 + 18 + Math.random() * 15;
            if (Date.now() % 360 < 40 && i % 4 === 0) height += 12;
          }
        } else {
          height = Math.sin(i * 0.5 + Date.now() / 800) * 3 + 4;
        }

        height = Math.max(2, Math.min(height, canvas.height));

        // Neon gradients matching selected track feel
        const grad = ctx.createLinearGradient(0, canvas.height, 0, canvas.height - height);
        if (selectedTrack === 'mario') {
          grad.addColorStop(0, '#E11D48'); // Red Mario
          grad.addColorStop(0.5, '#F59E0B'); // Orange Coin
          grad.addColorStop(1, '#10B981'); // Green Pipe
        } else if (selectedTrack === 'casual') {
          grad.addColorStop(0, '#06B6D4'); // Soft teal
          grad.addColorStop(1, '#3B82F6'); // Sky blue
        } else {
          grad.addColorStop(0, '#6D5DFB'); // Cyberpunk purple
          grad.addColorStop(0.5, '#BD5DFB');
          grad.addColorStop(1, '#FF4FD8'); // Cyber pink
        }

        ctx.fillStyle = grad;
        ctx.fillRect(i * (barWidth + 2), canvas.height - height, barWidth, height);
      }
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, selectedTrack]);

  // Track switching handler
  const handleSelectTrack = (track: TrackType, name: string) => {
    setSelectedTrack(track);
    setCurrentTrackName(name);
    playMarioJumpSound(volume * 0.5); // Cute feedback sound
  };

  return (
    <div className="glass-panel p-5 rounded-2xl border border-secondary/30 shadow-fuchsia-900/10 mb-8" id="music-station">
      {/* AI audio player tag */}
      {aiAudioUrl && (
        <audio
          ref={aiAudioElementRef}
          src={aiAudioUrl}
          onEnded={handleEnded}
          className="hidden"
          autoPlay={isPlaying}
        />
      )}

      {/* Main Music Control Station */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-4 border-b border-primary/10">
        {/* Left Side: Wave and title */}
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="bg-gradient-to-tr from-primary/30 to-secondary/30 p-3 rounded-xl border border-primary/40 relative select-none">
            <Music className={`w-6 h-6 text-secondary ${isPlaying ? 'animate-bounce' : ''}`} />
            {isPlaying && (
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success"></span>
              </span>
            )}
          </div>
          <div className="flex-1 min-w-[150px]">
            <h4 className="font-heading font-medium text-xs sm:text-sm text-text-cyber tracking-tight uppercase flex items-center gap-1.5">
              <span className="text-secondary">●</span> ESTACIÓN DE AUDIO GAMER
            </h4>
            <p className="font-mono text-[11px] text-text-secondary-cyber truncate max-w-[200px] md:max-w-[260px]">
              {isPlaying ? `▶ Sonando: ${currentTrackName}` : '⏸ Pausado'}
            </p>
          </div>
        </div>

        {/* Center: Equalizer Screen */}
        <div className="bg-[#150B38]/80 px-4 py-2 rounded-xl border border-primary/20 w-full md:w-44 flex items-center justify-center">
          <canvas ref={canvasRef} width="160" height="40" className="w-[160px] h-[40px]" />
        </div>

        {/* Right Side: Direct Volume & Play / Pause controls */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-end">
          <button
            onClick={togglePlay}
            id="audio-play-button"
            className="bg-gradient-to-r from-primary to-secondary hover:brightness-110 transition text-white px-5 py-2.5 rounded-xl font-buttons text-xs uppercase font-semibold flex items-center gap-2 border-none shadow-md shadow-fuchsia-800/20 active:scale-95"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" /> Pausar
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" /> Escuchar
              </>
            )}
          </button>

          <div className="flex items-center gap-2 bg-surface-cyber/50 p-2 rounded-xl border border-primary/20">
            <button 
              onClick={() => setVolume(v => v === 0 ? 0.25 : 0)} 
              className="p-1 hover:text-secondary text-text-secondary-cyber transition"
            >
              {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              id="volume-slider"
              className="w-20 md:w-24 h-1 bg-background-cyber rounded-lg appearance-none cursor-pointer accent-secondary border-none"
            />
            <span className="text-[10px] font-mono text-text-secondary-cyber w-7 text-right">
              {Math.round(volume * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Controls & Track Selection Tab */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-4">
        {/* Track Selection Buttons */}
        <div className="md:col-span-8 space-y-3">
          <span className="block font-mono text-[10px] tracking-widest text-text-secondary-cyber uppercase">
            SELECCIONA TU CANAL DE AUDIO GAMER:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => handleSelectTrack('mario', 'Retro Mario (8-Bit Chiptune)')}
              className={`p-3 rounded-xl border text-left transition relative overflow-hidden group ${
                selectedTrack === 'mario'
                  ? 'bg-rose-950/40 border-rose-500 text-rose-300 shadow-md shadow-rose-950/20'
                  : 'bg-surface-cyber/50 border-primary/10 text-text-secondary-cyber hover:text-white hover:border-primary/45'
              }`}
            >
              <div className="absolute right-2 top-2 text-[10px] font-mono opacity-20 group-hover:opacity-40">NES</div>
              <div className="font-heading font-semibold text-xs sm:text-xs flex items-center gap-2">
                🍄 Retro Mario
              </div>
              <p className="text-[10px] font-sans font-light mt-1 opacity-85 leading-tight">
                Chiptune divertido de 8 bits al estilo Nintendo.
              </p>
            </button>

            <button
              onClick={() => handleSelectTrack('techno', 'Cyberpunk Techno (Synth Wave)')}
              className={`p-3 rounded-xl border text-left transition relative overflow-hidden group ${
                selectedTrack === 'techno'
                  ? 'bg-fuchsia-950/40 border-secondary text-fuchsia-300 shadow-md shadow-fuchsia-950/20'
                  : 'bg-surface-cyber/50 border-primary/10 text-text-secondary-cyber hover:text-white hover:border-primary/45'
              }`}
            >
              <div className="absolute right-2 top-2 text-[10px] font-mono opacity-20 group-hover:opacity-40">303</div>
              <div className="font-heading font-semibold text-xs sm:text-xs flex items-center gap-2">
                ⚡ Cyberpunk Techno
              </div>
              <p className="text-[10px] font-sans font-light mt-1 opacity-85 leading-tight">
                Ritmo rápido de sintetizadores ácidos e industriales.
              </p>
            </button>

            <button
              onClick={() => handleSelectTrack('casual', 'Casual Chilled (Lofi Ambient)')}
              className={`p-3 rounded-xl border text-left transition relative overflow-hidden group ${
                selectedTrack === 'casual'
                  ? 'bg-cyan-950/40 border-cyan-500 text-cyan-300 shadow-md shadow-cyan-950/20'
                  : 'bg-surface-cyber/50 border-primary/10 text-text-secondary-cyber hover:text-white hover:border-primary/45'
              }`}
            >
              <div className="absolute right-2 top-2 text-[10px] font-mono opacity-20 group-hover:opacity-40">AMBIENT</div>
              <div className="font-heading font-semibold text-xs sm:text-xs flex items-center gap-2">
                🍃 Casual Chilled
              </div>
              <p className="text-[10px] font-sans font-light mt-1 opacity-85 leading-tight">
                Lofi relajante con campanas acogedoras para explorar.
              </p>
            </button>
          </div>
        </div>

        {/* Mario Jump Sound Setting Panel */}
        <div className="md:col-span-4 bg-background-cyber/40 p-4 rounded-xl border border-primary/10 flex flex-col justify-center space-y-3">
          <span className="block font-mono text-[10px] tracking-widest text-text-secondary-cyber uppercase text-center sm:text-left">
            SISTEMA DE EFECTOS DE SONIDO:
          </span>
          <div className="flex items-center justify-between gap-4">
            <div className="text-left">
              <span className="text-xs font-heading font-medium text-white block">🔊 Sonidos de Clic Retro</span>
              <span className="text-[10px] font-sans font-light text-text-secondary-cyber block leading-tight">
                Suena un brinco de Mario 8-bits al hacer clic.
              </span>
            </div>
            
            <button
              onClick={() => {
                const nextState = !soundEffectsEnabled;
                setSoundEffectsEnabled(nextState);
                if (nextState) {
                  setTimeout(() => playMarioJumpSound(volume * 0.6), 100);
                }
              }}
              className={`px-3 py-2 rounded-lg text-xs font-buttons uppercase font-bold tracking-wider transition shrink-0 ${
                soundEffectsEnabled
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  : 'bg-surface-cyber border border-primary/30 text-text-secondary-cyber hover:text-white'
              }`}
            >
              {soundEffectsEnabled ? 'ACTIVADO' : 'MUTED'}
            </button>
          </div>
        </div>
      </div>

      {/* Accordion expander: Generador de Música IA Lyria DeepMind */}
      <div className="mt-5 border-t border-primary/10 pt-4">
        <details className="group">
          <summary className="list-none flex items-center justify-between cursor-pointer text-[10px] sm:text-xs font-heading font-medium text-text-secondary-cyber hover:text-secondary transition select-none">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-secondary animate-pulse" />
              <span>SINTETIZAR SOUNDTRACKS PROPIOS CON IA GOOGLE LYRIA</span>
            </div>
            <span className="transition duration-300 group-open:rotate-180">▼</span>
          </summary>

          <div className="mt-4 bg-background-cyber/40 p-4 rounded-xl border border-primary/20">
            <p className="text-xs text-text-secondary-cyber mb-3 leading-relaxed">
              Introduce una indicación sobre la pista de audio gamer ideal. El modelo <strong className="text-secondary font-mono">lyria-3-clip-preview</strong> de DeepMind compondrá el sampler para ti:
            </p>

            <form onSubmit={handleGenerateAiMusic} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ej. Sinfonía techno de 8-bits para batalla espacial bosses"
                className="flex-1 bg-surface-cyber/70 text-white placeholder-text-secondary-cyber/50 p-2.5 rounded-lg border border-primary/30 text-xs focus:outline-none focus:border-secondary font-sans font-light"
              />
              <button
                type="submit"
                disabled={isGenerating || !aiPrompt.trim()}
                className="bg-surface-cyber hover:bg-secondary border border-secondary text-text-cyber px-5 py-2.5 rounded-lg text-xs font-buttons uppercase font-semibold tracking-wider flex items-center justify-center gap-2 transition disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" /> Generando...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-warning-cyber" /> Sintetizar IA
                  </>
                )}
              </button>
            </form>

            {generationMsg && (
              <div className="mt-3 p-2 bg-surface-cyber/80 rounded border border-secondary/30 flex items-center gap-2">
                <AlertCircle className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span className="text-[11px] font-mono text-text-secondary-cyber leading-tight">
                  {generationMsg}
                </span>
              </div>
            )}
          </div>
        </details>
      </div>
    </div>
  );
}
