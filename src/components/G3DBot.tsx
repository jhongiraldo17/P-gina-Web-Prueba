import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Mic, MicOff, RefreshCw, Cpu } from 'lucide-react';
import { ChatMessage } from '../types';

export default function G3DBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'bot',
      text: '🤖 ¡Hola gamer! 👾 ¿Qué tipo de juego estás buscando hoy? Estoy enlazado cuánticamente con la base de datos de Games3D-Knd para recomendarte el mejor armamento virtual.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<any>(null);

  // Auto scroll to latest speech
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Handle Speech Recognition for voice search / input
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.lang = 'es-ES';
      rec.interimResults = false;

      rec.onstart = () => {
        setIsListening(true);
      };

      rec.onresult = (e: any) => {
        const resultText = e.results[0][0].transcript;
        setInputText(resultText);
      };

      rec.onerror = (err: any) => {
        console.error('Speech recognition error:', err);
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Tu navegador no soporta el reconocimiento de voz de Google Web Speech API.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const sendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg.text,
          history: messages.slice(-10), // Enviar últimos 10 mensajes de contexto
        }),
      });

      const data = await response.json();
      
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'bot',
        text: '⚠️ Bzzzt... Se interrumpió la conexión neuronal. La red cuántica está en modo de mantenimiento offline local.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none font-sans" id="g3d-bot-module">
      {/* Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          id="bot-open-trigger"
          className="bg-gradient-to-tr from-primary to-secondary text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg border-2 border-primary/40 hover:scale-110 active:scale-95 transition relative animate-pulse"
        >
          <MessageSquare className="w-6 h-6 animate-bounce" />
          <span className="absolute -top-1 -right-1 bg-success-cyber text-slate-900 border border-slate-900 text-[10px] font-mono px-1.5 py-0.5 rounded-full font-bold">
            LIVE
          </span>
        </button>
      )}

      {/* Chat Windows (expanded) */}
      {isOpen && (
        <div className="glass-panel w-[350px] sm:w-[380px] h-[480px] rounded-2xl flex flex-col overflow-hidden shadow-2xl animate-pageTransition border border-secondary/40">
          {/* Header */}
          <div className="bg-gradient-to-r from-surface-cyber to-background-cyber p-4 border-b border-primary/20 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="bg-secondary/20 p-1.5 rounded-lg border border-secondary/50">
                <Cpu className="w-5 h-5 text-secondary animate-spin" />
              </div>
              <div>
                <h3 className="font-heading text-xs font-bold tracking-widest text-text-cyber uppercase">G3D-Bot Terminal</h3>
                <span className="text-[10px] font-mono text-success-cyber flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-success-cyber animate-ping" />
                  ONLINE • MODEL_3.5_FLASH
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:text-secondary text-text-secondary-cyber transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-background-cyber/70 bg-grid">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs text-text-cyber line-clamp-none whitespace-pre-line leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-primary/80 border border-primary/50 rounded-tr-sm shadow-md'
                      : 'bg-surface-cyber/90 border border-secondary/35 rounded-tl-sm shadow-md shadow-fuchsia-950/10'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[9px] font-mono text-text-secondary-cyber/70 mt-1 px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input */}
          <div className="p-3 bg-surface-cyber/90 border-t border-primary/20">
            <form onSubmit={sendMessage} className="flex gap-2 items-center">
              <button
                type="button"
                onClick={toggleListening}
                className={`p-2.5 rounded-xl border transition shrink-0 ${
                  isListening
                    ? 'bg-rose-500/20 text-rose-500 border-rose-500 animate-pulse'
                    : 'bg-background-cyber/50 hover:bg-background-cyber border-primary/30 text-text-secondary-cyber hover:text-secondary'
                }`}
                title="Búsqueda por Voz"
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
              
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={isListening ? 'Sintonizando voz...' : 'Escribe o di un juego...'}
                className="flex-1 bg-background-cyber/80 border border-primary/30 text-white placeholder-text-secondary-cyber/50 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-secondary font-light"
              />

              <button
                type="submit"
                disabled={isLoading || !inputText.trim()}
                className="bg-primary hover:bg-secondary text-white p-2.5 rounded-xl transition border-none shrink-0 disabled:opacity-50"
              >
                {isLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
