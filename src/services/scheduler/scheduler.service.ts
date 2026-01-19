/**
 * Scheduler Service
 * Utilidades y funciones auxiliares para el scheduler
 */

import {
  JobType,
  JobStatus,
  ScheduleType,
  JOB_TYPE_NAMES,
  JOB_TYPE_ICONS,
  JOB_STATUS_NAMES,
  JOB_STATUS_COLORS,
  SCHEDULE_TYPE_NAMES,
  CRON_EXPRESSION_DESCRIPTIONS,
  SCHEDULER_DEFAULTS,
  type ISchedulerJob,
  type ISchedulerStatistics,
  type LastRunStatus,
} from '@/types/scheduler.types';

// ============================================================================
// JOB TYPE UTILITIES
// ============================================================================

/**
 * Obtener nombre del tipo de job
 */
export function getJobTypeName(type: JobType): string {
  return JOB_TYPE_NAMES[type] || type;
}

/**
 * Obtener icono del tipo de job
 */
export function getJobTypeIcon(type: JobType): string {
  return JOB_TYPE_ICONS[type] || '⚙️';
}

/**
 * Formatear tipo de job con icono
 */
export function formatJobType(type: JobType): string {
  return `${getJobTypeIcon(type)} ${getJobTypeName(type)}`;
}

/**
 * Obtener todos los tipos de job como opciones
 */
export function getJobTypeOptions(): Array<{ value: JobType; label: string; icon: string }> {
  return Object.values(JobType).map((type) => ({
    value: type,
    label: getJobTypeName(type),
    icon: getJobTypeIcon(type),
  }));
}

// ============================================================================
// JOB STATUS UTILITIES
// ============================================================================

/**
 * Obtener nombre del estado
 */
export function getJobStatusName(status: JobStatus): string {
  return JOB_STATUS_NAMES[status] || status;
}

/**
 * Obtener color del estado
 */
export function getJobStatusColor(status: JobStatus): string {
  return JOB_STATUS_COLORS[status] || 'gray';
}

/**
 * Obtener icono del estado
 */
export function getJobStatusIcon(status: JobStatus): string {
  const icons: Record<JobStatus, string> = {
    [JobStatus.ACTIVE]: '✅',
    [JobStatus.PAUSED]: '⏸️',
    [JobStatus.RUNNING]: '🔄',
    [JobStatus.COMPLETED]: '☑️',
    [JobStatus.FAILED]: '❌',
    [JobStatus.DELETED]: '🗑️',
  };
  return icons[status] || '❓';
}

/**
 * Verificar si el job está activo
 */
export function isJobActive(job: ISchedulerJob): boolean {
  return job.status === JobStatus.ACTIVE && job.isActive;
}

/**
 * Verificar si el job está en ejecución
 */
export function isJobRunning(job: ISchedulerJob): boolean {
  return job.status === JobStatus.RUNNING;
}

/**
 * Verificar si el job puede ser ejecutado
 */
export function canRunJob(job: ISchedulerJob): boolean {
  return (
    job.status !== JobStatus.RUNNING &&
    job.status !== JobStatus.DELETED &&
    job.isActive
  );
}

/**
 * Verificar si el job puede ser pausado
 */
export function canPauseJob(job: ISchedulerJob): boolean {
  return (
    (job.status === JobStatus.ACTIVE || job.status === JobStatus.RUNNING) &&
    job.isActive
  );
}

/**
 * Verificar si el job puede ser reanudado
 */
export function canResumeJob(job: ISchedulerJob): boolean {
  return job.status === JobStatus.PAUSED;
}

/**
 * Verificar si el job puede ser reintentado
 */
export function canRetryJob(job: ISchedulerJob): boolean {
  return job.status === JobStatus.FAILED;
}

// ============================================================================
// SCHEDULE TYPE UTILITIES
// ============================================================================

/**
 * Obtener nombre del tipo de programación
 */
export function getScheduleTypeName(type: ScheduleType): string {
  return SCHEDULE_TYPE_NAMES[type] || type;
}

/**
 * Obtener icono del tipo de programación
 */
export function getScheduleTypeIcon(type: ScheduleType): string {
  const icons: Record<ScheduleType, string> = {
    [ScheduleType.ONCE]: '1️⃣',
    [ScheduleType.RECURRING]: '🔁',
    [ScheduleType.CRON]: '⏰',
  };
  return icons[type] || '📅';
}

/**
 * Obtener opciones de tipo de programación
 */
export function getScheduleTypeOptions(): Array<{ value: ScheduleType; label: string; icon: string }> {
  return Object.values(ScheduleType).map((type) => ({
    value: type,
    label: getScheduleTypeName(type),
    icon: getScheduleTypeIcon(type),
  }));
}

// ============================================================================
// CRON UTILITIES
// ============================================================================

/**
 * Obtener descripción de expresión cron
 */
export function getCronDescription(expression: string): string {
  return CRON_EXPRESSION_DESCRIPTIONS[expression] || parseCronExpression(expression);
}

/**
 * Parsear expresión cron a descripción legible
 */
export function parseCronExpression(expression: string): string {
  const parts = expression.split(' ');
  if (parts.length < 5) return expression;

  const [minute, hour, dayOfMonth, month, dayOfWeek] = parts;

  // Cada minuto
  if (minute === '*' && hour === '*') {
    return 'Cada minuto';
  }

  // Cada X minutos
  if (minute.startsWith('*/') && hour === '*') {
    const interval = minute.slice(2);
    return `Cada ${interval} minutos`;
  }

  // Cada hora
  if (minute !== '*' && hour === '*') {
    return `Cada hora, minuto ${minute}`;
  }

  // Cada X horas
  if (hour.startsWith('*/')) {
    const interval = hour.slice(2);
    return `Cada ${interval} horas`;
  }

  // Diario
  if (dayOfMonth === '*' && month === '*' && dayOfWeek === '*') {
    return `Diario a las ${hour}:${minute.padStart(2, '0')}`;
  }

  // Semanal
  if (dayOfWeek !== '*') {
    const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    const day = days[parseInt(dayOfWeek)] || dayOfWeek;
    return `Semanal (${day}) a las ${hour}:${minute.padStart(2, '0')}`;
  }

  // Mensual
  if (dayOfMonth !== '*') {
    return `Mensual (día ${dayOfMonth}) a las ${hour}:${minute.padStart(2, '0')}`;
  }

  return expression;
}

/**
 * Validar expresión cron
 */
export function isValidCronExpression(expression: string): boolean {
  const cronRegex = /^(\*|([0-9]|[1-5][0-9])|\*\/([0-9]|[1-5][0-9])) (\*|([0-9]|1[0-9]|2[0-3])|\*\/([0-9]|1[0-9]|2[0-3])) (\*|([1-9]|[12][0-9]|3[01])|\*\/([1-9]|[12][0-9]|3[01])|L) (\*|([1-9]|1[0-2])|\*\/([1-9]|1[0-2])) (\*|[0-6]|\*\/[0-6])$/;
  return cronRegex.test(expression);
}

/**
 * Obtener siguiente ejecución de cron (aproximada)
 */
export function getNextCronRun(expression: string, fromDate: Date = new Date()): Date | null {
  // Esta es una implementación simplificada
  // En producción, usar una librería como cron-parser
  try {
    const parts = expression.split(' ');
    if (parts.length < 5) return null;

    const [minute, hour] = parts;
    const next = new Date(fromDate);
    
    if (minute !== '*' && !minute.startsWith('*/')) {
      next.setMinutes(parseInt(minute));
    }
    
    if (hour !== '*' && !hour.startsWith('*/')) {
      next.setHours(parseInt(hour));
    }

    if (next <= fromDate) {
      next.setDate(next.getDate() + 1);
    }

    return next;
  } catch {
    return null;
  }
}

// ============================================================================
// INTERVAL UTILITIES
// ============================================================================

/**
 * Formatear intervalo en minutos a texto legible
 */
export function formatInterval(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} ${minutes === 1 ? 'minuto' : 'minutos'}`;
  }
  
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (hours < 24) {
    const hoursText = `${hours} ${hours === 1 ? 'hora' : 'horas'}`;
    if (remainingMinutes === 0) return hoursText;
    return `${hoursText} ${remainingMinutes} min`;
  }
  
  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;
  
  const daysText = `${days} ${days === 1 ? 'día' : 'días'}`;
  if (remainingHours === 0) return daysText;
  return `${daysText} ${remainingHours}h`;
}

/**
 * Convertir intervalo a segundos
 */
export function intervalToSeconds(minutes: number): number {
  return minutes * 60;
}

/**
 * Validar intervalo
 */
export function isValidInterval(minutes: number): boolean {
  return (
    minutes >= SCHEDULER_DEFAULTS.MIN_INTERVAL &&
    minutes <= SCHEDULER_DEFAULTS.MAX_INTERVAL
  );
}

// ============================================================================
// DURATION & TIME UTILITIES
// ============================================================================

/**
 * Formatear duración en segundos
 */
export function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`;
  }
  
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  
  if (minutes < 60) {
    if (remainingSeconds === 0) return `${minutes}m`;
    return `${minutes}m ${remainingSeconds}s`;
  }
  
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (remainingMinutes === 0) return `${hours}h`;
  return `${hours}h ${remainingMinutes}m`;
}

/**
 * Formatear tiempo relativo
 */
export function formatRelativeTime(date: string | Date): string {
  const now = new Date();
  const target = new Date(date);
  const diffMs = target.getTime() - now.getTime();
  const diffMinutes = Math.round(diffMs / (1000 * 60));
  const diffHours = Math.round(diffMs / (1000 * 60 * 60));
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (Math.abs(diffMinutes) < 1) {
    return 'ahora';
  }

  if (diffMinutes > 0) {
    // Futuro
    if (diffMinutes < 60) return `en ${diffMinutes}m`;
    if (diffHours < 24) return `en ${diffHours}h`;
    return `en ${diffDays}d`;
  } else {
    // Pasado
    const absDiff = Math.abs(diffMinutes);
    if (absDiff < 60) return `hace ${absDiff}m`;
    const absHours = Math.abs(diffHours);
    if (absHours < 24) return `hace ${absHours}h`;
    return `hace ${Math.abs(diffDays)}d`;
  }
}

/**
 * Formatear fecha y hora
 */
export function formatDateTime(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Formatear solo fecha
 */
export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

/**
 * Formatear solo hora
 */
export function formatTime(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

// ============================================================================
// STATISTICS UTILITIES
// ============================================================================

/**
 * Calcular tasa de éxito
 */
export function calculateSuccessRate(successful: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((successful / total) * 100 * 100) / 100;
}

/**
 * Formatear tasa de éxito
 */
export function formatSuccessRate(rate: number): string {
  return `${rate.toFixed(1)}%`;
}

/**
 * Obtener color según tasa de éxito
 */
export function getSuccessRateColor(rate: number): string {
  if (rate >= 95) return 'green';
  if (rate >= 80) return 'yellow';
  if (rate >= 50) return 'orange';
  return 'red';
}

/**
 * Obtener resumen de estadísticas
 */
export function getStatisticsSummary(stats: ISchedulerStatistics): {
  health: 'good' | 'warning' | 'critical';
  healthLabel: string;
  healthColor: string;
} {
  const successRate = stats.successRate;
  const failedRatio = stats.failedJobs / Math.max(stats.totalJobs, 1);

  if (successRate >= 95 && failedRatio < 0.05) {
    return { health: 'good', healthLabel: 'Saludable', healthColor: 'green' };
  }
  
  if (successRate >= 80 && failedRatio < 0.15) {
    return { health: 'warning', healthLabel: 'Atención', healthColor: 'yellow' };
  }
  
  return { health: 'critical', healthLabel: 'Crítico', healthColor: 'red' };
}

// ============================================================================
// JOB UTILITIES
// ============================================================================

/**
 * Obtener resumen del job
 */
export function getJobSummary(job: ISchedulerJob): string {
  const type = getJobTypeName(job.jobType);
  const schedule = getScheduleTypeName(job.scheduleType);
  const status = getJobStatusName(job.status);
  return `${type} (${schedule}) - ${status}`;
}

/**
 * Obtener próxima ejecución formateada
 */
export function getNextRunFormatted(job: ISchedulerJob): string {
  if (!job.nextRunAt) return 'No programado';
  if (job.status === JobStatus.RUNNING) return 'Ejecutando...';
  if (job.status === JobStatus.PAUSED) return 'Pausado';
  if (!job.isActive) return 'Inactivo';
  return formatRelativeTime(job.nextRunAt);
}

/**
 * Obtener última ejecución formateada
 */
export function getLastRunFormatted(job: ISchedulerJob): string {
  if (!job.lastRunAt) return 'Nunca';
  return formatRelativeTime(job.lastRunAt);
}

/**
 * Obtener badge de última ejecución
 */
export function getLastRunBadge(status?: LastRunStatus): {
  label: string;
  color: string;
  icon: string;
} {
  if (!status) {
    return { label: 'Sin ejecutar', color: 'gray', icon: '⏳' };
  }
  
  if (status === 'success') {
    return { label: 'Éxito', color: 'green', icon: '✅' };
  }
  
  return { label: 'Falló', color: 'red', icon: '❌' };
}

/**
 * Formatear expresión de programación
 */
export function formatScheduleExpression(job: ISchedulerJob): string {
  switch (job.scheduleType) {
    case ScheduleType.ONCE:
      return job.nextRunAt ? formatDateTime(job.nextRunAt) : 'Fecha no definida';
    case ScheduleType.RECURRING:
      if (job.scheduleExpression) {
        const minutes = parseInt(job.scheduleExpression);
        if (!isNaN(minutes)) {
          return `Cada ${formatInterval(minutes)}`;
        }
      }
      return job.scheduleExpression || 'No definido';
    case ScheduleType.CRON:
      return getCronDescription(job.scheduleExpression || '');
    default:
      return job.scheduleExpression || 'No definido';
  }
}

// ============================================================================
// VALIDATION UTILITIES
// ============================================================================

/**
 * Validar timeout
 */
export function isValidTimeout(seconds: number): boolean {
  return (
    seconds >= SCHEDULER_DEFAULTS.MIN_TIMEOUT &&
    seconds <= SCHEDULER_DEFAULTS.MAX_TIMEOUT
  );
}

/**
 * Validar retries
 */
export function isValidRetries(retries: number): boolean {
  return (
    retries >= SCHEDULER_DEFAULTS.MIN_RETRIES &&
    retries <= SCHEDULER_DEFAULTS.MAX_RETRIES
  );
}

/**
 * Validar nombre de job
 */
export function isValidJobName(name: string): boolean {
  return name.length > 0 && name.length <= 100;
}

/**
 * Validar descripción
 */
export function isValidDescription(description: string): boolean {
  return description.length <= 500;
}

// ============================================================================
// PAYLOAD UTILITIES
// ============================================================================

/**
 * Formatear payload como JSON legible
 */
export function formatPayload(payload: Record<string, unknown>): string {
  try {
    return JSON.stringify(payload, null, 2);
  } catch {
    return '{}';
  }
}

/**
 * Parsear payload desde string
 */
export function parsePayload(payloadString: string): Record<string, unknown> {
  try {
    return JSON.parse(payloadString);
  } catch {
    return {};
  }
}

/**
 * Verificar si el payload es válido
 */
export function isValidPayload(payload: unknown): payload is Record<string, unknown> {
  return typeof payload === 'object' && payload !== null && !Array.isArray(payload);
}

// ============================================================================
// EXPORT ALL
// ============================================================================

export const schedulerService = {
  // Job Type
  getJobTypeName,
  getJobTypeIcon,
  formatJobType,
  getJobTypeOptions,

  // Job Status
  getJobStatusName,
  getJobStatusColor,
  getJobStatusIcon,
  isJobActive,
  isJobRunning,
  canRunJob,
  canPauseJob,
  canResumeJob,
  canRetryJob,

  // Schedule Type
  getScheduleTypeName,
  getScheduleTypeIcon,
  getScheduleTypeOptions,

  // Cron
  getCronDescription,
  parseCronExpression,
  isValidCronExpression,
  getNextCronRun,

  // Interval
  formatInterval,
  intervalToSeconds,
  isValidInterval,

  // Duration & Time
  formatDuration,
  formatRelativeTime,
  formatDateTime,
  formatDate,
  formatTime,

  // Statistics
  calculateSuccessRate,
  formatSuccessRate,
  getSuccessRateColor,
  getStatisticsSummary,

  // Job
  getJobSummary,
  getNextRunFormatted,
  getLastRunFormatted,
  getLastRunBadge,
  formatScheduleExpression,

  // Validation
  isValidTimeout,
  isValidRetries,
  isValidJobName,
  isValidDescription,

  // Payload
  formatPayload,
  parsePayload,
  isValidPayload,
};

export default schedulerService;
