/**
 * Reporting Types
 * Tipos para el sistema de reportes y moderación
 */

// ============================================================================
// ENUMS
// ============================================================================

/**
 * Tipo de recurso reportado
 */
export enum ResourceType {
  VIDEO = 'video',
  CHANNEL = 'channel',
  COMMENT = 'comment',
  USER = 'user',
  PLAYLIST = 'playlist',
  LIVE_STREAM = 'live_stream',
  MESSAGE = 'message',
}

/**
 * Razón del reporte
 */
export enum ReportReason {
  SPAM = 'spam',
  HARASSMENT = 'harassment',
  HATE_SPEECH = 'hate_speech',
  VIOLENCE = 'violence',
  NUDITY = 'nudity',
  HARMFUL_CONTENT = 'harmful_content',
  MISLEADING = 'misleading',
  COPYRIGHT = 'copyright',
  PRIVACY_VIOLATION = 'privacy_violation',
  SCAM = 'scam',
  IMPERSONATION = 'impersonation',
  OTHER = 'other',
}

/**
 * Severidad del reporte
 */
export enum ModerationSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}

/**
 * Estado del reporte
 */
export enum ReportStatus {
  PENDING = 'pending',
  REVIEWING = 'reviewing',
  RESOLVED = 'resolved',
  DISMISSED = 'dismissed',
  ESCALATED = 'escalated',
}

/**
 * Resolución de moderación
 */
export enum ModerationResolution {
  NO_ACTION = 'no_action',
  WARNING_ISSUED = 'warning_issued',
  CONTENT_REMOVED = 'content_removed',
  CONTENT_RESTRICTED = 'content_restricted',
  ACCOUNT_SUSPENDED = 'account_suspended',
  ACCOUNT_BANNED = 'account_banned',
  REFERRED_TO_LAW = 'referred_to_law',
}

// ============================================================================
// INTERFACES PRINCIPALES
// ============================================================================

/**
 * Usuario resumido
 */
export interface IReportUser {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl?: string | null;
}

/**
 * Reporte base
 */
export interface IReport {
  id: string;
  reportedBy: string;
  reviewedBy?: string | null;
  resourceType: ResourceType;
  resourceId: string;
  reason: ReportReason;
  description?: string | null;
  severity: ModerationSeverity;
  status: ReportStatus;
  resolution?: ModerationResolution | null;
  resolutionNotes?: string | null;
  resolvedAt?: string | null;
  evidenceUrls: string[];
  screenshots: string[];
  metadata: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

/**
 * Reporte con detalles
 */
export interface IReportWithDetails extends IReport {
  reporter?: IReportUser;
  reviewer?: IReportUser | null;
  resource?: Record<string, unknown>;
}

/**
 * Reporte de comentario
 */
export interface ICommentReport {
  id: string;
  commentId: string;
  reportedBy: string;
  reviewedBy?: string | null;
  reason: ReportReason;
  description?: string | null;
  status: ReportStatus;
  resolutionNotes?: string | null;
  reviewedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Estadísticas de reportes
 */
export interface IReportStatistics {
  total: number;
  pending: number;
  reviewing: number;
  resolved: number;
  dismissed: number;
  escalated: number;
  byReason: Record<string, number>;
  byResourceType: Record<string, number>;
  bySeverity: Record<string, number>;
  avgResolutionTimeHours: number;
}

/**
 * Tendencias de reportes
 */
export interface IReportTrends {
  period: string;
  data: Array<{
    date: string;
    total: number;
    pending: number;
    resolved: number;
    byReason: Record<string, number>;
  }>;
}

// ============================================================================
// DTOs - CREATE
// ============================================================================

/**
 * DTO para crear un reporte
 */
export interface CreateReportDto {
  resourceType: ResourceType;
  resourceId: string;
  reason: ReportReason;
  description?: string;
  severity?: ModerationSeverity;
  evidenceUrls?: string[];
  screenshots?: string[];
  metadata?: Record<string, unknown>;
}

// ============================================================================
// DTOs - UPDATE
// ============================================================================

/**
 * DTO para actualizar un reporte
 */
export interface UpdateReportDto {
  status?: ReportStatus;
  resolution?: ModerationResolution;
  resolutionNotes?: string;
  severity?: ModerationSeverity;
}

/**
 * DTO para resolver un reporte
 */
export interface ResolveReportDto {
  resolution: ModerationResolution;
  resolutionNotes?: string;
}

/**
 * DTO para escalar un reporte
 */
export interface EscalateReportDto {
  reason: string;
  priority?: ModerationSeverity;
}

/**
 * DTO para asignar reviewer
 */
export interface AssignReviewerDto {
  reviewerId: string;
}

/**
 * DTO para desestimar un reporte
 */
export interface DismissReportDto {
  reason: string;
}

// ============================================================================
// DTOs - QUERY
// ============================================================================

/**
 * Query params para listar reportes
 */
export interface ReportQueryDto {
  page?: number;
  limit?: number;
  status?: ReportStatus;
  reason?: ReportReason;
  resourceType?: ResourceType;
  severity?: ModerationSeverity;
  reportedBy?: string;
  reviewedBy?: string;
  fromDate?: string;
  toDate?: string;
  sortBy?: 'createdAt' | 'severity' | 'status' | 'updatedAt';
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

/**
 * Query params para estadísticas
 */
export interface ReportStatisticsQueryDto {
  fromDate?: string;
  toDate?: string;
  resourceType?: ResourceType;
}

// ============================================================================
// RESPONSE TYPES
// ============================================================================

/**
 * Respuesta paginada de reportes
 */
export interface IReportsResponse {
  data: IReportWithDetails[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Respuesta de reporte individual
 */
export interface IReportResponse {
  data: IReportWithDetails;
}

/**
 * Respuesta de estadísticas
 */
export interface IReportStatisticsResponse {
  data: IReportStatistics;
}

/**
 * Respuesta de tendencias
 */
export interface IReportTrendsResponse {
  data: IReportTrends;
}

/**
 * Respuesta de estadísticas por razón
 */
export interface IReportsByReasonResponse {
  data: Record<ReportReason, number>;
}

/**
 * Respuesta de estadísticas por tipo
 */
export interface IReportsByTypeResponse {
  data: Record<ResourceType, number>;
}

// ============================================================================
// CONSTANTS
// ============================================================================

/**
 * Nombres de tipos de recurso
 */
export const RESOURCE_TYPE_NAMES: Record<ResourceType, string> = {
  [ResourceType.VIDEO]: 'Video',
  [ResourceType.CHANNEL]: 'Canal',
  [ResourceType.COMMENT]: 'Comentario',
  [ResourceType.USER]: 'Usuario',
  [ResourceType.PLAYLIST]: 'Playlist',
  [ResourceType.LIVE_STREAM]: 'Stream en Vivo',
  [ResourceType.MESSAGE]: 'Mensaje',
};

/**
 * Iconos de tipos de recurso
 */
export const RESOURCE_TYPE_ICONS: Record<ResourceType, string> = {
  [ResourceType.VIDEO]: '🎬',
  [ResourceType.CHANNEL]: '📺',
  [ResourceType.COMMENT]: '💬',
  [ResourceType.USER]: '👤',
  [ResourceType.PLAYLIST]: '📑',
  [ResourceType.LIVE_STREAM]: '🔴',
  [ResourceType.MESSAGE]: '✉️',
};

/**
 * Nombres de razones de reporte
 */
export const REPORT_REASON_NAMES: Record<ReportReason, string> = {
  [ReportReason.SPAM]: 'Spam',
  [ReportReason.HARASSMENT]: 'Acoso',
  [ReportReason.HATE_SPEECH]: 'Discurso de Odio',
  [ReportReason.VIOLENCE]: 'Violencia',
  [ReportReason.NUDITY]: 'Desnudez',
  [ReportReason.HARMFUL_CONTENT]: 'Contenido Dañino',
  [ReportReason.MISLEADING]: 'Engañoso',
  [ReportReason.COPYRIGHT]: 'Copyright',
  [ReportReason.PRIVACY_VIOLATION]: 'Violación de Privacidad',
  [ReportReason.SCAM]: 'Estafa',
  [ReportReason.IMPERSONATION]: 'Suplantación',
  [ReportReason.OTHER]: 'Otro',
};

/**
 * Iconos de razones de reporte
 */
export const REPORT_REASON_ICONS: Record<ReportReason, string> = {
  [ReportReason.SPAM]: '📧',
  [ReportReason.HARASSMENT]: '😠',
  [ReportReason.HATE_SPEECH]: '🚫',
  [ReportReason.VIOLENCE]: '⚔️',
  [ReportReason.NUDITY]: '🔞',
  [ReportReason.HARMFUL_CONTENT]: '☠️',
  [ReportReason.MISLEADING]: '🎭',
  [ReportReason.COPYRIGHT]: '©️',
  [ReportReason.PRIVACY_VIOLATION]: '🔒',
  [ReportReason.SCAM]: '💰',
  [ReportReason.IMPERSONATION]: '🎭',
  [ReportReason.OTHER]: '❓',
};

/**
 * Nombres de severidad
 */
export const SEVERITY_NAMES: Record<ModerationSeverity, string> = {
  [ModerationSeverity.LOW]: 'Baja',
  [ModerationSeverity.MEDIUM]: 'Media',
  [ModerationSeverity.HIGH]: 'Alta',
  [ModerationSeverity.CRITICAL]: 'Crítica',
};

/**
 * Colores de severidad
 */
export const SEVERITY_COLORS: Record<ModerationSeverity, string> = {
  [ModerationSeverity.LOW]: 'green',
  [ModerationSeverity.MEDIUM]: 'yellow',
  [ModerationSeverity.HIGH]: 'orange',
  [ModerationSeverity.CRITICAL]: 'red',
};

/**
 * Nombres de estados de reporte
 */
export const REPORT_STATUS_NAMES: Record<ReportStatus, string> = {
  [ReportStatus.PENDING]: 'Pendiente',
  [ReportStatus.REVIEWING]: 'En Revisión',
  [ReportStatus.RESOLVED]: 'Resuelto',
  [ReportStatus.DISMISSED]: 'Desestimado',
  [ReportStatus.ESCALATED]: 'Escalado',
};

/**
 * Colores de estados de reporte
 */
export const REPORT_STATUS_COLORS: Record<ReportStatus, string> = {
  [ReportStatus.PENDING]: 'yellow',
  [ReportStatus.REVIEWING]: 'blue',
  [ReportStatus.RESOLVED]: 'green',
  [ReportStatus.DISMISSED]: 'gray',
  [ReportStatus.ESCALATED]: 'red',
};

/**
 * Iconos de estados de reporte
 */
export const REPORT_STATUS_ICONS: Record<ReportStatus, string> = {
  [ReportStatus.PENDING]: '⏳',
  [ReportStatus.REVIEWING]: '🔍',
  [ReportStatus.RESOLVED]: '✅',
  [ReportStatus.DISMISSED]: '❌',
  [ReportStatus.ESCALATED]: '🚨',
};

/**
 * Nombres de resoluciones
 */
export const RESOLUTION_NAMES: Record<ModerationResolution, string> = {
  [ModerationResolution.NO_ACTION]: 'Sin Acción',
  [ModerationResolution.WARNING_ISSUED]: 'Advertencia Emitida',
  [ModerationResolution.CONTENT_REMOVED]: 'Contenido Eliminado',
  [ModerationResolution.CONTENT_RESTRICTED]: 'Contenido Restringido',
  [ModerationResolution.ACCOUNT_SUSPENDED]: 'Cuenta Suspendida',
  [ModerationResolution.ACCOUNT_BANNED]: 'Cuenta Baneada',
  [ModerationResolution.REFERRED_TO_LAW]: 'Referido a Autoridades',
};

/**
 * Colores de resoluciones
 */
export const RESOLUTION_COLORS: Record<ModerationResolution, string> = {
  [ModerationResolution.NO_ACTION]: 'gray',
  [ModerationResolution.WARNING_ISSUED]: 'yellow',
  [ModerationResolution.CONTENT_REMOVED]: 'orange',
  [ModerationResolution.CONTENT_RESTRICTED]: 'orange',
  [ModerationResolution.ACCOUNT_SUSPENDED]: 'red',
  [ModerationResolution.ACCOUNT_BANNED]: 'red',
  [ModerationResolution.REFERRED_TO_LAW]: 'purple',
};

/**
 * Valores por defecto
 */
export const REPORTING_DEFAULTS = {
  PAGE_SIZE: 20,
  MAX_DESCRIPTION_LENGTH: 2000,
  MAX_EVIDENCE_URLS: 10,
  MAX_SCREENSHOTS: 5,
  DEFAULT_SEVERITY: ModerationSeverity.MEDIUM,
} as const;
