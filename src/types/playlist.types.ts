// ============================================================================
// Playlist Types - Based on PLAYLIST.md documentation
// ============================================================================

// ============================================================================
// ENUMS
// ============================================================================

/**
 * Visibilidad de la playlist
 */
export enum PlaylistVisibility {
  PUBLIC = 'public',
  PRIVATE = 'private',
  UNLISTED = 'unlisted',
}

/**
 * Opciones de ordenamiento
 */
export enum PlaylistSortBy {
  CREATED_AT = 'createdAt',
  UPDATED_AT = 'updatedAt',
  NAME = 'name',
  VIDEOS_COUNT = 'videosCount',
  VIEWS_COUNT = 'viewsCount',
  LIKES_COUNT = 'likesCount',
}

/**
 * Orden de sort
 */
export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

// ============================================================================
// INTERFACES
// ============================================================================

/**
 * Usuario básico para relaciones
 */
export interface IPlaylistUser {
  id: string;
  username: string;
  avatarUrl?: string;
}

/**
 * Canal básico para relaciones
 */
export interface IPlaylistChannel {
  id: string;
  name: string;
  slug?: string;
  avatarUrl?: string;
}

/**
 * Video básico para mostrar en playlist
 */
export interface IPlaylistVideoInfo {
  id: string;
  title: string;
  slug?: string;
  thumbnailUrl?: string;
  posterUrl?: string;
  duration?: number;
  viewsCount: number;
  views?: number; // Alias for viewsCount
  status: string;
  channel?: IPlaylistChannel;
  createdAt?: string | Date;
}

/**
 * Video en playlist con posición
 */
export interface IVideoInPlaylist {
  id: string;
  videoId: string;
  position: number;
  createdAt: Date | string;
  video?: IPlaylistVideoInfo;
}

/**
 * Respuesta de playlist
 */
export interface IPlaylistResponse {
  id: string;
  userId: string;
  name: string;
  description?: string;
  thumbnailUrl?: string;
  visibility: PlaylistVisibility;
  videosCount: number;
  viewsCount: number;
  likesCount: number;
  createdAt: Date | string;
  updatedAt: Date | string;
  user?: IPlaylistUser;
  videos?: IVideoInPlaylist[];
  isOwner?: boolean;

  // Aliases for compatibility
  title?: string; // Alias for name
  videoCount?: number; // Alias for videosCount
  viewCount?: number; // Alias for viewsCount
  totalViews?: number; // Alias for viewsCount
  totalDuration?: number;
  isPublic?: boolean; // Derived from visibility === 'public'
}

/**
 * Metadatos de paginación
 */
export interface IPaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

/**
 * Respuesta paginada de playlists
 */
export interface IPaginatedPlaylists {
  data: IPlaylistResponse[];
  meta: IPaginationMeta;
}

/**
 * Respuesta paginada de videos en playlist
 */
export interface IPaginatedPlaylistVideos {
  data: IVideoInPlaylist[];
  meta: IPaginationMeta;
}

/**
 * Estadísticas de playlist
 */
export interface IPlaylistStats {
  totalPlaylists: number;
  publicPlaylists: number;
  privatePlaylists: number;
  unlistedPlaylists: number;
  totalVideosInPlaylists: number;
  totalViews: number;
}

/**
 * Resultado de agregar video
 */
export interface IAddVideoResult {
  playlistVideoId: string;
  playlistId: string;
  videoId: string;
  position: number;
  message: string;
}

/**
 * Resultado de agregar múltiples videos
 */
export interface IAddMultipleVideosResult {
  playlistId: string;
  added: number;
  message: string;
}

/**
 * Resultado de eliminar video
 */
export interface IRemoveVideoResult {
  message: string;
  playlistId: string;
  videoId: string;
}

/**
 * Resultado de reordenar
 */
export interface IReorderResult {
  message: string;
  playlistId: string;
  videosReordered: number;
}

/**
 * Resultado de cambiar visibilidad
 */
export interface IVisibilityResult {
  id: string;
  visibility: PlaylistVisibility;
  message: string;
}

// ============================================================================
// DTOs
// ============================================================================

/**
 * DTO para crear playlist
 */
export interface ICreatePlaylistDto {
  name: string;
  description?: string;
  thumbnailUrl?: string;
  visibility?: PlaylistVisibility;
}

/**
 * DTO para actualizar playlist
 */
export interface IUpdatePlaylistDto {
  name?: string;
  description?: string;
  thumbnailUrl?: string;
  visibility?: PlaylistVisibility;
}

/**
 * DTO para cambiar visibilidad
 */
export interface IUpdateVisibilityDto {
  visibility: PlaylistVisibility;
}

/**
 * DTO para agregar video a playlist
 */
export interface IAddVideoToPlaylistDto {
  videoId: string;
  position?: number;
}

/**
 * DTO para agregar múltiples videos
 */
export interface IAddMultipleVideosDto {
  videoIds: string[];
}

/**
 * DTO para reordenar un video
 */
export interface IReorderVideoDto {
  videoId: string;
  newPosition: number;
}

/**
 * Posición de video
 */
export interface IVideoPosition {
  videoId: string;
  position: number;
}

/**
 * DTO para reordenar múltiples videos
 */
export interface IBulkReorderVideosDto {
  videos: IVideoPosition[];
}

/**
 * DTO para copiar playlist
 */
export interface ICopyPlaylistDto {
  name?: string;
  visibility?: PlaylistVisibility;
}

/**
 * Query para obtener playlists
 */
export interface IPlaylistQueryDto {
  page?: number;
  limit?: number;
  search?: string;
  visibility?: PlaylistVisibility;
  userId?: string;
  sortBy?: PlaylistSortBy;
  sortOrder?: SortOrder;
  includeVideos?: boolean;
}

/**
 * Query para obtener playlists del usuario
 */
export interface IUserPlaylistsQueryDto {
  page?: number;
  limit?: number;
  visibility?: PlaylistVisibility;
  sortBy?: PlaylistSortBy;
  sortOrder?: SortOrder;
}

/**
 * Query para obtener videos de playlist
 */
export interface IPlaylistVideosQueryDto {
  page?: number;
  limit?: number;
}

/**
 * Query para obtener playlists populares
 */
export interface IPopularPlaylistsQueryDto {
  limit?: number;
}

// ============================================================================
// ENTITIES (for internal use)
// ============================================================================

/**
 * Entidad completa de Playlist
 */
export interface PlaylistEntity {
  id: string;
  userId: string;
  name: string;
  description?: string;
  thumbnailUrl?: string;
  visibility: PlaylistVisibility;
  videosCount: number;
  viewsCount: number;
  likesCount: number;
  createdAt: Date | string;
  updatedAt: Date | string;
}

/**
 * Entidad de video en playlist
 */
export interface PlaylistVideoEntity {
  id: string;
  playlistId: string;
  videoId: string;
  position: number;
  createdAt: Date | string;
}
