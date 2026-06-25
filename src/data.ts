import { Game, Category, Tournament, Review, BlogPost, ForumPost } from './types';

export const CATEGORIES: Category[] = [
  { name: 'Acción', slug: 'accion', icon: 'Sword', color: 'from-pink-500 to-rose-600', description: 'Juegos de ritmo rápido con combate táctico y reflejos cibernéticos.' },
  { name: 'Aventura', slug: 'aventura', icon: 'Map', color: 'from-purple-500 to-indigo-600', description: 'Explora vastos biomas virtuales y realidades paralelas en mundos ricos.' },
  { name: 'RPG', slug: 'rpg', icon: 'Sparkles', color: 'from-blue-500 to-cyan-600', description: 'Evoluciona tus implantes cibernéticos, forja tu rol y toma decisiones críticas.' },
  { name: 'Shooter', slug: 'shooter', icon: 'Target', color: 'from-amber-500 to-red-600', description: 'Desenfunda tu plasma e intercambia disparos en arenas urbanas futuristas.' },
  { name: 'Deportes', slug: 'deportes', icon: 'Activity', color: 'from-green-500 to-emerald-600', description: 'Disciplinas físicas e interacciones holográficas de alta velocidad.' },
  { name: 'Simulación', slug: 'simulacion', icon: 'Cpu', color: 'from-teal-500 to-cyan-500', description: 'Sistemas artificiales para pilotar naves interestelares y controlar colonias.' },
  { name: 'Carreras', slug: 'carreras', icon: 'Zap', color: 'from-violet-500 to-fuchsia-600', description: 'Deslízate en hipervías magnéticas neon a velocidades supersónicas.' },
  { name: 'Indie', slug: 'indie', icon: 'Heart', color: 'from-yellow-500 to-amber-500', description: 'Historias alternativas creadas por células de hackers e insurgentes creativos.' },
];

export const GAMES: Game[] = [
  {
    id: 'cybernexus-2099',
    title: 'CyberNexus 2099',
    description: 'En el corazón de Neo-Kyoto, las megacorporaciones gobiernan desde sus rascacielos flotantes mientras las bandas controlan las cloacas de fibra óptica. Como hacker insurgente, implántate nanobots, domina la espada de luz fractal y reescribe la Matrix urbana.',
    price: 49.99,
    originalPrice: 69.99,
    rating: 4.8,
    reviewsCount: 1420,
    discount: 28,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600'
    ],
    genre: 'RPG',
    platforms: ['PS5', 'PC', 'XBOX Series X', 'Hologrid'],
    category: 'rpg',
    releaseDate: '2026-04-12',
    gameplayVideo: 'https://www.w3schools.com/html/mov_bbb.mp4',
    features: ['Gráficos Ray Tracing de 3ª generación', 'Toma de decisiones con 12 finales alternativos', 'Banda sonora Synthwave interactiva'],
    developer: 'Knd CyberLabs',
    publisher: 'Games3D-Knd Publishing',
    size: '85 GB',
    specs: {
      minimum: 'Windows 10, Intel i5-11400 / Ryzen 5 3600, RTX 3060, 16GB RAM',
      recommended: 'Windows 11, Intel i7-13700 / Ryzen 7 7700X, RTX 4070 Ti, 32GB RAM'
    }
  },
  {
    id: 'aetherblade-chronicles',
    title: 'AetherBlade Chronicles',
    description: 'Une la esgrima medieval con la nanotecnología cuántica. Balancea la AetherBlade, un filo forjado con plasma puro y materia oscura refinada, cruzando ruinas flotantes y derrotando guardianes mecánicos primigenios.',
    price: 39.99,
    rating: 4.7,
    reviewsCount: 890,
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=600'
    ],
    genre: 'Acción',
    platforms: ['PC', 'PS5', 'Nintendo Switch Lite'],
    category: 'accion',
    releaseDate: '2025-11-20',
    gameplayVideo: 'https://www.w3schools.com/html/movie.mp4',
    features: ['Combate hack & slash de ultra-precisión', 'Física de partículas interactivas en 3D', 'Multijugador Cooperativo local y online'],
    developer: 'Antigravity Studio',
    publisher: 'Games3D-Knd Publishing',
    size: '42 GB',
    specs: {
      minimum: 'Windows 10, Intel i5, GTX 1660 Super, 12GB RAM',
      recommended: 'Windows 11, Intel i7, RTX 4060, 16GB RAM'
    }
  },
  {
    id: 'neon-overdrive-tokyo',
    title: 'Neon Overdrive: Tokyo Racer',
    description: 'Conduce superdeportivos propulsados por antimateria bajo la lluvia ácida de un Tokio futurista. Con físicas de deriva gravitacional e hiper-boosts, este juego redefine la velocidad arcade futurista.',
    price: 29.99,
    originalPrice: 49.99,
    rating: 4.9,
    reviewsCount: 2150,
    discount: 40,
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=600'
    ],
    genre: 'Carreras',
    platforms: ['PS5', 'PC', 'XBOX Series X', 'VR Deck'],
    category: 'carreras',
    releaseDate: '2026-02-05',
    gameplayVideo: 'https://www.w3schools.com/html/mov_bbb.mp4',
    features: ['Soporte para VR inmersiva de 360 grados', 'Más de 50 pistas magnéticas neon', 'Personalización extrema de chasis y propulsores'],
    developer: 'Quantum Thrust',
    publisher: 'Apex Digital',
    size: '60 GB',
    specs: {
      minimum: 'Windows 10, Ryzen 5, GTX 1070, 8GB RAM',
      recommended: 'Windows 11, Ryzen 7, RTX 3070, 16GB RAM'
    }
  },
  {
    id: 'void-conquest-hegemony',
    title: 'Void Conquest: Galactic Hegemony',
    description: 'Comanda armadas interestelares masivas en un universo procedimental hiperrealista. Negocia tratados galácticos, construye destructores estelares orbitales y extrae deuterio de gigantes gaseosos.',
    price: 59.99,
    rating: 4.5,
    reviewsCount: 740,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600'
    ],
    genre: 'Simulación',
    platforms: ['PC', 'Hologrid'],
    category: 'simulacion',
    releaseDate: '2026-05-18',
    gameplayVideo: 'https://www.w3schools.com/html/movie.mp4',
    features: ['Modo Campaña de escala macro-estratégica', 'Motor cuántico procedimental (billones de estrellas)', 'Simulación de vuelo orbital realista'],
    developer: 'Cosmos Theory',
    publisher: 'Nebula Vanguard',
    size: '110 GB',
    specs: {
      minimum: 'Windows 10, Intel i7-8700, GTX 1080 Ti, 16GB RAM',
      recommended: 'Windows 11, Intel i9-12900, RTX 3080 Ti, 32GB RAM'
    }
  },
  {
    id: 'hacker-protocol-synthetica',
    title: 'Synthetica: Protocolo Rebelde',
    description: 'Un RPG táctico isométrico de estilo Cyberpunk/Retro-Wave. Infíltrate en los servidores cuánticos de Omnicorp, roba bases de datos genéticas, recluta ciborgs rebeldes y hackea la infraestructura de la ciudad en tiempo real.',
    price: 19.99,
    originalPrice: 24.99,
    rating: 4.6,
    reviewsCount: 610,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1562813733-b31f71025d54?auto=format&fit=crop&q=80&w=600'
    ],
    genre: 'RPG',
    platforms: ['PC', 'PS5', 'Nintendo Switch', 'Android Custom OS'],
    category: 'rpg',
    releaseDate: '2026-01-15',
    gameplayVideo: 'https://www.w3schools.com/html/mov_bbb.mp4',
    features: ['Modo de pirateo en Realidad Aumentada interactiva', 'Entornos totalmente destructibles estilo voxel', 'Doblaje en español latino neutro futurista'],
    developer: 'Knd CyberLabs',
    publisher: 'Games3D-Knd Publishing',
    size: '18 GB',
    specs: {
      minimum: 'Windows 10, Intel i3, GTX 1050, 8GB RAM',
      recommended: 'Windows 11, Intel i5, RTX 2060, 16GB RAM'
    }
  },
  {
    id: 'quantum-rift-time',
    title: 'Quantum Rift: Ecoes of Time',
    description: 'Resuelve enigmas temporales y ábrete paso combatiendo a través de fallas dimensionales en este shooter/aventura de ciencia ficción. Controla el flujo del tiempo para ralentizar proyectiles y rebotar energía pulsada.',
    price: 44.99,
    rating: 4.4,
    reviewsCount: 520,
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&q=80&w=600'
    ],
    genre: 'Aventura',
    platforms: ['PC', 'PS5', 'XBOX Series X'],
    category: 'aventura',
    releaseDate: '2026-03-30',
    gameplayVideo: 'https://www.w3schools.com/html/movie.mp4',
    features: ['Habilidad de manipulación temporal dinámica (retroceder/acelerar)', 'Puzles de portales físicos complejos', 'Motor de audio binaural ultra-inmersivo'],
    developer: 'Apex Chronology',
    publisher: 'Games3D-Knd Publishing',
    size: '35 GB',
    specs: {
      minimum: 'Windows 10, AMD Ryzen 3, GTX 1660, 8GB RAM',
      recommended: 'Windows 11, AMD Ryzen 5, RTX 3060, 16GB RAM'
    }
  },
  {
    id: 'omega-strike-arena',
    title: 'Omega Strike: Strike Force',
    description: 'Disparos tácticos competitivos rápidos en arenas holográficas. Elige héroes cibernéticos con habilidades activas y pasivas exclusivas (camuflaje óptico, escudos balísticos de plasma, radar neuronal).',
    price: 34.99,
    originalPrice: 44.99,
    rating: 4.8,
    reviewsCount: 3120,
    discount: 22,
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=600'
    ],
    genre: 'Shooter',
    platforms: ['PC', 'PS5', 'XBOX Series X', 'Hologrid'],
    category: 'shooter',
    releaseDate: '2025-09-10',
    gameplayVideo: 'https://www.w3schools.com/html/mov_bbb.mp4',
    features: ['Servidores multijugador con tick rate de 128Hz cibernéticos', 'Antitrampas por Inteligencia Artificial integrado', 'Sistema de Torneos internos con premios Directos'],
    developer: 'Hologram Combat',
    publisher: 'Apex Esports',
    size: '48 GB',
    specs: {
      minimum: 'Windows 10, Core i5, GTX 1060, 12GB RAM',
      recommended: 'Windows 11, Core i7, RTX 3060 Ti, 16GB RAM'
    }
  },
  {
    id: 'holo-rider-hover',
    title: 'Neo-Vortex: Extreme Hoverboard',
    description: 'Súbete a un deslizador electromagnético y ejecuta trucos alucinantes desafiando la gravedad en parques flotantes suspendidos por campos de plasma flotantes. Realiza saltos estratosféricos y acrobacias acelerando a más de 300 km/h.',
    price: 24.99,
    rating: 4.3,
    reviewsCount: 390,
    image: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=600',
    gallery: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600'
    ],
    genre: 'Deportes',
    platforms: ['PS5', 'PC', 'Nintendo Switch'],
    category: 'deportes',
    releaseDate: '2026-05-01',
    gameplayVideo: 'https://www.w3schools.com/html/movie.mp4',
    features: ['Control giroscópico avanzado de acrobacias', 'Banda sonora de drum & bass cibernético interactivo', 'Competencia de fantasmas a escala mundial'],
    developer: 'Aero Sports Lab',
    publisher: 'Games3D-Knd Publishing',
    size: '22 GB',
    specs: {
      minimum: 'Windows 10, Core i3, GTX 1050, 8GB RAM',
      recommended: 'Windows 11, Core i5, RTX 3050, 16GB RAM'
    }
  }
];

export const TOURNAMENTS: Tournament[] = [
  {
    id: 'cybercup-2026',
    title: 'Liga de Leyendas: Neo-Kyoto CyberCup',
    game: 'Omega Strike: Strike Force',
    date: 'Julio 15, 2026',
    status: 'upcoming',
    description: 'El mayor acontecimiento de esports holográficos del año. Enfrenta a los 32 equipos de élite mundial por la corona digital y premios en criptocredenciales.',
    prizePool: '$50,000 USD + KndTokens',
    maxTeams: 64,
    registeredTeams: 42,
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600',
    rules: [
      'Equipos compuestos exclusivamente por 5 jugadores activos.',
      'Prohibido el uso de implantes cibernéticos externos o macros del cliente.',
      'Las llaves clasificatorias se jugarán al mejor de 3 (Bo3).'
    ],
    schedule: [
      '15 de Julio: Ronda de 64 (Grupos)',
      '18 de Julio: Octavos y Cuartos de final',
      '20 de Julio: Gran Final en Vivo holográfico'
    ]
  },
  {
    id: 'gravitydrift-tokyo',
    title: 'GravityDrift Tokyo Nitro Grand Prix',
    game: 'Neon Overdrive: Tokyo Racer',
    date: 'Julio 29, 2026',
    status: 'upcoming',
    description: 'Desafía las leyes de la física orbital conduciendo en los túneles magnéticos de Neo Tokyo. Evento abierto al público, clasifica por tiempos del circuito.',
    prizePool: '$15,000 USD + Skin Neon Exclusiva',
    maxTeams: 128,
    registeredTeams: 115,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600',
    rules: [
      'Vehículos limitados a un peso máximo de propulsión antimateria de clase C.',
      'Configuraciones predeterminadas de amortiguación magnética permitidas.',
      'Clasificación por contrarreloj directa.'
    ],
    schedule: [
      '29 de Julio: Pruebas Contrarreloj clasificatorias',
      '31 de Julio: Carrera de los Mejores 16 en Red Virtual'
    ]
  },
  {
    id: 'cyberwars-active',
    title: 'Invitacional de hackers: Synthetica 2026',
    game: 'CyberNexus 2099',
    date: 'Junio 10, 2026',
    status: 'finished',
    description: 'Encuentro secreto de hackers en un mapa de infiltración cooperativa. Se coronó al equipo "RootInsurgents" como campeones absolutos al descifrar el mainframe en 14 minutos.',
    prizePool: '$10,000 USD',
    maxTeams: 32,
    registeredTeams: 32,
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600',
    rules: [
      'Formato muerte súbita 4v4 cooperativo.',
      'Software de hackeo interno preaprobado.',
      'Penetración de cortafuegos en tiempo real con penalizaciones de latencia.'
    ],
    schedule: [
      'Completado'
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'nexus-update-leak',
    title: 'EXCLUSIVA: Filtración de la mega actualización para CyberNexus 2099',
    excerpt: 'Fuentes internas de Knd CyberLabs sugieren que un enorme parche de Realidad Integrada está por aterrizar. Nuevos citoesqueletos y misiones secundarias en la Estratosfera flotante.',
    content: 'Un consorcio anónimo de piratas criptográficos ha extraído de los servidores de desarrollo de Knd CyberLabs lo que aparenta ser el mapa de ruta definitivo para el parche 2.5 "Neon Ascendancy". Se especula que la actualización ampliará la región jugable añadiendo los distritos corporativos superiores de Neo-Kyoto, permitiendo a los jugadores asaltar búnkeres de servidores cuánticos usando planeadores electromagnéticos. Además, se integrará una nueva línea de modificadores biológicos cerebrales que aumentan el tiempo de enfoque de disparo ralentizado. La distribuidora oficial Games3D-Knd no ha negado ni confirmado estos datos, pero ha programado una transmisión para el próximo viernes.',
    date: '2026-06-18',
    author: 'V-Hacker99',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&h=100&w=100',
    category: 'Lanzamientos',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600',
    reads: 4210,
    likes: 850,
    comments: [
      { id: 'c1', author: 'NetRunner_Pink', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&h=100&w=100', comment: '¡Increíble! Es justo lo que necesitábamos, ojalá añadan más armas corpo.', date: '2026-06-18' },
      { id: 'c2', author: 'Cyborg_Samurai', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&h=100&w=100', comment: 'Espero que mejoren el rendimiento físico en VR Decks.', date: '2026-06-19' }
    ]
  },
  {
    id: 'next-gen-vr-hologrid',
    title: 'El auge del Hologrid: ¿Sustituirá al PC Gamer convencional?',
    excerpt: 'Analizamos las nuevas patentes de proyección cuántica retinal de Games3D-Knd y su impacto en la industria de los videojuegos holográficos.',
    content: 'Por más de tres décadas, el monitor de pantalla plana ha reinado en el escritorio gamer. No obstante, las proyecciones estereoscópicas por ondas gravitatorias cuánticas han madurado. El ecosistema "Hologrid" permite enfocar haces de fotones de baja excitación directamente en la córnea, brindando un campo visual verdaderamente tridimiensional de profundidad finita sin mareos. Analizamos los requisitos de procesamiento: la necesidad de calcular trayectorias de partículas mediante trazado neuronal requiere aceleradoras híbridas avanzadas integradas en los cascos. Esto eliminaría por completo la necesidad de chasis pesados, portando todo el procesamiento a la nube en servidores distribuidos de baja latencia.',
    date: '2026-06-12',
    author: 'TechAnalyst_X',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&h=100&w=100',
    category: 'Tecnología',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600',
    reads: 3120,
    likes: 670,
    comments: []
  }
];

export const FORUM_POSTS: ForumPost[] = [
  {
    id: 'fp-1',
    title: '¿Cuál es el mejor Cyber-Build para hackear Omnicorp en CyberNexus?',
    author: 'Glitch_Daemon',
    avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&h=100&w=100',
    content: 'He estado intentando infiltrarme en el servidor B-78 usando un implante neuronal biológico de grado 3, pero los cortafuegos policiales de Omnicorp me detectan muy rápido. ¿Tienen recomendaciones sobre qué amplificadores de latencia fría usar o qué armas electromagnéticas empuñar de soporte?',
    category: 'Foro Gamer',
    date: '2026-06-20',
    likes: 124,
    replies: 15,
    tags: ['Estrategias', 'CyberNexus-2099', 'Implantes']
  },
  {
    id: 'fp-2',
    title: 'Inscripción de equipos para la CyberCup 2026: ¡Buscamos Tanque!',
    author: 'Slayers_Captain',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&h=100&w=100',
    content: 'Nuestro equipo formado para Omega Strike ya tiene a 4 hackers tácticos de élite y soporte médico holográfico. Nos falta un Tanque cibernético con escudo de plasma pesado integrado de nivel >40. ¡Interesados responder con estadísticas registradas de la arena!',
    category: 'Creación de Equipos',
    date: '2026-06-21',
    likes: 83,
    replies: 28,
    tags: ['Torneo', 'Reclutamiento', 'Omega-Strike']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r-1',
    author: 'Xenon_Runner_9',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&h=100&w=100',
    rating: 5,
    comment: '¡El mejor catálogo de videojuegos futuristas sin intermediarios de la red cuántica! Compré CyberNexus 2099 y la descarga súper rápida se activó al instante en mi cuenta de Hologrid.',
    verified: true,
    date: '2026-06-21',
    likes: 42,
    platform: 'PC'
  },
  {
    id: 'r-2',
    author: 'Nebula_Kween',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&h=100&w=100',
    rating: 5,
    comment: 'La interfaz es ultra-cyberpunk. El sistema de recomendación por inteligencia artificial clavó mis gustos enviándome directo hacia Tokyo Racer. El descuento de ofertas relámpago fue asombroso.',
    verified: true,
    date: '2026-06-20',
    likes: 19,
    platform: 'PS5'
  },
  {
    id: 'r-3',
    author: 'Spike_Retro',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&h=100&w=100',
    rating: 4,
    comment: 'Gran comunidad para inscribirse en torneos gamer presenciales o virtuales. Las especificaciones mínimas listadas me ayudaron a saber si mi pc obsoleta soportaba el Void Conquest.',
    verified: false,
    date: '2026-06-18',
    likes: 8,
    platform: 'XBOX Series X'
  }
];
