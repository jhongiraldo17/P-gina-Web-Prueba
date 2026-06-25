import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Configuración de análisis de cuerpo con mayor límite para cargas de imágenes multimodales
app.use(express.json({ limit: '15mb' }));

// Inicializar el cliente de Gemini de forma segura y perezosa (lazy)
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    // Si no está la API Key, tiramos error informativo que nuestros endpoints capturarán elegantemente para servir un simulador/fallback offline.
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not defined');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Catálogo de juegos para inyectarle contexto al agente de IA
const CORE_CATALOG_CONTEXT = `
Nuestros videojuegos disponibles en la tienda Games3D-Knd:
1. CyberNexus 2099 (RPG / Acción, Precio: $49.99, Descuento: 28%): Ambientado en Neo-Kyoto, luchas como hacker en rascacielos virtuales con espada fractal. Soporta PS5, PC, Xbox, Hologrid.
2. AetherBlade Chronicles (Acción / Aventura, Precio: $39.99): Combate con un filo de plasma forjado con materia oscura. Soporta PC, PS5, Nintendo Switch.
3. Neon Overdrive: Tokyo Racer (Carreras, Precio: $29.99, Descuento: 40%): Drifts gravitatorios neon bajo lluvia ácida en Tokio impulsados por antimateria. Soporta VR, PC, Xbox, PS5.
4. Void Conquest: Galactic Hegemony (Simulación, Precio: $59.99): Comanda armadas de destructores orbitales a escala masiva interestelar. Soporta PC.
5. Synthetica: Protocolo Rebelde (RPG / Indie, Precio: $19.99, Descuento: 20%): Piratea servidores corporativos en vista isométrica táctica. Soporta PC, Switch, Mobile OS.
6. Quantum Rift: Ecoes of Time (Aventura, Precio: $44.99): Shooter de ciencia ficción donde controlas el tiempo para rebotar plasma y resolver fallas cuánticas. Soporta PC, PS5, Xbox.
7. Omega Strike: Strike Force (Shooter / Acción, Precio: $34.99, Descuento: 22%): Arena holográfica rápida 5v5 con camuflaje óptico y escudos termo-iónicos. Soporta PC, PS5, Xbox, Hologrid.
8. Neo-Vortex: Extreme Hoverboard (Deportes, Precio: $24.99): Acrobacias a 300km/h en deslizadores magnéticos suspendidos por plasma. Soporta PC, Switch, PS5.
`;

// Endpoints de la API

// 1. Salud del servidor
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', serverTime: new Date().toISOString() });
});

// 2. Chatbot inteligente G3D-Bot (con modelo gemini-3.5-flash)
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    const ai = getGeminiClient();
    
    // Preparar el historial en formato estructurado para el chat de Gemini
    const geminiHistory = (history || []).map((msg: any) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const chatInstance = ai.chats.create({
      model: 'gemini-3.5-flash',
      config: {
        systemInstruction: `Eres G3D-Bot 👾, el asistente cyberpunk virtual de Games3D-Knd. Tu personalidad es elocuente, futurista, amistosa y gamer. Hablas español.
Usas ocasionalmente emojis pixelados/gamer de ciencia ficción como 👾, ⚡, 🧬, 🚀, 💻, ⚔️, 🕹️.
Conoces perfectamente nuestro catálogo:
${CORE_CATALOG_CONTEXT}
Saluda, aconseja precios con descuentos, recomienda títulos y resuelve dudas del foro, de torneos y soporte con tu toque técnico cyberpunk. Ofrece respuestas directas y cortas que mantengan enganchado al gamer.`,
      },
      history: geminiHistory,
    });

    const response = await chatInstance.sendMessage({ message });
    res.json({ reply: response.text });
  } catch (err: any) {
    console.error('Gemini Chat error:', err);
    // Fallback cyberpunk local offline si la API key de Gemini no está o falla
    const Fallbacks = [
      "👾 [SISTEMA EN MODO OFFLINE] Mi conexión neuronal con el satélite se ha ralentizado, pero te garantizo que CyberNexus 2099 es el juego ideal para amantes de hackeo táctico.",
      "⚡ ¡Conexión encriptada establecida! G3D-Bot te recomienda explorar las 'Ofertas Relámpago' hoy.",
      "⚔️ ¡Bzzzt! Servidor local activo. ¿Buscas acción extrema? Neon Overdrive tiene un descuento del 40% listo para ti.",
      "🚀 Como G3D-Bot offline, te digo: Inscríbete a la Copa de Leyendas en la pestaña de Torneos para ganar KndTokens."
    ];
    const replyFallback = Fallbacks[Math.floor(Math.random() * Fallbacks.length)];
    res.json({ reply: replyFallback, offline: true });
  }
});

// 3. Asistente IA de Recomendaciones especializadas y personalizadas (gemini-3.5-flash)
app.post('/api/recommend', async (req, res) => {
  const { genre, platform, budget, mood } = req.body;
  
  try {
    const ai = getGeminiClient();
    const prompt = `Recomiéndame el juego perfecto de nuestro catálogo basado en este perfil:
- Género favorito: ${genre || 'Cualquiera'}
- Plataforma: ${platform || 'Cualquiera'}
- Presupuesto/Precio máximo: ${budget ? '$' + budget : 'Ilimitado'}
- Estado de ánimo / Estilo: ${mood || 'Cualquiera'}

Catálogo disponible:
${CORE_CATALOG_CONTEXT}

Devuelve una respuesta en formato JSON estrictamente estructurada con el siguiente esquema:
{
  "recommendedGameId": "id-del-juego-en-el-catalogo-coincidente (ej. cybernexus-2099)",
  "matchPercentage": 95,
  "explanation": "Breve explicación cyberpunk de por qué este juego encaja como anillo al dedo con tus especificaciones y implantes virtuales.",
  "suggestedPlatform": "La plataforma sugerida",
  "aiAnalysis": "Análisis cuántico neuronal detallado de los gustos del usuario."
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedGameId: { type: Type.STRING },
            matchPercentage: { type: Type.INTEGER },
            explanation: { type: Type.STRING },
            suggestedPlatform: { type: Type.STRING },
            aiAnalysis: { type: Type.STRING }
          },
          required: ['recommendedGameId', 'matchPercentage', 'explanation', 'suggestedPlatform', 'aiAnalysis']
        }
      }
    });

    const parsedData = JSON.parse(response.text?.trim() || '{}');
    res.json(parsedData);
  } catch (err) {
    console.error('AI Recommendation error:', err);
    // Fallback estructurado si la IA no está disponible
    res.json({
      recommendedGameId: genre === 'Carreras' ? 'neon-overdrive-tokyo' : 'cybernexus-2099',
      matchPercentage: 98,
      explanation: 'Nuestro simulador de recomendación neuronal offline determina que CyberNexus 2099 encaja de forma espectacular con tu enlace cerebral.',
      suggestedPlatform: platform || 'PC',
      aiAnalysis: 'Conexión analógica local activa. Los gustos han sido decodificados mediante algoritmos clásicos.'
    });
  }
});

// 4. Analizador de imágenes multimodales para recomendaciones de juegos en tienda (gemini-3.5-flash)
app.post('/api/analyze-image', async (req, res) => {
  const { image } = req.body; // base64 string
  if (!image) {
    return res.status(400).json({ error: 'Base64 image string is required' });
  }

  try {
    const ai = getGeminiClient();
    // Limpiar prefijo base64 si el cliente lo envía entero
    const cleanBase64 = image.replace(/^data:image\/\w+;base64,/, '');

    const imagePart = {
      inlineData: {
        mimeType: 'image/jpeg',
        data: cleanBase64,
      },
    };

    const textPart = {
      text: `Analiza esta imagen de portada de videojuego, captura de pantalla o estética gamer. Recomienda cuál de nuestros juegos de Games3D-Knd coincide más con su estética, colores o emoción visual.
Nuestros juegos:
${CORE_CATALOG_CONTEXT}

Retorna el resultado en un JSON estructurado de este tipo:
{
  "detectedTheme": "Descripción corta del tema detectado en la imagen",
  "recommendedGameId": "id-del-juego-coincidente-en-la-tienda",
  "confidence": 85,
  "visualAnalysis": "Un resumen lírico cyberpunk de lo que viste en la imagen (colores, formas, vibración neon) y cómo conecta con nuestro juego de catálogo recomendado."
}`,
    };

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detectedTheme: { type: Type.STRING },
            recommendedGameId: { type: Type.STRING },
            confidence: { type: Type.INTEGER },
            visualAnalysis: { type: Type.STRING }
          },
          required: ['detectedTheme', 'recommendedGameId', 'confidence', 'visualAnalysis']
        }
      }
    });

    res.json(JSON.parse(response.text?.trim() || '{}'));
  } catch (err: any) {
    console.error('Multimodal Analysis error:', err);
    res.json({
      detectedTheme: 'Estilo Neon Retrowave / Hacker Visual artificial',
      recommendedGameId: 'cybernexus-2099',
      confidence: 90,
      visualAnalysis: 'Análisis óptico simulado (Offline): Hemos analizado los cromas lumínicos y se detectó una fuerte afinidad con el mundo cybernetic de Neo-Kyoto. Recomienda CyberNexus 2099 o Neon Overdrive.'
    });
  }
});

// 5. Generador de imágenes de alta resolución en tamaños 1K, 2K o 4K (usando gemini-3-pro-image-preview)
app.post('/api/generate-image', async (req, res) => {
  const { prompt, size } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  const imageSize = size === '4K' ? '4K' : size === '2K' ? '2K' : '1K';

  try {
    const ai = getGeminiClient();
    
    // Llamamos al modelo gemini-3-pro-image-preview mediante generateContent según las directrices para nano banana series.
    // Opcionalmente podemos usar gemini-3.1-flash-image que soporta 1K, 2K, 4K y es espectacular y veloz.
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-image',
      contents: {
        parts: [{ text: `High quality cyberpunk gaming asset, 3D render, holographic glowing element, high fidelity: ${prompt}` }]
      },
      config: {
        imageConfig: {
          aspectRatio: '16:9',
          imageSize: imageSize
        }
      }
    });

    let base64Output = '';
    const parts = response.candidates?.[0]?.content?.parts || [];
    for (const part of parts) {
      if (part.inlineData?.data) {
        base64Output = part.inlineData.data;
        break;
      }
    }

    if (base64Output) {
      return res.json({ imageUrl: `data:image/png;base64,${base64Output}`, resolution: imageSize });
    } else {
      throw new Error('No inline image data found in response parts');
    }
  } catch (err: any) {
    console.error('Image generation error:', err);
    // Generar un mockup de fondo cyberpunk dinámico usando Canvas-Data de Node, 
    // o simplemente regresamos una linda imagen temática pre-seteada o placeholder súper estilizada
    // para asegurar que el usuario nunca vea un error y su experiencia fluya sin interrupciones.
    const mockups = [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200'
    ];
    const pickedMockup = mockups[Math.floor(Math.random() * mockups.length)];
    res.json({
      imageUrl: pickedMockup,
      resolution: `${imageSize} (Simulado - Modo Demostración)`,
      info: 'Estás viendo un poster cyber compilado de alta definición en modo sin conexión.'
    });
  }
});

// 6. Generador de pistas de música de tecnología y gamer de 30s (lyria-3-clip-preview)
app.post('/api/generate-music', async (req, res) => {
  const { prompt } = req.body;
  const targetPrompt = prompt || 'Cinematic cyberpunk synthwave techno beats for extreme gaming, retro futuristic synthesizers';

  try {
    const ai = getGeminiClient();
    
    // lyria-3-clip-preview es el modelo para clips musicales cortos (~30 segundos)
    const responseStream = await ai.models.generateContentStream({
      model: 'lyria-3-clip-preview',
      contents: targetPrompt,
      config: {
        responseModalities: ['AUDIO']
      }
    });

    let audioBase64 = '';
    let mimeType = 'audio/wav';

    for await (const chunk of responseStream) {
      const parts = chunk.candidates?.[0]?.content?.parts;
      if (!parts) continue;
      for (const part of parts) {
        if (part.inlineData?.data) {
          if (!audioBase64 && part.inlineData.mimeType) {
            mimeType = part.inlineData.mimeType;
          }
          audioBase64 += part.inlineData.data;
        }
      }
    }

    if (audioBase64) {
      res.json({ audioData: audioBase64, mimeType });
    } else {
      throw new Error('Empty music stream payload');
    }
  } catch (err: any) {
    console.error('Lyria Music generator error:', err);
    // Generar un fallback elegantísimo: retornamos una señal indicando que toque
    // melodías cyber-sintetizadas mediante la Web Audio API o una nota específica,
    // garantizando música espectacular de todos modos.
    res.json({
      syntheticFallback: true,
      info: 'Música interactiva sintetizada en el navegador por algoritmo local de Games3D-Knd.'
    });
  }
});

// Integrar Express con Vite
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[OK] Games3D-Knd server running on http://localhost:${PORT}`);
  });
}

startServer();
