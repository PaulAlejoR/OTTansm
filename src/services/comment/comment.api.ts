/**
 * API Client para el módulo de Comentarios
 * Basado en docs/model/COMMENT.md
 */

import { apiClient } from '@/lib/api/client';
import type { ApiResponse } from '@/lib/api/types';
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
// Configuración
// =============================================================================

const BASE_URL = '/comments';
const VIDEO_URL = '/videos';
const ADMIN_URL = '/admin/comments';

// =============================================================================
// Helper para convertir query params
// =============================================================================

function toQueryParams(
  params?: Record<string, string | number | boolean | undefined>
): Record<string, string | number | boolean | null | undefined> | undefined {
  if (!params) return undefined;
  const result: Record<string, string | number | boolean | null | undefined> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      result[key] = value;
    }
  }
  return Object.keys(result).length > 0 ? result : undefined;
}

// =============================================================================
// API Client
// =============================================================================

export const commentApi = {
  // ===========================================================================
  // COMENTARIOS DE VIDEO (Públicos)
  // ===========================================================================

  /**
   * Obtener comentarios de un video
   * GET /videos/:videoId/comments
   */
  async getVideoComments(
    videoId: string,
    params?: CommentQueryDto
  ): Promise<ApiResponse<PaginatedCommentsResponse>> {
    const queryParams = params ? toQueryParams({
      page: params.page,
      limit: params.limit,
      sortBy: params.sortBy,
      status: params.status,
    }) : undefined;
    return apiClient.get<PaginatedCommentsResponse>(
      `${VIDEO_URL}/${videoId}/comments`,
      queryParams
    );
  },

  /**
   * Crear comentario en video
   * POST /videos/:videoId/comments
   */
  async createComment(
    videoId: string,
    data: Omit<CreateCommentDto, 'videoId'>
  ): Promise<ApiResponse<ICommentWithRelations>> {
    return apiClient.post<ICommentWithRelations>(
      `${VIDEO_URL}/${videoId}/comments`,
      { ...data, videoId }
    );
  },

  // ===========================================================================
  // COMENTARIOS INDIVIDUALES
  // ===========================================================================

  /**
   * Obtener un comentario por ID
   * GET /comments/:id
   */
  async getComment(commentId: string): Promise<ApiResponse<ICommentWithRelations>> {
    return apiClient.get<ICommentWithRelations>(`${BASE_URL}/${commentId}`);
  },

  /**
   * Actualizar comentario (propietario)
   * PUT /comments/:id
   */
  async updateComment(
    commentId: string,
    data: UpdateCommentDto
  ): Promise<ApiResponse<ICommentWithRelations>> {
    return apiClient.put<ICommentWithRelations>(`${BASE_URL}/${commentId}`, data);
  },

  /**
   * Eliminar comentario (propietario)
   * DELETE /comments/:id
   */
  async deleteComment(commentId: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`${BASE_URL}/${commentId}`);
  },

  // ===========================================================================
  // RESPUESTAS
  // ===========================================================================

  /**
   * Obtener respuestas de un comentario
   * GET /comments/:id/replies
   */
  async getReplies(
    commentId: string,
    params?: RepliesQueryDto
  ): Promise<ApiResponse<PaginatedCommentsResponse>> {
    const queryParams = params ? toQueryParams({
      page: params.page,
      limit: params.limit,
    }) : undefined;
    return apiClient.get<PaginatedCommentsResponse>(
      `${BASE_URL}/${commentId}/replies`,
      queryParams
    );
  },

  /**
   * Crear respuesta a comentario
   * POST /comments/:id/replies
   */
  async createReply(
    commentId: string,
    data: ReplyCommentDto
  ): Promise<ApiResponse<ICommentWithRelations>> {
    return apiClient.post<ICommentWithRelations>(
      `${BASE_URL}/${commentId}/replies`,
      data
    );
  },

  // ===========================================================================
  // REACCIONES
  // ===========================================================================

  /**
   * Agregar reacción (like/dislike)
   * POST /comments/:id/reactions
   */
  async addReaction(
    commentId: string,
    data: CommentReactionDto
  ): Promise<ApiResponse<ICommentWithRelations>> {
    return apiClient.post<ICommentWithRelations>(
      `${BASE_URL}/${commentId}/reactions`,
      data
    );
  },

  /**
   * Quitar reacción
   * DELETE /comments/:id/reactions
   */
  async removeReaction(commentId: string): Promise<ApiResponse<ICommentWithRelations>> {
    return apiClient.delete<ICommentWithRelations>(`${BASE_URL}/${commentId}/reactions`);
  },

  // ===========================================================================
  // REPORTES (Usuario)
  // ===========================================================================

  /**
   * Reportar comentario
   * POST /comments/:id/reports
   */
  async reportComment(
    commentId: string,
    data: ReportCommentDto
  ): Promise<ApiResponse<ICommentReport>> {
    return apiClient.post<ICommentReport>(`${BASE_URL}/${commentId}/reports`, data);
  },

  // ===========================================================================
  // ADMINISTRACIÓN / MODERACIÓN
  // ===========================================================================

  /**
   * Listar reportes
   * GET /admin/comments/reports
   */
  async getReports(params?: ReportQueryDto): Promise<ApiResponse<PaginatedReportsResponse>> {
    const queryParams = params ? toQueryParams({
      page: params.page,
      limit: params.limit,
      status: params.status,
      reason: params.reason,
    }) : undefined;
    return apiClient.get<PaginatedReportsResponse>(`${ADMIN_URL}/reports`, queryParams);
  },

  /**
   * Contar reportes pendientes
   * GET /admin/comments/reports/pending/count
   */
  async getPendingReportsCount(): Promise<ApiResponse<PendingReportsCountResponse>> {
    return apiClient.get<PendingReportsCountResponse>(`${ADMIN_URL}/reports/pending/count`);
  },

  /**
   * Resolver reporte
   * PUT /admin/comments/reports/:id
   */
  async resolveReport(
    reportId: string,
    data: ResolveReportDto
  ): Promise<ApiResponse<ICommentReport>> {
    return apiClient.put<ICommentReport>(`${ADMIN_URL}/reports/${reportId}`, data);
  },

  /**
   * Fijar comentario
   * POST /admin/comments/:id/pin
   */
  async pinComment(commentId: string): Promise<ApiResponse<ICommentWithRelations>> {
    return apiClient.post<ICommentWithRelations>(`${ADMIN_URL}/${commentId}/pin`, {});
  },

  /**
   * Desfijar comentario
   * DELETE /admin/comments/:id/pin
   */
  async unpinComment(commentId: string): Promise<ApiResponse<ICommentWithRelations>> {
    return apiClient.delete<ICommentWithRelations>(`${ADMIN_URL}/${commentId}/pin`);
  },

  /**
   * Destacar comentario
   * PATCH /admin/comments/:id/highlight
   */
  async highlightComment(
    commentId: string,
    data: HighlightCommentDto
  ): Promise<ApiResponse<ICommentWithRelations>> {
    return apiClient.patch<ICommentWithRelations>(`${ADMIN_URL}/${commentId}/highlight`, data);
  },

  /**
   * Moderar comentario
   * POST /admin/comments/:id/moderate
   */
  async moderateComment(
    commentId: string,
    data: ModerationActionDto
  ): Promise<ApiResponse<ICommentWithRelations>> {
    return apiClient.post<ICommentWithRelations>(`${ADMIN_URL}/${commentId}/moderate`, data);
  },

  /**
   * Moderación masiva
   * POST /admin/comments/moderate/bulk
   */
  async bulkModerate(data: BulkModerationDto): Promise<ApiResponse<{ moderated: number }>> {
    return apiClient.post<{ moderated: number }>(`${ADMIN_URL}/moderate/bulk`, data);
  },

  /**
   * Obtener estadísticas de comentarios de un video
   * GET /admin/videos/:videoId/comments/stats
   */
  async getVideoCommentStats(videoId: string): Promise<ApiResponse<IVideoCommentStats>> {
    return apiClient.get<IVideoCommentStats>(`/admin/videos/${videoId}/comments/stats`);
  },

  /**
   * Obtener estadísticas generales de comentarios
   * GET /admin/comments/stats
   */
  async getStats(): Promise<ApiResponse<ICommentStats>> {
    return apiClient.get<ICommentStats>(`${ADMIN_URL}/stats`);
  },

  /**
   * Actualizar comentario (admin)
   * PUT /admin/comments/:id
   */
  async adminUpdateComment(
    commentId: string,
    data: AdminUpdateCommentDto
  ): Promise<ApiResponse<ICommentWithRelations>> {
    return apiClient.put<ICommentWithRelations>(`${ADMIN_URL}/${commentId}`, data);
  },

  /**
   * Eliminar comentario (admin)
   * DELETE /admin/comments/:id
   */
  async adminDeleteComment(commentId: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`${ADMIN_URL}/${commentId}`);
  },
};

export default commentApi;
