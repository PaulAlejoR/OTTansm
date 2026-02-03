/**
 * Video Types - TypeScript interfaces basadas en VIDEO.md
 * Estos tipos corresponden a los modelos del backend
 */

// ============================================================================
// ENUMS
// ============================================================================

export enum VideoStatus {
  DRAFT = 'draft',
  PROCESSING = 'processing',
  READY = 'ready',
  PUBLISHED = 'published',
  UNLISTED = 'unlisted',
  PRIVATE = 'private',
  SCHEDULED = 'scheduled',
  ARCHIVED = 'archived',
  DELETED = 'deleted',
  FAILED = 'failed',
}

export enum VideoVisibility {
  PUBLIC = 'public',
  PRIVATE = 'private',
  UNLISTED = 'unlisted',
  SUBSCRIBERS_ONLY = 'subscribers_only',
}

export enum MonetizationType {
  ADS = 'ads',
  PREMIUM = 'premium',
  PAY_PER_VIEW = 'pay_per_view',
}

export enum VideoQuality {
  AUTO = 'auto',
  FOURK = 'fourk',
  TWOK = 'twok',
  P1080 = 'p1080',
  P720 = 'p720',
  P480 = 'p480',
  P360 = 'p360',
  P240 = 'p240',
}

export enum VideoQualityStatus {
  QUEUED = 'queued',
  PROCESSING = 'processing',
  READY = 'ready',
  FAILED = 'failed',
}

export enum SubtitleFormat {
  VTT = 'vtt',
  SRT = 'srt',
  ASS = 'ass',
  SUB = 'sub',
}

export enum SubtitleKind {
  SUBTITLES = 'subtitles',
  CAPTIONS = 'captions',
  DESCRIPTIONS = 'descriptions',
  CHAPTERS = 'chapters',
  METADATA = 'metadata',
}

export enum ThumbnailType {
  DEFAULT = 'default',
  HOVER = 'hover',
  CHAPTER = 'chapter',
}

export enum VideoSortBy {
  CREATED_AT = 'createdAt',
  PUBLISHED_AT = 'publishedAt',
  VIEWS = 'views',
  LIKES = 'likes',
  DURATION = 'duration',
  TITLE = 'title',
}

export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

// ============================================================================
// DTOs (Data Transfer Objects) - Request Bodies
// ============================================================================

/**
 * DTO para crear un nuevo video
 */
export interface CreateVideoDto {
  title: string;
  description?: string;
  shortDescription?: string;
  channelId: string;
  categoryId?: string;
  url?: string;
  originalUrl?: string;
  thumbnailUrl?: string;
  visibility?: VideoVisibility;
  tags?: string[];
  keywords?: string[];
  language?: string;
  isAdult?: boolean;
  ageRestriction?: number;
  requiresPremium?: boolean;
  allowComments?: boolean;
  allowRatings?: boolean;
  allowEmbedding?: boolean;
  allowDownloads?: boolean;
  isMonetized?: boolean;
  monetizationType?: MonetizationType;
  adEnabled?: boolean;
  scheduledAt?: string;
  externalId?: string;
  source?: string;
  geoRestrictions?: string[];
  allowedCountries?: string[];
  blockedCountries?: string[];
  metadata?: Record<string, unknown>;
}

/**
 * DTO para actualizar un video
 */
export interface UpdateVideoDto {
  title?: string;
  description?: string;
  shortDescription?: string;
  categoryId?: string;
  thumbnailUrl?: string;
  status?: VideoStatus;
  visibility?: VideoVisibility;
  tags?: string[];
  keywords?: string[];
  language?: string;
  isAdult?: boolean;
  ageRestriction?: number;
  requiresPremium?: boolean;
  allowComments?: boolean;
  allowRatings?: boolean;
  allowEmbedding?: boolean;
  allowDownloads?: boolean;
  isMonetized?: boolean;
  monetizationType?: MonetizationType;
  adEnabled?: boolean;
  scheduledAt?: string;
  geoRestrictions?: string[];
  allowedCountries?: string[];
  blockedCountries?: string[];
  metadata?: Record<string, unknown>;
}

/**
 * DTO para consulta de videos con paginación y filtros
 */
export interface VideoQueryDto {
  // Paginación
  page?: number;
  limit?: number;
  cursor?: string;

  // Ordenamiento
  sortBy?: 'createdAt' | 'publishedAt' | 'views' | 'likes' | 'duration' | 'title';
  sortOrder?: 'asc' | 'desc';

  // Filtros
  status?: VideoStatus;
  visibility?: VideoVisibility;
  channelId?: string;
  userId?: string;
  categoryId?: string;
  isPublished?: boolean;
  search?: string;
  tags?: string[];
  language?: string;
  minDuration?: number;
  maxDuration?: number;
  isPremium?: boolean;
  isMonetized?: boolean;
  fromDate?: string;
  toDate?: string;
}

/**
 * DTO para agregar calidad de video
 */
export interface CreateVideoQualityDto {
  quality: string;
  url: string;
  resolution?: string;
  bitrate?: number;
  codec?: string;
  container?: string;
  fileSize?: number;
}

/**
 * DTO para agregar subtítulo
 */
export interface CreateSubtitleDto {
  language: string;
  label: string;
  url: string;
  format?: SubtitleFormat;
  kind?: SubtitleKind;
  isDefault?: boolean;
}

/**
 * DTO para actualizar subtítulo
 */
export interface UpdateSubtitleDto {
  label?: string;
  url?: string;
  format?: SubtitleFormat;
  kind?: SubtitleKind;
  isDefault?: boolean;
}

/**
 * DTO para agregar miniatura
 */
export interface CreateThumbnailDto {
  url: string;
  width?: number;
  height?: number;
  type?: ThumbnailType;
  isDefault?: boolean;
}

/**
 * DTO para calificar video
 */
export interface RateVideoDto {
  rating: 1 | -1 | 0; // 1 = like, -1 = dislike, 0 = remove
}

/**
 * DTO para publicar video
 */
export interface PublishVideoDto {
  publishAt?: string;
  visibility?: VideoVisibility;
}

/**
 * DTO para búsqueda de videos
 */
export interface SearchVideosDto {
  q: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  categoryId?: string;
  language?: string;
}

/**
 * DTO para videos en tendencia
 */
export interface TrendingVideosDto {
  limit?: number;
  timeframe?: 'today' | 'week' | 'month' | 'year';
  period?: 'today' | 'week' | 'month' | 'year'; // Alias for timeframe
  categoryId?: string;
  language?: string;
}

// ============================================================================
// INTERFACES DE RESPUESTA
// ============================================================================

/**
 * Archivo de video (calidad)
 */
export interface VideoFile {
  id: string;
  videoId: string;
  quality: VideoQuality;
  resolution: string | null;
  bitrate: number | null;
  codec: string | null;
  container: string | null;
  url: string;
  fileSize: number | null;
  status: VideoQualityStatus;
  isReady: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Subtítulo
 */
export interface Subtitle {
  id: string;
  videoId: string;
  language: string;
  label: string;
  url: string;
  format: SubtitleFormat;
  kind: SubtitleKind;
  isDefault: boolean;
  status: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Miniatura
 */
export interface Thumbnail {
  id: string;
  videoId: string;
  url: string;
  width: number | null;
  height: number | null;
  type: ThumbnailType;
  isDefault: boolean;
  createdAt: string;
}

/**
 * Canal (referencia básica)
 */
export interface ChannelRef {
  id: string;
  name: string;
  slug: string;
  avatarUrl?: string;
  isVerified?: boolean;
  subscriberCount?: number;
  subscribersCount?: number; // Alias for subscriberCount
}

/**
 * Usuario (referencia básica)
 */
export interface UserRef {
  id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  avatarUrl?: string;
}

/**
 * Categoría (referencia básica)
 */
export interface CategoryRef {
  id: string;
  name: string;
  slug: string;
}

/**
 * Video completo
 */
export interface Video {
  // Identificadores
  id: string;
  slug: string;

  // Información básica
  title: string;
  description: string | null;
  shortDescription: string | null;

  // Relaciones (IDs)
  channelId: string;
  userId: string;
  categoryId: string | null;

  // URLs
  url: string | null;
  originalUrl: string | null;
  hlsUrl: string | null;
  dashUrl: string | null;
  thumbnailUrl: string | null;
  previewUrl: string | null;
  posterUrl: string | null;

  // Metadata del video
  duration: number;
  width: number | null;
  height: number | null;
  aspectRatio: string | null;
  frameRate: number | null;
  bitrate: number | null;
  codec: string | null;
  container: string | null;
  fileSize: number | null;

  // Estado
  status: VideoStatus;
  visibility: VideoVisibility;
  isPublished: boolean;
  publishedAt: string | null;
  scheduledAt: string | null;

  // Restricciones
  isAdult: boolean;
  ageRestriction: number;
  requiresPremium: boolean;
  geoRestrictions: string[];
  allowedCountries: string[];
  blockedCountries: string[];

  // Monetización
  isMonetized: boolean;
  monetizationType: MonetizationType | null;
  adEnabled: boolean;

  // Configuración de interacción
  allowComments: boolean;
  allowRatings: boolean;
  allowEmbedding: boolean;
  allowDownloads: boolean;

  // Estadísticas
  views: number;
  uniqueViews: number;
  likes: number;
  dislikes: number;
  commentsCount: number;
  sharesCount: number;
  favoritesCount: number;
  watchTimeTotal: number;
  avgWatchPercentage: number;

  // Aliases for compatibility
  likeCount?: number;
  dislikeCount?: number;
  viewsCount?: number;

  // SEO
  tags: string[];
  keywords: string[];
  language: string;
  captionsAvailable: string[];

  // Metadata adicional
  source: string | null;
  externalId: string | null;
  metadata: Record<string, unknown>;

  // Timestamps
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;

  // Relaciones incluidas (opcionales)
  channel?: ChannelRef;
  user?: UserRef;
  category?: CategoryRef;
  qualities?: VideoFile[];
  subtitles?: Subtitle[];
  thumbnails?: Thumbnail[];
}

/**
 * Video resumido (para listas)
 */
export interface VideoSummary {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  shortDescription: string | null;
  thumbnailUrl: string | null;
  posterUrl?: string | null;
  duration: number;
  views: number;
  likes: number;
  dislikes: number;
  channelId: string;
  userId: string;
  status: VideoStatus;
  visibility: VideoVisibility;
  isPublished: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  channel?: ChannelRef;
  category?: CategoryRef;
  // Aliases for compatibility
  likeCount?: number;
  dislikeCount?: number;
  viewsCount?: number;
}

/**
 * Estadísticas del video
 */
export interface VideoStats {
  videoId: string;
  views: number;
  uniqueViews: number;
  likes: number;
  dislikes: number;
  commentsCount: number;
  sharesCount: number;
  favoritesCount: number;
  watchTimeTotal: number;
  avgWatchPercentage: number;
  engagementRate: number;
}

/**
 * Calificación del usuario en un video
 */
export interface VideoRating {
  videoId: string;
  userId: string;
  rating: 1 | -1 | 0;
  createdAt: string;
}

/**
 * Respuesta de upload de video
 */
export interface VideoUploadResponse {
  video: {
    id: string;
    title: string;
    status: VideoStatus;
  };
  processingJobId: string;
  message: string;
}

/**
 * Estado de procesamiento
 */
export interface ProcessingStatus {
  videoId: string;
  jobId: string;
  status: 'queued' | 'processing' | 'completed' | 'failed';
  progress: number;
  currentStep?: string;
  error?: string;
  startedAt?: string;
  completedAt?: string;
}

// ============================================================================
// RESPUESTAS PAGINADAS
// ============================================================================

/**
 * Metadata de paginación
 */
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  query?: string;
  timeframe?: string;
}

/**
 * Respuesta paginada de videos
 */
export interface PaginatedVideosResponse {
  data: Video[];
  meta: PaginationMeta;
}

/**
 * Respuesta de búsqueda de videos
 */
export interface SearchVideosResponse {
  data: Video[];
  meta: PaginationMeta & {
    query: string;
  };
}

/**
 * Respuesta de videos en tendencia
 */
export interface TrendingVideosResponse {
  data: Video[];
  meta: {
    limit: number;
    timeframe: string;
  };
}

// ============================================================================
// TIPOS DE UTILIDAD
// ============================================================================

/**
 * Video para player
 */
export interface VideoForPlayer {
  id: string;
  title: string;
  description: string | null;
  url: string | null;
  hlsUrl: string | null;
  dashUrl: string | null;
  thumbnailUrl: string | null;
  posterUrl: string | null;
  duration: number;
  qualities: VideoFile[];
  subtitles: Subtitle[];
  allowDownloads: boolean;
  tags?: string[];
  channel?: ChannelRef;
  views?: number;
  likes?: number;
  dislikes?: number;
  publishedAt?: string | null;
}

/**
 * Video card (para mostrar en grid)
 */
export interface VideoCard {
  id: string;
  slug: string;
  title: string;
  thumbnailUrl: string | null;
  duration: number;
  views: number;
  publishedAt: string | null;
  channel?: ChannelRef;
}

/**
 * Opciones de ordenamiento
 */
export type VideoSortOption = {
  label: string;
  value: VideoQueryDto['sortBy'];
  order: 'asc' | 'desc';
};

/**
 * Filtros activos
 */
export interface ActiveVideoFilters {
  search?: string;
  categoryId?: string;
  tags?: string[];
  language?: string;
  duration?: {
    min?: number;
    max?: number;
  };
  status?: VideoStatus;
  visibility?: VideoVisibility;
}
