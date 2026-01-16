import {
  LogLevel,
  LogCategory,
  LogSource,
  LogQueryDto,
  ErrorLogQueryDto,
  LogsResponse,
  ErrorLogsResponse,
  LogStats,
  SystemLog,
  ErrorLog,
} from '@/types/logs.types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

/**
 * Obtiene el token de autenticación
 */
const getAuthHeaders = (): HeadersInit => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

/**
 * Construye query string desde parámetros
 */
const buildQueryString = (params: object): string => {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });
  return searchParams.toString();
};

// ============ SYSTEM LOGS ============

/**
 * Obtiene logs del sistema con filtros
 */
export const getSystemLogs = async (query: LogQueryDto = {}): Promise<LogsResponse> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/logs/system?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch system logs');
  }

  return response.json();
};

/**
 * Obtiene un log específico por ID
 */
export const getLogById = async (logId: string): Promise<SystemLog> => {
  const response = await fetch(`${API_BASE_URL}/admin/logs/${logId}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch log');
  }

  return response.json();
};

/**
 * Obtiene estadísticas de logs
 */
export const getLogStats = async (): Promise<LogStats> => {
  const response = await fetch(`${API_BASE_URL}/admin/logs/stats`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch log stats');
  }

  return response.json();
};

// ============ ERROR LOGS ============

/**
 * Obtiene logs de errores con filtros
 */
export const getErrorLogs = async (query: ErrorLogQueryDto = {}): Promise<ErrorLogsResponse> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/logs/errors?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch error logs');
  }

  return response.json();
};

/**
 * Obtiene un error log específico por ID
 */
export const getErrorLogById = async (errorId: string): Promise<ErrorLog> => {
  const response = await fetch(`${API_BASE_URL}/admin/logs/errors/${errorId}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch error log');
  }

  return response.json();
};

/**
 * Marca un error como resuelto
 */
export const resolveErrorLog = async (
  errorId: string,
  data: { resolution?: string }
): Promise<ErrorLog> => {
  const response = await fetch(`${API_BASE_URL}/admin/logs/errors/${errorId}/resolve`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to resolve error');
  }

  return response.json();
};

/**
 * Descarta errores similares
 */
export const dismissSimilarErrors = async (errorId: string): Promise<{ affected: number }> => {
  const response = await fetch(`${API_BASE_URL}/admin/logs/errors/${errorId}/dismiss-similar`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to dismiss similar errors');
  }

  return response.json();
};

// ============ AUDIT LOGS ============

/**
 * Obtiene logs de auditoría
 */
export const getAuditLogs = async (
  query: LogQueryDto & { userId?: string; action?: string }
): Promise<LogsResponse> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/logs/audit?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch audit logs');
  }

  return response.json();
};

// ============ LOG MANAGEMENT ============

/**
 * Exporta logs a CSV
 */
export const exportLogs = async (
  query: LogQueryDto & { format?: 'csv' | 'json' }
): Promise<Blob> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/logs/export?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to export logs');
  }

  return response.blob();
};

/**
 * Limpia logs antiguos
 */
export const cleanupOldLogs = async (
  data: { olderThanDays: number; categories?: LogCategory[] }
): Promise<{ deleted: number }> => {
  const response = await fetch(`${API_BASE_URL}/admin/logs/cleanup`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to cleanup logs');
  }

  return response.json();
};

/**
 * Obtiene logs por categoría
 */
export const getLogsByCategory = async (
  category: LogCategory,
  query: LogQueryDto = {}
): Promise<LogsResponse> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/logs/category/${category}?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch logs by category');
  }

  return response.json();
};

/**
 * Obtiene logs por nivel
 */
export const getLogsByLevel = async (
  level: LogLevel,
  query: LogQueryDto = {}
): Promise<LogsResponse> => {
  const queryString = buildQueryString(query);
  const response = await fetch(`${API_BASE_URL}/admin/logs/level/${level}?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch logs by level');
  }

  return response.json();
};

/**
 * Busca en los logs
 */
export const searchLogs = async (
  searchTerm: string,
  query: LogQueryDto = {}
): Promise<LogsResponse> => {
  const queryString = buildQueryString({ ...query, search: searchTerm });
  const response = await fetch(`${API_BASE_URL}/admin/logs/search?${queryString}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error('Failed to search logs');
  }

  return response.json();
};

// ============ REAL-TIME LOGS ============

/**
 * Suscribirse a logs en tiempo real (devuelve cleanup function)
 */
export const subscribeToLogs = (
  onLog: (log: SystemLog) => void,
  filters?: { levels?: LogLevel[]; categories?: LogCategory[] }
): (() => void) => {
  const queryString = buildQueryString({
    levels: filters?.levels?.join(','),
    categories: filters?.categories?.join(','),
  });
  
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  const wsUrl = `${API_BASE_URL.replace('http', 'ws')}/admin/logs/stream?${queryString}&token=${token}`;
  
  const ws = new WebSocket(wsUrl);
  
  ws.onmessage = (event) => {
    try {
      const log = JSON.parse(event.data) as SystemLog;
      onLog(log);
    } catch (error) {
      console.error('Failed to parse log message:', error);
    }
  };
  
  ws.onerror = (error) => {
    console.error('WebSocket error:', error);
  };
  
  // Cleanup function
  return () => {
    ws.close();
  };
};
