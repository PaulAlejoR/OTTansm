/**
 * API Service para Moderación
 */

import { apiClient } from '@/lib/api/client';
import type {
  Report,
  PendingComment,
  BlockedContent,
  ModerationStats,
  ModerationLog,
  ReportQueryDto,
  CommentQueryDto,
  BlockedContentQueryDto,
  UpdateReportDto,
  ModerateCommentDto,
  BlockContentDto,
  BulkModerationDto,
  ReportsResponse,
  CommentsResponse,
  BlockedContentResponse,
} from '@/types/moderation.types';

const BASE_URL = '/admin/moderation';

// Helper to extract data from ApiResponse
const extractData = <T>(response: { data?: T } | T): T => {
  if (response && typeof response === 'object' && 'data' in response) {
    return response.data as T;
  }
  return response as T;
};

export const ModerationApi = {
  // ============ ESTADÍSTICAS ============

  /**
   * Obtener estadísticas de moderación
   */
  async getStats(): Promise<ModerationStats> {
    const response = await apiClient.get<ModerationStats>(`${BASE_URL}/stats`);
    return extractData(response);
  },

  // ============ REPORTES ============

  /**
   * Obtener reportes con filtros
   */
  async getReports(params?: ReportQueryDto): Promise<ReportsResponse> {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          query.append(key, String(value));
        }
      });
    }
    const response = await apiClient.get<ReportsResponse>(`${BASE_URL}/reports?${query.toString()}`);
    return extractData(response);
  },

  /**
   * Obtener un reporte por ID
   */
  async getReport(id: string): Promise<Report> {
    const response = await apiClient.get<Report>(`${BASE_URL}/reports/${id}`);
    return extractData(response);
  },

  /**
   * Actualizar reporte
   */
  async updateReport(id: string, data: UpdateReportDto): Promise<Report> {
    const response = await apiClient.patch<Report>(`${BASE_URL}/reports/${id}`, data);
    return extractData(response);
  },

  /**
   * Resolver reporte
   */
  async resolveReport(id: string, resolution: string, actionTaken?: string): Promise<Report> {
    const response = await apiClient.post<Report>(`${BASE_URL}/reports/${id}/resolve`, { resolution, actionTaken });
    return extractData(response);
  },

  /**
   * Descartar reporte
   */
  async dismissReport(id: string, reason?: string): Promise<Report> {
    const response = await apiClient.post<Report>(`${BASE_URL}/reports/${id}/dismiss`, { reason });
    return extractData(response);
  },

  /**
   * Escalar reporte
   */
  async escalateReport(id: string, reason: string): Promise<Report> {
    const response = await apiClient.post<Report>(`${BASE_URL}/reports/${id}/escalate`, { reason });
    return extractData(response);
  },

  /**
   * Asignar reporte a moderador
   */
  async assignReport(id: string, moderatorId: string): Promise<Report> {
    const response = await apiClient.post<Report>(`${BASE_URL}/reports/${id}/assign`, { moderatorId });
    return extractData(response);
  },

  // ============ COMENTARIOS ============

  /**
   * Obtener comentarios pendientes
   */
  async getPendingComments(params?: CommentQueryDto): Promise<CommentsResponse> {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          query.append(key, String(value));
        }
      });
    }
    const response = await apiClient.get<CommentsResponse>(`${BASE_URL}/comments/pending?${query.toString()}`);
    return extractData(response);
  },

  /**
   * Moderar comentario
   */
  async moderateComment(id: string, data: ModerateCommentDto): Promise<PendingComment> {
    const response = await apiClient.post<PendingComment>(`${BASE_URL}/comments/${id}/moderate`, data);
    return extractData(response);
  },

  /**
   * Aprobar comentario
   */
  async approveComment(id: string): Promise<PendingComment> {
    const response = await apiClient.post<PendingComment>(`${BASE_URL}/comments/${id}/approve`);
    return extractData(response);
  },

  /**
   * Rechazar comentario
   */
  async rejectComment(id: string, reason?: string): Promise<PendingComment> {
    const response = await apiClient.post<PendingComment>(`${BASE_URL}/comments/${id}/reject`, { reason });
    return extractData(response);
  },

  /**
   * Eliminar comentario
   */
  async deleteComment(id: string, reason: string): Promise<void> {
    await apiClient.delete(`${BASE_URL}/comments/${id}`, { reason });
  },

  /**
   * Moderación masiva de comentarios
   */
  async bulkModerateComments(ids: string[], action: 'approve' | 'reject' | 'delete', reason?: string): Promise<{ success: number; failed: number }> {
    const response = await apiClient.post<{ success: number; failed: number }>(`${BASE_URL}/comments/bulk`, { ids, action, reason });
    return extractData(response);
  },

  // ============ CONTENIDO BLOQUEADO ============

  /**
   * Obtener contenido bloqueado
   */
  async getBlockedContent(params?: BlockedContentQueryDto): Promise<BlockedContentResponse> {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          query.append(key, String(value));
        }
      });
    }
    const response = await apiClient.get<BlockedContentResponse>(`${BASE_URL}/blocked?${query.toString()}`);
    return extractData(response);
  },

  /**
   * Bloquear contenido
   */
  async blockContent(data: BlockContentDto): Promise<BlockedContent> {
    const response = await apiClient.post<BlockedContent>(`${BASE_URL}/blocked`, data);
    return extractData(response);
  },

  /**
   * Desbloquear contenido
   */
  async unblockContent(id: string, reason?: string): Promise<void> {
    await apiClient.delete(`${BASE_URL}/blocked/${id}`, { reason });
  },

  /**
   * Procesar apelación
   */
  async processAppeal(id: string, approved: boolean, response: string): Promise<BlockedContent> {
    const res = await apiClient.post<BlockedContent>(`${BASE_URL}/blocked/${id}/appeal`, { approved, response });
    return extractData(res);
  },

  // ============ ACCIONES EN MASA ============

  /**
   * Acción de moderación en masa
   */
  async bulkAction(data: BulkModerationDto): Promise<{ success: number; failed: number }> {
    const response = await apiClient.post<{ success: number; failed: number }>(`${BASE_URL}/bulk-action`, data);
    return extractData(response);
  },

  // ============ HISTORIAL ============

  /**
   * Obtener historial de moderación
   */
  async getModerationLogs(params?: {
    page?: number;
    limit?: number;
    moderatorId?: string;
    targetId?: string;
    action?: string;
  }): Promise<{ data: ModerationLog[]; meta: { total: number; page: number; totalPages: number } }> {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          query.append(key, String(value));
        }
      });
    }
    const response = await apiClient.get<{ data: ModerationLog[]; meta: { total: number; page: number; totalPages: number } }>(`${BASE_URL}/logs?${query.toString()}`);
    return extractData(response);
  },
};

export default ModerationApi;

