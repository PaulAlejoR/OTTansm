/**
 * Video API Service
 * Conecta con el backend de videos según VIDEO.md
 * Base URL: http://localhost:4000/api
 */

import { apiClient, ApiClient } from '@/lib/api/client';
import { extractData, extractOptionalData } from '@/lib/api/helpers';
import type {
  Video,
  VideoSummary,
  VideoStats,
  VideoRating,
  VideoFile,
  Subtitle,
  Thumbnail,
  CreateVideoDto,
  UpdateVideoDto,
  VideoQueryDto,
  CreateVideoQualityDto,
  CreateSubtitleDto,
  UpdateSubtitleDto,
  CreateThumbnailDto,
  RateVideoDto,
  PublishVideoDto,
  SearchVideosDto,
  TrendingVideosDto,
  PaginatedVideosResponse,
  SearchVideosResponse,
  TrendingVideosResponse,
  VideoUploadResponse,
  ProcessingStatus,
} from '@/types/video.types';

// API Client configurado para el backend
const videoApiClient = new ApiClient(
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'
);

/**
 * Convierte params a Record<string, string | number | boolean | null | undefined>
 */
function toQueryParams<T extends object>(
  params?: T
): Record<string, string | number | boolean | null | undefined> | undefined {
  if (!params) return undefined;

  const result: Record<string, string | number | boolean | null | undefined> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      result[key] = value.join(',');
    } else if (
      typeof value === 'string' ||
      typeof value === 'number' ||
      typeof value === 'boolean' ||
      value === null
    ) {
      result[key] = value;
    } else {
      result[key] = String(value);
    }
  }
  return result;
}

/**
 * Video API Endpoints
 */
export const videoApi = {
  // ==========================================================================
  // RUTAS PÚBLICAS (No requieren autenticación)
  // ==========================================================================

  /**
   * Obtener todos los videos publicados
   * GET /videos
   */
  async getVideos(params?: VideoQueryDto): Promise<PaginatedVideosResponse> {
    const response = await videoApiClient.get<PaginatedVideosResponse>(
      '/videos',
      toQueryParams(params)
    );
    // El backend ya devuelve {data: [], meta: {}} directamente
    return response as unknown as PaginatedVideosResponse;
  },

  /**
   * Obtener videos en tendencia
   * GET /videos/trending
   */
  async getTrendingVideos(params?: TrendingVideosDto): Promise<TrendingVideosResponse> {
    const response = await videoApiClient.get<TrendingVideosResponse>(
      '/videos/trending',
      toQueryParams(params)
    );
    return response as unknown as TrendingVideosResponse;
  },

  /**
   * Buscar videos
   * GET /videos/search
   */
  async searchVideos(params: SearchVideosDto): Promise<SearchVideosResponse> {
    const response = await videoApiClient.get<SearchVideosResponse>(
      '/videos/search',
      toQueryParams(params)
    );
    return response as unknown as SearchVideosResponse;
  },

  /**
   * Obtener video por slug
   * GET /videos/slug/:slug
   */
  async getVideoBySlug(slug: string): Promise<Video> {
    const response = await videoApiClient.get<Video>(`/videos/slug/${slug}`);
    return response as unknown as Video;
  },

  /**
   * Obtener video por ID
   * GET /videos/:id
   */
  async getVideoById(id: string): Promise<Video> {
    const response = await videoApiClient.get<Video>(`/videos/${id}`);
    return response as unknown as Video;
  },

  /**
   * Obtener videos relacionados
   * GET /videos/:id/related
   */
  async getRelatedVideos(id: string, params?: { limit?: number }): Promise<VideoSummary[]> {
    const response = await videoApiClient.get<VideoSummary[]>(
      `/videos/${id}/related`,
      toQueryParams(params)
    );
    return response as unknown as VideoSummary[];
  },

  /**
   * Obtener calidades disponibles
   * GET /videos/:id/qualities
   */
  async getVideoQualities(id: string): Promise<VideoFile[]> {
    const response = await videoApiClient.get<VideoFile[]>(`/videos/${id}/qualities`);
    return response as unknown as VideoFile[];
  },

  /**
   * Obtener subtítulos del video
   * GET /videos/:id/subtitles
   */
  async getVideoSubtitles(id: string): Promise<Subtitle[]> {
    const response = await videoApiClient.get<Subtitle[]>(`/videos/${id}/subtitles`);
    return extractData(response);
  },

  /**
   * Obtener miniaturas del video
   * GET /videos/:id/thumbnails
   */
  async getVideoThumbnails(id: string): Promise<Thumbnail[]> {
    const response = await videoApiClient.get<Thumbnail[]>(`/videos/${id}/thumbnails`);
    return extractData(response);
  },

  /**
   * Incrementar contador de vistas
   * POST /videos/:id/view
   */
  async incrementView(id: string, unique: boolean = true): Promise<void> {
    await videoApiClient.post<void>(`/videos/${id}/view?unique=${unique}`);
  },

  /**
   * Obtener videos de un canal
   * GET /videos/channel/:channelId
   */
  async getChannelVideos(
    channelId: string,
    params?: VideoQueryDto
  ): Promise<PaginatedVideosResponse> {
    const response = await videoApiClient.get<PaginatedVideosResponse>(
      `/videos/channel/${channelId}`,
      toQueryParams(params)
    );
    return extractData(response);
  },

  // ==========================================================================
  // RUTAS PROTEGIDAS - Gestión de Videos
  // ==========================================================================

  /**
   * Crear nuevo video
   * POST /videos
   */
  async createVideo(data: CreateVideoDto): Promise<Video> {
    const response = await videoApiClient.post<Video>('/videos', data);
    return extractData(response);
  },

  /**
   * Subir archivo de video
   * POST /videos/upload
   */
  async uploadVideo(
    file: File,
    metadata: Omit<CreateVideoDto, 'url'>,
    onProgress?: (progress: number) => void
  ): Promise<VideoUploadResponse> {
    const formData = new FormData();
    formData.append('file', file);

    // Agregar metadata al FormData
    Object.entries(metadata).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          formData.append(key, value.join(','));
        } else if (typeof value === 'object') {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, String(value));
        }
      }
    });

    // Usar fetch directamente para poder manejar el progreso
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${baseUrl}/videos/upload`);

      // Token de autenticación
      const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
      if (token) {
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      }

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable && onProgress) {
          const progress = Math.round((event.loaded / event.total) * 100);
          onProgress(progress);
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          const result = JSON.parse(xhr.responseText);
          // Si la respuesta está envuelta en ApiResponse
          resolve(result.data ?? result);
        } else {
          reject(new Error(xhr.responseText || 'Error uploading video'));
        }
      };

      xhr.onerror = () => reject(new Error('Network error'));
      xhr.send(formData);
    });
  },

  /**
   * Actualizar video
   * PUT /videos/:id
   */
  async updateVideo(id: string, data: UpdateVideoDto): Promise<Video> {
    const response = await videoApiClient.patch<Video>(`/videos/${id}`, data);
    return extractData(response);
  },

  /**
   * Actualizar estado del video
   * PATCH /videos/:id/status
   */
  async updateVideoStatus(id: string, status: string): Promise<Video> {
    const response = await videoApiClient.patch<Video>(`/videos/${id}/status`, { status });
    return extractData(response);
  },

  /**
   * Actualizar visibilidad
   * PATCH /videos/:id/visibility
   */
  async updateVideoVisibility(id: string, visibility: string): Promise<Video> {
    const response = await videoApiClient.patch<Video>(`/videos/${id}/visibility`, { visibility });
    return extractData(response);
  },

  /**
   * Actualizar metadata
   * PATCH /videos/:id/metadata
   */
  async updateVideoMetadata(id: string, metadata: Record<string, unknown>): Promise<Video> {
    const response = await videoApiClient.patch<Video>(`/videos/${id}/metadata`, { metadata });
    return extractData(response);
  },

  /**
   * Eliminar video
   * DELETE /videos/:id
   */
  async deleteVideo(id: string, permanent: boolean = false): Promise<void> {
    await videoApiClient.delete<void>(`/videos/${id}?permanent=${permanent}`);
  },

  // ==========================================================================
  // RUTAS PROTEGIDAS - Publicación
  // ==========================================================================

  /**
   * Publicar video
   * POST /videos/:id/publish
   */
  async publishVideo(id: string, data?: PublishVideoDto): Promise<Video> {
    const response = await videoApiClient.post<Video>(`/videos/${id}/publish`, data);
    return extractData(response);
  },

  /**
   * Despublicar video
   * POST /videos/:id/unpublish
   */
  async unpublishVideo(id: string): Promise<Video> {
    const response = await videoApiClient.post<Video>(`/videos/${id}/unpublish`);
    return extractData(response);
  },

  // ==========================================================================
  // RUTAS PROTEGIDAS - Estadísticas
  // ==========================================================================

  /**
   * Obtener estadísticas del video
   * GET /videos/:id/stats
   */
  async getVideoStats(id: string): Promise<VideoStats> {
    const response = await videoApiClient.get<VideoStats>(`/videos/${id}/stats`);
    return extractData(response);
  },

  /**
   * Obtener analytics detallados
   * GET /videos/:id/analytics
   */
  async getVideoAnalytics(id: string): Promise<Record<string, unknown>> {
    const response = await videoApiClient.get<Record<string, unknown>>(`/videos/${id}/analytics`);
    return extractData(response);
  },

  // ==========================================================================
  // RUTAS PROTEGIDAS - Calificaciones
  // ==========================================================================

  /**
   * Calificar video (like/dislike)
   * POST /videos/:id/rate
   */
  async rateVideo(id: string, data: RateVideoDto): Promise<VideoRating> {
    const response = await videoApiClient.post<VideoRating>(`/videos/${id}/rate`, data);
    return extractData(response);
  },

  /**
   * Obtener calificación del usuario
   * GET /videos/:id/rating
   */
  async getUserRating(id: string): Promise<VideoRating | null> {
    const response = await videoApiClient.get<VideoRating | null>(`/videos/${id}/rating`);
    return extractOptionalData(response);
  },

  // ==========================================================================
  // RUTAS PROTEGIDAS - Gestión de Calidades
  // ==========================================================================

  /**
   * Agregar calidad de video
   * POST /videos/:id/qualities
   */
  async addVideoQuality(id: string, data: CreateVideoQualityDto): Promise<VideoFile> {
    const response = await videoApiClient.post<VideoFile>(`/videos/${id}/qualities`, data);
    return extractData(response);
  },

  /**
   * Eliminar calidad
   * DELETE /videos/:id/qualities/:qualityId
   */
  async deleteVideoQuality(id: string, qualityId: string): Promise<void> {
    await videoApiClient.delete<void>(`/videos/${id}/qualities/${qualityId}`);
  },

  // ==========================================================================
  // RUTAS PROTEGIDAS - Gestión de Subtítulos
  // ==========================================================================

  /**
   * Agregar subtítulo
   * POST /videos/:id/subtitles
   */
  async addSubtitle(id: string, data: CreateSubtitleDto): Promise<Subtitle> {
    const response = await videoApiClient.post<Subtitle>(`/videos/${id}/subtitles`, data);
    return extractData(response);
  },

  /**
   * Actualizar subtítulo
   * PATCH /videos/:id/subtitles/:subtitleId
   */
  async updateSubtitle(id: string, subtitleId: string, data: UpdateSubtitleDto): Promise<Subtitle> {
    const response = await videoApiClient.patch<Subtitle>(
      `/videos/${id}/subtitles/${subtitleId}`,
      data
    );
    return extractData(response);
  },

  /**
   * Eliminar subtítulo
   * DELETE /videos/:id/subtitles/:subtitleId
   */
  async deleteSubtitle(id: string, subtitleId: string): Promise<void> {
    await videoApiClient.delete<void>(`/videos/${id}/subtitles/${subtitleId}`);
  },

  // ==========================================================================
  // RUTAS PROTEGIDAS - Gestión de Miniaturas
  // ==========================================================================

  /**
   * Agregar miniatura
   * POST /videos/:id/thumbnails
   */
  async addThumbnail(id: string, data: CreateThumbnailDto): Promise<Thumbnail> {
    const response = await videoApiClient.post<Thumbnail>(`/videos/${id}/thumbnails`, data);
    return extractData(response);
  },

  /**
   * Establecer miniatura por defecto
   * PATCH /videos/:id/thumbnails/:thumbnailId/default
   */
  async setDefaultThumbnail(id: string, thumbnailId: string): Promise<Thumbnail> {
    const response = await videoApiClient.patch<Thumbnail>(
      `/videos/${id}/thumbnails/${thumbnailId}/default`
    );
    return extractData(response);
  },

  /**
   * Eliminar miniatura
   * DELETE /videos/:id/thumbnails/:thumbnailId
   */
  async deleteThumbnail(id: string, thumbnailId: string): Promise<void> {
    await videoApiClient.delete<void>(`/videos/${id}/thumbnails/${thumbnailId}`);
  },

  // ==========================================================================
  // RUTAS PROTEGIDAS - Procesamiento
  // ==========================================================================

  /**
   * Iniciar procesamiento
   * POST /videos/:id/process
   */
  async startProcessing(id: string): Promise<{ jobId: string }> {
    const response = await videoApiClient.post<{ jobId: string }>(`/videos/${id}/process`);
    return extractData(response);
  },

  /**
   * Obtener estado de procesamiento
   * GET /videos/:id/processing/status
   */
  async getProcessingStatus(id: string): Promise<ProcessingStatus> {
    const response = await videoApiClient.get<ProcessingStatus>(`/videos/${id}/processing/status`);
    return extractData(response);
  },

  /**
   * Cancelar procesamiento
   * POST /videos/:id/processing/cancel
   */
  async cancelProcessing(id: string): Promise<void> {
    await videoApiClient.post<void>(`/videos/${id}/processing/cancel`);
  },

  // ==========================================================================
  // RUTAS PROTEGIDAS - Mis Videos
  // ==========================================================================

  /**
   * Obtener mis videos
   * GET /videos/me/videos
   */
  async getMyVideos(params?: VideoQueryDto): Promise<PaginatedVideosResponse> {
    const response = await videoApiClient.get<PaginatedVideosResponse>(
      '/videos/me/videos',
      toQueryParams(params)
    );
    return extractData(response);
  },

  // ==========================================================================
  // RUTAS PROTEGIDAS - YouTube Sync
  // ==========================================================================

  /**
   * Importar video de YouTube
   * POST /videos/import/youtube
   */
  async importFromYouTube(youtubeUrl: string, channelId: string): Promise<Video> {
    const response = await videoApiClient.post<Video>('/videos/import/youtube', {
      youtubeUrl,
      channelId,
    });
    return extractData(response);
  },

  /**
   * Importar múltiples videos de YouTube
   * POST /videos/import/youtube/bulk
   */
  async importBulkFromYouTube(
    youtubeUrls: string[],
    channelId: string
  ): Promise<{ imported: number; failed: number; videos: Video[] }> {
    const response = await videoApiClient.post<{
      imported: number;
      failed: number;
      videos: Video[];
    }>('/videos/import/youtube/bulk', { youtubeUrls, channelId });
    return extractData(response);
  },

  // ==========================================================================
  // UTILIDADES
  // ==========================================================================

  /**
   * Establecer token de autorización
   */
  setAuthToken(token: string): void {
    videoApiClient.setAuthToken(token);
  },

  /**
   * Remover token de autorización
   */
  removeAuthToken(): void {
    videoApiClient.removeAuthToken();
  },
};

export default videoApi;



