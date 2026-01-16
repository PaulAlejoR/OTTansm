/**
 * Audit Types
 * Tipos, interfaces y DTOs para el módulo de auditoría y compliance
 */

// ============================================================================
// ENUMS
// ============================================================================

/**
 * Severidad de auditoría
 */
export enum AuditSeverity {
  DEBUG = 'debug',
  INFO = 'info',
  WARNING = 'warning',
  ERROR = 'error',
  CRITICAL = 'critical',
}

/**
 * Estado de auditoría
 */
export enum AuditStatus {
  SUCCESS = 'success',
  FAILURE = 'failure',
  PENDING = 'pending',
}

/**
 * Acciones de auditoría
 */
export enum AuditAction {
  // Authentication
  LOGIN = 'login',
  LOGOUT = 'logout',
  LOGIN_FAILED = 'login_failed',
  PASSWORD_CHANGE = 'password_change',
  PASSWORD_RESET = 'password_reset',
  MFA_ENABLED = 'mfa_enabled',
  MFA_DISABLED = 'mfa_disabled',
  TOKEN_REFRESH = 'token_refresh',
  SESSION_EXPIRED = 'session_expired',

  // User Management
  USER_CREATE = 'user_create',
  USER_UPDATE = 'user_update',
  USER_DELETE = 'user_delete',
  USER_SUSPEND = 'user_suspend',
  USER_ACTIVATE = 'user_activate',
  USER_ROLE_CHANGE = 'user_role_change',

  // Content Management
  VIDEO_CREATE = 'video_create',
  VIDEO_UPDATE = 'video_update',
  VIDEO_DELETE = 'video_delete',
  VIDEO_PUBLISH = 'video_publish',
  VIDEO_UNPUBLISH = 'video_unpublish',

  // Channel Management
  CHANNEL_CREATE = 'channel_create',
  CHANNEL_UPDATE = 'channel_update',
  CHANNEL_DELETE = 'channel_delete',

  // Financial
  PAYMENT_INITIATED = 'payment_initiated',
  PAYMENT_COMPLETED = 'payment_completed',
  PAYMENT_FAILED = 'payment_failed',
  SUBSCRIPTION_CREATE = 'subscription_create',
  SUBSCRIPTION_CANCEL = 'subscription_cancel',
  REFUND_ISSUED = 'refund_issued',

  // Admin Actions
  ADMIN_ACCESS = 'admin_access',
  ADMIN_CONFIG_CHANGE = 'admin_config_change',
  PERMISSION_GRANT = 'permission_grant',
  PERMISSION_REVOKE = 'permission_revoke',

  // Data Operations
  DATA_EXPORT = 'data_export',
  DATA_IMPORT = 'data_import',
  DATA_DELETE = 'data_delete',
  BULK_OPERATION = 'bulk_operation',

  // GDPR
  CONSENT_GIVEN = 'consent_given',
  CONSENT_WITHDRAWN = 'consent_withdrawn',
  DATA_ACCESS_REQUEST = 'data_access_request',
  DATA_DELETION_REQUEST = 'data_deletion_request',
  DATA_PORTABILITY_REQUEST = 'data_portability_request',

  // Security
  SECURITY_ALERT = 'security_alert',
  SUSPICIOUS_ACTIVITY = 'suspicious_activity',
  IP_BLOCKED = 'ip_blocked',
  RATE_LIMIT_EXCEEDED = 'rate_limit_exceeded',

  // System
  SYSTEM_ERROR = 'system_error',
  SYSTEM_MAINTENANCE = 'system_maintenance',
  BACKUP_CREATED = 'backup_created',
  BACKUP_RESTORED = 'backup_restored',
}

/**
 * Tipos de recurso
 */
export enum ResourceType {
  USER = 'user',
  VIDEO = 'video',
  CHANNEL = 'channel',
  COMMENT = 'comment',
  PLAYLIST = 'playlist',
  SUBSCRIPTION = 'subscription',
  PAYMENT = 'payment',
  STREAM = 'stream',
  REPORT = 'report',
  SETTING = 'setting',
  CONSENT = 'consent',
  SYSTEM = 'system',
}

/**
 * Tipos de consentimiento
 */
export enum ConsentType {
  MARKETING = 'marketing',
  ANALYTICS = 'analytics',
  THIRD_PARTY = 'third_party',
  PERSONALIZATION = 'personalization',
  COOKIES = 'cookies',
  TERMS_OF_SERVICE = 'terms_of_service',
  PRIVACY_POLICY = 'privacy_policy',
  DATA_PROCESSING = 'data_processing',
  NEWSLETTER = 'newsletter',
}

/**
 * Categorías de datos
 */
export enum DataCategory {
  PERSONAL = 'personal',
  FINANCIAL = 'financial',
  BEHAVIORAL = 'behavioral',
  TECHNICAL = 'technical',
  CONTENT = 'content',
  COMMUNICATION = 'communication',
  AUTHENTICATION = 'authentication',
}

/**
 * Períodos de retención de datos
 */
export enum DataRetentionPeriod {
  DAYS_7 = '7_days',
  DAYS_30 = '30_days',
  DAYS_90 = '90_days',
  DAYS_180 = '180_days',
  YEAR_1 = '1_year',
  YEARS_2 = '2_years',
  YEARS_5 = '5_years',
  YEARS_7 = '7_years',
  PERMANENT = 'permanent',
}

/**
 * Tipos de solicitud GDPR
 */
export enum GDPRRequestType {
  ACCESS = 'access',
  RECTIFICATION = 'rectification',
  ERASURE = 'erasure',
  RESTRICTION = 'restriction',
  PORTABILITY = 'portability',
  OBJECTION = 'objection',
}

/**
 * Estados de solicitud GDPR
 */
export enum GDPRRequestStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
}

/**
 * Prioridad
 */
export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

// ============================================================================
// INTERFACES - Modelos principales
// ============================================================================

/**
 * Log de auditoría
 */
export interface IAuditLog {
  id: string;
  userId?: string | null;
  action: string;
  resourceType: string;
  resourceId?: string | null;
  severity: AuditSeverity;
  description?: string | null;
  metadata?: Record<string, unknown>;
  ipAddress?: string | null;
  userAgent?: string | null;
  changesBefore?: Record<string, unknown> | null;
  changesAfter?: Record<string, unknown> | null;
  status: AuditStatus;
  errorMessage?: string | null;
  createdAt: string;
  user?: {
    id: string;
    username: string;
    email: string;
  } | null;
}

/**
 * Consentimiento
 */
export interface IConsent {
  id: string;
  userId: string;
  consentType: ConsentType;
  granted: boolean;
  policyVersion?: string;
  ipAddress?: string;
  userAgent?: string;
  expiresAt?: string | null;
  grantedAt: string;
  withdrawnAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Solicitud GDPR
 */
export interface IGDPRRequest {
  id: string;
  userId: string;
  requestType: GDPRRequestType;
  status: GDPRRequestStatus;
  description?: string;
  specificData?: string[];
  contactEmail?: string;
  identityVerified: boolean;
  deadline: string;
  assignedTo?: string | null;
  processedBy?: string | null;
  processingNotes?: string | null;
  completedAt?: string | null;
  rejectionReason?: string | null;
  createdAt: string;
  updatedAt: string;
  user?: {
    id: string;
    username: string;
    email: string;
  };
  assignee?: {
    id: string;
    username: string;
  } | null;
}

/**
 * Política de retención de datos
 */
export interface IDataRetentionPolicy {
  id: string;
  name: string;
  dataCategory: DataCategory;
  resourceType: string;
  retentionPeriod: DataRetentionPeriod;
  description?: string;
  legalBasis?: string;
  expirationAction: 'delete' | 'anonymize' | 'archive' | 'notify';
  isActive: boolean;
  lastExecutedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Evento de seguridad
 */
export interface ISecurityEvent {
  id: string;
  eventType: string;
  severity: AuditSeverity;
  userId?: string | null;
  ipAddress?: string;
  description: string;
  metadata?: Record<string, unknown>;
  requiresAction: boolean;
  resolved: boolean;
  resolvedBy?: string | null;
  resolvedAt?: string | null;
  actionTaken?: string | null;
  preventionRecommendation?: string | null;
  createdAt: string;
  user?: {
    id: string;
    username: string;
    email: string;
  } | null;
}

/**
 * Solicitud de exportación de datos
 */
export interface IDataExportRequest {
  id: string;
  userId: string;
  dataCategories: DataCategory[];
  format: 'json' | 'csv' | 'xml';
  includeMedia: boolean;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'expired';
  fileUrl?: string | null;
  expiresAt?: string | null;
  notificationEmail?: string;
  createdAt: string;
  completedAt?: string | null;
}

/**
 * Solicitud de eliminación de datos
 */
export interface IDataDeletionRequest {
  id: string;
  userId: string;
  dataCategories: DataCategory[];
  reason?: string;
  anonymizeInstead: boolean;
  status: 'pending' | 'scheduled' | 'processing' | 'completed' | 'cancelled';
  scheduledFor?: string | null;
  completedAt?: string | null;
  createdAt: string;
}

/**
 * Configuración de compliance
 */
export interface IComplianceSettings {
  auditLoggingEnabled: boolean;
  logRetentionDays: number;
  granularConsentEnabled: boolean;
  requireIdentityVerification: boolean;
  gdprResponseDays: number;
  autoNotifyBreaches: boolean;
  alertSeverityThreshold: AuditSeverity;
}

/**
 * Resumen de auditoría
 */
export interface IAuditSummary {
  period: string;
  totalLogs: number;
  byAction: { action: string; count: number }[];
  bySeverity: { severity: AuditSeverity; count: number }[];
  byStatus: { status: AuditStatus; count: number }[];
  byResourceType: { resourceType: string; count: number }[];
  topUsers: { userId: string; username: string; count: number }[];
}

// ============================================================================
// DTOs - Data Transfer Objects
// ============================================================================

/**
 * DTO para crear log de auditoría
 */
export interface CreateAuditLogDto {
  action: string;
  resourceType: string;
  resourceId?: string;
  userId?: string;
  severity?: AuditSeverity;
  description?: string;
  metadata?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  changesBefore?: Record<string, unknown>;
  changesAfter?: Record<string, unknown>;
  status?: AuditStatus;
  errorMessage?: string;
}

/**
 * DTO para crear múltiples logs
 */
export interface CreateBulkAuditLogDto {
  logs: CreateAuditLogDto[];
}

/**
 * DTO para consultar logs de auditoría
 */
export interface QueryAuditLogsDto {
  page?: number;
  limit?: number;
  userId?: string;
  action?: string;
  resourceType?: string;
  resourceId?: string;
  severity?: AuditSeverity;
  status?: AuditStatus;
  fromDate?: string;
  toDate?: string;
  ipAddress?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * DTO para crear consentimiento
 */
export interface CreateConsentDto {
  userId: string;
  consentType: ConsentType;
  granted: boolean;
  policyVersion?: string;
  ipAddress?: string;
  userAgent?: string;
  expiresAt?: string;
}

/**
 * DTO para retirar todos los consentimientos
 */
export interface WithdrawAllConsentsDto {
  userId: string;
  consentTypes?: ConsentType[];
  reason?: string;
}

/**
 * DTO para crear solicitud GDPR
 */
export interface CreateGDPRRequestDto {
  userId: string;
  requestType: GDPRRequestType;
  description?: string;
  specificData?: string[];
  contactEmail?: string;
  identityVerified?: boolean;
}

/**
 * DTO para actualizar estado de solicitud GDPR
 */
export interface UpdateGDPRRequestStatusDto {
  status: GDPRRequestStatus;
  processedBy?: string;
  processingNotes?: string;
  completedAt?: string;
  rejectionReason?: string;
}

/**
 * DTO para extender deadline de GDPR
 */
export interface ExtendGDPRRequestDeadlineDto {
  newDeadline: string;
  reason: string;
  notifyUser?: boolean;
}

/**
 * DTO para asignar solicitud GDPR
 */
export interface AssignGDPRRequestDto {
  assignedTo: string;
  priority?: Priority;
  notes?: string;
}

/**
 * DTO para crear política de retención
 */
export interface CreateDataRetentionPolicyDto {
  name: string;
  dataCategory: DataCategory;
  resourceType: string;
  retentionPeriod: DataRetentionPeriod;
  description?: string;
  legalBasis?: string;
  expirationAction?: 'delete' | 'anonymize' | 'archive' | 'notify';
  isActive?: boolean;
}

/**
 * DTO para actualizar política de retención
 */
export interface UpdateDataRetentionPolicyDto {
  name?: string;
  retentionPeriod?: DataRetentionPeriod;
  description?: string;
  legalBasis?: string;
  expirationAction?: 'delete' | 'anonymize' | 'archive' | 'notify';
  isActive?: boolean;
}

/**
 * DTO para ejecutar política de retención
 */
export interface ExecuteRetentionPolicyDto {
  policyId: string;
  dryRun?: boolean;
  limit?: number;
  force?: boolean;
}

/**
 * DTO para crear evento de seguridad
 */
export interface CreateSecurityEventDto {
  eventType: string;
  severity: AuditSeverity;
  userId?: string;
  ipAddress?: string;
  description: string;
  metadata?: Record<string, unknown>;
  requiresAction?: boolean;
}

/**
 * DTO para resolver evento de seguridad
 */
export interface ResolveSecurityEventDto {
  actionTaken: string;
  resolved: boolean;
  resolvedBy?: string;
  preventionRecommendation?: string;
}

/**
 * DTO para escalar evento de seguridad
 */
export interface EscalateSecurityEventDto {
  newSeverity: AuditSeverity;
  reason: string;
  assignTo?: string;
  sendUrgentNotification?: boolean;
}

/**
 * DTO para solicitar exportación de datos
 */
export interface RequestDataExportDto {
  userId: string;
  dataCategories?: DataCategory[];
  format?: 'json' | 'csv' | 'xml';
  includeMedia?: boolean;
  notificationEmail?: string;
}

/**
 * DTO para solicitar eliminación de datos
 */
export interface RequestDataDeletionDto {
  userId: string;
  dataCategories?: DataCategory[];
  reason?: string;
  confirmed: boolean;
  anonymizeInstead?: boolean;
}

/**
 * DTO para generar reporte de compliance
 */
export interface GenerateComplianceReportDto {
  reportType: 'gdpr' | 'security' | 'access' | 'data_inventory' | 'breach' | 'consent';
  fromDate: string;
  toDate: string;
  format?: 'pdf' | 'csv' | 'json';
  includeDetails?: boolean;
  userId?: string;
}

/**
 * DTO para actualizar configuración de compliance
 */
export interface UpdateComplianceSettingsDto {
  auditLoggingEnabled?: boolean;
  logRetentionDays?: number;
  granularConsentEnabled?: boolean;
  requireIdentityVerification?: boolean;
  gdprResponseDays?: number;
  autoNotifyBreaches?: boolean;
  alertSeverityThreshold?: AuditSeverity;
}

/**
 * DTO para obtener resumen de auditoría
 */
export interface GetAuditSummaryDto {
  period: 'day' | 'week' | 'month' | 'quarter' | 'year';
  userId?: string;
  resourceType?: string;
}

/**
 * DTO para consultar eventos de seguridad
 */
export interface QuerySecurityEventsDto {
  page?: number;
  limit?: number;
  eventType?: string;
  severity?: AuditSeverity;
  userId?: string;
  resolved?: boolean;
  requiresAction?: boolean;
  fromDate?: string;
  toDate?: string;
}

// ============================================================================
// RESPONSES
// ============================================================================

/**
 * Respuesta paginada de logs
 */
export interface IAuditLogsResponse {
  data: IAuditLog[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Respuesta paginada de solicitudes GDPR
 */
export interface IGDPRRequestsResponse {
  data: IGDPRRequest[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Respuesta paginada de eventos de seguridad
 */
export interface ISecurityEventsResponse {
  data: ISecurityEvent[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Respuesta de verificación de consentimiento
 */
export interface IConsentCheckResponse {
  userId: string;
  consentType: ConsentType;
  hasConsent: boolean;
}

/**
 * Respuesta de ejecución de política de retención
 */
export interface IRetentionExecutionResponse {
  policyId: string;
  dryRun: boolean;
  affectedRecords: number;
  actionTaken: string;
  executedAt: string;
}

/**
 * Respuesta de reporte de compliance
 */
export interface IComplianceReportResponse {
  id: string;
  reportType: string;
  status: 'pending' | 'generating' | 'completed' | 'failed';
  fileUrl?: string;
  createdAt: string;
  completedAt?: string;
}
