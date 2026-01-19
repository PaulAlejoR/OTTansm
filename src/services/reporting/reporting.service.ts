/**
 * Reporting Service
 * Utilidades y funciones auxiliares para reportes
 */

import {
  ResourceType,
  ReportReason,
  ModerationSeverity,
  ReportStatus,
  ModerationResolution,
  RESOURCE_TYPE_NAMES,
  RESOURCE_TYPE_ICONS,
  REPORT_REASON_NAMES,
  REPORT_REASON_ICONS,
  SEVERITY_NAMES,
  SEVERITY_COLORS,
  REPORT_STATUS_NAMES,
  REPORT_STATUS_COLORS,
  REPORT_STATUS_ICONS,
  RESOLUTION_NAMES,
  RESOLUTION_COLORS,
  type IReport,
  type IReportWithDetails,
  type IReportStatistics,
} from '@/types/reporting.types';

// ============================================================================
// RESOURCE TYPE UTILITIES
// ============================================================================

/**
 * Obtener nombre del tipo de recurso
 */
export function getResourceTypeName(type: ResourceType): string {
  return RESOURCE_TYPE_NAMES[type] || type;
}

/**
 * Obtener icono del tipo de recurso
 */
export function getResourceTypeIcon(type: ResourceType): string {
  return RESOURCE_TYPE_ICONS[type] || '📄';
}

/**
 * Formatear tipo de recurso con icono
 */
export function formatResourceType(type: ResourceType): string {
  return `${getResourceTypeIcon(type)} ${getResourceTypeName(type)}`;
}

/**
 * Obtener opciones de tipos de recurso
 */
export function getResourceTypeOptions(): Array<{
  value: ResourceType;
  label: string;
  icon: string;
}> {
  return Object.values(ResourceType).map((type) => ({
    value: type,
    label: getResourceTypeName(type),
    icon: getResourceTypeIcon(type),
  }));
}

// ============================================================================
// REPORT REASON UTILITIES
// ============================================================================

/**
 * Obtener nombre de la razón de reporte
 */
export function getReportReasonName(reason: ReportReason): string {
  return REPORT_REASON_NAMES[reason] || reason;
}

/**
 * Obtener icono de la razón de reporte
 */
export function getReportReasonIcon(reason: ReportReason): string {
  return REPORT_REASON_ICONS[reason] || '❓';
}

/**
 * Formatear razón de reporte con icono
 */
export function formatReportReason(reason: ReportReason): string {
  return `${getReportReasonIcon(reason)} ${getReportReasonName(reason)}`;
}

/**
 * Obtener opciones de razones de reporte
 */
export function getReportReasonOptions(): Array<{
  value: ReportReason;
  label: string;
  icon: string;
}> {
  return Object.values(ReportReason).map((reason) => ({
    value: reason,
    label: getReportReasonName(reason),
    icon: getReportReasonIcon(reason),
  }));
}

/**
 * Verificar si la razón es crítica
 */
export function isCriticalReason(reason: ReportReason): boolean {
  const criticalReasons = [
    ReportReason.VIOLENCE,
    ReportReason.HATE_SPEECH,
    ReportReason.HARMFUL_CONTENT,
    ReportReason.PRIVACY_VIOLATION,
  ];
  return criticalReasons.includes(reason);
}

// ============================================================================
// SEVERITY UTILITIES
// ============================================================================

/**
 * Obtener nombre de severidad
 */
export function getSeverityName(severity: ModerationSeverity): string {
  return SEVERITY_NAMES[severity] || severity;
}

/**
 * Obtener color de severidad
 */
export function getSeverityColor(severity: ModerationSeverity): string {
  return SEVERITY_COLORS[severity] || 'gray';
}

/**
 * Obtener icono de severidad
 */
export function getSeverityIcon(severity: ModerationSeverity): string {
  const icons: Record<ModerationSeverity, string> = {
    [ModerationSeverity.LOW]: '🟢',
    [ModerationSeverity.MEDIUM]: '🟡',
    [ModerationSeverity.HIGH]: '🟠',
    [ModerationSeverity.CRITICAL]: '🔴',
  };
  return icons[severity] || '⚪';
}

/**
 * Formatear severidad con icono
 */
export function formatSeverity(severity: ModerationSeverity): string {
  return `${getSeverityIcon(severity)} ${getSeverityName(severity)}`;
}

/**
 * Obtener opciones de severidad
 */
export function getSeverityOptions(): Array<{
  value: ModerationSeverity;
  label: string;
  icon: string;
  color: string;
}> {
  return Object.values(ModerationSeverity).map((severity) => ({
    value: severity,
    label: getSeverityName(severity),
    icon: getSeverityIcon(severity),
    color: getSeverityColor(severity),
  }));
}

/**
 * Obtener nivel numérico de severidad
 */
export function getSeverityLevel(severity: ModerationSeverity): number {
  const levels: Record<ModerationSeverity, number> = {
    [ModerationSeverity.LOW]: 1,
    [ModerationSeverity.MEDIUM]: 2,
    [ModerationSeverity.HIGH]: 3,
    [ModerationSeverity.CRITICAL]: 4,
  };
  return levels[severity] || 0;
}

// ============================================================================
// REPORT STATUS UTILITIES
// ============================================================================

/**
 * Obtener nombre del estado
 */
export function getReportStatusName(status: ReportStatus): string {
  return REPORT_STATUS_NAMES[status] || status;
}

/**
 * Obtener color del estado
 */
export function getReportStatusColor(status: ReportStatus): string {
  return REPORT_STATUS_COLORS[status] || 'gray';
}

/**
 * Obtener icono del estado
 */
export function getReportStatusIcon(status: ReportStatus): string {
  return REPORT_STATUS_ICONS[status] || '❓';
}

/**
 * Formatear estado con icono
 */
export function formatReportStatus(status: ReportStatus): string {
  return `${getReportStatusIcon(status)} ${getReportStatusName(status)}`;
}

/**
 * Verificar si el reporte está abierto
 */
export function isReportOpen(report: IReport): boolean {
  return [ReportStatus.PENDING, ReportStatus.REVIEWING].includes(report.status);
}

/**
 * Verificar si el reporte está cerrado
 */
export function isReportClosed(report: IReport): boolean {
  return [ReportStatus.RESOLVED, ReportStatus.DISMISSED].includes(report.status);
}

/**
 * Verificar si el reporte puede ser editado
 */
export function canEditReport(report: IReport): boolean {
  return report.status === ReportStatus.PENDING || report.status === ReportStatus.REVIEWING;
}

/**
 * Verificar si el reporte puede ser resuelto
 */
export function canResolveReport(report: IReport): boolean {
  return [ReportStatus.PENDING, ReportStatus.REVIEWING, ReportStatus.ESCALATED].includes(
    report.status
  );
}

/**
 * Verificar si el reporte puede ser escalado
 */
export function canEscalateReport(report: IReport): boolean {
  return [ReportStatus.PENDING, ReportStatus.REVIEWING].includes(report.status);
}

/**
 * Verificar si el reporte puede ser desestimado
 */
export function canDismissReport(report: IReport): boolean {
  return [ReportStatus.PENDING, ReportStatus.REVIEWING].includes(report.status);
}

// ============================================================================
// RESOLUTION UTILITIES
// ============================================================================

/**
 * Obtener nombre de la resolución
 */
export function getResolutionName(resolution: ModerationResolution): string {
  return RESOLUTION_NAMES[resolution] || resolution;
}

/**
 * Obtener color de la resolución
 */
export function getResolutionColor(resolution: ModerationResolution): string {
  return RESOLUTION_COLORS[resolution] || 'gray';
}

/**
 * Obtener icono de la resolución
 */
export function getResolutionIcon(resolution: ModerationResolution): string {
  const icons: Record<ModerationResolution, string> = {
    [ModerationResolution.NO_ACTION]: '✓',
    [ModerationResolution.WARNING_ISSUED]: '⚠️',
    [ModerationResolution.CONTENT_REMOVED]: '🗑️',
    [ModerationResolution.CONTENT_RESTRICTED]: '🔒',
    [ModerationResolution.ACCOUNT_SUSPENDED]: '⏸️',
    [ModerationResolution.ACCOUNT_BANNED]: '🚫',
    [ModerationResolution.REFERRED_TO_LAW]: '⚖️',
  };
  return icons[resolution] || '❓';
}

/**
 * Formatear resolución con icono
 */
export function formatResolution(resolution: ModerationResolution): string {
  return `${getResolutionIcon(resolution)} ${getResolutionName(resolution)}`;
}

/**
 * Obtener opciones de resolución
 */
export function getResolutionOptions(): Array<{
  value: ModerationResolution;
  label: string;
  icon: string;
  color: string;
}> {
  return Object.values(ModerationResolution).map((resolution) => ({
    value: resolution,
    label: getResolutionName(resolution),
    icon: getResolutionIcon(resolution),
    color: getResolutionColor(resolution),
  }));
}

// ============================================================================
// STATISTICS UTILITIES
// ============================================================================

/**
 * Calcular porcentaje de resolución
 */
export function calculateResolutionRate(stats: IReportStatistics): number {
  if (stats.total === 0) return 0;
  return Math.round((stats.resolved / stats.total) * 100 * 100) / 100;
}

/**
 * Formatear tasa de resolución
 */
export function formatResolutionRate(rate: number): string {
  return `${rate.toFixed(1)}%`;
}

/**
 * Calcular pendientes críticos
 */
export function calculateCriticalPending(
  stats: IReportStatistics
): number {
  const critical = stats.bySeverity[ModerationSeverity.CRITICAL] || 0;
  const high = stats.bySeverity[ModerationSeverity.HIGH] || 0;
  return critical + high;
}

/**
 * Obtener resumen de salud del sistema
 */
export function getSystemHealth(stats: IReportStatistics): {
  status: 'healthy' | 'warning' | 'critical';
  label: string;
  color: string;
} {
  const pendingRatio = stats.pending / Math.max(stats.total, 1);
  const escalatedRatio = stats.escalated / Math.max(stats.total, 1);
  const criticalCount = stats.bySeverity[ModerationSeverity.CRITICAL] || 0;

  if (criticalCount > 10 || escalatedRatio > 0.1 || pendingRatio > 0.5) {
    return { status: 'critical', label: 'Crítico', color: 'red' };
  }

  if (pendingRatio > 0.3 || escalatedRatio > 0.05) {
    return { status: 'warning', label: 'Atención', color: 'yellow' };
  }

  return { status: 'healthy', label: 'Saludable', color: 'green' };
}

/**
 * Formatear tiempo de resolución
 */
export function formatResolutionTime(hours: number): string {
  if (hours < 1) {
    const minutes = Math.round(hours * 60);
    return `${minutes}m`;
  }
  if (hours < 24) {
    return `${hours.toFixed(1)}h`;
  }
  const days = Math.round(hours / 24);
  return `${days}d`;
}

// ============================================================================
// DATE UTILITIES
// ============================================================================

/**
 * Formatear fecha relativa
 */
export function formatRelativeTime(date: string | Date): string {
  const now = new Date();
  const target = new Date(date);
  const diffMs = now.getTime() - target.getTime();
  const diffMinutes = Math.round(diffMs / (1000 * 60));
  const diffHours = Math.round(diffMs / (1000 * 60 * 60));
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffMinutes < 1) return 'ahora';
  if (diffMinutes < 60) return `hace ${diffMinutes}m`;
  if (diffHours < 24) return `hace ${diffHours}h`;
  if (diffDays < 7) return `hace ${diffDays}d`;

  return target.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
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

// ============================================================================
// REPORT UTILITIES
// ============================================================================

/**
 * Obtener prioridad del reporte
 */
export function getReportPriority(report: IReport): number {
  let priority = getSeverityLevel(report.severity);

  // Aumentar prioridad si es razón crítica
  if (isCriticalReason(report.reason)) {
    priority += 1;
  }

  // Aumentar prioridad si está escalado
  if (report.status === ReportStatus.ESCALATED) {
    priority += 2;
  }

  return priority;
}

/**
 * Ordenar reportes por prioridad
 */
export function sortByPriority(reports: IReport[]): IReport[] {
  return [...reports].sort((a, b) => getReportPriority(b) - getReportPriority(a));
}

/**
 * Obtener resumen del reporte
 */
export function getReportSummary(report: IReportWithDetails): string {
  const resource = getResourceTypeName(report.resourceType);
  const reason = getReportReasonName(report.reason);
  const status = getReportStatusName(report.status);
  return `${resource} - ${reason} (${status})`;
}

/**
 * Verificar si el reporte tiene evidencia
 */
export function hasEvidence(report: IReport): boolean {
  return (
    (report.evidenceUrls && report.evidenceUrls.length > 0) ||
    (report.screenshots && report.screenshots.length > 0)
  );
}

/**
 * Contar evidencia total
 */
export function countEvidence(report: IReport): number {
  const urls = report.evidenceUrls?.length || 0;
  const screenshots = report.screenshots?.length || 0;
  return urls + screenshots;
}

// ============================================================================
// VALIDATION UTILITIES
// ============================================================================

/**
 * Validar descripción
 */
export function isValidDescription(description: string): boolean {
  return description.length <= 2000;
}

/**
 * Validar URLs de evidencia
 */
export function isValidEvidenceUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch {
    return false;
  }
}

// ============================================================================
// EXPORT ALL
// ============================================================================

export const reportingService = {
  // Resource Type
  getResourceTypeName,
  getResourceTypeIcon,
  formatResourceType,
  getResourceTypeOptions,

  // Report Reason
  getReportReasonName,
  getReportReasonIcon,
  formatReportReason,
  getReportReasonOptions,
  isCriticalReason,

  // Severity
  getSeverityName,
  getSeverityColor,
  getSeverityIcon,
  formatSeverity,
  getSeverityOptions,
  getSeverityLevel,

  // Report Status
  getReportStatusName,
  getReportStatusColor,
  getReportStatusIcon,
  formatReportStatus,
  isReportOpen,
  isReportClosed,
  canEditReport,
  canResolveReport,
  canEscalateReport,
  canDismissReport,

  // Resolution
  getResolutionName,
  getResolutionColor,
  getResolutionIcon,
  formatResolution,
  getResolutionOptions,

  // Statistics
  calculateResolutionRate,
  formatResolutionRate,
  calculateCriticalPending,
  getSystemHealth,
  formatResolutionTime,

  // Date
  formatRelativeTime,
  formatDateTime,

  // Report
  getReportPriority,
  sortByPriority,
  getReportSummary,
  hasEvidence,
  countEvidence,

  // Validation
  isValidDescription,
  isValidEvidenceUrl,
};

export default reportingService;
