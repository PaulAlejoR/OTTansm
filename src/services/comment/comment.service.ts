/**
 * Service Layer para el módulo de Comentarios
 * Proporciona caché y lógica de negocio adicional
 */

import { commentApi } from './comment.api';
import {
  CommentStatus,
  ReportReason,
  ReportStatus,
  CommentSortBy,
  ReactionType,
} from '@/types/comment.types';
import type {
  ICommentWithRelations,
  ICommentReport,
  ICommentStats,
  IVideoCommentStats,
  CreateCommentDto,
  ReplyCommentDto,
  ReportCommentDto,
  CommentReactionDto,
  CommentQueryDto,
  RepliesQueryDto,
  ReportQueryDto,
  UpdateCommentDto,
  AdminUpdateCommentDto,
  HighlightCommentDto,
  ModerationActionDto,
  BulkModerationDto,
  ResolveReportDto,
  PaginatedCommentsResponse,
  PaginatedReportsResponse,
  PendingReportsCountResponse,
} from '@/types/comment.types';

// =============================================================================
// Cache Configuration
// =============================================================================

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiry: number;
}

const CACHE_TTL = {
  COMMENTS: 2 * 60 * 1000,        // 2 minutos
  COMMENT_DETAIL: 5 * 60 * 1000,  // 5 minutos
  REPLIES: 2 * 60 * 1000,         // 2 minutos
  REPORTS: 1 * 60 * 1000,         // 1 minuto
  STATS: 5 * 60 * 1000,           // 5 minutos
};

const cache = new Map<string, CacheEntry<unknown>>();

/**
 * Helper para obtener datos de caché
 */
function getCached<T>(key: string): T | null {
  const entry = cache.get(key) as CacheEntry<T> | undefined;
  if (!entry) return null;

  if (Date.now() > entry.timestamp + entry.expiry) {
    cache.delete(key);
    return null;
  }

  return entry.data;
}

/**
 * Helper para guardar datos en caché
 */
function setCache<T>(key: string, data: T, ttl: number): void {
  cache.set(key, {
    data,
    timestamp: Date.now(),
    expiry: ttl,
  });
}

/**
 * Invalidar caché por patrón
 */
function invalidateCache(pattern: string): void {
  const keys = Array.from(cache.keys());
  keys.forEach((key) => {
    if (key.includes(pattern)) {
      cache.delete(key);
    }
  });
}

// =============================================================================
// Comment Service
// =============================================================================

export const commentService = {
  // ===========================================================================
  // Configuración
  // ===========================================================================

  /**
   * Limpiar toda la caché
   */
  clearCache(): void {
    cache.clear();
  },

  /**
   * Invalidar caché de comentarios de un video
   */
  invalidateVideoComments(videoId: string): void {
    invalidateCache(`comments_${videoId}`);
  },

  // ===========================================================================
  // COMENTARIOS DE VIDEO
  // ===========================================================================

  /**
   * Obtener comentarios de un video con caché
   */
  async getVideoComments(
    videoId: string,
    params?: CommentQueryDto
  ): Promise<PaginatedCommentsResponse> {
    const cacheKey = `comments_${videoId}_${JSON.stringify(params || {})}`;
    const cached = getCached<PaginatedCommentsResponse>(cacheKey);
    if (cached) return cached;

    const response = await commentApi.getVideoComments(videoId, params);
    const result = response.data!;
    setCache(cacheKey, result, CACHE_TTL.COMMENTS);
    return result;
  },

  /**
   * Crear comentario en video
   */
  async createComment(
    videoId: string,
    data: Omit<CreateCommentDto, 'videoId'>
  ): Promise<ICommentWithRelations> {
    const response = await commentApi.createComment(videoId, data);
    invalidateCache(`comments_${videoId}`);
    return response.data!;
  },

  // ===========================================================================
  // COMENTARIOS INDIVIDUALES
  // ===========================================================================

  /**
   * Obtener un comentario por ID con caché
   */
  async getComment(commentId: string): Promise<ICommentWithRelations> {
    const cacheKey = `comment_${commentId}`;
    const cached = getCached<ICommentWithRelations>(cacheKey);
    if (cached) return cached;

    const response = await commentApi.getComment(commentId);
    const result = response.data!;
    setCache(cacheKey, result, CACHE_TTL.COMMENT_DETAIL);
    return result;
  },

  /**
   * Actualizar comentario
   */
  async updateComment(
    commentId: string,
    data: UpdateCommentDto
  ): Promise<ICommentWithRelations> {
    const response = await commentApi.updateComment(commentId, data);
    cache.delete(`comment_${commentId}`);
    invalidateCache('comments_');
    return response.data!;
  },

  /**
   * Eliminar comentario
   */
  async deleteComment(commentId: string): Promise<void> {
    await commentApi.deleteComment(commentId);
    cache.delete(`comment_${commentId}`);
    invalidateCache('comments_');
    invalidateCache('replies_');
  },

  // ===========================================================================
  // RESPUESTAS
  // ===========================================================================

  /**
   * Obtener respuestas de un comentario con caché
   */
  async getReplies(
    commentId: string,
    params?: RepliesQueryDto
  ): Promise<PaginatedCommentsResponse> {
    const cacheKey = `replies_${commentId}_${JSON.stringify(params || {})}`;
    const cached = getCached<PaginatedCommentsResponse>(cacheKey);
    if (cached) return cached;

    const response = await commentApi.getReplies(commentId, params);
    const result = response.data!;
    setCache(cacheKey, result, CACHE_TTL.REPLIES);
    return result;
  },

  /**
   * Crear respuesta a comentario
   */
  async createReply(
    commentId: string,
    data: ReplyCommentDto
  ): Promise<ICommentWithRelations> {
    const response = await commentApi.createReply(commentId, data);
    invalidateCache(`replies_${commentId}`);
    invalidateCache('comments_');
    cache.delete(`comment_${commentId}`);
    return response.data!;
  },

  // ===========================================================================
  // REACCIONES
  // ===========================================================================

  /**
   * Agregar reacción
   */
  async addReaction(
    commentId: string,
    type: ReactionType
  ): Promise<ICommentWithRelations> {
    const response = await commentApi.addReaction(commentId, { type });
    cache.delete(`comment_${commentId}`);
    invalidateCache('comments_');
    return response.data!;
  },

  /**
   * Quitar reacción
   */
  async removeReaction(commentId: string): Promise<ICommentWithRelations> {
    const response = await commentApi.removeReaction(commentId);
    cache.delete(`comment_${commentId}`);
    invalidateCache('comments_');
    return response.data!;
  },

  // ===========================================================================
  // REPORTES (Usuario)
  // ===========================================================================

  /**
   * Reportar comentario
   */
  async reportComment(
    commentId: string,
    data: ReportCommentDto
  ): Promise<ICommentReport> {
    const response = await commentApi.reportComment(commentId, data);
    return response.data!;
  },

  // ===========================================================================
  // ADMINISTRACIÓN / MODERACIÓN
  // ===========================================================================

  /**
   * Obtener reportes con caché
   */
  async getReports(params?: ReportQueryDto): Promise<PaginatedReportsResponse> {
    const cacheKey = `reports_${JSON.stringify(params || {})}`;
    const cached = getCached<PaginatedReportsResponse>(cacheKey);
    if (cached) return cached;

    const response = await commentApi.getReports(params);
    const result = response.data!;
    setCache(cacheKey, result, CACHE_TTL.REPORTS);
    return result;
  },

  /**
   * Contar reportes pendientes
   */
  async getPendingReportsCount(): Promise<PendingReportsCountResponse> {
    const response = await commentApi.getPendingReportsCount();
    return response.data!;
  },

  /**
   * Resolver reporte
   */
  async resolveReport(
    reportId: string,
    data: ResolveReportDto
  ): Promise<ICommentReport> {
    const response = await commentApi.resolveReport(reportId, data);
    invalidateCache('reports_');
    return response.data!;
  },

  /**
   * Fijar comentario
   */
  async pinComment(commentId: string): Promise<ICommentWithRelations> {
    const response = await commentApi.pinComment(commentId);
    cache.delete(`comment_${commentId}`);
    invalidateCache('comments_');
    return response.data!;
  },

  /**
   * Desfijar comentario
   */
  async unpinComment(commentId: string): Promise<ICommentWithRelations> {
    const response = await commentApi.unpinComment(commentId);
    cache.delete(`comment_${commentId}`);
    invalidateCache('comments_');
    return response.data!;
  },

  /**
   * Destacar comentario
   */
  async highlightComment(
    commentId: string,
    isHighlighted: boolean
  ): Promise<ICommentWithRelations> {
    const response = await commentApi.highlightComment(commentId, { isHighlighted });
    cache.delete(`comment_${commentId}`);
    invalidateCache('comments_');
    return response.data!;
  },

  /**
   * Moderar comentario
   */
  async moderateComment(
    commentId: string,
    data: ModerationActionDto
  ): Promise<ICommentWithRelations> {
    const response = await commentApi.moderateComment(commentId, data);
    cache.delete(`comment_${commentId}`);
    invalidateCache('comments_');
    return response.data!;
  },

  /**
   * Moderación masiva
   */
  async bulkModerate(data: BulkModerationDto): Promise<{ moderated: number }> {
    const response = await commentApi.bulkModerate(data);
    invalidateCache('comments_');
    invalidateCache('comment_');
    return response.data!;
  },

  /**
   * Obtener estadísticas de comentarios de un video
   */
  async getVideoCommentStats(videoId: string): Promise<IVideoCommentStats> {
    const cacheKey = `video_comment_stats_${videoId}`;
    const cached = getCached<IVideoCommentStats>(cacheKey);
    if (cached) return cached;

    const response = await commentApi.getVideoCommentStats(videoId);
    const result = response.data!;
    setCache(cacheKey, result, CACHE_TTL.STATS);
    return result;
  },

  /**
   * Obtener estadísticas generales con caché
   */
  async getStats(): Promise<ICommentStats> {
    const cacheKey = 'comment_stats';
    const cached = getCached<ICommentStats>(cacheKey);
    if (cached) return cached;

    const response = await commentApi.getStats();
    const result = response.data!;
    setCache(cacheKey, result, CACHE_TTL.STATS);
    return result;
  },

  /**
   * Actualizar comentario (admin)
   */
  async adminUpdateComment(
    commentId: string,
    data: AdminUpdateCommentDto
  ): Promise<ICommentWithRelations> {
    const response = await commentApi.adminUpdateComment(commentId, data);
    cache.delete(`comment_${commentId}`);
    invalidateCache('comments_');
    return response.data!;
  },

  /**
   * Eliminar comentario (admin)
   */
  async adminDeleteComment(commentId: string): Promise<void> {
    await commentApi.adminDeleteComment(commentId);
    cache.delete(`comment_${commentId}`);
    invalidateCache('comments_');
    invalidateCache('replies_');
  },

  // ===========================================================================
  // UTILIDADES
  // ===========================================================================

  /**
   * Formatear estado de comentario
   */
  formatCommentStatus(status: CommentStatus): { label: string; color: string; icon: string } {
    const statusMap: Record<CommentStatus, { label: string; color: string; icon: string }> = {
      [CommentStatus.PUBLISHED]: { label: 'Publicado', color: 'text-green-400', icon: '✅' },
      [CommentStatus.PENDING]: { label: 'Pendiente', color: 'text-yellow-400', icon: '⏳' },
      [CommentStatus.FLAGGED]: { label: 'Marcado', color: 'text-orange-400', icon: '⚠️' },
      [CommentStatus.HIDDEN]: { label: 'Oculto', color: 'text-gray-400', icon: '🙈' },
      [CommentStatus.DELETED]: { label: 'Eliminado', color: 'text-red-400', icon: '🗑️' },
    };
    return statusMap[status] || { label: status, color: 'text-gray-400', icon: '❓' };
  },

  /**
   * Formatear razón de reporte
   */
  formatReportReason(reason: ReportReason): { label: string; icon: string } {
    const reasonMap: Record<ReportReason, { label: string; icon: string }> = {
      [ReportReason.SPAM]: { label: 'Spam', icon: '📧' },
      [ReportReason.HARASSMENT]: { label: 'Acoso', icon: '😠' },
      [ReportReason.HATE_SPEECH]: { label: 'Discurso de odio', icon: '🚫' },
      [ReportReason.VIOLENCE]: { label: 'Violencia', icon: '⚔️' },
      [ReportReason.ADULT_CONTENT]: { label: 'Contenido adulto', icon: '🔞' },
      [ReportReason.MISINFORMATION]: { label: 'Desinformación', icon: '📰' },
      [ReportReason.OTHER]: { label: 'Otro', icon: '❓' },
    };
    return reasonMap[reason] || { label: reason, icon: '❓' };
  },

  /**
   * Formatear estado de reporte
   */
  formatReportStatus(status: ReportStatus): { label: string; color: string } {
    const statusMap: Record<ReportStatus, { label: string; color: string }> = {
      [ReportStatus.PENDING]: { label: 'Pendiente', color: 'text-yellow-400' },
      [ReportStatus.REVIEWING]: { label: 'En revisión', color: 'text-blue-400' },
      [ReportStatus.RESOLVED]: { label: 'Resuelto', color: 'text-green-400' },
      [ReportStatus.DISMISSED]: { label: 'Descartado', color: 'text-gray-400' },
    };
    return statusMap[status] || { label: status, color: 'text-gray-400' };
  },

  /**
   * Formatear ordenamiento
   */
  formatSortBy(sortBy: CommentSortBy): string {
    const sortMap: Record<CommentSortBy, string> = {
      [CommentSortBy.NEWEST]: 'Más recientes',
      [CommentSortBy.OLDEST]: 'Más antiguos',
      [CommentSortBy.TOP]: 'Más populares',
      [CommentSortBy.CONTROVERSIAL]: 'Controversiales',
    };
    return sortMap[sortBy] || sortBy;
  },

  /**
   * Formatear tiempo relativo
   */
  formatRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    const diffWeeks = Math.floor(diffDays / 7);
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffDays / 365);

    if (diffSecs < 60) return 'Hace un momento';
    if (diffMins < 60) return `Hace ${diffMins} min`;
    if (diffHours < 24) return `Hace ${diffHours}h`;
    if (diffDays < 7) return `Hace ${diffDays}d`;
    if (diffWeeks < 4) return `Hace ${diffWeeks} sem`;
    if (diffMonths < 12) return `Hace ${diffMonths} mes${diffMonths > 1 ? 'es' : ''}`;
    return `Hace ${diffYears} año${diffYears > 1 ? 's' : ''}`;
  },

  /**
   * Calcular ratio de engagement
   */
  calculateEngagementRatio(comment: ICommentWithRelations): number {
    const total = comment.likesCount + comment.dislikesCount;
    if (total === 0) return 0;
    return comment.likesCount / total;
  },

  /**
   * Verificar si el usuario puede editar el comentario
   */
  canEditComment(comment: ICommentWithRelations, userId: string): boolean {
    return comment.userId === userId && comment.status !== CommentStatus.DELETED;
  },

  /**
   * Verificar si el usuario puede eliminar el comentario
   */
  canDeleteComment(comment: ICommentWithRelations, userId: string): boolean {
    return comment.userId === userId && comment.status !== CommentStatus.DELETED;
  },
};

export default commentService;
