/**
 * Reporting Hooks
 * React Query hooks para el sistema de reportes
 */

import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';

import { reportingApi } from '@/services/reporting';
import { extractData } from '@/lib/api/helpers';
import type {
  IReportsResponse,
  IReportResponse,
  IReportStatisticsResponse,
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

// ============================================================================
// QUERY KEYS
// ============================================================================

export const reportingKeys = {
  all: ['reporting'] as const,
  reports: () => [...reportingKeys.all, 'reports'] as const,
  reportsList: (query?: ReportQueryDto) => [...reportingKeys.reports(), 'list', query] as const,
  report: (reportId: string) => [...reportingKeys.reports(), 'detail', reportId] as const,
  myReports: () => [...reportingKeys.all, 'my-reports'] as const,
  myReportsList: (query?: ReportQueryDto) => [...reportingKeys.myReports(), 'list', query] as const,
  myReport: (reportId: string) => [...reportingKeys.myReports(), 'detail', reportId] as const,
  statistics: (query?: ReportStatisticsQueryDto) =>
    [...reportingKeys.all, 'statistics', query] as const,
  statisticsByReason: (query?: ReportStatisticsQueryDto) =>
    [...reportingKeys.all, 'statistics-by-reason', query] as const,
  statisticsByType: (query?: ReportStatisticsQueryDto) =>
    [...reportingKeys.all, 'statistics-by-type', query] as const,
  trends: (query?: ReportStatisticsQueryDto & { period?: string }) =>
    [...reportingKeys.all, 'trends', query] as const,
};

// ============================================================================
// QUERIES - USER REPORTS
// ============================================================================

/**
 * Hook para obtener mis reportes
 */
export function useMyReports(
  query?: ReportQueryDto,
  options?: Omit<UseQueryOptions<IReportsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: reportingKeys.myReportsList(query),
    queryFn: async () => extractData(await reportingApi.getMyReports(query)),
    ...options,
  });
}

/**
 * Hook para obtener mi reporte por ID
 */
export function useMyReport(
  reportId: string,
  options?: Omit<UseQueryOptions<IReportResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: reportingKeys.myReport(reportId),
    queryFn: async () => extractData(await reportingApi.getMyReport(reportId)),
    enabled: !!reportId,
    ...options,
  });
}

// ============================================================================
// QUERIES - ADMIN REPORTS
// ============================================================================

/**
 * Hook para obtener todos los reportes (Admin)
 */
export function useReports(
  query?: ReportQueryDto,
  options?: Omit<UseQueryOptions<IReportsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: reportingKeys.reportsList(query),
    queryFn: async () => extractData(await reportingApi.getReports(query)),
    ...options,
  });
}

/**
 * Hook para obtener reporte por ID (Admin)
 */
export function useReport(
  reportId: string,
  options?: Omit<UseQueryOptions<IReportResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: reportingKeys.report(reportId),
    queryFn: async () => extractData(await reportingApi.getReport(reportId)),
    enabled: !!reportId,
    ...options,
  });
}

// ============================================================================
// QUERIES - STATISTICS
// ============================================================================

/**
 * Hook para obtener estadísticas
 */
export function useReportStatistics(
  query?: ReportStatisticsQueryDto,
  options?: Omit<UseQueryOptions<IReportStatisticsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: reportingKeys.statistics(query),
    queryFn: async () => extractData(await reportingApi.getStatistics(query)),
    refetchInterval: 60000, // Refrescar cada minuto
    ...options,
  });
}

/**
 * Hook para obtener estadísticas por razón
 */
export function useReportsByReason(
  query?: ReportStatisticsQueryDto,
  options?: Omit<UseQueryOptions<IReportsByReasonResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: reportingKeys.statisticsByReason(query),
    queryFn: async () => extractData(await reportingApi.getStatisticsByReason(query)),
    ...options,
  });
}

/**
 * Hook para obtener estadísticas por tipo
 */
export function useReportsByType(
  query?: ReportStatisticsQueryDto,
  options?: Omit<UseQueryOptions<IReportsByTypeResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: reportingKeys.statisticsByType(query),
    queryFn: async () => extractData(await reportingApi.getStatisticsByType(query)),
    ...options,
  });
}

/**
 * Hook para obtener tendencias
 */
export function useReportTrends(
  query?: ReportStatisticsQueryDto & { period?: 'day' | 'week' | 'month' },
  options?: Omit<UseQueryOptions<IReportTrendsResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: reportingKeys.trends(query),
    queryFn: async () => extractData(await reportingApi.getTrends(query)),
    ...options,
  });
}

// ============================================================================
// MUTATIONS - USER
// ============================================================================

/**
 * Hook para crear un reporte
 */
export function useCreateReport(
  options?: UseMutationOptions<IReportResponse, Error, CreateReportDto>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateReportDto) => extractData(await reportingApi.createReport(data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.myReports() });
    },
    ...options,
  });
}

/**
 * Hook para cancelar mi reporte
 */
export function useCancelMyReport(
  options?: UseMutationOptions<void, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reportId: string) => extractData(await reportingApi.cancelMyReport(reportId)),
    onSuccess: (_, reportId) => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.myReport(reportId) });
      queryClient.invalidateQueries({ queryKey: reportingKeys.myReports() });
    },
    ...options,
  });
}

// ============================================================================
// MUTATIONS - ADMIN
// ============================================================================

/**
 * Hook para actualizar un reporte
 */
export function useUpdateReport(
  options?: UseMutationOptions<
    IReportResponse,
    Error,
    { reportId: string; data: UpdateReportDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ reportId, data }) => extractData(await reportingApi.updateReport(reportId, data)),
    onSuccess: (_, { reportId }) => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.report(reportId) });
      queryClient.invalidateQueries({ queryKey: reportingKeys.reports() });
      queryClient.invalidateQueries({ queryKey: reportingKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para asignar reviewer
 */
export function useAssignReviewer(
  options?: UseMutationOptions<
    IReportResponse,
    Error,
    { reportId: string; data: AssignReviewerDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ reportId, data }) => extractData(await reportingApi.assignReviewer(reportId, data)),
    onSuccess: (_, { reportId }) => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.report(reportId) });
      queryClient.invalidateQueries({ queryKey: reportingKeys.reports() });
    },
    ...options,
  });
}

/**
 * Hook para resolver un reporte
 */
export function useResolveReport(
  options?: UseMutationOptions<
    IReportResponse,
    Error,
    { reportId: string; data: ResolveReportDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ reportId, data }) => extractData(await reportingApi.resolveReport(reportId, data)),
    onSuccess: (_, { reportId }) => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.report(reportId) });
      queryClient.invalidateQueries({ queryKey: reportingKeys.reports() });
      queryClient.invalidateQueries({ queryKey: reportingKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para escalar un reporte
 */
export function useEscalateReport(
  options?: UseMutationOptions<
    IReportResponse,
    Error,
    { reportId: string; data: EscalateReportDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ reportId, data }) => extractData(await reportingApi.escalateReport(reportId, data)),
    onSuccess: (_, { reportId }) => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.report(reportId) });
      queryClient.invalidateQueries({ queryKey: reportingKeys.reports() });
      queryClient.invalidateQueries({ queryKey: reportingKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para desestimar un reporte
 */
export function useDismissReport(
  options?: UseMutationOptions<
    IReportResponse,
    Error,
    { reportId: string; data: DismissReportDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ reportId, data }) => extractData(await reportingApi.dismissReport(reportId, data)),
    onSuccess: (_, { reportId }) => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.report(reportId) });
      queryClient.invalidateQueries({ queryKey: reportingKeys.reports() });
      queryClient.invalidateQueries({ queryKey: reportingKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para eliminar un reporte
 */
export function useDeleteReport(
  options?: UseMutationOptions<void, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reportId: string) => extractData(await reportingApi.deleteReport(reportId)),
    onSuccess: (_, reportId) => {
      queryClient.removeQueries({ queryKey: reportingKeys.report(reportId) });
      queryClient.invalidateQueries({ queryKey: reportingKeys.reports() });
      queryClient.invalidateQueries({ queryKey: reportingKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para iniciar revisión
 */
export function useStartReview(
  options?: UseMutationOptions<IReportResponse, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reportId: string) => extractData(await reportingApi.startReview(reportId)),
    onSuccess: (_, reportId) => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.report(reportId) });
      queryClient.invalidateQueries({ queryKey: reportingKeys.reports() });
      queryClient.invalidateQueries({ queryKey: reportingKeys.statistics() });
    },
    ...options,
  });
}

// ============================================================================
// MUTATIONS - BULK
// ============================================================================

/**
 * Hook para resolver múltiples reportes
 */
export function useBulkResolve(
  options?: UseMutationOptions<
    { resolved: number },
    Error,
    { reportIds: string[]; data: ResolveReportDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ reportIds, data }) => extractData(await reportingApi.bulkResolve(reportIds, data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.reports() });
      queryClient.invalidateQueries({ queryKey: reportingKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para desestimar múltiples reportes
 */
export function useBulkDismiss(
  options?: UseMutationOptions<
    { dismissed: number },
    Error,
    { reportIds: string[]; data: DismissReportDto }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ reportIds, data }) => extractData(await reportingApi.bulkDismiss(reportIds, data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.reports() });
      queryClient.invalidateQueries({ queryKey: reportingKeys.statistics() });
    },
    ...options,
  });
}

/**
 * Hook para asignar reviewer a múltiples reportes
 */
export function useBulkAssign(
  options?: UseMutationOptions<
    { assigned: number },
    Error,
    { reportIds: string[]; reviewerId: string }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ reportIds, reviewerId }) =>
      extractData(await reportingApi.bulkAssign(reportIds, reviewerId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: reportingKeys.reports() });
    },
    ...options,
  });
}

// ============================================================================
// COMBINED HOOKS
// ============================================================================

/**
 * Hook combinado para dashboard de moderación
 */
export function useModerationDashboard(query?: ReportStatisticsQueryDto) {
  const statistics = useReportStatistics(query);
  const pendingReports = useReports({ status: 'pending' as any, limit: 10 });
  const escalatedReports = useReports({ status: 'escalated' as any, limit: 5 });

  return {
    statistics: statistics.data?.data,
    pendingReports: pendingReports.data?.data || [],
    escalatedReports: escalatedReports.data?.data || [],
    isLoading:
      statistics.isLoading || pendingReports.isLoading || escalatedReports.isLoading,
    isError: statistics.isError || pendingReports.isError || escalatedReports.isError,
    refetch: () => {
      statistics.refetch();
      pendingReports.refetch();
      escalatedReports.refetch();
    },
  };
}

/**
 * Hook combinado para detalle de reporte
 */
export function useReportDetail(reportId: string) {
  const report = useReport(reportId);
  const resolveReport = useResolveReport();
  const escalateReport = useEscalateReport();
  const dismissReport = useDismissReport();
  const startReview = useStartReview();

  return {
    report: report.data?.data,
    isLoading: report.isLoading,
    isError: report.isError,
    refetch: report.refetch,
    resolveReport,
    escalateReport,
    dismissReport,
    startReview,
  };
}
