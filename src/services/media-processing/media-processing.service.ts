/**
 * Media Processing Service
 * Servicio de alto nivel para procesamiento de media
 */

import { mediaProcessingApi } from './media-processing.api';
import type {
  ProcessingJobEntity,
  PipelineEntity,
  MediaInfoEntity,
  WorkerInfoEntity,
  QueueInfoEntity,
  CreateProcessingJobDto,
  StartTranscodingDto,
  CreatePipelineDto,
  UpdatePipelineDto,
  ValidateMediaDto,
  JobQueryDto,
  TranscodingStartResponse,
  TranscodingProgressResponse,
  TranscodingStatusResponse,
  MediaValidationResponse,
  PaginatedJobsResponse,
  PaginatedPipelinesResponse,
  ProcessingStatusSummary,
  TranscodingStatus,
  MediaVideoQuality,
} from '@/types/media-processing.types';

/**
 * Media Processing Service
 */
export const mediaProcessingService = {
  // ==========================================================================
  // JOBS
  // ==========================================================================

  /**
   * Obtener lista de jobs con filtros
   */
  async getJobs(params?: JobQueryDto): Promise<PaginatedJobsResponse> {
    return mediaProcessingApi.getJobs(params);
  },

  /**
   * Obtener job por ID
   */
  async getJob(id: string): Promise<ProcessingJobEntity> {
    return mediaProcessingApi.getJobById(id);
  },

  /**
   * Crear nuevo job de procesamiento
   */
  async createJob(data: CreateProcessingJobDto): Promise<ProcessingJobEntity> {
    return mediaProcessingApi.createJob(data);
  },

  /**
   * Cancelar job
   */
  async cancelJob(id: string): Promise<ProcessingJobEntity> {
    return mediaProcessingApi.cancelJob(id);
  },

  /**
   * Reintentar job fallido
   */
  async retryJob(id: string): Promise<ProcessingJobEntity> {
    return mediaProcessingApi.retryJob(id);
  },

  /**
   * Eliminar job
   */
  async deleteJob(id: string): Promise<void> {
    return mediaProcessingApi.deleteJob(id);
  },

  // ==========================================================================
  // TRANSCODING
  // ==========================================================================

  /**
   * Iniciar transcodificacion de video
   */
  async startTranscoding(data: StartTranscodingDto): Promise<TranscodingStartResponse> {
    return mediaProcessingApi.startTranscoding(data);
  },

  /**
   * Obtener estado de transcodificacion
   */
  async getTranscodingStatus(videoId: string): Promise<TranscodingStatusResponse> {
    return mediaProcessingApi.getTranscodingStatus(videoId);
  },

  /**
   * Obtener progreso de transcodificacion
   */
  async getTranscodingProgress(videoId: string): Promise<TranscodingProgressResponse> {
    return mediaProcessingApi.getTranscodingProgress(videoId);
  },

  /**
   * Obtener resumen de estado de procesamiento para UI
   */
  async getProcessingStatusSummary(videoId: string): Promise<ProcessingStatusSummary> {
    const progress = await mediaProcessingApi.getTranscodingProgress(videoId);

    const activeJobs = progress.jobs.filter((j) => j.status === 'processing').length;
    const completedJobs = progress.jobs.filter((j) => j.status === 'completed').length;
    const failedJobs = progress.jobs.filter((j) => j.status === 'failed').length;
    const currentJob = progress.jobs.find((j) => j.status === 'processing');

    return {
      videoId: progress.videoId,
      isProcessing: activeJobs > 0,
      overallProgress: progress.overallProgress,
      activeJobs,
      completedJobs,
      failedJobs,
      currentStep: currentJob?.quality,
      estimatedTimeRemaining: currentJob?.eta,
    };
  },

  // ==========================================================================
  // PIPELINES
  // ==========================================================================

  /**
   * Obtener lista de pipelines
   */
  async getPipelines(params?: { page?: number; limit?: number }): Promise<PaginatedPipelinesResponse> {
    return mediaProcessingApi.getPipelines(params);
  },

  /**
   * Obtener pipeline por ID
   */
  async getPipeline(id: string): Promise<PipelineEntity> {
    return mediaProcessingApi.getPipelineById(id);
  },

  /**
   * Crear pipeline
   */
  async createPipeline(data: CreatePipelineDto): Promise<PipelineEntity> {
    return mediaProcessingApi.createPipeline(data);
  },

  /**
   * Actualizar pipeline
   */
  async updatePipeline(id: string, data: UpdatePipelineDto): Promise<PipelineEntity> {
    return mediaProcessingApi.updatePipeline(id, data);
  },

  /**
   * Eliminar pipeline
   */
  async deletePipeline(id: string): Promise<void> {
    return mediaProcessingApi.deletePipeline(id);
  },

  // ==========================================================================
  // WORKERS
  // ==========================================================================

  /**
   * Obtener lista de workers activos
   */
  async getWorkers(): Promise<WorkerInfoEntity[]> {
    return mediaProcessingApi.getWorkers();
  },

  /**
   * Obtener worker por ID
   */
  async getWorker(id: string): Promise<WorkerInfoEntity> {
    return mediaProcessingApi.getWorkerById(id);
  },

  // ==========================================================================
  // QUEUES
  // ==========================================================================

  /**
   * Obtener estado de todas las colas
   */
  async getQueues(): Promise<QueueInfoEntity[]> {
    return mediaProcessingApi.getQueues();
  },

  /**
   * Pausar cola
   */
  async pauseQueue(name: string): Promise<QueueInfoEntity> {
    return mediaProcessingApi.pauseQueue(name);
  },

  /**
   * Reanudar cola
   */
  async resumeQueue(name: string): Promise<QueueInfoEntity> {
    return mediaProcessingApi.resumeQueue(name);
  },

  // ==========================================================================
  // MEDIA INFO
  // ==========================================================================

  /**
   * Analizar video
   */
  async analyzeVideo(videoId: string): Promise<MediaInfoEntity> {
    return mediaProcessingApi.analyzeVideo(videoId);
  },

  /**
   * Validar media
   */
  async validateMedia(data: ValidateMediaDto): Promise<MediaValidationResponse> {
    return mediaProcessingApi.validateMedia(data);
  },

  // ==========================================================================
  // UTILIDADES
  // ==========================================================================

  /**
   * Formatear progreso como porcentaje
   */
  formatProgress(progress: number): string {
    return `${Math.round(progress)}%`;
  },

  /**
   * Formatear tiempo estimado
   */
  formatEta(seconds?: number): string {
    if (!seconds || seconds <= 0) return 'Calculando...';

    if (seconds < 60) {
      return `${Math.round(seconds)}s`;
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);

    if (minutes < 60) {
      return `${minutes}m ${remainingSeconds}s`;
    }

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  },

  /**
   * Formatear tamaño de archivo
   */
  formatFileSize(bytes?: number): string {
    if (!bytes) return 'N/A';

    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let unitIndex = 0;
    let size = bytes;

    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024;
      unitIndex++;
    }

    return `${size.toFixed(2)} ${units[unitIndex]}`;
  },

  /**
   * Obtener etiqueta de estado
   */
  getStatusLabel(status: TranscodingStatus): string {
    const labels: Record<TranscodingStatus, string> = {
      queued: 'En cola',
      processing: 'Procesando',
      completed: 'Completado',
      failed: 'Fallido',
      cancelled: 'Cancelado',
    };
    return labels[status] || status;
  },

  /**
   * Obtener etiqueta de calidad
   */
  getQualityLabel(quality: MediaVideoQuality | string): string {
    const labels: Record<string, string> = {
      auto: 'Auto',
      '4k': '4K Ultra HD',
      '2k': '2K',
      '1080p': 'Full HD (1080p)',
      '720p': 'HD (720p)',
      '480p': 'SD (480p)',
      '360p': '360p',
      '240p': '240p',
    };
    return labels[quality] || quality;
  },

  /**
   * Obtener color de estado para UI
   */
  getStatusColor(status: TranscodingStatus): string {
    const colors: Record<TranscodingStatus, string> = {
      queued: 'gray',
      processing: 'blue',
      completed: 'green',
      failed: 'red',
      cancelled: 'orange',
    };
    return colors[status] || 'gray';
  },

  /**
   * Establecer token de autorizacion
   */
  setAuthToken(token: string): void {
    mediaProcessingApi.setAuthToken(token);
  },

  /**
   * Remover token de autorizacion
   */
  removeAuthToken(): void {
    mediaProcessingApi.removeAuthToken();
  },
};

export default mediaProcessingService;
