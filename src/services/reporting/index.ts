/**
 * Reporting Module Exports
 * Punto de entrada para el módulo de reportes
 */

// API
export { reportingApi, default as reportingApiDefault } from './reporting.api';
export {
  // Usuario
  createReport,
  getMyReports,
  getMyReport,
  cancelMyReport,

  // Admin
  getReports,
  getReport,
  updateReport,
  assignReviewer,
  resolveReport,
  escalateReport,
  dismissReport,
  deleteReport,
  startReview,

  // Estadísticas
  getStatistics,
  getStatisticsByReason,
  getStatisticsByType,
  getTrends,

  // Acciones en lote
  bulkResolve,
  bulkDismiss,
  bulkAssign,
} from './reporting.api';

// Service
export { reportingService, default as reportingServiceDefault } from './reporting.service';
export {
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
} from './reporting.service';
