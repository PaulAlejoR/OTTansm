/**
 * Scheduler Hooks
 * React Query hooks para el sistema de tareas programadas
 */

import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';

import { schedulerApi } from '@/services/scheduler';
import { extractData } from '@/lib/api/helpers';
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

// ============================================================================
// QUERY KEYS
// ============================================================================

export const schedulerKeys = {
  all: ['scheduler'] as const,
  jobs: () => [...schedulerKeys.all, 'jobs'] as const,
  jobsList: (query?: SchedulerJobQueryDto) => [...schedulerKeys.jobs(), 'list', query] as const,
  job: (jobId: string) => [...schedulerKeys.jobs(), 'detail', jobId] as const,
  jobHistory: (jobId: string, query?: { page?: number; limit?: number }) =>
    [...schedulerKeys.job(jobId), 'history', query] as const,
  upcoming: (limit?: number) => [...schedulerKeys.jobs(), 'upcoming', limit] as const,
  running: () => [...schedulerKeys.jobs(), 'running'] as const,
  failed: () => [...schedulerKeys.jobs(), 'failed'] as const,
  statistics: () => [...schedulerKeys.all, 'statistics'] as const,
};

// ============================================================================
// QUERIES - JOBS
// ============================================================================

/**
 * Hook para obtener lista de jobs
 */
export function useSchedulerJobs(
  query?: SchedulerJobQueryDto,
  options?: Omit<UseQueryOptions<ISchedulerJobsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: schedulerKeys.jobsList(query),
    queryFn: async () => extractData(await schedulerApi.getJobs(query)),
    ...options,
  });
}

/**
 * Hook para obtener un job por ID
 */
export function useSchedulerJob(
  jobId: string,
  options?: Omit<UseQueryOptions<ISchedulerJobResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: schedulerKeys.job(jobId),
    queryFn: async () => extractData(await schedulerApi.getJob(jobId)),
    enabled: !!jobId,
    ...options,
  });
}

/**
 * Hook para obtener historial de ejecuciones de un job
 */
export function useJobExecutionHistory(
  jobId: string,
  query?: { page?: number; limit?: number },
  options?: Omit<UseQueryOptions<IJobExecutionHistoryResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: schedulerKeys.jobHistory(jobId, query),
    queryFn: async () => extractData(await schedulerApi.getJobExecutionHistory(jobId, query)),
    enabled: !!jobId,
    ...options,
  });
}

/**
 * Hook para obtener jobs próximos a ejecutar
 */
export function useUpcomingJobs(
  limit?: number,
  options?: Omit<UseQueryOptions<ISchedulerJobsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: schedulerKeys.upcoming(limit),
    queryFn: async () => extractData(await schedulerApi.getUpcomingJobs(limit)),
    ...options,
  });
}

/**
 * Hook para obtener jobs en ejecución
 */
export function useRunningJobs(
  options?: Omit<UseQueryOptions<ISchedulerJobsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: schedulerKeys.running(),
    queryFn: async () => extractData(await schedulerApi.getRunningJobs()),
    refetchInterval: 5000, // Refrescar cada 5 segundos
    ...options,
  });
}

/**
 * Hook para obtener jobs fallidos
 */
export function useFailedJobs(
  options?: Omit<UseQueryOptions<ISchedulerJobsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: schedulerKeys.failed(),
    queryFn: async () => extractData(await schedulerApi.getFailedJobs()),
    ...options,
  });
}

// ============================================================================
// QUERIES - STATISTICS
// ============================================================================

/**
 * Hook para obtener estadísticas del scheduler
 */
export function useSchedulerStatistics(
  options?: Omit<UseQueryOptions<ISchedulerStatisticsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: schedulerKeys.statistics(),
    queryFn: async () => extractData(await schedulerApi.getStatistics()),
    refetchInterval: 30000, // Refrescar cada 30 segundos
    ...options,
  });
}

// ============================================================================
// MUTATIONS - CREATE
// ============================================================================

/**
 * Hook para crear un job genérico
 */
export function useCreateJob(
  options?: UseMutationOptions<ISchedulerJobResponse, Error, CreateSchedulerJobDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateSchedulerJobDto) => extractData(await schedulerApi.createJob(data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para crear un job único (one-time)
 */
export function useCreateOneTimeJob(
  options?: UseMutationOptions<ISchedulerJobResponse, Error, CreateOneTimeJobDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateOneTimeJobDto) => extractData(await schedulerApi.createOneTimeJob(data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para crear un job recurrente
 */
export function useCreateRecurringJob(
  options?: UseMutationOptions<ISchedulerJobResponse, Error, CreateRecurringJobDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateRecurringJobDto) => extractData(await schedulerApi.createRecurringJob(data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para crear un job cron
 */
export function useCreateCronJob(
  options?: UseMutationOptions<ISchedulerJobResponse, Error, CreateCronJobDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateCronJobDto) => extractData(await schedulerApi.createCronJob(data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.statistics() });
    },
    ...options,
  });
}

// ============================================================================
// MUTATIONS - UPDATE
// ============================================================================

/**
 * Hook para actualizar un job
 */
export function useUpdateJob(
  options?: UseMutationOptions<
    ISchedulerJobResponse,
    Error,
    { jobId: string; data: UpdateSchedulerJobDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ jobId, data }) => extractData(await schedulerApi.updateJob(jobId, data)),
    onSuccess: (_, { jobId }) => {
      queryClient.invalidateQueries({ queryKey: schedulerKeys.job(jobId) });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });
    },
    ...options,
  });
}

/**
 * Hook para pausar un job
 */
export function usePauseJob(
  options?: UseMutationOptions<
    ISchedulerJobResponse,
    Error,
    { jobId: string; data?: PauseJobDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ jobId, data }) => extractData(await schedulerApi.pauseJob(jobId, data)),
    onSuccess: (_, { jobId }) => {
      queryClient.invalidateQueries({ queryKey: schedulerKeys.job(jobId) });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para reanudar un job
 */
export function useResumeJob(
  options?: UseMutationOptions<ISchedulerJobResponse, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (jobId: string) => extractData(await schedulerApi.resumeJob(jobId)),
    onSuccess: (_, jobId) => {
      queryClient.invalidateQueries({ queryKey: schedulerKeys.job(jobId) });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para reprogramar un job
 */
export function useRescheduleJob(
  options?: UseMutationOptions<
    ISchedulerJobResponse,
    Error,
    { jobId: string; data: RescheduleJobDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ jobId, data }) => extractData(await schedulerApi.rescheduleJob(jobId, data)),
    onSuccess: (_, { jobId }) => {
      queryClient.invalidateQueries({ queryKey: schedulerKeys.job(jobId) });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.upcoming() });
    },
    ...options,
  });
}

/**
 * Hook para actualizar payload de un job
 */
export function useUpdateJobPayload(
  options?: UseMutationOptions<
    ISchedulerJobResponse,
    Error,
    { jobId: string; data: UpdatePayloadDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ jobId, data }) => extractData(await schedulerApi.updateJobPayload(jobId, data)),
    onSuccess: (_, { jobId }) => {
      queryClient.invalidateQueries({ queryKey: schedulerKeys.job(jobId) });
    },
    ...options,
  });
}

/**
 * Hook para reintentar un job fallido
 */
export function useRetryJob(
  options?: UseMutationOptions<ISchedulerJobResponse, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (jobId: string) => extractData(await schedulerApi.retryJob(jobId)),
    onSuccess: (_, jobId) => {
      queryClient.invalidateQueries({ queryKey: schedulerKeys.job(jobId) });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.failed() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para ejecutar un job inmediatamente
 */
export function useRunJobNow(
  options?: UseMutationOptions<
    IJobExecutionResponse,
    Error,
    { jobId: string; data?: RunJobNowDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ jobId, data }) => extractData(await schedulerApi.runJobNow(jobId, data)),
    onSuccess: (_, { jobId }) => {
      queryClient.invalidateQueries({ queryKey: schedulerKeys.job(jobId) });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.running() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para actualización masiva de jobs
 */
export function useBulkUpdateJobs(
  options?: UseMutationOptions<{ updated: number }, Error, BulkUpdateJobsDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: BulkUpdateJobsDto) => extractData(await schedulerApi.bulkUpdateJobs(data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.statistics() });
    },
    ...options,
  });
}

// ============================================================================
// MUTATIONS - DELETE
// ============================================================================

/**
 * Hook para eliminar un job (soft delete)
 */
export function useDeleteJob(
  options?: UseMutationOptions<void, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (jobId: string) => extractData(await schedulerApi.deleteJob(jobId)),
    onSuccess: (_, jobId) => {
      queryClient.invalidateQueries({ queryKey: schedulerKeys.job(jobId) });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para eliminar un job permanentemente
 */
export function useDeleteJobPermanent(
  options?: UseMutationOptions<void, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (jobId: string) => extractData(await schedulerApi.deleteJobPermanent(jobId)),
    onSuccess: (_, jobId) => {
      queryClient.removeQueries({ queryKey: schedulerKeys.job(jobId) });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.jobs() });
      queryClient.invalidateQueries({ queryKey: schedulerKeys.statistics() });
    },
    ...options,
  });
}

// ============================================================================
// COMBINED HOOKS
// ============================================================================

/**
 * Hook combinado para dashboard del scheduler
 */
export function useSchedulerDashboard() {
  const statistics = useSchedulerStatistics();
  const runningJobs = useRunningJobs();
  const upcomingJobs = useUpcomingJobs(5);
  const failedJobs = useFailedJobs();

  return {
    statistics: statistics.data?.data,
    runningJobs: runningJobs.data?.data || [],
    upcomingJobs: upcomingJobs.data?.data || [],
    failedJobs: failedJobs.data?.data || [],
    isLoading:
      statistics.isLoading ||
      runningJobs.isLoading ||
      upcomingJobs.isLoading ||
      failedJobs.isLoading,
    isError:
      statistics.isError ||
      runningJobs.isError ||
      upcomingJobs.isError ||
      failedJobs.isError,
    refetch: () => {
      statistics.refetch();
      runningJobs.refetch();
      upcomingJobs.refetch();
      failedJobs.refetch();
    },
  };
}

/**
 * Hook combinado para detalle de un job
 */
export function useSchedulerJobDetail(jobId: string) {
  const job = useSchedulerJob(jobId);
  const history = useJobExecutionHistory(jobId, { limit: 10 });

  return {
    job: job.data?.data,
    history: history.data?.data || [],
    isLoading: job.isLoading || history.isLoading,
    isError: job.isError || history.isError,
    refetch: () => {
      job.refetch();
      history.refetch();
    },
  };
}
