/**
 * Transcoding API Service
 * Based on TRANSCODING.md documentation
 */

import {
  TranscodingStatus,
  VideoQuality,
  TranscodingPriority,
  ITranscodingJob,
  IBatchTranscoding,
  ITranscodingWorker,
  IMediaInfo,
  ITranscodingProgress,
  IVideoTranscodingStatus,
  IStartTranscodingDto,
  ICreateTranscodingJobDto,
  ITranscodingQueryDto,
  IAnalyzeMediaDto,
  IStartTranscodingResponse,
  ITranscodingJobsResponse,
  IWorkersResponse,
  IQueueStats,
} from '@/types/transcoding.types';

// ============================================================================
// Configuration
// ============================================================================

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
const TRANSCODING_BASE = `${API_BASE_URL}/transcoding`;

// ============================================================================
// Helper Functions
// ============================================================================

function getAuthHeaders(token?: string): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.append(key, String(value));
    }
  });
  
  return searchParams.toString();
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }
  return response.json();
}

// ============================================================================
// Job Endpoints
// ============================================================================

/**
 * Iniciar transcodificación de un video
 * POST /transcoding/start
 */
export async function startTranscoding(
  data: IStartTranscodingDto,
  token: string
): Promise<IStartTranscodingResponse> {
  const response = await fetch(`${TRANSCODING_BASE}/start`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(data),
  });

  return handleResponse<IStartTranscodingResponse>(response);
}

/**
 * Crear job individual de transcodificación
 * POST /transcoding/jobs
 */
export async function createTranscodingJob(
  data: ICreateTranscodingJobDto,
  token: string
): Promise<ITranscodingJob> {
  const response = await fetch(`${TRANSCODING_BASE}/jobs`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(data),
  });

  return handleResponse<ITranscodingJob>(response);
}

/**
 * Listar jobs de transcodificación
 * GET /transcoding/jobs
 */
export async function getTranscodingJobs(
  params?: ITranscodingQueryDto,
  token?: string
): Promise<ITranscodingJobsResponse> {
  const queryString = buildQueryString({
    page: params?.page,
    limit: params?.limit,
    videoId: params?.videoId,
    status: params?.status,
    quality: params?.quality,
    workerId: params?.workerId,
    fromDate: params?.fromDate,
    toDate: params?.toDate,
    sortBy: params?.sortBy,
    sortOrder: params?.sortOrder,
  });

  const response = await fetch(`${TRANSCODING_BASE}/jobs?${queryString}`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<ITranscodingJobsResponse>(response);
}

/**
 * Obtener job por ID
 * GET /transcoding/jobs/:id
 */
export async function getTranscodingJob(
  jobId: string,
  token?: string
): Promise<ITranscodingJob> {
  const response = await fetch(`${TRANSCODING_BASE}/jobs/${jobId}`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<ITranscodingJob>(response);
}

/**
 * Obtener progreso de job en tiempo real
 * GET /transcoding/jobs/:id/progress
 */
export async function getJobProgress(
  jobId: string,
  token?: string
): Promise<ITranscodingProgress> {
  const response = await fetch(`${TRANSCODING_BASE}/jobs/${jobId}/progress`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<ITranscodingProgress>(response);
}

/**
 * Cancelar job de transcodificación
 * PATCH /transcoding/jobs/:id/cancel
 */
export async function cancelJob(
  jobId: string,
  token: string
): Promise<ITranscodingJob> {
  const response = await fetch(`${TRANSCODING_BASE}/jobs/${jobId}/cancel`, {
    method: 'PATCH',
    headers: getAuthHeaders(token),
  });

  return handleResponse<ITranscodingJob>(response);
}

/**
 * Reintentar job fallido
 * PATCH /transcoding/jobs/:id/retry
 */
export async function retryJob(
  jobId: string,
  token: string
): Promise<ITranscodingJob> {
  const response = await fetch(`${TRANSCODING_BASE}/jobs/${jobId}/retry`, {
    method: 'PATCH',
    headers: getAuthHeaders(token),
  });

  return handleResponse<ITranscodingJob>(response);
}

/**
 * Eliminar job de transcodificación
 * DELETE /transcoding/jobs/:id
 */
export async function deleteJob(
  jobId: string,
  token: string
): Promise<void> {
  const response = await fetch(`${TRANSCODING_BASE}/jobs/${jobId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(token),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }
}

// ============================================================================
// Video Endpoints
// ============================================================================

/**
 * Obtener jobs de un video
 * GET /transcoding/video/:videoId
 */
export async function getVideoJobs(
  videoId: string,
  token?: string
): Promise<ITranscodingJob[]> {
  const response = await fetch(`${TRANSCODING_BASE}/video/${videoId}`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<ITranscodingJob[]>(response);
}

/**
 * Obtener estado de transcodificación de un video
 * GET /transcoding/video/:videoId/status
 */
export async function getVideoStatus(
  videoId: string,
  token?: string
): Promise<IVideoTranscodingStatus> {
  const response = await fetch(`${TRANSCODING_BASE}/video/${videoId}/status`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<IVideoTranscodingStatus>(response);
}

/**
 * Cancelar todos los jobs de un video
 * POST /transcoding/video/:videoId/cancel-all
 */
export async function cancelAllVideoJobs(
  videoId: string,
  token: string
): Promise<{ cancelled: number; message: string }> {
  const response = await fetch(`${TRANSCODING_BASE}/video/${videoId}/cancel-all`, {
    method: 'POST',
    headers: getAuthHeaders(token),
  });

  return handleResponse<{ cancelled: number; message: string }>(response);
}

// ============================================================================
// Analysis Endpoints
// ============================================================================

/**
 * Analizar archivo de media
 * POST /transcoding/analyze
 */
export async function analyzeMedia(
  data: IAnalyzeMediaDto,
  token: string
): Promise<IMediaInfo> {
  const response = await fetch(`${TRANSCODING_BASE}/analyze`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(data),
  });

  return handleResponse<IMediaInfo>(response);
}

/**
 * Obtener info de media de un video
 * GET /transcoding/analyze/:videoId
 */
export async function getMediaInfo(
  videoId: string,
  token?: string
): Promise<IMediaInfo> {
  const response = await fetch(`${TRANSCODING_BASE}/analyze/${videoId}`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<IMediaInfo>(response);
}

// ============================================================================
// Worker Endpoints (Admin)
// ============================================================================

/**
 * Listar workers de transcodificación
 * GET /transcoding/workers
 */
export async function getWorkers(token: string): Promise<IWorkersResponse> {
  const response = await fetch(`${TRANSCODING_BASE}/workers`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<IWorkersResponse>(response);
}

/**
 * Obtener worker por ID
 * GET /transcoding/workers/:id
 */
export async function getWorker(
  workerId: string,
  token: string
): Promise<ITranscodingWorker> {
  const response = await fetch(`${TRANSCODING_BASE}/workers/${workerId}`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<ITranscodingWorker>(response);
}

/**
 * Drenar worker (no aceptar más jobs)
 * POST /transcoding/workers/:id/drain
 */
export async function drainWorker(
  workerId: string,
  token: string
): Promise<{ message: string }> {
  const response = await fetch(`${TRANSCODING_BASE}/workers/${workerId}/drain`, {
    method: 'POST',
    headers: getAuthHeaders(token),
  });

  return handleResponse<{ message: string }>(response);
}

// ============================================================================
// Queue Endpoints (Admin)
// ============================================================================

/**
 * Obtener estadísticas de cola
 * GET /transcoding/queue/stats
 */
export async function getQueueStats(token: string): Promise<IQueueStats> {
  const response = await fetch(`${TRANSCODING_BASE}/queue/stats`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<IQueueStats>(response);
}

/**
 * Pausar cola de transcodificación
 * POST /transcoding/queue/pause
 */
export async function pauseQueue(token: string): Promise<{ message: string }> {
  const response = await fetch(`${TRANSCODING_BASE}/queue/pause`, {
    method: 'POST',
    headers: getAuthHeaders(token),
  });

  return handleResponse<{ message: string }>(response);
}

/**
 * Reanudar cola de transcodificación
 * POST /transcoding/queue/resume
 */
export async function resumeQueue(token: string): Promise<{ message: string }> {
  const response = await fetch(`${TRANSCODING_BASE}/queue/resume`, {
    method: 'POST',
    headers: getAuthHeaders(token),
  });

  return handleResponse<{ message: string }>(response);
}

/**
 * Limpiar cola de transcodificación
 * POST /transcoding/queue/clear
 */
export async function clearQueue(token: string): Promise<{ cleared: number; message: string }> {
  const response = await fetch(`${TRANSCODING_BASE}/queue/clear`, {
    method: 'POST',
    headers: getAuthHeaders(token),
  });

  return handleResponse<{ cleared: number; message: string }>(response);
}

// ============================================================================
// Transcoding API Object Export
// ============================================================================

export const transcodingApi = {
  // Jobs
  startTranscoding,
  createTranscodingJob,
  getTranscodingJobs,
  getTranscodingJob,
  getJobProgress,
  cancelJob,
  retryJob,
  deleteJob,
  
  // Video
  getVideoJobs,
  getVideoStatus,
  cancelAllVideoJobs,
  
  // Analysis
  analyzeMedia,
  getMediaInfo,
  
  // Workers (Admin)
  getWorkers,
  getWorker,
  drainWorker,
  
  // Queue (Admin)
  getQueueStats,
  pauseQueue,
  resumeQueue,
  clearQueue,
};

export default transcodingApi;
