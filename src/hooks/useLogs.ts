import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  LogLevel,
  LogCategory,
  LogQueryDto,
  ErrorLogQueryDto,
} from '@/types/logs.types';
import * as logsApi from '@/services/logs/logs.api';

// ============ QUERY KEYS ============

export const logsKeys = {
  all: ['logs'] as const,
  stats: () => [...logsKeys.all, 'stats'] as const,
  system: (query?: LogQueryDto) => [...logsKeys.all, 'system', query] as const,
  errors: (query?: ErrorLogQueryDto) => [...logsKeys.all, 'errors', query] as const,
  audit: (query?: LogQueryDto) => [...logsKeys.all, 'audit', query] as const,
  detail: (id: string) => [...logsKeys.all, 'detail', id] as const,
  errorDetail: (id: string) => [...logsKeys.all, 'error-detail', id] as const,
  byCategory: (category: LogCategory, query?: LogQueryDto) =>
    [...logsKeys.all, 'category', category, query] as const,
  byLevel: (level: LogLevel, query?: LogQueryDto) =>
    [...logsKeys.all, 'level', level, query] as const,
  search: (term: string, query?: LogQueryDto) =>
    [...logsKeys.all, 'search', term, query] as const,
};

// ============ QUERIES ============

/**
 * Hook para obtener estadísticas de logs
 */
export const useLogStats = () => {
  return useQuery({
    queryKey: logsKeys.stats(),
    queryFn: logsApi.getLogStats,
    staleTime: 30 * 1000, // 30 segundos
  });
};

/**
 * Hook para obtener logs del sistema
 */
export const useSystemLogs = (query: LogQueryDto = {}) => {
  return useQuery({
    queryKey: logsKeys.system(query),
    queryFn: () => logsApi.getSystemLogs(query),
  });
};

/**
 * Hook para obtener un log específico
 */
export const useLog = (logId: string | undefined) => {
  return useQuery({
    queryKey: logsKeys.detail(logId || ''),
    queryFn: () => logsApi.getLogById(logId!),
    enabled: !!logId,
  });
};

/**
 * Hook para obtener logs de errores
 */
export const useErrorLogs = (query: ErrorLogQueryDto = {}) => {
  return useQuery({
    queryKey: logsKeys.errors(query),
    queryFn: () => logsApi.getErrorLogs(query),
  });
};

/**
 * Hook para obtener un error log específico
 */
export const useErrorLog = (errorId: string | undefined) => {
  return useQuery({
    queryKey: logsKeys.errorDetail(errorId || ''),
    queryFn: () => logsApi.getErrorLogById(errorId!),
    enabled: !!errorId,
  });
};

/**
 * Hook para obtener logs de auditoría
 */
export const useAuditLogs = (query: LogQueryDto & { userId?: string; action?: string } = {}) => {
  return useQuery({
    queryKey: logsKeys.audit(query),
    queryFn: () => logsApi.getAuditLogs(query),
  });
};

/**
 * Hook para obtener logs por categoría
 */
export const useLogsByCategory = (category: LogCategory, query: LogQueryDto = {}) => {
  return useQuery({
    queryKey: logsKeys.byCategory(category, query),
    queryFn: () => logsApi.getLogsByCategory(category, query),
  });
};

/**
 * Hook para obtener logs por nivel
 */
export const useLogsByLevel = (level: LogLevel, query: LogQueryDto = {}) => {
  return useQuery({
    queryKey: logsKeys.byLevel(level, query),
    queryFn: () => logsApi.getLogsByLevel(level, query),
  });
};

/**
 * Hook para buscar en logs
 */
export const useSearchLogs = (searchTerm: string, query: LogQueryDto = {}) => {
  return useQuery({
    queryKey: logsKeys.search(searchTerm, query),
    queryFn: () => logsApi.searchLogs(searchTerm, query),
    enabled: searchTerm.length >= 2,
  });
};

// ============ MUTATIONS ============

/**
 * Hook para marcar un error como resuelto
 */
export const useResolveError = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ errorId, resolution }: { errorId: string; resolution?: string }) =>
      logsApi.resolveErrorLog(errorId, { resolution }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: logsKeys.errors() });
      queryClient.invalidateQueries({ queryKey: logsKeys.stats() });
    },
  });
};

/**
 * Hook para descartar errores similares
 */
export const useDismissSimilarErrors = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (errorId: string) => logsApi.dismissSimilarErrors(errorId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: logsKeys.errors() });
      queryClient.invalidateQueries({ queryKey: logsKeys.stats() });
    },
  });
};

/**
 * Hook para exportar logs
 */
export const useExportLogs = () => {
  return useMutation({
    mutationFn: (query: LogQueryDto & { format?: 'csv' | 'json' }) =>
      logsApi.exportLogs(query),
    onSuccess: (blob, variables) => {
      // Descargar el archivo
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `logs-export-${new Date().toISOString()}.${variables.format || 'csv'}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    },
  });
};

/**
 * Hook para limpiar logs antiguos
 */
export const useCleanupLogs = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { olderThanDays: number; categories?: LogCategory[] }) =>
      logsApi.cleanupOldLogs(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: logsKeys.all });
    },
  });
};
