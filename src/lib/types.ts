export interface State {
  id: string;
  name: string;
  acronym: string; // Ex: "MA", "BA", "SP", "RJ"
}

export interface City {
  id: string;
  name: string;
  stateId: string;
}

export interface Artist {
  id: string;
  name: string;
  bio: string;
  photoUrl: string;
  instagram?: string;
  spotify?: string;
  youtube?: string;
  cityId: string;
  history: string; // Relevância histórica / trajetória
}

export interface Collective {
  id: string;
  name: string;
  history: string;
  members: string[];
  cityId: string;
  photoUrl: string;
  instagram?: string;
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  capacity?: number;
  cityId: string;
  history: string;
  photoUrl: string;
}

export interface Event {
  id: string;
  title: string;
  date: string; // Formato YYYY-MM-DD
  time: string; // Formato HH:MM
  flyerUrl: string;
  description: string;
  cityId: string;
  venueId: string;
  artistIds: string[];
  collectiveIds: string[];
  category: 'Show' | 'Sound System' | 'Festival' | 'Palestra' | 'Encontro';
  price?: string; // Ex: "Grátis", "R$ 30,00"
}

export interface NewsArticle {
  id: string;
  title: string;
  body: string;
  excerpt: string;
  author: string;
  date: string; // Formato YYYY-MM-DD
  category: string;
  imageUrl: string;
  relatedEventId?: string;
  relatedArtistIds: string[];
}

export interface Coverage {
  id: string;
  title: string;
  eventId: string;
  photoGallery: string[]; // URLs de fotos de cobertura
  videoUrls?: string[]; // Links de vídeo (YouTube, etc.)
  credits: string; // Créditos fotográficos / videográficos
  date: string; // Formato YYYY-MM-DD
}
