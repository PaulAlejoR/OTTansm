// ============================================================================
// Playlist Mappers - Transform API data to UI models
// ============================================================================

import type {
  IPlaylistResponse,
  IVideoInPlaylist,
  PlaylistVisibility,
} from '@/types/playlist.types';

// ============================================================================
// Types for UI
// ============================================================================

export interface PlaylistCardData {
  id: string;
  name: string;
  description?: string;
  thumbnailUrl?: string;
  videosCount: number;
  viewsCount: number;
  likesCount: number;
  visibility: PlaylistVisibility;
  ownerName?: string;
  ownerAvatar?: string;
  isOwner: boolean;
  createdAt: Date;
  firstVideoThumbnail?: string;
}

export interface PlaylistVideoItem {
  id: string;
  videoId: string;
  position: number;
  title: string;
  thumbnailUrl?: string;
  duration?: number;
  durationFormatted: string;
  viewsCount: number;
  channelName?: string;
  channelSlug?: string;
  status: string;
  addedAt: Date;
}

export interface PlaylistDetail extends PlaylistCardData {
  userId: string;
  updatedAt: Date;
  videos: PlaylistVideoItem[];
  totalDuration: number;
  totalDurationFormatted: string;
}

// ============================================================================
// Mappers
// ============================================================================

/**
 * Mapear respuesta de playlist a datos de tarjeta
 */
export function mapPlaylistToCard(playlist: IPlaylistResponse): PlaylistCardData {
  return {
    id: playlist.id,
    name: playlist.name,
    description: playlist.description,
    thumbnailUrl: playlist.thumbnailUrl,
    videosCount: playlist.videosCount,
    viewsCount: playlist.viewsCount,
    likesCount: playlist.likesCount,
    visibility: playlist.visibility,
    ownerName: playlist.user?.username,
    ownerAvatar: playlist.user?.avatarUrl,
    isOwner: playlist.isOwner || false,
    createdAt: new Date(playlist.createdAt),
    firstVideoThumbnail: playlist.videos?.[0]?.video?.thumbnailUrl,
  };
}

/**
 * Mapear video en playlist a item de UI
 */
export function mapPlaylistVideoToItem(item: IVideoInPlaylist): PlaylistVideoItem {
  const duration = item.video?.duration || 0;
  
  return {
    id: item.id,
    videoId: item.videoId,
    position: item.position,
    title: item.video?.title || 'Video no disponible',
    thumbnailUrl: item.video?.thumbnailUrl,
    duration,
    durationFormatted: formatDuration(duration),
    viewsCount: item.video?.viewsCount || 0,
    channelName: item.video?.channel?.name,
    channelSlug: item.video?.channel?.slug,
    status: item.video?.status || 'unknown',
    addedAt: new Date(item.createdAt),
  };
}

/**
 * Mapear respuesta de playlist a detalle completo
 */
export function mapPlaylistToDetail(playlist: IPlaylistResponse): PlaylistDetail {
  const videos = (playlist.videos || []).map(mapPlaylistVideoToItem);
  const totalDuration = videos.reduce((sum, v) => sum + (v.duration || 0), 0);

  return {
    ...mapPlaylistToCard(playlist),
    userId: playlist.userId,
    updatedAt: new Date(playlist.updatedAt),
    videos,
    totalDuration,
    totalDurationFormatted: formatDuration(totalDuration),
  };
}

/**
 * Mapear array de playlists a tarjetas
 */
export function mapPlaylistsToCards(playlists: IPlaylistResponse[]): PlaylistCardData[] {
  return playlists.map(mapPlaylistToCard);
}

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Formatear duración en segundos a string legible
 */
export function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return '0:00';

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Formatear número de vistas
 */
export function formatViewsCount(views: number): string {
  if (views >= 1_000_000) {
    return `${(views / 1_000_000).toFixed(1)}M`;
  }
  if (views >= 1_000) {
    return `${(views / 1_000).toFixed(1)}K`;
  }
  return views.toString();
}

/**
 * Obtener label de visibilidad
 */
export function getVisibilityLabel(visibility: PlaylistVisibility): string {
  const labels: Record<PlaylistVisibility, string> = {
    public: 'Pública',
    private: 'Privada',
    unlisted: 'No listada',
  };
  return labels[visibility] || visibility;
}

/**
 * Obtener descripción de visibilidad
 */
export function getVisibilityDescription(visibility: PlaylistVisibility): string {
  const descriptions: Record<PlaylistVisibility, string> = {
    public: 'Cualquier persona puede ver esta playlist',
    private: 'Solo tú puedes ver esta playlist',
    unlisted: 'Solo quienes tengan el enlace pueden ver esta playlist',
  };
  return descriptions[visibility] || '';
}

/**
 * Generar thumbnail de playlist
 * Si no hay thumbnail, usa el del primer video o un placeholder
 */
export function getPlaylistThumbnail(playlist: PlaylistCardData): string {
  if (playlist.thumbnailUrl) return playlist.thumbnailUrl;
  if (playlist.firstVideoThumbnail) return playlist.firstVideoThumbnail;
  return '/images/playlist-placeholder.jpg';
}

/**
 * Calcular tiempo estimado para ver toda la playlist
 */
export function getEstimatedWatchTime(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  if (hours > 0) {
    return `${hours}h ${minutes}min`;
  }
  return `${minutes} min`;
}
