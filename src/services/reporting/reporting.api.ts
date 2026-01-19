/**
 * Reporting API Client
 * Cliente para el sistema de reportes y moderación
 */

import { apiClient, type ApiResponse } from '@/lib/api/client';
import type {
  IReport,
  IReportWithDetails,
  IReportsResponse,
  IReportResponse,
  IReportStatistics,
  IReportStatisticsResponse,
  IReportTrends,
  IReportTrendsResponse,
  IReportsByReasonResponse,
  IReportsByTypeResponse,
  CreateReportDto,
  UpdateReportDto,
  ResolveReportDto,
  EscalateReportDto,
  AssignReviewerDto,
  DismissReportDto,
  ReportQueryDto,
  ReportStatisticsQueryDto,
} from '@/types/reporting.types';

const BASE_URL = '/reports';

// ============================================================================
// RUTAS DE USUARIO
// ============================================================================

/**
 * Crear nuevo reporte
 */
export async function createReport(
  data: CreateReportDto
): Promise<ApiResponse<IReportResponse>> {
  return apiClient.post<IReportResponse>(BASE_URL, data);
}

/**
 * Obtener mis reportes
 */
export async function getMyReports(
  query?: ReportQueryDto
): Promise<ApiResponse<IReportsResponse>> {
  return apiClient.get<IReportsResponse>(`${BASE_URL}/me`, { params: query });
}

/**
 * Obtener mi reporte por ID
 */
export async function getMyReport(reportId: string): Promise<ApiResponse<IReportResponse>> {
  return apiClient.get<IReportResponse>(`${BASE_URL}/me/${reportId}`);
}

/**
 * Cancelar mi reporte
 */
export async function cancelMyReport(reportId: string): Promise<ApiResponse<void>> {
  return apiClient.delete(`${BASE_URL}/me/${reportId}`);
}

// ============================================================================
// RUTAS ADMIN - GESTIÓN DE REPORTES
// ============================================================================

/**
 * Obtener todos los reportes (Admin)
 */
export async function getReports(
  query?: ReportQueryDto
): Promise<ApiResponse<IReportsResponse>> {
  return apiClient.get<IReportsResponse>(BASE_URL, { params: query });
}

/**
 * Obtener reporte por ID (Admin)
 */
export async function getReport(reportId: string): Promise<ApiResponse<IReportResponse>> {
  return apiClient.get<IReportResponse>(`${BASE_URL}/${reportId}`);
}

/**
 * Actualizar reporte (Admin)
 */
export async function updateReport(
  reportId: string,
  data: UpdateReportDto
): Promise<ApiResponse<IReportResponse>> {
  return apiClient.patch<IReportResponse>(`${BASE_URL}/${reportId}`, data);
}

/**
 * Asignar reviewer (Admin)
 */
export async function assignReviewer(
  reportId: string,
  data: AssignReviewerDto
): Promise<ApiResponse<IReportResponse>> {
  return apiClient.patch<IReportResponse>(`${BASE_URL}/${reportId}/assign`, data);
}

/**
 * Resolver reporte (Admin)
 */
export async function resolveReport(
  reportId: string,
  data: ResolveReportDto
): Promise<ApiResponse<IReportResponse>> {
  return apiClient.patch<IReportResponse>(`${BASE_URL}/${reportId}/resolve`, data);
}

/**
 * Escalar reporte (Admin)
 */
export async function escalateReport(
  reportId: string,
  data: EscalateReportDto
): Promise<ApiResponse<IReportResponse>> {
  return apiClient.patch<IReportResponse>(`${BASE_URL}/${reportId}/escalate`, data);
}

/**
 * Desestimar reporte (Admin)
 */
export async function dismissReport(
  reportId: string,
  data: DismissReportDto
): Promise<ApiResponse<IReportResponse>> {
  return apiClient.patch<IReportResponse>(`${BASE_URL}/${reportId}/dismiss`, data);
}

/**
 * Eliminar reporte (Admin)
 */
export async function deleteReport(reportId: string): Promise<ApiResponse<void>> {
  return apiClient.delete(`${BASE_URL}/${reportId}`);
}

/**
 * Iniciar revisión de reporte
 */
export async function startReview(reportId: string): Promise<ApiResponse<IReportResponse>> {
  return apiClient.patch<IReportResponse>(`${BASE_URL}/${reportId}/review`);
}

// ============================================================================
// ESTADÍSTICAS
// ============================================================================

/**
 * Obtener estadísticas generales
 */
export async function getStatistics(
  query?: ReportStatisticsQueryDto
): Promise<ApiResponse<IReportStatisticsResponse>> {
  return apiClient.get<IReportStatisticsResponse>(`${BASE_URL}/statistics`, {
    params: query,
  });
}

/**
 * Obtener estadísticas por razón
 */
export async function getStatisticsByReason(
  query?: ReportStatisticsQueryDto
): Promise<ApiResponse<IReportsByReasonResponse>> {
  return apiClient.get<IReportsByReasonResponse>(`${BASE_URL}/statistics/by-reason`, {
    params: query,
  });
}

/**
 * Obtener estadísticas por tipo de recurso
 */
export async function getStatisticsByType(
  query?: ReportStatisticsQueryDto
): Promise<ApiResponse<IReportsByTypeResponse>> {
  return apiClient.get<IReportsByTypeResponse>(`${BASE_URL}/statistics/by-type`, {
    params: query,
  });
}

/**
 * Obtener tendencias de reportes
 */
export async function getTrends(
  query?: ReportStatisticsQueryDto & { period?: 'day' | 'week' | 'month' }
): Promise<ApiResponse<IReportTrendsResponse>> {
  return apiClient.get<IReportTrendsResponse>(`${BASE_URL}/statistics/trends`, {
    params: query,
  });
}

// ============================================================================
// ACCIONES EN LOTE
// ============================================================================

/**
 * Resolver múltiples reportes
 */
export async function bulkResolve(
  reportIds: string[],
  data: ResolveReportDto
): Promise<ApiResponse<{ resolved: number }>> {
  return apiClient.post<{ resolved: number }>(`${BASE_URL}/bulk/resolve`, {
    reportIds,
    ...data,
  });
}

/**
 * Desestimar múltiples reportes
 */
export async function bulkDismiss(
  reportIds: string[],
  data: DismissReportDto
): Promise<ApiResponse<{ dismissed: number }>> {
  return apiClient.post<{ dismissed: number }>(`${BASE_URL}/bulk/dismiss`, {
    reportIds,
    ...data,
  });
}

/**
 * Asignar reviewer a múltiples reportes
 */
export async function bulkAssign(
  reportIds: string[],
  reviewerId: string
): Promise<ApiResponse<{ assigned: number }>> {
  return apiClient.post<{ assigned: number }>(`${BASE_URL}/bulk/assign`, {
    reportIds,
    reviewerId,
  });
}

// ============================================================================
// EXPORTACIÓN AGRUPADA
// ============================================================================

export const reportingApi = {
  // Usuario
  createReport,
  getMyReports,
  getMyReport,
  cancelMyReport,

  // Admin
  getReports,
  getReport,
  updateReport,
  assignReviewer,
  resolveReport,
  escalateReport,
  dismissReport,
  deleteReport,
  startReview,

  // Estadísticas
  getStatistics,
  getStatisticsByReason,
  getStatisticsByType,
  getTrends,

  // Acciones en lote
  bulkResolve,
  bulkDismiss,
  bulkAssign,
};

export default reportingApi;
