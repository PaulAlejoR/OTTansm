/**
 * Transcoding React Query Hooks
 * Based on TRANSCODING.md documentation
 */

import {
  useQuery,
  useMutation,
  useQueryClient,
  UseQueryOptions,
  UseMutationOptions,
} from '@tanstack/react-query';

import {
  TranscodingStatus,
  VideoQuality,
  ITranscodingJob,
  ITranscodingProgress,
  IVideoTranscodingStatus,
  IMediaInfo,
  ITranscodingWorker,
  IStartTranscodingDto,
  ICreateTranscodingJobDto,
  ITranscodingQueryDto,
  IAnalyzeMediaDto,
  IStartTranscodingResponse,
  ITranscodingJobsResponse,
  IWorkersResponse,
  IQueueStats,
} from '@/types/transcoding.types';

import { transcodingApi } from '@/services/transcoding/transcoding.api';

// ============================================================================
// Query Keys
// ============================================================================

export const transcodingKeys = {
  all: ['transcoding'] as const,
  
  // Jobs
  jobs: () => [...transcodingKeys.all, 'jobs'] as const,
  jobsList: (params?: ITranscodingQueryDto) => [...transcodingKeys.jobs(), 'list', params] as const,
  job: (jobId: string) => [...transcodingKeys.jobs(), 'detail', jobId] as const,
  jobProgress: (jobId: string) => [...transcodingKeys.jobs(), 'progress', jobId] as const,
  
  // Video
  video: (videoId: string) => [...transcodingKeys.all, 'video', videoId] as const,
  videoJobs: (videoId: string) => [...transcodingKeys.video(videoId), 'jobs'] as const,
  videoStatus: (videoId: string) => [...transcodingKeys.video(videoId), 'status'] as const,
  
  // Analysis
  mediaInfo: (videoId: string) => [...transcodingKeys.all, 'mediaInfo', videoId] as const,
  
  // Workers (Admin)
  workers: () => [...transcodingKeys.all, 'workers'] as const,
  worker: (workerId: string) => [...transcodingKeys.workers(), 'detail', workerId] as const,
  
  // Queue (Admin)
  queueStats: () => [...transcodingKeys.all, 'queue', 'stats'] as const,
};

// ============================================================================
// Job Hooks
// ============================================================================

/**
 * Hook para listar jobs de transcodificación
 */
export function useTranscodingJobs(
  params?: ITranscodingQueryDto,
  token?: string,
  options?: Omit<UseQueryOptions<ITranscodingJobsResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: transcodingKeys.jobsList(params),
    queryFn: () => transcodingApi.getTranscodingJobs(params, token),
    staleTime: 1000 * 30, // 30 seconds
    ...options,
  });
}

/**
 * Hook para obtener un job específico
 */
export function useTranscodingJob(
  jobId: string,
  token?: string,
  options?: Omit<UseQueryOptions<ITranscodingJob, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: transcodingKeys.job(jobId),
    queryFn: () => transcodingApi.getTranscodingJob(jobId, token),
    enabled: !!jobId,
    ...options,
  });
}

/**
 * Hook para obtener progreso de job en tiempo real
 */
export function useJobProgress(
  jobId: string,
  token?: string,
  options?: Omit<UseQueryOptions<ITranscodingProgress, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: transcodingKeys.jobProgress(jobId),
    queryFn: () => transcodingApi.getJobProgress(jobId, token),
    enabled: !!jobId,
    refetchInterval: (query) => {
      // Polling while processing
      const status = query.state.data?.status;
      if (status === TranscodingStatus.PROCESSING || status === TranscodingStatus.QUEUED) {
        return 2000; // Poll every 2 seconds
      }
      return false;
    },
    ...options,
  });
}

/**
 * Hook para iniciar transcodificación
 */
export function useStartTranscoding(
  options?: UseMutationOptions<IStartTranscodingResponse, Error, { data: IStartTranscodingDto; token: string }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ data, token }) => transcodingApi.startTranscoding(data, token),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: transcodingKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.video(response.videoId) });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.queueStats() });
    },
    ...options,
  });
}

/**
 * Hook para crear job individual
 */
export function useCreateTranscodingJob(
  options?: UseMutationOptions<ITranscodingJob, Error, { data: ICreateTranscodingJobDto; token: string }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ data, token }) => transcodingApi.createTranscodingJob(data, token),
    onSuccess: (job) => {
      queryClient.invalidateQueries({ queryKey: transcodingKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.video(job.videoId) });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.queueStats() });
    },
    ...options,
  });
}

/**
 * Hook para cancelar job
 */
export function useCancelJob(
  options?: UseMutationOptions<ITranscodingJob, Error, { jobId: string; token: string }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ jobId, token }) => transcodingApi.cancelJob(jobId, token),
    onSuccess: (job) => {
      queryClient.invalidateQueries({ queryKey: transcodingKeys.job(job.id) });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.video(job.videoId) });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.queueStats() });
    },
    ...options,
  });
}

/**
 * Hook para reintentar job fallido
 */
export function useRetryJob(
  options?: UseMutationOptions<ITranscodingJob, Error, { jobId: string; token: string }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ jobId, token }) => transcodingApi.retryJob(jobId, token),
    onSuccess: (job) => {
      queryClient.invalidateQueries({ queryKey: transcodingKeys.job(job.id) });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.video(job.videoId) });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.queueStats() });
    },
    ...options,
  });
}

/**
 * Hook para eliminar job
 */
export function useDeleteJob(
  options?: UseMutationOptions<void, Error, { jobId: string; videoId: string; token: string }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ jobId, token }) => transcodingApi.deleteJob(jobId, token),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: transcodingKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.video(variables.videoId) });
    },
    ...options,
  });
}

// ============================================================================
// Video Hooks
// ============================================================================

/**
 * Hook para obtener jobs de un video
 */
export function useVideoJobs(
  videoId: string,
  token?: string,
  options?: Omit<UseQueryOptions<ITranscodingJob[], Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: transcodingKeys.videoJobs(videoId),
    queryFn: () => transcodingApi.getVideoJobs(videoId, token),
    enabled: !!videoId,
    ...options,
  });
}

/**
 * Hook para obtener estado de transcodificación de un video
 */
export function useVideoTranscodingStatus(
  videoId: string,
  token?: string,
  options?: Omit<UseQueryOptions<IVideoTranscodingStatus, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: transcodingKeys.videoStatus(videoId),
    queryFn: () => transcodingApi.getVideoStatus(videoId, token),
    enabled: !!videoId,
    refetchInterval: (query) => {
      // Polling while processing
      const status = query.state.data?.status;
      if (status === TranscodingStatus.PROCESSING || status === TranscodingStatus.QUEUED) {
        return 3000; // Poll every 3 seconds
      }
      return false;
    },
    ...options,
  });
}

/**
 * Hook para cancelar todos los jobs de un video
 */
export function useCancelAllVideoJobs(
  options?: UseMutationOptions<{ cancelled: number; message: string }, Error, { videoId: string; token: string }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ videoId, token }) => transcodingApi.cancelAllVideoJobs(videoId, token),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: transcodingKeys.video(variables.videoId) });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.queueStats() });
    },
    ...options,
  });
}

// ============================================================================
// Analysis Hooks
// ============================================================================

/**
 * Hook para analizar archivo de media
 */
export function useAnalyzeMedia(
  options?: UseMutationOptions<IMediaInfo, Error, { data: IAnalyzeMediaDto; token: string }>
) {
  return useMutation({
    mutationFn: ({ data, token }) => transcodingApi.analyzeMedia(data, token),
    ...options,
  });
}

/**
 * Hook para obtener info de media de un video
 */
export function useMediaInfo(
  videoId: string,
  token?: string,
  options?: Omit<UseQueryOptions<IMediaInfo, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: transcodingKeys.mediaInfo(videoId),
    queryFn: () => transcodingApi.getMediaInfo(videoId, token),
    enabled: !!videoId,
    staleTime: 1000 * 60 * 60, // 1 hour - media info rarely changes
    ...options,
  });
}

// ============================================================================
// Worker Hooks (Admin)
// ============================================================================

/**
 * Hook para listar workers
 */
export function useWorkers(
  token?: string,
  options?: Omit<UseQueryOptions<IWorkersResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: transcodingKeys.workers(),
    queryFn: () => transcodingApi.getWorkers(token!),
    enabled: !!token,
    refetchInterval: 5000, // Update every 5 seconds
    ...options,
  });
}

/**
 * Hook para obtener un worker específico
 */
export function useWorker(
  workerId: string,
  token?: string,
  options?: Omit<UseQueryOptions<ITranscodingWorker, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: transcodingKeys.worker(workerId),
    queryFn: () => transcodingApi.getWorker(workerId, token!),
    enabled: !!workerId && !!token,
    refetchInterval: 5000,
    ...options,
  });
}

/**
 * Hook para drenar worker
 */
export function useDrainWorker(
  options?: UseMutationOptions<{ message: string }, Error, { workerId: string; token: string }>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ workerId, token }) => transcodingApi.drainWorker(workerId, token),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: transcodingKeys.worker(variables.workerId) });
      queryClient.invalidateQueries({ queryKey: transcodingKeys.workers() });
    },
    ...options,
  });
}

// ============================================================================
// Queue Hooks (Admin)
// ============================================================================

/**
 * Hook para obtener estadísticas de cola
 */
export function useQueueStats(
  token?: string,
  options?: Omit<UseQueryOptions<IQueueStats, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: transcodingKeys.queueStats(),
    queryFn: () => transcodingApi.getQueueStats(token!),
    enabled: !!token,
    refetchInterval: 5000,
    ...options,
  });
}

/**
 * Hook para pausar cola
 */
export function usePauseQueue(
  options?: UseMutationOptions<{ message: string }, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (token: string) => transcodingApi.pauseQueue(token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: transcodingKeys.queueStats() });
    },
    ...options,
  });
}

/**
 * Hook para reanudar cola
 */
export function useResumeQueue(
  options?: UseMutationOptions<{ message: string }, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (token: string) => transcodingApi.resumeQueue(token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: transcodingKeys.queueStats() });
    },
    ...options,
  });
}

/**
 * Hook para limpiar cola
 */
export function useClearQueue(
  options?: UseMutationOptions<{ cleared: number; message: string }, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (token: string) => transcodingApi.clearQueue(token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: transcodingKeys.all });
    },
    ...options,
  });
}

// ============================================================================
// Combined/Utility Hooks
// ============================================================================

/**
 * Hook combinado para progreso de transcodificación de un video
 * Incluye estado general y progreso individual de cada calidad
 */
export function useVideoTranscodingProgress(videoId: string, token?: string) {
  const status = useVideoTranscodingStatus(videoId, token);
  const jobs = useVideoJobs(videoId, token);

  return {
    status: status.data,
    jobs: jobs.data,
    isLoading: status.isLoading || jobs.isLoading,
    error: status.error || jobs.error,
    overallProgress: status.data?.overallProgress ?? 0,
    isProcessing: status.data?.status === TranscodingStatus.PROCESSING,
    isCompleted: status.data?.status === TranscodingStatus.COMPLETED,
    isFailed: status.data?.status === TranscodingStatus.FAILED,
    refetch: () => {
      status.refetch();
      jobs.refetch();
    },
  };
}

/**
 * Hook para dashboard de transcodificación (Admin)
 */
export function useTranscodingDashboard(token?: string) {
  const queueStats = useQueueStats(token);
  const workers = useWorkers(token);
  const recentJobs = useTranscodingJobs({ limit: 100, sortBy: 'createdAt', sortOrder: 'desc' }, token);

  return {
    queueStats: queueStats.data,
    workers: workers.data,
    recentJobs: recentJobs.data,
    isLoading: queueStats.isLoading || workers.isLoading || recentJobs.isLoading,
    error: queueStats.error || workers.error || recentJobs.error,
    refetch: () => {
      queueStats.refetch();
      workers.refetch();
      recentJobs.refetch();
    },
  };
}
