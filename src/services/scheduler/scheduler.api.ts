/**
 * Scheduler API Client
 * Cliente para el sistema de tareas programadas
 */

import { apiClient, type ApiResponse } from '@/lib/api/client';
import type {
  ISchedulerJob,
  ISchedulerJobsResponse,
  ISchedulerJobResponse,
  ISchedulerStatistics,
  ISchedulerStatisticsResponse,
  IJobExecutionResult,
  IJobExecutionResponse,
  IJobExecutionHistory,
  IJobExecutionHistoryResponse,
  CreateSchedulerJobDto,
  CreateOneTimeJobDto,
  CreateRecurringJobDto,
  CreateCronJobDto,
  UpdateSchedulerJobDto,
  RunJobNowDto,
  PauseJobDto,
  RescheduleJobDto,
  UpdatePayloadDto,
  BulkUpdateJobsDto,
  SchedulerJobQueryDto,
} from '@/types/scheduler.types';

const BASE_URL = '/scheduler';

// ============================================================================
// CRUD DE JOBS
// ============================================================================

/**
 * Crear job genérico
 */
export async function createJob(
  data: CreateSchedulerJobDto
): Promise<ApiResponse<ISchedulerJobResponse>> {
  return apiClient.post<ISchedulerJobResponse>(`${BASE_URL}/jobs`, data);
}

/**
 * Crear job único (one-time)
 */
export async function createOneTimeJob(
  data: CreateOneTimeJobDto
): Promise<ApiResponse<ISchedulerJobResponse>> {
  return apiClient.post<ISchedulerJobResponse>(`${BASE_URL}/jobs/one-time`, data);
}

/**
 * Crear job recurrente
 */
export async function createRecurringJob(
  data: CreateRecurringJobDto
): Promise<ApiResponse<ISchedulerJobResponse>> {
  return apiClient.post<ISchedulerJobResponse>(`${BASE_URL}/jobs/recurring`, data);
}

/**
 * Crear job cron
 */
export async function createCronJob(
  data: CreateCronJobDto
): Promise<ApiResponse<ISchedulerJobResponse>> {
  return apiClient.post<ISchedulerJobResponse>(`${BASE_URL}/jobs/cron`, data);
}

/**
 * Obtener todos los jobs
 */
export async function getJobs(
  query?: SchedulerJobQueryDto
): Promise<ApiResponse<ISchedulerJobsResponse>> {
  return apiClient.get<ISchedulerJobsResponse>(`${BASE_URL}/jobs`, { params: query });
}

/**
 * Obtener job por ID
 */
export async function getJob(jobId: string): Promise<ApiResponse<ISchedulerJobResponse>> {
  return apiClient.get<ISchedulerJobResponse>(`${BASE_URL}/jobs/${jobId}`);
}

/**
 * Actualizar job
 */
export async function updateJob(
  jobId: string,
  data: UpdateSchedulerJobDto
): Promise<ApiResponse<ISchedulerJobResponse>> {
  return apiClient.patch<ISchedulerJobResponse>(`${BASE_URL}/jobs/${jobId}`, data);
}

/**
 * Eliminar job (soft delete)
 */
export async function deleteJob(jobId: string): Promise<ApiResponse<void>> {
  return apiClient.delete(`${BASE_URL}/jobs/${jobId}`);
}

/**
 * Eliminar job permanentemente
 */
export async function deleteJobPermanent(jobId: string): Promise<ApiResponse<void>> {
  return apiClient.delete(`${BASE_URL}/jobs/${jobId}/permanent`);
}

// ============================================================================
// CONTROL DE JOBS
// ============================================================================

/**
 * Pausar job
 */
export async function pauseJob(
  jobId: string,
  data?: PauseJobDto
): Promise<ApiResponse<ISchedulerJobResponse>> {
  return apiClient.patch<ISchedulerJobResponse>(`${BASE_URL}/jobs/${jobId}/pause`, data);
}

/**
 * Reanudar job
 */
export async function resumeJob(jobId: string): Promise<ApiResponse<ISchedulerJobResponse>> {
  return apiClient.patch<ISchedulerJobResponse>(`${BASE_URL}/jobs/${jobId}/resume`);
}

/**
 * Reprogramar job
 */
export async function rescheduleJob(
  jobId: string,
  data: RescheduleJobDto
): Promise<ApiResponse<ISchedulerJobResponse>> {
  return apiClient.patch<ISchedulerJobResponse>(`${BASE_URL}/jobs/${jobId}/reschedule`, data);
}

/**
 * Actualizar payload del job
 */
export async function updateJobPayload(
  jobId: string,
  data: UpdatePayloadDto
): Promise<ApiResponse<ISchedulerJobResponse>> {
  return apiClient.patch<ISchedulerJobResponse>(`${BASE_URL}/jobs/${jobId}/payload`, data);
}

/**
 * Reintentar job fallido
 */
export async function retryJob(jobId: string): Promise<ApiResponse<ISchedulerJobResponse>> {
  return apiClient.patch<ISchedulerJobResponse>(`${BASE_URL}/jobs/${jobId}/retry`);
}

/**
 * Ejecutar job inmediatamente
 */
export async function runJobNow(
  jobId: string,
  data?: RunJobNowDto
): Promise<ApiResponse<IJobExecutionResponse>> {
  return apiClient.post<IJobExecutionResponse>(`${BASE_URL}/jobs/${jobId}/run`, data);
}

/**
 * Actualización masiva de jobs
 */
export async function bulkUpdateJobs(
  data: BulkUpdateJobsDto
): Promise<ApiResponse<{ updated: number }>> {
  return apiClient.post<{ updated: number }>(`${BASE_URL}/jobs/bulk-update`, data);
}

// ============================================================================
// CONSULTAS ESPECIALES
// ============================================================================

/**
 * Obtener jobs próximos a ejecutar
 */
export async function getUpcomingJobs(
  limit?: number
): Promise<ApiResponse<ISchedulerJobsResponse>> {
  return apiClient.get<ISchedulerJobsResponse>(`${BASE_URL}/jobs/upcoming`, {
    params: { limit },
  });
}

/**
 * Obtener jobs en ejecución
 */
export async function getRunningJobs(): Promise<ApiResponse<ISchedulerJobsResponse>> {
  return apiClient.get<ISchedulerJobsResponse>(`${BASE_URL}/jobs/running`);
}

/**
 * Obtener jobs fallidos
 */
export async function getFailedJobs(): Promise<ApiResponse<ISchedulerJobsResponse>> {
  return apiClient.get<ISchedulerJobsResponse>(`${BASE_URL}/jobs/failed`);
}

// ============================================================================
// ESTADÍSTICAS
// ============================================================================

/**
 * Obtener estadísticas del scheduler
 */
export async function getStatistics(): Promise<ApiResponse<ISchedulerStatisticsResponse>> {
  return apiClient.get<ISchedulerStatisticsResponse>(`${BASE_URL}/statistics`);
}

// ============================================================================
// HISTORIAL DE EJECUCIONES
// ============================================================================

/**
 * Obtener historial de ejecuciones de un job
 */
export async function getJobExecutionHistory(
  jobId: string,
  query?: { page?: number; limit?: number }
): Promise<ApiResponse<IJobExecutionHistoryResponse>> {
  return apiClient.get<IJobExecutionHistoryResponse>(
    `${BASE_URL}/jobs/${jobId}/history`,
    { params: query }
  );
}

// ============================================================================
// EXPORTACIÓN AGRUPADA
// ============================================================================

export const schedulerApi = {
  // CRUD
  createJob,
  createOneTimeJob,
  createRecurringJob,
  createCronJob,
  getJobs,
  getJob,
  updateJob,
  deleteJob,
  deleteJobPermanent,

  // Control
  pauseJob,
  resumeJob,
  rescheduleJob,
  updateJobPayload,
  retryJob,
  runJobNow,
  bulkUpdateJobs,

  // Consultas especiales
  getUpcomingJobs,
  getRunningJobs,
  getFailedJobs,

  // Estadísticas
  getStatistics,

  // Historial
  getJobExecutionHistory,
};

export default schedulerApi;
