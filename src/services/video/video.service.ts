/**
 * Video Service
 * Capa de servicio de alto nivel para manejo de videos
 * Incluye caché, estado local y operaciones complejas
 */

import { videoApi } from './video.api';
import type {
  Video,
  VideoSummary,
  VideoStats,
  VideoCard,
  VideoForPlayer,
  CreateVideoDto,
  UpdateVideoDto,
  VideoQueryDto,
  RateVideoDto,
  PublishVideoDto,
  SearchVideosDto,
  TrendingVideosDto,
  PaginatedVideosResponse,
  VideoFile,
  Subtitle,
  VideoStatus,
  VideoVisibility,
} from '@/types/video.types';
import { SubtitleFormat, SubtitleKind, ThumbnailType } from '@/types/video.types';

// ============================================================================
// CONSTANTES
// ============================================================================

const CACHE_KEYS = {
  VIDEO: 'video',
  VIDEOS: 'videos',
  TRENDING: 'trending_videos',
  SEARCH: 'search_videos',
  MY_VIDEOS: 'my_videos',
  CHANNEL_VIDEOS: 'channel_videos',
} as const;

const CACHE_TTL = {
  SHORT: 60 * 1000, // 1 minuto
  MEDIUM: 5 * 60 * 1000, // 5 minutos
  LONG: 15 * 60 * 1000, // 15 minutos
} as const;

// ============================================================================
// CACHÉ EN MEMORIA SIMPLE
// ============================================================================

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

class SimpleCache {
  private cache: Map<string, CacheEntry<unknown>> = new Map();

  set<T>(key: string, data: T, ttl: number = CACHE_TTL.MEDIUM): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl,
    });
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key);
      return null;
    }

    return entry.data as T;
  }

  invalidate(pattern?: string): void {
    if (!pattern) {
      this.cache.clear();
      return;
    }

    for (const key of this.cache.keys()) {
      if (key.includes(pattern)) {
        this.cache.delete(key);
      }
    }
  }

  has(key: string): boolean {
    return this.get(key) !== null;
  }
}

const cache = new SimpleCache();

// ============================================================================
// VIDEO SERVICE
// ============================================================================

class VideoService {
  // ==========================================================================
  // OBTENER VIDEOS
  // ==========================================================================

  /**
   * Obtener videos con paginación y filtros
   */
  async getVideos(
    params?: VideoQueryDto,
    options?: { useCache?: boolean }
  ): Promise<PaginatedVideosResponse> {
    const cacheKey = `${CACHE_KEYS.VIDEOS}:${JSON.stringify(params || {})}`;

    if (options?.useCache !== false) {
      const cached = cache.get<PaginatedVideosResponse>(cacheKey);
      if (cached) return cached;
    }

    const response = await videoApi.getVideos(params);
    cache.set(cacheKey, response, CACHE_TTL.SHORT);
    return response;
  }

  /**
   * Obtener videos en tendencia
   */
  async getTrendingVideos(params?: TrendingVideosDto): Promise<VideoSummary[]> {
    const cacheKey = `${CACHE_KEYS.TRENDING}:${JSON.stringify(params || {})}`;

    const cached = cache.get<VideoSummary[]>(cacheKey);
    if (cached) return cached;

    const response = await videoApi.getTrendingVideos(params);
    cache.set(cacheKey, response.data, CACHE_TTL.MEDIUM);
    return response.data;
  }

  /**
   * Buscar videos
   */
  async searchVideos(
    query: string,
    params?: Omit<SearchVideosDto, 'q'>
  ): Promise<PaginatedVideosResponse> {
    const searchParams: SearchVideosDto = { q: query, ...params };
    const response = await videoApi.searchVideos(searchParams);
    return {
      data: response.data,
      meta: response.meta,
    };
  }

  /**
   * Obtener video por ID o slug
   */
  async getVideo(idOrSlug: string): Promise<Video> {
    const cacheKey = `${CACHE_KEYS.VIDEO}:${idOrSlug}`;

    const cached = cache.get<Video>(cacheKey);
    if (cached) return cached;

    // Detectar si es UUID (ID) o slug
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrSlug);
    
    // Usar el endpoint apropiado
    let video: Video;
    try {
      video = isUUID 
        ? await videoApi.getVideoById(idOrSlug)
        : await videoApi.getVideoBySlug(idOrSlug);
    } catch (error) {
      // Si falla, intentar con el otro método
      video = isUUID
        ? await videoApi.getVideoBySlug(idOrSlug)
        : await videoApi.getVideoById(idOrSlug);
    }

    cache.set(cacheKey, video, CACHE_TTL.MEDIUM);
    return video;
  }

  /**
   * Obtener video por slug específicamente
   */
  async getVideoBySlug(slug: string): Promise<Video> {
    const cacheKey = `${CACHE_KEYS.VIDEO}:slug:${slug}`;

    const cached = cache.get<Video>(cacheKey);
    if (cached) return cached;

    const video = await videoApi.getVideoBySlug(slug);
    cache.set(cacheKey, video, CACHE_TTL.MEDIUM);
    return video;
  }

  /**
   * Obtener video preparado para el player
   */
  async getVideoForPlayer(id: string): Promise<VideoForPlayer> {
    const [video, qualities, subtitles] = await Promise.all([
      this.getVideo(id),
      videoApi.getVideoQualities(id).catch(() => []),
      videoApi.getVideoSubtitles(id).catch(() => []),
    ]);

    return {
      id: video.id,
      title: video.title,
      description: video.description,
      url: video.url,
      hlsUrl: video.hlsUrl,
      dashUrl: video.dashUrl,
      thumbnailUrl: video.thumbnailUrl,
      posterUrl: video.posterUrl,
      duration: video.duration,
      qualities,
      subtitles,
      allowDownloads: video.allowDownloads,
    };
  }

  /**
   * Obtener videos relacionados
   */
  async getRelatedVideos(videoId: string, limit: number = 10): Promise<VideoSummary[]> {
    return await videoApi.getRelatedVideos(videoId, { limit });
  }

  /**
   * Obtener videos de un canal
   */
  async getChannelVideos(
    channelId: string,
    params?: VideoQueryDto
  ): Promise<PaginatedVideosResponse> {
    const cacheKey = `${CACHE_KEYS.CHANNEL_VIDEOS}:${channelId}:${JSON.stringify(params || {})}`;

    const cached = cache.get<PaginatedVideosResponse>(cacheKey);
    if (cached) return cached;

    const response = await videoApi.getChannelVideos(channelId, params);
    cache.set(cacheKey, response, CACHE_TTL.SHORT);
    return response;
  }

  /**
   * Obtener mis videos
   */
  async getMyVideos(params?: VideoQueryDto): Promise<PaginatedVideosResponse> {
    return await videoApi.getMyVideos(params);
  }

  // ==========================================================================
  // CREAR Y ACTUALIZAR VIDEOS
  // ==========================================================================

  /**
   * Crear nuevo video
   */
  async createVideo(data: CreateVideoDto): Promise<Video> {
    const video = await videoApi.createVideo(data);
    cache.invalidate(CACHE_KEYS.VIDEOS);
    cache.invalidate(CACHE_KEYS.MY_VIDEOS);
    return video;
  }

  /**
   * Subir video con archivo
   */
  async uploadVideo(
    file: File,
    metadata: Omit<CreateVideoDto, 'url'>,
    onProgress?: (progress: number) => void
  ): Promise<Video> {
    const response = await videoApi.uploadVideo(file, metadata, onProgress);
    cache.invalidate(CACHE_KEYS.VIDEOS);
    cache.invalidate(CACHE_KEYS.MY_VIDEOS);

    // Obtener el video completo
    return await this.getVideo(response.video.id);
  }

  /**
   * Actualizar video
   */
  async updateVideo(id: string, data: UpdateVideoDto): Promise<Video> {
    const video = await videoApi.updateVideo(id, data);
    cache.invalidate(`${CACHE_KEYS.VIDEO}:${id}`);
    cache.invalidate(`${CACHE_KEYS.VIDEO}:${video.slug}`);
    cache.invalidate(CACHE_KEYS.VIDEOS);
    return video;
  }

  /**
   * Actualizar visibilidad del video
   */
  async setVisibility(id: string, visibility: VideoVisibility): Promise<Video> {
    return await videoApi.updateVideoVisibility(id, visibility);
  }

  /**
   * Actualizar estado del video
   */
  async setStatus(id: string, status: VideoStatus): Promise<Video> {
    return await videoApi.updateVideoStatus(id, status);
  }

  // ==========================================================================
  // PUBLICACIÓN
  // ==========================================================================

  /**
   * Publicar video
   */
  async publishVideo(id: string, options?: PublishVideoDto): Promise<Video> {
    const video = await videoApi.publishVideo(id, options);
    cache.invalidate(`${CACHE_KEYS.VIDEO}:${id}`);
    cache.invalidate(CACHE_KEYS.VIDEOS);
    cache.invalidate(CACHE_KEYS.TRENDING);
    return video;
  }

  /**
   * Despublicar video
   */
  async unpublishVideo(id: string): Promise<Video> {
    const video = await videoApi.unpublishVideo(id);
    cache.invalidate(`${CACHE_KEYS.VIDEO}:${id}`);
    cache.invalidate(CACHE_KEYS.VIDEOS);
    return video;
  }

  /**
   * Programar publicación
   */
  async scheduleVideo(id: string, publishAt: Date, visibility?: VideoVisibility): Promise<Video> {
    return await this.publishVideo(id, {
      publishAt: publishAt.toISOString(),
      visibility,
    });
  }

  // ==========================================================================
  // INTERACCIONES
  // ==========================================================================

  /**
   * Dar like a un video
   */
  async likeVideo(id: string): Promise<void> {
    await videoApi.rateVideo(id, { rating: 1 });
    cache.invalidate(`${CACHE_KEYS.VIDEO}:${id}`);
  }

  /**
   * Dar dislike a un video
   */
  async dislikeVideo(id: string): Promise<void> {
    await videoApi.rateVideo(id, { rating: -1 });
    cache.invalidate(`${CACHE_KEYS.VIDEO}:${id}`);
  }

  /**
   * Remover calificación
   */
  async removeRating(id: string): Promise<void> {
    await videoApi.rateVideo(id, { rating: 0 });
    cache.invalidate(`${CACHE_KEYS.VIDEO}:${id}`);
  }

  /**
   * Obtener calificación del usuario actual
   */
  async getUserRating(id: string): Promise<1 | -1 | 0 | null> {
    const rating = await videoApi.getUserRating(id);
    return rating?.rating ?? null;
  }

  /**
   * Registrar vista
   */
  async recordView(id: string, unique: boolean = true): Promise<void> {
    await videoApi.incrementView(id, unique);
  }

  // ==========================================================================
  // ESTADÍSTICAS
  // ==========================================================================

  /**
   * Obtener estadísticas del video
   */
  async getStats(id: string): Promise<VideoStats> {
    return await videoApi.getVideoStats(id);
  }

  /**
   * Obtener analytics detallados
   */
  async getAnalytics(id: string): Promise<Record<string, unknown>> {
    return await videoApi.getVideoAnalytics(id);
  }

  // ==========================================================================
  // GESTIÓN DE ARCHIVOS
  // ==========================================================================

  /**
   * Agregar calidad de video
   */
  async addQuality(
    videoId: string,
    quality: string,
    url: string,
    options?: {
      resolution?: string;
      bitrate?: number;
      codec?: string;
      container?: string;
      fileSize?: number;
    }
  ): Promise<VideoFile> {
    return await videoApi.addVideoQuality(videoId, {
      quality,
      url,
      ...options,
    });
  }

  /**
   * Eliminar calidad
   */
  async removeQuality(videoId: string, qualityId: string): Promise<void> {
    await videoApi.deleteVideoQuality(videoId, qualityId);
  }

  /**
   * Agregar subtítulo
   */
  async addSubtitle(
    videoId: string,
    language: string,
    label: string,
    url: string,
    options?: {
      format?: SubtitleFormat;
      kind?: SubtitleKind;
      isDefault?: boolean;
    }
  ): Promise<Subtitle> {
    return await videoApi.addSubtitle(videoId, {
      language,
      label,
      url,
      ...options,
    });
  }

  /**
   * Eliminar subtítulo
   */
  async removeSubtitle(videoId: string, subtitleId: string): Promise<void> {
    await videoApi.deleteSubtitle(videoId, subtitleId);
  }

  /**
   * Agregar miniatura
   */
  async addThumbnail(
    videoId: string,
    url: string,
    options?: {
      width?: number;
      height?: number;
      type?: ThumbnailType;
      isDefault?: boolean;
    }
  ): Promise<void> {
    await videoApi.addThumbnail(videoId, { url, ...options });
  }

  /**
   * Establecer miniatura por defecto
   */
  async setDefaultThumbnail(videoId: string, thumbnailId: string): Promise<void> {
    await videoApi.setDefaultThumbnail(videoId, thumbnailId);
  }

  // ==========================================================================
  // ELIMINACIÓN
  // ==========================================================================

  /**
   * Eliminar video (soft delete)
   */
  async deleteVideo(id: string): Promise<void> {
    await videoApi.deleteVideo(id, false);
    cache.invalidate(`${CACHE_KEYS.VIDEO}:${id}`);
    cache.invalidate(CACHE_KEYS.VIDEOS);
    cache.invalidate(CACHE_KEYS.MY_VIDEOS);
  }

  /**
   * Eliminar video permanentemente
   */
  async permanentlyDeleteVideo(id: string): Promise<void> {
    await videoApi.deleteVideo(id, true);
    cache.invalidate(`${CACHE_KEYS.VIDEO}:${id}`);
    cache.invalidate(CACHE_KEYS.VIDEOS);
    cache.invalidate(CACHE_KEYS.MY_VIDEOS);
  }

  // ==========================================================================
  // PROCESAMIENTO
  // ==========================================================================

  /**
   * Iniciar procesamiento de video
   */
  async startProcessing(id: string): Promise<string> {
    const result = await videoApi.startProcessing(id);
    return result.jobId;
  }

  /**
   * Obtener estado de procesamiento
   */
  async getProcessingStatus(id: string) {
    return await videoApi.getProcessingStatus(id);
  }

  /**
   * Cancelar procesamiento
   */
  async cancelProcessing(id: string): Promise<void> {
    await videoApi.cancelProcessing(id);
  }

  // ==========================================================================
  // YOUTUBE SYNC
  // ==========================================================================

  /**
   * Importar video de YouTube
   */
  async importFromYouTube(youtubeUrl: string, channelId: string): Promise<Video> {
    const video = await videoApi.importFromYouTube(youtubeUrl, channelId);
    cache.invalidate(CACHE_KEYS.VIDEOS);
    cache.invalidate(CACHE_KEYS.MY_VIDEOS);
    return video;
  }

  /**
   * Importar múltiples videos de YouTube
   */
  async importBulkFromYouTube(
    youtubeUrls: string[],
    channelId: string
  ): Promise<{ imported: number; failed: number; videos: Video[] }> {
    const result = await videoApi.importBulkFromYouTube(youtubeUrls, channelId);
    cache.invalidate(CACHE_KEYS.VIDEOS);
    cache.invalidate(CACHE_KEYS.MY_VIDEOS);
    return result;
  }

  // ==========================================================================
  // UTILIDADES
  // ==========================================================================

  /**
   * Convertir Video a VideoCard
   */
  toVideoCard(video: Video | VideoSummary): VideoCard {
    return {
      id: video.id,
      slug: video.slug,
      title: video.title,
      thumbnailUrl: video.thumbnailUrl,
      duration: video.duration,
      views: video.views,
      publishedAt: video.publishedAt,
      channel: 'channel' in video ? video.channel : undefined,
    };
  }

  /**
   * Formatear duración en segundos a string (HH:MM:SS o MM:SS)
   */
  formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  }

  /**
   * Formatear número de vistas
   */
  formatViews(views: number): string {
    if (views >= 1_000_000) {
      return `${(views / 1_000_000).toFixed(1)}M`;
    }
    if (views >= 1_000) {
      return `${(views / 1_000).toFixed(1)}K`;
    }
    return views.toString();
  }

  /**
   * Invalidar caché
   */
  clearCache(pattern?: string): void {
    cache.invalidate(pattern);
  }
}

// Exportar instancia singleton
export const videoService = new VideoService();
export default videoService;
