export interface Game {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  discount?: number;
  image: string;
  gallery: string[];
  genre: string;
  platforms: string[];
  category: string;
  releaseDate: string;
  gameplayVideo: string;
  features: string[];
  developer: string;
  publisher: string;
  size: string;
  specs: {
    minimum: string;
    recommended: string;
  };
}

export interface Category {
  name: string;
  slug: string;
  icon: string;
  color: string;
  description: string;
}

export interface Tournament {
  id: string;
  title: string;
  game: string;
  date: string;
  status: 'upcoming' | 'ongoing' | 'finished';
  description: string;
  prizePool: string;
  maxTeams: number;
  registeredTeams: number;
  image: string;
  rules: string[];
  schedule: string[];
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  comment: string;
  verified: boolean;
  date: string;
  likes: number;
  platform: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  avatar: string;
  category: string;
  image: string;
  reads: number;
  likes: number;
  comments: {
    id: string;
    author: string;
    avatar: string;
    comment: string;
    date: string;
  }[];
}

export interface ForumPost {
  id: string;
  title: string;
  author: string;
  avatar: string;
  content: string;
  category: string;
  date: string;
  likes: number;
  replies: number;
  tags: string[];
}

export interface CartItem {
  game: Game;
  quantity: number;
  platform: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}
