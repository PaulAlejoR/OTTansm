/**
 * Tipos del módulo de Comentarios
 * Basado en docs/model/COMMENT.md
 */

// =============================================================================
// Enums
// =============================================================================

/**
 * Estado del comentario
 */
export enum CommentStatus {
  PUBLISHED = 'published',
  PENDING = 'pending',
  FLAGGED = 'flagged',
  HIDDEN = 'hidden',
  DELETED = 'deleted',
}

/**
 * Razón de reporte
 */
export enum ReportReason {
  SPAM = 'spam',
  HARASSMENT = 'harassment',
  HATE_SPEECH = 'hate_speech',
  VIOLENCE = 'violence',
  ADULT_CONTENT = 'adult_content',
  MISINFORMATION = 'misinformation',
  OTHER = 'other',
}

/**
 * Estado del reporte
 */
export enum ReportStatus {
  PENDING = 'pending',
  REVIEWING = 'reviewing',
  RESOLVED = 'resolved',
  DISMISSED = 'dismissed',
}

/**
 * Ordenamiento de comentarios
 */
export enum CommentSortBy {
  NEWEST = 'newest',
  OLDEST = 'oldest',
  TOP = 'top',
  CONTROVERSIAL = 'controversial',
}

/**
 * Tipo de reacción
 */
export enum ReactionType {
  LIKE = 'like',
  DISLIKE = 'dislike',
}

// =============================================================================
// Interfaces - Modelos de Datos
// =============================================================================

/**
 * Usuario de comentario (datos mínimos)
 */
export interface ICommentUser {
  id: string;
  username: string;
  displayName?: string;
  avatarUrl?: string;
  isVerified?: boolean;
  isChannelOwner?: boolean;
}

/**
 * Reacción de comentario
 */
export interface ICommentReaction {
  id: string;
  commentId: string;
  userId: string;
  type: ReactionType;
  createdAt: string;
}

/**
 * Comentario base
 */
export interface IComment {
  id: string;
  videoId: string;
  userId: string;
  parentId: string | null;
  content: string;
  status: CommentStatus;
  isEdited: boolean;
  editedAt: string | null;
  likesCount: number;
  dislikesCount: number;
  repliesCount: number;
  isPinned: boolean;
  isHighlighted: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

/**
 * Comentario con relaciones
 */
export interface ICommentWithRelations extends IComment {
  user?: ICommentUser;
  replies?: IComment[];
  parent?: IComment | null;
  userReaction?: ReactionType | null;
}

/**
 * Comentario anidado/threaded
 */
export interface IThreadedComment extends ICommentWithRelations {
  depth: number;
  path: string[];
  children: IThreadedComment[];
}

/**
 * Reporte de comentario
 */
export interface ICommentReport {
  id: string;
  commentId: string;
  reportedBy: string;
  reason: ReportReason;
  description: string | null;
  status: ReportStatus;
  reviewedBy: string | null;
  reviewedAt: string | null;
  resolutionNotes: string | null;
  createdAt: string;
  updatedAt: string;
  // Relaciones expandidas
  comment?: IComment;
  reporter?: ICommentUser;
  reviewer?: ICommentUser;
}

/**
 * Estadísticas de comentarios
 */
export interface ICommentStats {
  totalComments: number;
  totalReplies: number;
  averageLikes: number;
  averageRepliesPerComment: number;
  topCommenters: Array<{
    userId: string;
    username: string;
    commentCount: number;
  }>;
  commentsByStatus: Record<CommentStatus, number>;
  reportsCount: number;
  pendingReports: number;
}

/**
 * Estadísticas de comentarios de un video
 */
export interface IVideoCommentStats {
  videoId: string;
  totalComments: number;
  totalReplies: number;
  totalReactions: number;
  engagementRate: number;
  sentimentScore?: number;
}

/**
 * Resultado de detección de spam
 */
export interface ISpamCheckResult {
  isSpam: boolean;
  confidence: number;
  reasons: string[];
  suggestedAction: CommentStatus;
}

/**
 * Configuración de detección de spam
 */
export interface ISpamDetectionConfig {
  enabled: boolean;
  autoHideThreshold: number;
  autoFlagThreshold: number;
  maxLinksAllowed: number;
  minAccountAge: number;
  maxRepeatedChars: number;
  bannedPatterns: string[];
}

// =============================================================================
// DTOs - Creación
// =============================================================================

/**
 * DTO para crear comentario
 */
export interface CreateCommentDto {
  videoId: string;
  content: string;
  parentId?: string;
}

/**
 * DTO para responder a comentario
 */
export interface ReplyCommentDto {
  content: string;
}

/**
 * DTO para reportar comentario
 */
export interface ReportCommentDto {
  reason: ReportReason;
  description?: string;
}

/**
 * DTO para reacción
 */
export interface CommentReactionDto {
  type: ReactionType;
}

// =============================================================================
// DTOs - Consulta
// =============================================================================

/**
 * DTO para consultar comentarios
 */
export interface CommentQueryDto {
  status?: CommentStatus;
  statuses?: CommentStatus[];
  isPinned?: boolean;
  includeReplies?: boolean;
  repliesDepth?: number;
  sortBy?: CommentSortBy;
  page?: number;
  limit?: number;
}

/**
 * DTO para consultar respuestas
 */
export interface RepliesQueryDto {
  sortBy?: CommentSortBy;
  page?: number;
  limit?: number;
}

/**
 * DTO para consultar reportes
 */
export interface ReportQueryDto {
  commentId?: string;
  reason?: ReportReason;
  status?: ReportStatus;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

// =============================================================================
// DTOs - Actualización
// =============================================================================

/**
 * DTO para actualizar comentario
 */
export interface UpdateCommentDto {
  content: string;
}

/**
 * DTO para actualizar comentario (admin)
 */
export interface AdminUpdateCommentDto {
  content?: string;
  status?: CommentStatus;
  isPinned?: boolean;
  isHighlighted?: boolean;
}

/**
 * DTO para destacar comentario
 */
export interface HighlightCommentDto {
  isHighlighted: boolean;
}

// =============================================================================
// DTOs - Moderación
// =============================================================================

/**
 * Acción de moderación
 */
export type ModerationActionType = 'approve' | 'hide' | 'flag' | 'delete';

/**
 * DTO para acción de moderación
 */
export interface ModerationActionDto {
  action: ModerationActionType;
  reason?: string;
  notifyUser?: boolean;
}

/**
 * DTO para moderación masiva
 */
export interface BulkModerationDto {
  commentIds: string[];
  action: CommentStatus;
  reason?: string;
}

/**
 * DTO para resolver reporte
 */
export interface ResolveReportDto {
  status: 'resolved' | 'dismissed';
  resolutionNotes?: string;
  actionOnComment?: CommentStatus;
}

// =============================================================================
// Responses
// =============================================================================

/**
 * Respuesta paginada de comentarios
 */
export interface PaginatedCommentsResponse {
  comments: ICommentWithRelations[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

/**
 * Respuesta paginada de reportes
 */
export interface PaginatedReportsResponse {
  reports: ICommentReport[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

/**
 * Respuesta de conteo de reportes pendientes
 */
export interface PendingReportsCountResponse {
  count: number;
}

// =============================================================================
// Configuración por Defecto
// =============================================================================

export const DEFAULT_SPAM_CONFIG: ISpamDetectionConfig = {
  enabled: true,
  autoHideThreshold: 0.9,
  autoFlagThreshold: 0.7,
  maxLinksAllowed: 2,
  minAccountAge: 1,
  maxRepeatedChars: 5,
  bannedPatterns: [
    'buy now',
    'click here',
    'free money',
    'casino',
    'earn money fast',
  ],
};

export const DEFAULT_COMMENT_QUERY: CommentQueryDto = {
  sortBy: CommentSortBy.NEWEST,
  page: 1,
  limit: 20,
  includeReplies: true,
  repliesDepth: 2,
};
