/**
 * Scheduler Types
 * Tipos para el sistema de tareas programadas
 */

// ============================================================================
// ENUMS
// ============================================================================

/**
 * Tipo de programación del job
 */
export enum ScheduleType {
  ONCE = 'once',
  RECURRING = 'recurring',
  CRON = 'cron',
}

/**
 * Tipo de job
 */
export enum JobType {
  CLEANUP = 'cleanup',
  EMAIL_DIGEST = 'email_digest',
  VIDEO_CLEANUP = 'video_cleanup',
  ANALYTICS_AGGREGATION = 'analytics_aggregation',
  SUBSCRIPTION_CHECK = 'subscription_check',
  NOTIFICATION_CLEANUP = 'notification_cleanup',
  SESSION_CLEANUP = 'session_cleanup',
  CACHE_WARMUP = 'cache_warmup',
  REPORT_GENERATION = 'report_generation',
  BACKUP = 'backup',
  CUSTOM = 'custom',
}

/**
 * Estado del job
 */
export enum JobStatus {
  ACTIVE = 'active',
  PAUSED = 'paused',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
  DELETED = 'deleted',
}

/**
 * Resultado de la última ejecución
 */
export type LastRunStatus = 'success' | 'failed';

// ============================================================================
// INTERFACES PRINCIPALES
// ============================================================================

/**
 * Job del scheduler
 */
export interface ISchedulerJob {
  id: string;
  name: string;
  jobType: JobType;
  description?: string;
  scheduleType: ScheduleType;
  scheduleExpression?: string;
  timezone: string;
  payload: Record<string, unknown>;
  isActive: boolean;
  status: JobStatus;
  maxRetries: number;
  currentRetries: number;
  timeoutSeconds: number;
  lastRunAt?: string;
  lastRunStatus?: LastRunStatus;
  lastRunDuration?: number;
  lastError?: string;
  nextRunAt?: string;
  totalRuns: number;
  successfulRuns: number;
  failedRuns: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Estadísticas del scheduler
 */
export interface ISchedulerStatistics {
  totalJobs: number;
  activeJobs: number;
  pausedJobs: number;
  runningJobs: number;
  failedJobs: number;
  byType: Record<JobType, number>;
  byScheduleType: Record<ScheduleType, number>;
  totalExecutions: number;
  successRate: number;
  avgExecutionTime: number;
  upcomingJobs: IUpcomingJob[];
}

/**
 * Job próximo a ejecutar
 */
export interface IUpcomingJob {
  id: string;
  name: string;
  nextRunAt: string;
}

/**
 * Resultado de ejecución de job
 */
export interface IJobExecutionResult {
  id: string;
  executionId: string;
  status: JobStatus;
  startedAt: string;
  message: string;
}

/**
 * Historial de ejecución
 */
export interface IJobExecutionHistory {
  id: string;
  jobId: string;
  status: LastRunStatus;
  startedAt: string;
  completedAt?: string;
  duration?: number;
  error?: string;
  payload?: Record<string, unknown>;
  result?: Record<string, unknown>;
}

// ============================================================================
// DTOs - CREATE
// ============================================================================

/**
 * DTO para crear un job genérico
 */
export interface CreateSchedulerJobDto {
  name: string;
  jobType: JobType;
  description?: string;
  scheduleType: ScheduleType;
  scheduleExpression?: string;
  timezone?: string;
  payload?: Record<string, unknown>;
  isActive?: boolean;
  maxRetries?: number;
  timeoutSeconds?: number;
  nextRunAt?: string;
}

/**
 * DTO para crear un job único (one-time)
 */
export interface CreateOneTimeJobDto {
  name: string;
  jobType: JobType;
  description?: string;
  runAt: string;
  payload?: Record<string, unknown>;
  timezone?: string;
}

/**
 * DTO para crear un job recurrente
 */
export interface CreateRecurringJobDto {
  name: string;
  jobType: JobType;
  description?: string;
  intervalMinutes: number;
  payload?: Record<string, unknown>;
  timezone?: string;
  startImmediately?: boolean;
}

/**
 * DTO para crear un job cron
 */
export interface CreateCronJobDto {
  name: string;
  jobType: JobType;
  description?: string;
  cronExpression: string;
  payload?: Record<string, unknown>;
  timezone?: string;
}

// ============================================================================
// DTOs - UPDATE
// ============================================================================

/**
 * DTO para actualizar un job
 */
export interface UpdateSchedulerJobDto {
  name?: string;
  description?: string;
  scheduleExpression?: string;
  timezone?: string;
  payload?: Record<string, unknown>;
  isActive?: boolean;
  maxRetries?: number;
  timeoutSeconds?: number;
}

/**
 * DTO para ejecutar job inmediatamente
 */
export interface RunJobNowDto {
  payload?: Record<string, unknown>;
  skipIfRunning?: boolean;
}

/**
 * DTO para pausar job
 */
export interface PauseJobDto {
  reason?: string;
}

/**
 * DTO para reprogramar job
 */
export interface RescheduleJobDto {
  scheduleExpression?: string;
  nextRunAt?: string;
  timezone?: string;
}

/**
 * DTO para actualizar payload
 */
export interface UpdatePayloadDto {
  payload: Record<string, unknown>;
  merge?: boolean;
}

/**
 * DTO para actualización masiva
 */
export interface BulkUpdateJobsDto {
  jobIds: string[];
  updates: {
    isActive?: boolean;
    status?: JobStatus;
    maxRetries?: number;
    timeoutSeconds?: number;
  };
}

// ============================================================================
// DTOs - QUERY
// ============================================================================

/**
 * Query params para listar jobs
 */
export interface SchedulerJobQueryDto {
  page?: number;
  limit?: number;
  status?: JobStatus;
  jobType?: JobType;
  scheduleType?: ScheduleType;
  isActive?: boolean;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// ============================================================================
// RESPONSE TYPES
// ============================================================================

/**
 * Respuesta paginada de jobs
 */
export interface ISchedulerJobsResponse {
  data: ISchedulerJob[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Respuesta de estadísticas
 */
export interface ISchedulerStatisticsResponse {
  data: ISchedulerStatistics;
}

/**
 * Respuesta de job individual
 */
export interface ISchedulerJobResponse {
  data: ISchedulerJob;
}

/**
 * Respuesta de ejecución
 */
export interface IJobExecutionResponse {
  data: IJobExecutionResult;
}

/**
 * Respuesta de historial de ejecuciones
 */
export interface IJobExecutionHistoryResponse {
  data: IJobExecutionHistory[];
  meta: {
    page: number;
    limit: number;
    total: number;
  };
}

// ============================================================================
// CONSTANTS
// ============================================================================

/**
 * Nombres de tipos de job
 */
export const JOB_TYPE_NAMES: Record<JobType, string> = {
  [JobType.CLEANUP]: 'Limpieza General',
  [JobType.EMAIL_DIGEST]: 'Digest de Email',
  [JobType.VIDEO_CLEANUP]: 'Limpieza de Videos',
  [JobType.ANALYTICS_AGGREGATION]: 'Agregación de Analytics',
  [JobType.SUBSCRIPTION_CHECK]: 'Verificación de Suscripciones',
  [JobType.NOTIFICATION_CLEANUP]: 'Limpieza de Notificaciones',
  [JobType.SESSION_CLEANUP]: 'Limpieza de Sesiones',
  [JobType.CACHE_WARMUP]: 'Precalentamiento de Cache',
  [JobType.REPORT_GENERATION]: 'Generación de Reportes',
  [JobType.BACKUP]: 'Respaldo',
  [JobType.CUSTOM]: 'Personalizado',
};

/**
 * Iconos de tipos de job
 */
export const JOB_TYPE_ICONS: Record<JobType, string> = {
  [JobType.CLEANUP]: '🧹',
  [JobType.EMAIL_DIGEST]: '📧',
  [JobType.VIDEO_CLEANUP]: '🎬',
  [JobType.ANALYTICS_AGGREGATION]: '📊',
  [JobType.SUBSCRIPTION_CHECK]: '💳',
  [JobType.NOTIFICATION_CLEANUP]: '🔔',
  [JobType.SESSION_CLEANUP]: '🔐',
  [JobType.CACHE_WARMUP]: '🔥',
  [JobType.REPORT_GENERATION]: '📑',
  [JobType.BACKUP]: '💾',
  [JobType.CUSTOM]: '⚙️',
};

/**
 * Nombres de tipos de programación
 */
export const SCHEDULE_TYPE_NAMES: Record<ScheduleType, string> = {
  [ScheduleType.ONCE]: 'Una vez',
  [ScheduleType.RECURRING]: 'Recurrente',
  [ScheduleType.CRON]: 'Cron',
};

/**
 * Nombres de estados de job
 */
export const JOB_STATUS_NAMES: Record<JobStatus, string> = {
  [JobStatus.ACTIVE]: 'Activo',
  [JobStatus.PAUSED]: 'Pausado',
  [JobStatus.RUNNING]: 'Ejecutando',
  [JobStatus.COMPLETED]: 'Completado',
  [JobStatus.FAILED]: 'Fallido',
  [JobStatus.DELETED]: 'Eliminado',
};

/**
 * Colores de estados de job
 */
export const JOB_STATUS_COLORS: Record<JobStatus, string> = {
  [JobStatus.ACTIVE]: 'green',
  [JobStatus.PAUSED]: 'yellow',
  [JobStatus.RUNNING]: 'blue',
  [JobStatus.COMPLETED]: 'gray',
  [JobStatus.FAILED]: 'red',
  [JobStatus.DELETED]: 'gray',
};

/**
 * Expresiones cron comunes
 */
export const COMMON_CRON_EXPRESSIONS = {
  EVERY_MINUTE: '* * * * *',
  EVERY_5_MINUTES: '*/5 * * * *',
  EVERY_15_MINUTES: '*/15 * * * *',
  EVERY_30_MINUTES: '*/30 * * * *',
  EVERY_HOUR: '0 * * * *',
  EVERY_2_HOURS: '0 */2 * * *',
  EVERY_6_HOURS: '0 */6 * * *',
  EVERY_12_HOURS: '0 */12 * * *',
  DAILY_MIDNIGHT: '0 0 * * *',
  DAILY_NOON: '0 12 * * *',
  DAILY_3AM: '0 3 * * *',
  WEEKLY_SUNDAY: '0 0 * * 0',
  WEEKLY_MONDAY: '0 0 * * 1',
  MONTHLY_FIRST: '0 0 1 * *',
  MONTHLY_LAST: '0 0 L * *',
} as const;

/**
 * Descripciones de expresiones cron
 */
export const CRON_EXPRESSION_DESCRIPTIONS: Record<string, string> = {
  [COMMON_CRON_EXPRESSIONS.EVERY_MINUTE]: 'Cada minuto',
  [COMMON_CRON_EXPRESSIONS.EVERY_5_MINUTES]: 'Cada 5 minutos',
  [COMMON_CRON_EXPRESSIONS.EVERY_15_MINUTES]: 'Cada 15 minutos',
  [COMMON_CRON_EXPRESSIONS.EVERY_30_MINUTES]: 'Cada 30 minutos',
  [COMMON_CRON_EXPRESSIONS.EVERY_HOUR]: 'Cada hora',
  [COMMON_CRON_EXPRESSIONS.EVERY_2_HOURS]: 'Cada 2 horas',
  [COMMON_CRON_EXPRESSIONS.EVERY_6_HOURS]: 'Cada 6 horas',
  [COMMON_CRON_EXPRESSIONS.EVERY_12_HOURS]: 'Cada 12 horas',
  [COMMON_CRON_EXPRESSIONS.DAILY_MIDNIGHT]: 'Diario a medianoche',
  [COMMON_CRON_EXPRESSIONS.DAILY_NOON]: 'Diario al mediodía',
  [COMMON_CRON_EXPRESSIONS.DAILY_3AM]: 'Diario a las 3am',
  [COMMON_CRON_EXPRESSIONS.WEEKLY_SUNDAY]: 'Semanal (Domingo)',
  [COMMON_CRON_EXPRESSIONS.WEEKLY_MONDAY]: 'Semanal (Lunes)',
  [COMMON_CRON_EXPRESSIONS.MONTHLY_FIRST]: 'Mensual (Día 1)',
  [COMMON_CRON_EXPRESSIONS.MONTHLY_LAST]: 'Mensual (Último día)',
};

/**
 * Intervalos comunes en minutos
 */
export const COMMON_INTERVALS = {
  EVERY_MINUTE: 1,
  EVERY_5_MINUTES: 5,
  EVERY_15_MINUTES: 15,
  EVERY_30_MINUTES: 30,
  EVERY_HOUR: 60,
  EVERY_2_HOURS: 120,
  EVERY_6_HOURS: 360,
  EVERY_12_HOURS: 720,
  EVERY_DAY: 1440,
  EVERY_WEEK: 10080,
} as const;

/**
 * Zonas horarias comunes
 */
export const COMMON_TIMEZONES = [
  'UTC',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Sao_Paulo',
  'America/Mexico_City',
  'America/Buenos_Aires',
  'Europe/London',
  'Europe/Paris',
  'Europe/Madrid',
  'Europe/Berlin',
  'Asia/Tokyo',
  'Asia/Shanghai',
  'Asia/Singapore',
  'Australia/Sydney',
] as const;

/**
 * Valores por defecto
 */
export const SCHEDULER_DEFAULTS = {
  TIMEZONE: 'UTC',
  DEFAULT_MAX_RETRIES: 3,
  TIMEOUT_SECONDS: 300,
  PAGE_SIZE: 20,
  MIN_INTERVAL: 1,
  MAX_INTERVAL: 10080,
  MIN_TIMEOUT: 10,
  MAX_TIMEOUT: 3600,
  MIN_RETRIES: 0,
  MAX_RETRIES: 10,
} as const;
