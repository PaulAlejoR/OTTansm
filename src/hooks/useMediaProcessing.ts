/**
 * useMediaProcessing Hook
 * Hook personalizado para manejo de procesamiento de media con React Query
 */

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mediaProcessingService } from '@/services/media-processing';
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
  TranscodingProgressResponse,
  TranscodingStatusResponse,
  ProcessingStatusSummary,
} from '@/types/media-processing.types';

// ============================================================================
// QUERY KEYS
// ============================================================================

export const mediaProcessingKeys = {
  all: ['media-processing'] as const,
  // Jobs
  jobs: () => [...mediaProcessingKeys.all, 'jobs'] as const,
  jobsList: (filters?: JobQueryDto) => [...mediaProcessingKeys.jobs(), 'list', filters] as const,
  jobDetail: (id: string) => [...mediaProcessingKeys.jobs(), 'detail', id] as const,
  // Transcoding
  transcoding: () => [...mediaProcessingKeys.all, 'transcoding'] as const,
  transcodingStatus: (videoId: string) => [...mediaProcessingKeys.transcoding(), 'status', videoId] as const,
  transcodingProgress: (videoId: string) => [...mediaProcessingKeys.transcoding(), 'progress', videoId] as const,
  processingSummary: (videoId: string) => [...mediaProcessingKeys.transcoding(), 'summary', videoId] as const,
  // Pipelines
  pipelines: () => [...mediaProcessingKeys.all, 'pipelines'] as const,
  pipelinesList: (params?: { page?: number; limit?: number }) => [...mediaProcessingKeys.pipelines(), 'list', params] as const,
  pipelineDetail: (id: string) => [...mediaProcessingKeys.pipelines(), 'detail', id] as const,
  // Workers
  workers: () => [...mediaProcessingKeys.all, 'workers'] as const,
  workerDetail: (id: string) => [...mediaProcessingKeys.workers(), 'detail', id] as const,
  // Queues
  queues: () => [...mediaProcessingKeys.all, 'queues'] as const,
  // Media Info
  mediaInfo: (videoId: string) => [...mediaProcessingKeys.all, 'media-info', videoId] as const,
};

// ============================================================================
// HOOKS DE JOBS
// ============================================================================

/**
 * Hook para obtener lista de jobs
 * Retorna datos aplanados para facilidad de uso
 */
export function useJobs(params?: JobQueryDto) {
  return useQuery({
    queryKey: mediaProcessingKeys.jobsList(params),
    queryFn: () => mediaProcessingService.getJobs(params),
    staleTime: 1000 * 30, // 30 segundos
    select: (response) => ({
      jobs: response.data,
      total: response.meta.total,
      totalPages: response.meta.totalPages,
      page: response.meta.page,
      limit: response.meta.limit,
    }),
  });
}

/**
 * Hook para obtener un job especifico
 */
export function useJob(id: string) {
  return useQuery({
    queryKey: mediaProcessingKeys.jobDetail(id),
    queryFn: () => mediaProcessingService.getJob(id),
    enabled: !!id,
    staleTime: 1000 * 10, // 10 segundos
  });
}

/**
 * Hook para crear job
 */
export function useCreateJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateProcessingJobDto) => mediaProcessingService.createJob(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.queues() });
    },
  });
}

/**
 * Hook para cancelar job
 */
export function useCancelJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => mediaProcessingService.cancelJob(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.jobDetail(id) });
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.queues() });
    },
  });
}

/**
 * Hook para reintentar job
 */
export function useRetryJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => mediaProcessingService.retryJob(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.jobDetail(id) });
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.queues() });
    },
  });
}

/**
 * Hook para eliminar job
 */
export function useDeleteJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => mediaProcessingService.deleteJob(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.jobs() });
    },
  });
}

// ============================================================================
// HOOKS DE TRANSCODING
// ============================================================================

/**
 * Hook para iniciar transcodificacion
 */
export function useStartTranscoding() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: StartTranscodingDto) => mediaProcessingService.startTranscoding(data),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.transcodingStatus(response.videoId) });
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.transcodingProgress(response.videoId) });
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.queues() });
    },
  });
}

/**
 * Hook para obtener estado de transcodificacion
 */
export function useTranscodingStatus(videoId: string) {
  return useQuery({
    queryKey: mediaProcessingKeys.transcodingStatus(videoId),
    queryFn: () => mediaProcessingService.getTranscodingStatus(videoId),
    enabled: !!videoId,
    staleTime: 1000 * 10, // 10 segundos
  });
}

/**
 * Hook para obtener progreso de transcodificacion
 */
export function useTranscodingProgress(videoId: string, options?: { refetchInterval?: number }) {
  return useQuery({
    queryKey: mediaProcessingKeys.transcodingProgress(videoId),
    queryFn: () => mediaProcessingService.getTranscodingProgress(videoId),
    enabled: !!videoId,
    staleTime: 1000 * 5, // 5 segundos
    refetchInterval: options?.refetchInterval ?? 3000, // Polling cada 3 segundos por defecto
  });
}

/**
 * Hook para obtener resumen de estado de procesamiento
 */
export function useProcessingStatusSummary(videoId: string, options?: { refetchInterval?: number }) {
  return useQuery({
    queryKey: mediaProcessingKeys.processingSummary(videoId),
    queryFn: () => mediaProcessingService.getProcessingStatusSummary(videoId),
    enabled: !!videoId,
    staleTime: 1000 * 5,
    refetchInterval: options?.refetchInterval ?? 3000,
  });
}

// ============================================================================
// HOOKS DE PIPELINES
// ============================================================================

/**
 * Hook para obtener lista de pipelines
 * Retorna directamente el array de pipelines para facilidad de uso
 */
export function usePipelines(params?: { page?: number; limit?: number }) {
  const query = useQuery({
    queryKey: mediaProcessingKeys.pipelinesList(params),
    queryFn: () => mediaProcessingService.getPipelines(params),
    staleTime: 1000 * 60, // 1 minuto
    select: (response) => response.data,
  });

  return query;
}

/**
 * Hook para obtener un pipeline especifico
 */
export function usePipeline(id: string) {
  return useQuery({
    queryKey: mediaProcessingKeys.pipelineDetail(id),
    queryFn: () => mediaProcessingService.getPipeline(id),
    enabled: !!id,
    staleTime: 1000 * 60, // 1 minuto
  });
}

/**
 * Hook para crear pipeline
 */
export function useCreatePipeline() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePipelineDto) => mediaProcessingService.createPipeline(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.pipelines() });
    },
  });
}

/**
 * Hook para actualizar pipeline
 */
export function useUpdatePipeline() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePipelineDto }) =>
      mediaProcessingService.updatePipeline(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.pipelineDetail(id) });
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.pipelines() });
    },
  });
}

/**
 * Hook para eliminar pipeline
 */
export function useDeletePipeline() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => mediaProcessingService.deletePipeline(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.pipelines() });
    },
  });
}

// ============================================================================
// HOOKS DE WORKERS
// ============================================================================

/**
 * Hook para obtener lista de workers
 */
export function useWorkers() {
  return useQuery({
    queryKey: mediaProcessingKeys.workers(),
    queryFn: () => mediaProcessingService.getWorkers(),
    staleTime: 1000 * 15, // 15 segundos
    refetchInterval: 1000 * 30, // Polling cada 30 segundos
  });
}

/**
 * Hook para obtener un worker especifico
 */
export function useWorker(id: string) {
  return useQuery({
    queryKey: mediaProcessingKeys.workerDetail(id),
    queryFn: () => mediaProcessingService.getWorker(id),
    enabled: !!id,
    staleTime: 1000 * 15,
  });
}

// ============================================================================
// HOOKS DE QUEUES
// ============================================================================

/**
 * Hook para obtener estado de las colas
 */
export function useQueues() {
  return useQuery({
    queryKey: mediaProcessingKeys.queues(),
    queryFn: () => mediaProcessingService.getQueues(),
    staleTime: 1000 * 10, // 10 segundos
    refetchInterval: 1000 * 15, // Polling cada 15 segundos
  });
}

/**
 * Hook para pausar cola
 */
export function usePauseQueue() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (name: string) => mediaProcessingService.pauseQueue(name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.queues() });
    },
  });
}

/**
 * Hook para reanudar cola
 */
export function useResumeQueue() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (name: string) => mediaProcessingService.resumeQueue(name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.queues() });
    },
  });
}

// ============================================================================
// HOOKS DE MEDIA INFO
// ============================================================================

/**
 * Hook para analizar video
 */
export function useAnalyzeVideo(videoId: string) {
  return useQuery({
    queryKey: mediaProcessingKeys.mediaInfo(videoId),
    queryFn: () => mediaProcessingService.analyzeVideo(videoId),
    enabled: !!videoId,
    staleTime: 1000 * 60 * 5, // 5 minutos - la info del media no cambia frecuentemente
  });
}

/**
 * Hook para validar media
 */
export function useValidateMedia() {
  return useMutation({
    mutationFn: (data: ValidateMediaDto) => mediaProcessingService.validateMedia(data),
  });
}

// ============================================================================
// HOOK COMBINADO PARA MONITOREO DE PROCESAMIENTO
// ============================================================================

/**
 * Hook principal para monitorear procesamiento de un video
 */
export function useVideoProcessingMonitor(videoId: string, options?: { enabled?: boolean }) {
  const queryClient = useQueryClient();

  const status = useTranscodingStatus(videoId);
  const progress = useTranscodingProgress(videoId, {
    refetchInterval: options?.enabled !== false ? 3000 : undefined,
  });
  const summary = useProcessingStatusSummary(videoId, {
    refetchInterval: options?.enabled !== false ? 3000 : undefined,
  });

  const cancelMutation = useCancelJob();

  return {
    // Datos
    status: status.data,
    progress: progress.data,
    summary: summary.data,

    // Estados de carga
    isLoading: status.isLoading || progress.isLoading,
    isRefetching: status.isRefetching || progress.isRefetching,

    // Errores
    error: status.error || progress.error,

    // Estado de procesamiento
    isProcessing: summary.data?.isProcessing ?? false,
    overallProgress: summary.data?.overallProgress ?? 0,

    // Acciones
    cancelAllJobs: () => {
      if (status.data?.jobs) {
        const activeJobs = status.data.jobs.filter(
          (j) => j.status === 'queued' || j.status === 'processing'
        );
        return Promise.all(activeJobs.map((j) => cancelMutation.mutateAsync(j.id)));
      }
      return Promise.resolve([]);
    },

    // Refetch
    refetch: () => {
      status.refetch();
      progress.refetch();
      summary.refetch();
    },

    // Invalidar cache
    invalidate: () => {
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.transcodingStatus(videoId) });
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.transcodingProgress(videoId) });
      queryClient.invalidateQueries({ queryKey: mediaProcessingKeys.processingSummary(videoId) });
    },
  };
}

// ============================================================================
// HOOK PARA DASHBOARD DE PROCESAMIENTO
// ============================================================================

/**
 * Hook para dashboard de monitoreo de procesamiento
 */
export function useProcessingDashboard() {
  const jobs = useJobs({ limit: 20 });
  const queues = useQueues();
  const workers = useWorkers();
  const pipelines = usePipelines();

  return {
    // Datos
    jobs: jobs.data?.jobs ?? [],
    queues: queues.data ?? [],
    workers: workers.data ?? [],
    pipelines: pipelines.data ?? [],

    // Metadata
    totalJobs: jobs.data?.total ?? 0,
    totalPipelines: pipelines.data?.length ?? 0,

    // Estados de carga
    isLoading: jobs.isLoading || queues.isLoading || workers.isLoading,
    isRefetching: jobs.isRefetching || queues.isRefetching || workers.isRefetching,

    // Errores
    error: jobs.error || queues.error || workers.error,

    // Estadisticas rapidas
    stats: {
      activeJobs: jobs.data?.jobs.filter((j) => j.status === 'processing').length ?? 0,
      queuedJobs: jobs.data?.jobs.filter((j) => j.status === 'queued').length ?? 0,
      failedJobs: jobs.data?.jobs.filter((j) => j.status === 'failed').length ?? 0,
      activeWorkers: workers.data?.filter((w) => w.isActive).length ?? 0,
      pausedQueues: queues.data?.filter((q) => q.paused).length ?? 0,
    },

    // Refetch todo
    refetchAll: () => {
      jobs.refetch();
      queues.refetch();
      workers.refetch();
      pipelines.refetch();
    },
  };
}

// ============================================================================
// UTILIDADES EXPORTADAS
// ============================================================================

export const mediaProcessingUtils = {
  formatProgress: mediaProcessingService.formatProgress,
  formatEta: mediaProcessingService.formatEta,
  formatFileSize: mediaProcessingService.formatFileSize,
  getStatusLabel: mediaProcessingService.getStatusLabel,
  getQualityLabel: mediaProcessingService.getQualityLabel,
  getStatusColor: mediaProcessingService.getStatusColor,
};
