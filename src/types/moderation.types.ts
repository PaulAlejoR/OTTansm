/**
 * Tipos para el módulo de moderación
 */

// ============ ENUMS ============

export enum ReportType {
  VIDEO = 'video',
  COMMENT = 'comment',
  USER = 'user',
  STREAM = 'stream',
  CHANNEL = 'channel',
}

export enum ReportReason {
  SPAM = 'spam',
  HARASSMENT = 'harassment',
  HATE_SPEECH = 'hate_speech',
  VIOLENCE = 'violence',
  SEXUAL_CONTENT = 'sexual_content',
  COPYRIGHT = 'copyright',
  MISINFORMATION = 'misinformation',
  SCAM = 'scam',
  OTHER = 'other',
}

export enum ReportStatus {
  PENDING = 'pending',
  IN_REVIEW = 'in_review',
  RESOLVED = 'resolved',
  DISMISSED = 'dismissed',
  ESCALATED = 'escalated',
}

export enum ReportPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}

export enum ModerationAction {
  WARN = 'warn',
  MUTE = 'mute',
  HIDE = 'hide',
  DELETE = 'delete',
  BAN = 'ban',
  SUSPEND = 'suspend',
  RESTORE = 'restore',
}

export enum ContentStatus {
  VISIBLE = 'visible',
  HIDDEN = 'hidden',
  DELETED = 'deleted',
  UNDER_REVIEW = 'under_review',
}

// ============ INTERFACES ============

/**
 * Reporte de contenido/usuario
 */
export interface Report {
  id: string;
  type: ReportType;
  reason: ReportReason;
  description?: string;
  targetId: string;
  targetType: string;
  targetTitle?: string;
  targetUrl?: string;
  reporterId: string;
  reporterUsername: string;
  reporterEmail?: string;
  status: ReportStatus;
  priority: ReportPriority;
  assignedTo?: string;
  assignedToName?: string;
  resolution?: string;
  actionTaken?: ModerationAction;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
}

/**
 * Comentario pendiente de moderación
 */
export interface PendingComment {
  id: string;
  content: string;
  authorId: string;
  authorUsername: string;
  authorAvatar?: string;
  videoId: string;
  videoTitle: string;
  parentId?: string;
  status: ContentStatus;
  flagReason?: string;
  flaggedAt?: string;
  flaggedBy?: string;
  createdAt: string;
}

/**
 * Contenido bloqueado
 */
export interface BlockedContent {
  id: string;
  type: 'video' | 'comment' | 'stream' | 'channel';
  contentId: string;
  title: string;
  reason: string;
  blockedBy: string;
  blockedByName: string;
  blockedAt: string;
  expiresAt?: string;
  isAppealable: boolean;
  appealStatus?: 'pending' | 'approved' | 'rejected';
  appealReason?: string;
}

/**
 * Acción de moderación (historial)
 */
export interface ModerationLog {
  id: string;
  action: ModerationAction;
  targetType: ReportType;
  targetId: string;
  targetTitle?: string;
  reason: string;
  moderatorId: string;
  moderatorName: string;
  details?: Record<string, unknown>;
  createdAt: string;
}

/**
 * Estadísticas de moderación
 */
export interface ModerationStats {
  totalReports: number;
  pendingReports: number;
  resolvedToday: number;
  averageResolutionTime: number; // en minutos
  pendingComments: number;
  blockedContent: number;
  byPriority: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  byType: {
    video: number;
    comment: number;
    user: number;
    stream: number;
    channel: number;
  };
  byReason: Record<ReportReason, number>;
  trends: {
    date: string;
    reports: number;
    resolved: number;
  }[];
}

// ============ DTOs ============

export interface ReportQueryDto {
  page?: number;
  limit?: number;
  type?: ReportType;
  reason?: ReportReason;
  status?: ReportStatus;
  priority?: ReportPriority;
  assignedTo?: string;
  search?: string;
  sortBy?: 'createdAt' | 'priority' | 'status';
  sortOrder?: 'asc' | 'desc';
  dateFrom?: string;
  dateTo?: string;
}

export interface CommentQueryDto {
  page?: number;
  limit?: number;
  status?: ContentStatus;
  videoId?: string;
  authorId?: string;
  search?: string;
  sortBy?: 'createdAt' | 'flaggedAt';
  sortOrder?: 'asc' | 'desc';
}

export interface BlockedContentQueryDto {
  page?: number;
  limit?: number;
  type?: 'video' | 'comment' | 'stream' | 'channel';
  search?: string;
  appealStatus?: 'pending' | 'approved' | 'rejected';
}

export interface UpdateReportDto {
  status?: ReportStatus;
  priority?: ReportPriority;
  assignedTo?: string;
  resolution?: string;
  actionTaken?: ModerationAction;
}

export interface ModerateCommentDto {
  action: 'approve' | 'reject' | 'delete';
  reason?: string;
}

export interface BlockContentDto {
  type: 'video' | 'comment' | 'stream' | 'channel';
  contentId: string;
  reason: string;
  expiresAt?: string;
  isAppealable?: boolean;
}

export interface BulkModerationDto {
  ids: string[];
  action: ModerationAction;
  reason: string;
}

// ============ RESPONSES ============

// ============ ADDITIONAL ENUMS ============

export enum ContentModerationStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  FLAGGED = 'flagged',
}

export enum RuleType {
  KEYWORD = 'keyword',
  REGEX = 'regex',
  AI_DETECTION = 'ai_detection',
  USER_REPORT = 'user_report',
}

export enum ActionType {
  WARN = 'warn',
  HIDE = 'hide',
  DELETE = 'delete',
  BAN = 'ban',
  NOTIFY = 'notify',
}

// ============ ADDITIONAL INTERFACES ============

export interface ContentModeration {
  id: string;
  contentId: string;
  contentType: ReportType;
  status: ContentModerationStatus;
  flags: string[];
  moderatedBy?: string;
  moderatedAt?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ModerationRule {
  id: string;
  name: string;
  type: RuleType;
  pattern?: string;
  keywords?: string[];
  action: ActionType;
  isActive: boolean;
  priority: number;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AutoModerationConfig {
  id: string;
  enabled: boolean;
  rules: ModerationRule[];
  defaultAction: ActionType;
  notifyOnAction: boolean;
  exemptRoles?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ReportsResponse {
  data: Report[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CommentsResponse {
  data: PendingComment[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface BlockedContentResponse {
  data: BlockedContent[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
