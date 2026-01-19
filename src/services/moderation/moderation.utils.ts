/**
 * Moderation Utilities
 * Utilidades y formateadores para el sistema de moderación
 */

import {
  ReportType,
  ReportReason,
  ReportStatus,
  ReportPriority,
  ModerationAction,
  ContentStatus,
} from '@/types/moderation.types';
import type { Report, ModerationLog } from '@/types/moderation.types';

// ============================================================================
// OPCIONES PARA SELECTS
// ============================================================================

export const REPORT_TYPE_OPTIONS = [
  { value: ReportType.VIDEO, label: 'Video', icon: '🎬' },
  { value: ReportType.COMMENT, label: 'Comentario', icon: '💬' },
  { value: ReportType.USER, label: 'Usuario', icon: '👤' },
  { value: ReportType.STREAM, label: 'Stream', icon: '📡' },
  { value: ReportType.CHANNEL, label: 'Canal', icon: '📺' },
];

export const REPORT_REASON_OPTIONS = [
  { value: ReportReason.SPAM, label: 'Spam', icon: '🚫', color: 'yellow' },
  { value: ReportReason.HARASSMENT, label: 'Acoso', icon: '😡', color: 'red' },
  { value: ReportReason.HATE_SPEECH, label: 'Discurso de Odio', icon: '🔥', color: 'red' },
  { value: ReportReason.VIOLENCE, label: 'Violencia', icon: '⚠️', color: 'red' },
  { value: ReportReason.SEXUAL_CONTENT, label: 'Contenido Sexual', icon: '🔞', color: 'purple' },
  { value: ReportReason.COPYRIGHT, label: 'Derechos de Autor', icon: '©️', color: 'blue' },
  { value: ReportReason.MISINFORMATION, label: 'Desinformación', icon: '📰', color: 'orange' },
  { value: ReportReason.SCAM, label: 'Estafa', icon: '💸', color: 'red' },
  { value: ReportReason.OTHER, label: 'Otro', icon: '📋', color: 'gray' },
];

export const REPORT_STATUS_OPTIONS = [
  { value: ReportStatus.PENDING, label: 'Pendiente', icon: '⏳', color: 'yellow' },
  { value: ReportStatus.IN_REVIEW, label: 'En Revisión', icon: '🔍', color: 'blue' },
  { value: ReportStatus.RESOLVED, label: 'Resuelto', icon: '✅', color: 'green' },
  { value: ReportStatus.DISMISSED, label: 'Rechazado', icon: '❌', color: 'gray' },
  { value: ReportStatus.ESCALATED, label: 'Escalado', icon: '⬆️', color: 'purple' },
];

export const REPORT_PRIORITY_OPTIONS = [
  { value: ReportPriority.LOW, label: 'Baja', icon: '🔽', color: 'gray' },
  { value: ReportPriority.MEDIUM, label: 'Media', icon: '➖', color: 'blue' },
  { value: ReportPriority.HIGH, label: 'Alta', icon: '🔼', color: 'orange' },
  { value: ReportPriority.CRITICAL, label: 'Crítica', icon: '🔴', color: 'red' },
];

export const MODERATION_ACTION_OPTIONS = [
  { value: ModerationAction.WARN, label: 'Advertir', icon: '⚠️', color: 'yellow' },
  { value: ModerationAction.MUTE, label: 'Silenciar', icon: '🔇', color: 'blue' },
  { value: ModerationAction.HIDE, label: 'Ocultar', icon: '👁️‍🗨️', color: 'gray' },
  { value: ModerationAction.DELETE, label: 'Eliminar', icon: '🗑️', color: 'red' },
  { value: ModerationAction.BAN, label: 'Banear', icon: '🚫', color: 'red' },
  { value: ModerationAction.SUSPEND, label: 'Suspender', icon: '⏸️', color: 'orange' },
  { value: ModerationAction.RESTORE, label: 'Restaurar', icon: '♻️', color: 'green' },
];

export const CONTENT_STATUS_OPTIONS = [
  { value: ContentStatus.VISIBLE, label: 'Visible', icon: '👁️', color: 'green' },
  { value: ContentStatus.HIDDEN, label: 'Oculto', icon: '🙈', color: 'yellow' },
  { value: ContentStatus.DELETED, label: 'Eliminado', icon: '🗑️', color: 'red' },
  { value: ContentStatus.UNDER_REVIEW, label: 'En Revisión', icon: '🔍', color: 'blue' },
];

// ============================================================================
// FUNCIONES DE TIPO DE REPORTE
// ============================================================================

export function getReportTypeName(type: ReportType | string): string {
  const option = REPORT_TYPE_OPTIONS.find((opt) => opt.value === type);
  return option?.label || type;
}

export function getReportTypeIcon(type: ReportType | string): string {
  const option = REPORT_TYPE_OPTIONS.find((opt) => opt.value === type);
  return option?.icon || '📋';
}

// ============================================================================
// FUNCIONES DE RAZÓN
// ============================================================================

export function getReportReasonName(reason: ReportReason | string): string {
  const option = REPORT_REASON_OPTIONS.find((opt) => opt.value === reason);
  return option?.label || reason;
}

export function getReportReasonIcon(reason: ReportReason | string): string {
  const option = REPORT_REASON_OPTIONS.find((opt) => opt.value === reason);
  return option?.icon || '📋';
}

export function getReportReasonColor(reason: ReportReason | string): string {
  const option = REPORT_REASON_OPTIONS.find((opt) => opt.value === reason);
  return option?.color || 'gray';
}

// ============================================================================
// FUNCIONES DE ESTADO
// ============================================================================

export function getReportStatusName(status: ReportStatus | string): string {
  const option = REPORT_STATUS_OPTIONS.find((opt) => opt.value === status);
  return option?.label || status;
}

export function getReportStatusIcon(status: ReportStatus | string): string {
  const option = REPORT_STATUS_OPTIONS.find((opt) => opt.value === status);
  return option?.icon || '📋';
}

export function getReportStatusColor(status: ReportStatus | string): string {
  const option = REPORT_STATUS_OPTIONS.find((opt) => opt.value === status);
  return option?.color || 'gray';
}

// ============================================================================
// FUNCIONES DE PRIORIDAD
// ============================================================================

export function getReportPriorityName(priority: ReportPriority | string): string {
  const option = REPORT_PRIORITY_OPTIONS.find((opt) => opt.value === priority);
  return option?.label || priority;
}

export function getReportPriorityIcon(priority: ReportPriority | string): string {
  const option = REPORT_PRIORITY_OPTIONS.find((opt) => opt.value === priority);
  return option?.icon || '➖';
}

export function getReportPriorityColor(priority: ReportPriority | string): string {
  const option = REPORT_PRIORITY_OPTIONS.find((opt) => opt.value === priority);
  return option?.color || 'gray';
}

export function getReportPriorityLevel(priority: ReportPriority): number {
  const levels: Record<ReportPriority, number> = {
    [ReportPriority.LOW]: 1,
    [ReportPriority.MEDIUM]: 2,
    [ReportPriority.HIGH]: 3,
    [ReportPriority.CRITICAL]: 4,
  };
  return levels[priority] || 2;
}

// ============================================================================
// FUNCIONES DE ACCIÓN
// ============================================================================

export function getModerationActionName(action: ModerationAction | string): string {
  const option = MODERATION_ACTION_OPTIONS.find((opt) => opt.value === action);
  return option?.label || action;
}

export function getModerationActionIcon(action: ModerationAction | string): string {
  const option = MODERATION_ACTION_OPTIONS.find((opt) => opt.value === action);
  return option?.icon || '📋';
}

export function getModerationActionColor(action: ModerationAction | string): string {
  const option = MODERATION_ACTION_OPTIONS.find((opt) => opt.value === action);
  return option?.color || 'gray';
}

// ============================================================================
// FUNCIONES DE ESTADO DE CONTENIDO
// ============================================================================

export function getContentStatusName(status: ContentStatus | string): string {
  const option = CONTENT_STATUS_OPTIONS.find((opt) => opt.value === status);
  return option?.label || status;
}

export function getContentStatusIcon(status: ContentStatus | string): string {
  const option = CONTENT_STATUS_OPTIONS.find((opt) => opt.value === status);
  return option?.icon || '📋';
}

export function getContentStatusColor(status: ContentStatus | string): string {
  const option = CONTENT_STATUS_OPTIONS.find((opt) => opt.value === status);
  return option?.color || 'gray';
}

// ============================================================================
// FUNCIONES DE FORMATO
// ============================================================================

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays > 7) return date.toLocaleDateString('es-ES');
  if (diffDays > 0) return `Hace ${diffDays} día${diffDays > 1 ? 's' : ''}`;
  if (diffHours > 0) return `Hace ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
  if (diffMins > 0) return `Hace ${diffMins} minuto${diffMins > 1 ? 's' : ''}`;
  return 'Ahora';
}

export function formatModerationDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatResolutionTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours < 24) return `${hours}h ${mins}m`;
  const days = Math.floor(hours / 24);
  return `${days}d ${hours % 24}h`;
}

// ============================================================================
// FUNCIONES DE FILTRADO Y ORDENAMIENTO
// ============================================================================

export function sortReportsByPriority(reports: Report[]): Report[] {
  return [...reports].sort((a, b) => {
    return getReportPriorityLevel(b.priority) - getReportPriorityLevel(a.priority);
  });
}

export function sortReportsByDate(reports: Report[], order: 'asc' | 'desc' = 'desc'): Report[] {
  return [...reports].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return order === 'desc' ? dateB - dateA : dateA - dateB;
  });
}

export function filterReportsByStatus(reports: Report[], status: ReportStatus): Report[] {
  return reports.filter((r) => r.status === status);
}

export function filterPendingReports(reports: Report[]): Report[] {
  return reports.filter((r) => r.status === ReportStatus.PENDING || r.status === ReportStatus.IN_REVIEW);
}

export function filterCriticalReports(reports: Report[]): Report[] {
  return reports.filter(
    (r) =>
      r.priority === ReportPriority.CRITICAL ||
      r.priority === ReportPriority.HIGH
  );
}

// ============================================================================
// FUNCIONES DE VALIDACIÓN
// ============================================================================

export function isReportPending(report: Report): boolean {
  return report.status === ReportStatus.PENDING;
}

export function isReportResolved(report: Report): boolean {
  return report.status === ReportStatus.RESOLVED || report.status === ReportStatus.DISMISSED;
}

export function isHighPriorityReport(report: Report): boolean {
  return report.priority === ReportPriority.HIGH || report.priority === ReportPriority.CRITICAL;
}

export function requiresUrgentAttention(report: Report): boolean {
  const isPending = report.status === ReportStatus.PENDING;
  const isOld = new Date().getTime() - new Date(report.createdAt).getTime() > 24 * 60 * 60 * 1000;
  return isPending && (isHighPriorityReport(report) || isOld);
}

// ============================================================================
// FUNCIONES DE ESTADÍSTICAS
// ============================================================================

export function calculateResolutionRate(resolved: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((resolved / total) * 100);
}

export function getQueueHealthStatus(pendingCount: number, criticalCount: number): {
  status: 'healthy' | 'warning' | 'critical';
  message: string;
} {
  if (criticalCount > 5 || pendingCount > 100) {
    return { status: 'critical', message: 'Cola sobrecargada - requiere atención inmediata' };
  }
  if (criticalCount > 2 || pendingCount > 50) {
    return { status: 'warning', message: 'Cola con carga alta' };
  }
  return { status: 'healthy', message: 'Cola en estado normal' };
}

// ============================================================================
// COLORES POR CATEGORÍA
// ============================================================================

export const PRIORITY_COLORS: Record<ReportPriority, string> = {
  [ReportPriority.LOW]: 'gray',
  [ReportPriority.MEDIUM]: 'blue',
  [ReportPriority.HIGH]: 'orange',
  [ReportPriority.CRITICAL]: 'red',
};

export const STATUS_COLORS: Record<ReportStatus, string> = {
  [ReportStatus.PENDING]: 'yellow',
  [ReportStatus.IN_REVIEW]: 'blue',
  [ReportStatus.RESOLVED]: 'green',
  [ReportStatus.DISMISSED]: 'gray',
  [ReportStatus.ESCALATED]: 'purple',
};

export const REASON_SEVERITY: Record<ReportReason, 'low' | 'medium' | 'high'> = {
  [ReportReason.SPAM]: 'low',
  [ReportReason.OTHER]: 'low',
  [ReportReason.COPYRIGHT]: 'medium',
  [ReportReason.MISINFORMATION]: 'medium',
  [ReportReason.SCAM]: 'high',
  [ReportReason.HARASSMENT]: 'high',
  [ReportReason.HATE_SPEECH]: 'high',
  [ReportReason.VIOLENCE]: 'high',
  [ReportReason.SEXUAL_CONTENT]: 'high',
};

// ============================================================================
// EXPORT DE OPCIONES
// ============================================================================

export function getReportTypeOptions() {
  return REPORT_TYPE_OPTIONS;
}

export function getReportReasonOptions() {
  return REPORT_REASON_OPTIONS;
}

export function getReportStatusOptions() {
  return REPORT_STATUS_OPTIONS;
}

export function getReportPriorityOptions() {
  return REPORT_PRIORITY_OPTIONS;
}

export function getModerationActionOptions() {
  return MODERATION_ACTION_OPTIONS;
}

export function getContentStatusOptions() {
  return CONTENT_STATUS_OPTIONS;
}
