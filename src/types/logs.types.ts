/**
 * Tipos para el módulo de Logs del Sistema
 */

// ============ ENUMS ============

export enum LogLevel {
  DEBUG = 'debug',
  INFO = 'info',
  WARNING = 'warning',
  ERROR = 'error',
  CRITICAL = 'critical',
}

export enum LogCategory {
  SYSTEM = 'system',
  AUDIT = 'audit',
  ERROR = 'error',
  SECURITY = 'security',
  PERFORMANCE = 'performance',
  API = 'api',
  DATABASE = 'database',
}

export enum LogSource {
  API = 'api',
  WEB = 'web',
  WORKER = 'worker',
  SCHEDULER = 'scheduler',
  WEBHOOK = 'webhook',
}

// ============ INTERFACES ============

/**
 * Entrada de log del sistema
 */
export interface SystemLog {
  id: string;
  level: LogLevel;
  category: LogCategory;
  source: LogSource;
  message: string;
  details?: Record<string, unknown>;
  stackTrace?: string;
  userId?: string;
  username?: string;
  ip?: string;
  userAgent?: string;
  requestId?: string;
  duration?: number;
  timestamp: string;
}

/**
 * Log de error
 */
export interface ErrorLog {
  id: string;
  level: LogLevel;
  message: string;
  stackTrace: string;
  errorCode?: string;
  errorType: string;
  source: LogSource;
  endpoint?: string;
  method?: string;
  userId?: string;
  requestId?: string;
  metadata?: Record<string, unknown>;
  resolved: boolean;
  resolvedAt?: string;
  resolvedBy?: string;
  occurrences: number;
  firstOccurrence: string;
  lastOccurrence: string;
}

/**
 * Estadísticas de logs
 */
export interface LogStats {
  total: number;
  byLevel: {
    debug: number;
    info: number;
    warning: number;
    error: number;
    critical: number;
  };
  byCategory: {
    system: number;
    audit: number;
    error: number;
    security: number;
    performance: number;
    api: number;
    database: number;
  };
  errorsToday: number;
  warningsToday: number;
  recentErrors: ErrorLog[];
  trends: {
    date: string;
    errors: number;
    warnings: number;
    info: number;
  }[];
}

// ============ DTOs ============

export interface LogQueryDto {
  page?: number;
  limit?: number;
  level?: LogLevel;
  category?: LogCategory;
  source?: LogSource;
  search?: string;
  userId?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: 'timestamp' | 'level';
  sortOrder?: 'asc' | 'desc';
}

export interface ErrorLogQueryDto {
  page?: number;
  limit?: number;
  level?: LogLevel;
  resolved?: boolean;
  errorType?: string;
  source?: LogSource;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
}

// ============ RESPONSES ============

export interface LogsResponse {
  data: SystemLog[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ErrorLogsResponse {
  data: ErrorLog[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
