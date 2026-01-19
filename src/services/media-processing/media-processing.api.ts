/**
 * Media Processing API Service
 * Conecta con el backend de procesamiento de media según MEDIA-PROCESSING.md
 * Base URL: http://localhost:4000/api
 */

import { apiClient, ApiClient } from '@/lib/api/client';
import type {
  // Entities
  TranscodingJobEntity,
  ProcessingJobEntity,
  PipelineEntity,
  MediaInfoEntity,
  WorkerInfoEntity,
  QueueInfoEntity,
  // DTOs
  CreateProcessingJobDto,
  StartTranscodingDto,
  CreatePipelineDto,
  UpdatePipelineDto,
  ValidateMediaDto,
  JobQueryDto,
  // Responses
  TranscodingStartResponse,
  TranscodingProgressResponse,
  TranscodingStatusResponse,
  MediaValidationResponse,
  PaginatedJobsResponse,
  PaginatedPipelinesResponse,
} from '@/types/media-processing.types';

// API Client configurado para el backend
const mediaProcessingApiClient = new ApiClient(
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
 * Media Processing API Endpoints
 */
export const mediaProcessingApi = {
  // ==========================================================================
  // RUTAS DE JOBS DE PROCESAMIENTO
  // ==========================================================================

  /**
   * Obtener todos los jobs de procesamiento
   * GET /media-processing/jobs
   */
  async getJobs(params?: JobQueryDto): Promise<PaginatedJobsResponse> {
    const response = await mediaProcessingApiClient.get<PaginatedJobsResponse>(
      '/media-processing/jobs',
      toQueryParams(params)
    );
    return response as unknown as PaginatedJobsResponse;
  },

  /**
   * Obtener job por ID
   * GET /media-processing/jobs/:id
   */
  async getJobById(id: string): Promise<ProcessingJobEntity> {
    const response = await mediaProcessingApiClient.get<ProcessingJobEntity>(
      `/media-processing/jobs/${id}`
    );
    return response as unknown as ProcessingJobEntity;
  },

  /**
   * Crear nuevo job de procesamiento
   * POST /media-processing/jobs
   */
  async createJob(data: CreateProcessingJobDto): Promise<ProcessingJobEntity> {
    const response = await mediaProcessingApiClient.post<ProcessingJobEntity>(
      '/media-processing/jobs',
      data
    );
    return response as unknown as ProcessingJobEntity;
  },

  /**
   * Cancelar job
   * PATCH /media-processing/jobs/:id/cancel
   */
  async cancelJob(id: string): Promise<ProcessingJobEntity> {
    const response = await mediaProcessingApiClient.patch<ProcessingJobEntity>(
      `/media-processing/jobs/${id}/cancel`
    );
    return response as unknown as ProcessingJobEntity;
  },

  /**
   * Reintentar job fallido
   * PATCH /media-processing/jobs/:id/retry
   */
  async retryJob(id: string): Promise<ProcessingJobEntity> {
    const response = await mediaProcessingApiClient.patch<ProcessingJobEntity>(
      `/media-processing/jobs/${id}/retry`
    );
    return response as unknown as ProcessingJobEntity;
  },

  /**
   * Eliminar job
   * DELETE /media-processing/jobs/:id
   */
  async deleteJob(id: string): Promise<void> {
    await mediaProcessingApiClient.delete<void>(`/media-processing/jobs/${id}`);
  },

  // ==========================================================================
  // RUTAS DE TRANSCODING
  // ==========================================================================

  /**
   * Iniciar transcodificacion
   * POST /media-processing/transcode
   */
  async startTranscoding(data: StartTranscodingDto): Promise<TranscodingStartResponse> {
    const response = await mediaProcessingApiClient.post<TranscodingStartResponse>(
      '/media-processing/transcode',
      data
    );
    return response as unknown as TranscodingStartResponse;
  },

  /**
   * Obtener estado de transcodificacion
   * GET /media-processing/transcode/:videoId/status
   */
  async getTranscodingStatus(videoId: string): Promise<TranscodingStatusResponse> {
    const response = await mediaProcessingApiClient.get<TranscodingStatusResponse>(
      `/media-processing/transcode/${videoId}/status`
    );
    return response as unknown as TranscodingStatusResponse;
  },

  /**
   * Obtener progreso en tiempo real
   * GET /media-processing/transcode/:videoId/progress
   */
  async getTranscodingProgress(videoId: string): Promise<TranscodingProgressResponse> {
    const response = await mediaProcessingApiClient.get<TranscodingProgressResponse>(
      `/media-processing/transcode/${videoId}/progress`
    );
    return response as unknown as TranscodingProgressResponse;
  },

  // ==========================================================================
  // RUTAS DE PIPELINES
  // ==========================================================================

  /**
   * Listar pipelines
   * GET /media-processing/pipelines
   */
  async getPipelines(params?: { page?: number; limit?: number }): Promise<PaginatedPipelinesResponse> {
    const response = await mediaProcessingApiClient.get<PaginatedPipelinesResponse>(
      '/media-processing/pipelines',
      toQueryParams(params)
    );
    return response as unknown as PaginatedPipelinesResponse;
  },

  /**
   * Obtener pipeline por ID
   * GET /media-processing/pipelines/:id
   */
  async getPipelineById(id: string): Promise<PipelineEntity> {
    const response = await mediaProcessingApiClient.get<PipelineEntity>(
      `/media-processing/pipelines/${id}`
    );
    return response as unknown as PipelineEntity;
  },

  /**
   * Crear pipeline
   * POST /media-processing/pipelines
   */
  async createPipeline(data: CreatePipelineDto): Promise<PipelineEntity> {
    const response = await mediaProcessingApiClient.post<PipelineEntity>(
      '/media-processing/pipelines',
      data
    );
    return response as unknown as PipelineEntity;
  },

  /**
   * Actualizar pipeline
   * PUT /media-processing/pipelines/:id
   */
  async updatePipeline(id: string, data: UpdatePipelineDto): Promise<PipelineEntity> {
    const response = await mediaProcessingApiClient.patch<PipelineEntity>(
      `/media-processing/pipelines/${id}`,
      data
    );
    return response as unknown as PipelineEntity;
  },

  /**
   * Eliminar pipeline
   * DELETE /media-processing/pipelines/:id
   */
  async deletePipeline(id: string): Promise<void> {
    await mediaProcessingApiClient.delete<void>(`/media-processing/pipelines/${id}`);
  },

  // ==========================================================================
  // RUTAS DE WORKERS
  // ==========================================================================

  /**
   * Listar workers activos
   * GET /media-processing/workers
   */
  async getWorkers(): Promise<WorkerInfoEntity[]> {
    const response = await mediaProcessingApiClient.get<WorkerInfoEntity[]>(
      '/media-processing/workers'
    );
    return response as unknown as WorkerInfoEntity[];
  },

  /**
   * Obtener worker por ID
   * GET /media-processing/workers/:id
   */
  async getWorkerById(id: string): Promise<WorkerInfoEntity> {
    const response = await mediaProcessingApiClient.get<WorkerInfoEntity>(
      `/media-processing/workers/${id}`
    );
    return response as unknown as WorkerInfoEntity;
  },

  // ==========================================================================
  // RUTAS DE COLAS
  // ==========================================================================

  /**
   * Obtener estado de las colas
   * GET /media-processing/queues
   */
  async getQueues(): Promise<QueueInfoEntity[]> {
    const response = await mediaProcessingApiClient.get<QueueInfoEntity[]>(
      '/media-processing/queues'
    );
    return response as unknown as QueueInfoEntity[];
  },

  /**
   * Pausar cola
   * POST /media-processing/queues/:name/pause
   */
  async pauseQueue(name: string): Promise<QueueInfoEntity> {
    const response = await mediaProcessingApiClient.post<QueueInfoEntity>(
      `/media-processing/queues/${name}/pause`
    );
    return response as unknown as QueueInfoEntity;
  },

  /**
   * Reanudar cola
   * POST /media-processing/queues/:name/resume
   */
  async resumeQueue(name: string): Promise<QueueInfoEntity> {
    const response = await mediaProcessingApiClient.post<QueueInfoEntity>(
      `/media-processing/queues/${name}/resume`
    );
    return response as unknown as QueueInfoEntity;
  },

  // ==========================================================================
  // RUTAS DE MEDIA INFO
  // ==========================================================================

  /**
   * Analizar archivo de video
   * GET /media-processing/analyze/:videoId
   */
  async analyzeVideo(videoId: string): Promise<MediaInfoEntity> {
    const response = await mediaProcessingApiClient.get<MediaInfoEntity>(
      `/media-processing/analyze/${videoId}`
    );
    return response as unknown as MediaInfoEntity;
  },

  /**
   * Validar archivo de media
   * POST /media-processing/validate
   */
  async validateMedia(data: ValidateMediaDto): Promise<MediaValidationResponse> {
    const response = await mediaProcessingApiClient.post<MediaValidationResponse>(
      '/media-processing/validate',
      data
    );
    return response as unknown as MediaValidationResponse;
  },

  // ==========================================================================
  // UTILIDADES
  // ==========================================================================

  /**
   * Establecer token de autorizacion
   */
  setAuthToken(token: string): void {
    mediaProcessingApiClient.setAuthToken(token);
  },

  /**
   * Remover token de autorizacion
   */
  removeAuthToken(): void {
    mediaProcessingApiClient.removeAuthToken();
  },
};

export default mediaProcessingApi;


