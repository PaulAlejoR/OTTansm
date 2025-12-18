// src/types/perfiles.ts
export interface PerfilUsuario {
  id: string;
  userId: string;
  nombre: string;
  avatarUrl: string;
  esNinos: boolean;
  esActivo: boolean;
  esPrincipal: boolean;
  restriccionEdad?: number;
  idioma: string;
  autoplay: boolean;
  calidad: 'auto' | '1080p' | '720p' | '480p' | '360p';
  historialActivo: boolean;
  watchHistory: WatchHistoryItem[];
  favoritos: string[];
  continuarViendo: ContinuarViendoItem[];
  createdAt: string;
  updatedAt: string;
  lastUsedAt: string;
}

export interface WatchHistoryItem {
  id: string;
  videoId: string;
  videoTitle: string;
  thumbnailUrl: string;
  channelName: string;
  watchedAt: string;
  progress: number;
  duration: number;
}

export interface ContinuarViendoItem {
  id: string;
  videoId: string;
  videoTitle: string;
  thumbnailUrl: string;
  channelName: string;
  progress: number;
  duration: number;
  lastWatchedAt: string;
}

export interface CrearPerfilDto {
  nombre: string;
  avatarUrl: string;
  esNinos?: boolean;
  restriccionEdad?: number;
  idioma?: string;
  autoplay?: boolean;
  calidad?: 'auto' | '1080p' | '720p' | '480p' | '360p';
}

export interface ActualizarPerfilDto {
  nombre?: string;
  avatarUrl?: string;
  esNinos?: boolean;
  restriccionEdad?: number;
  idioma?: string;
  autoplay?: boolean;
  calidad?: 'auto' | '1080p' | '720p' | '480p' | '360p';
  historialActivo?: boolean;
}

export interface PerfilConUsuario extends PerfilUsuario {
  usuario: {
    id: string;
    email: string;
    username: string;
    planSubscripcion: string;
  };
}

export interface PerfilStats {
  perfilId: string;
  totalVideosVistos: number;
  totalHorasVistas: number;
  categoriaMasVista: string;
  canalMasVisto: string;
  promedioTiempoSesion: number;
  videosGuardados: number;
}

export const AVATARES_DISPONIBLES = [
  '/avatars/avatar-1.png',
  '/avatars/avatar-2.png',
  '/avatars/avatar-3.png',
  '/avatars/avatar-4.png',
  '/avatars/avatar-5.png',
  '/avatars/avatar-6.png',
  '/avatars/avatar-kids-1.png',
  '/avatars/avatar-kids-2.png',
  '/avatars/avatar-kids-3.png',
] as const;

export type AvatarDisponible = (typeof AVATARES_DISPONIBLES)[number];
