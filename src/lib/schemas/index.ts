/**
 * Complete Data Schemas for Backend Implementation
 *
 * Este archivo define TODAS las estructuras de datos, validaciones y DTOs
 * que necesita el backend para implementar una API completamente funcional.
 */

// ============================================================================
// AUTH SCHEMAS
// ============================================================================

export interface LoginDto {
  email: string; // Debe ser email válido
  password: string; // Mínimo 8 caracteres
  rememberMe?: boolean;
}

export interface RegisterDto {
  email: string; // Debe ser email válido
  username: string; // 3-30 caracteres, solo letras, números y guiones bajos
  password: string; // Mínimo 8 caracteres, debe incluir mayúscula, minúscula, número y carácter especial
  confirmPassword: string; // Debe coincidir con password
  firstName: string; // Requerido
  lastName: string; // Requerido
  acceptTerms: true; // Debe ser true
}

export interface ForgotPasswordDto {
  email: string;
}

export interface ResetPasswordDto {
  token: string;
  password: string;
  confirmPassword: string;
}

export interface ChangePasswordDto {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface TwoFactorVerifyDto {
  code: string; // 6 dígitos
  trustDevice?: boolean;
}

export interface OAuthLoginDto {
  provider: 'google' | 'facebook' | 'twitter' | 'github' | 'apple';
  code: string;
  redirectUri: string;
  state?: string;
}

export interface VerifyEmailDto {
  token: string;
}

export interface ResendVerificationDto {
  email: string;
}

// ============================================================================
// VIDEO SCHEMAS
// ============================================================================

export interface VideoUploadDto {
  title: string; // 1-100 caracteres
  description: string; // 10-5000 caracteres
  categoryId: string;
  tags: string[]; // Mínimo 1, máximo 20
  privacy: 'public' | 'unlisted' | 'private' | 'subscribers';
  monetization?: {
    enabled: boolean;
    adsEnabled?: boolean;
    membershipRequired?: boolean;
  };
  language?: string; // Código ISO 2-5 caracteres
  allowComments?: boolean;
  allowRatings?: boolean;
  ageRestricted?: boolean;
  notifySubscribers?: boolean;
}

export interface VideoUpdateDto {
  videoId: string;
  title?: string; // 1-100 caracteres
  description?: string; // 10-5000 caracteres
  categoryId?: string;
  tags?: string[]; // Máximo 20
  privacy?: 'public' | 'unlisted' | 'private' | 'subscribers';
  allowComments?: boolean;
  allowRatings?: boolean;
  ageRestricted?: boolean;
}

export interface VideoDeleteDto {
  videoId: string;
  permanentDelete?: boolean;
}

export interface VideoMetadataDto {
  duration: number; // Debe ser positivo
  resolution: {
    width: number; // Entero positivo
    height: number; // Entero positivo
  };
  fps: number; // Debe ser positivo
  codec: string;
  bitrate: number; // Debe ser positivo
  size: number; // Debe ser positivo en bytes
  format: string;
}

export interface VideoCommentDto {
  videoId: string;
  content: string; // 1-10000 caracteres
  parentCommentId?: string;
}

export interface VideoRatingDto {
  videoId: string;
  rating: 'like' | 'dislike';
}

export interface VideoReportDto {
  videoId: string;
  reason:
    | 'spam'
    | 'misleading'
    | 'hateful'
    | 'harassment'
    | 'violent'
    | 'sexual'
    | 'child_abuse'
    | 'terrorism'
    | 'copyright'
    | 'privacy'
    | 'other';
  description?: string; // 10-1000 caracteres si se proporciona
  timestamp?: number; // Momento específico del video
}

export interface VideoFilterDto {
  channelId?: string;
  categoryId?: string;
  tags?: string[];
  privacy?: ('public' | 'unlisted' | 'private' | 'subscribers')[];
  minViews?: number; // ≥ 0
  maxViews?: number; // ≥ 0
  minDuration?: number; // ≥ 0 en segundos
  maxDuration?: number; // ≥ 0 en segundos
  uploadedFrom?: Date;
  uploadedTo?: Date;
  quality?: ('144p' | '240p' | '360p' | '480p' | '720p' | '1080p' | '1440p' | '2160p')[];
  hasSubtitles?: boolean;
  search?: string;
  sortBy?:
    | 'newest'
    | 'oldest'
    | 'most_viewed'
    | 'most_liked'
    | 'trending'
    | 'duration_asc'
    | 'duration_desc'
    | 'alphabetical';
}

export interface BatchVideoOperationDto {
  videoIds: string[]; // Mínimo 1
  operation: 'publish' | 'unpublish' | 'delete' | 'add_to_playlist' | 'update_privacy';
  params?: Record<string, unknown>;
}

// ============================================================================
// USER SCHEMAS
// ============================================================================

export interface UserProfileUpdateDto {
  firstName?: string; // 1-50 caracteres
  lastName?: string; // 1-50 caracteres
  username?: string; // 3-30 caracteres, solo letras, números y guiones bajos
  bio?: string; // Máximo 500 caracteres
  location?: string; // Máximo 100 caracteres
  website?: string; // Debe ser URL válida
  socialLinks?: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
    tiktok?: string;
  };
}

export interface PrivacySettingsDto {
  showEmail?: boolean;
  showSubscribers?: boolean;
  showSubscriptions?: boolean;
  showWatchHistory?: boolean;
  showLikedVideos?: boolean;
  showPlaylists?: boolean;
  allowComments?: boolean;
  allowMessages?: boolean;
  whoCanComment?: 'everyone' | 'subscribers' | 'none';
  whoCanMessage?: 'everyone' | 'subscribers' | 'none';
}

export interface NotificationPreferencesDto {
  email: {
    enabled: boolean;
    subscriptions: boolean;
    comments: boolean;
    likes: boolean;
    mentions: boolean;
    uploads: boolean;
    marketing: boolean;
  };
  push: {
    enabled: boolean;
    subscriptions: boolean;
    comments: boolean;
    likes: boolean;
    mentions: boolean;
    liveStreams: boolean;
  };
  inApp: {
    enabled: boolean;
    subscriptions: boolean;
    comments: boolean;
    likes: boolean;
    mentions: boolean;
  };
}

export interface UserBlockDto {
  userId: string;
  reason?: string; // Máximo 500 caracteres
}

export interface UserReportDto {
  userId: string;
  reason:
    | 'spam'
    | 'harassment'
    | 'hateful'
    | 'impersonation'
    | 'inappropriate_content'
    | 'scam'
    | 'other';
  description?: string; // 10-1000 caracteres
}

export interface UserFollowDto {
  userId: string;
  notifications?: boolean;
}

export interface WatchHistoryItemDto {
  videoId: string;
  watchedAt: Date;
  progress: number; // 0-100
  completed?: boolean;
}

export interface WatchLaterDto {
  videoId: string;
}

export interface UserPreferencesDto {
  theme?: 'light' | 'dark' | 'auto';
  language?: string; // Código ISO de 2 caracteres
  autoplay?: boolean;
  quality?: 'auto' | '144p' | '240p' | '360p' | '480p' | '720p' | '1080p' | '1440p' | '2160p';
  subtitles?: {
    enabled: boolean;
    language?: string;
    fontSize: 'small' | 'medium' | 'large';
  };
  playbackSpeed?: number; // 0.25-2
  theaterMode?: boolean;
  annotations?: boolean;
  restrictedMode?: boolean;
}

// ============================================================================
// COMMENT SCHEMAS
// ============================================================================

export interface CreateCommentDto {
  videoId: string;
  content: string; // 1-10000 caracteres
  parentCommentId?: string;
}

export interface UpdateCommentDto {
  commentId: string;
  content: string; // 1-10000 caracteres
}

export interface DeleteCommentDto {
  commentId: string;
}

export interface CommentReactionDto {
  commentId: string;
  reactionType: 'like' | 'dislike' | 'love' | 'laugh' | 'wow' | 'sad' | 'angry';
}

export interface CommentReportDto {
  commentId: string;
  reason:
    | 'spam'
    | 'hateful'
    | 'harassment'
    | 'violent'
    | 'sexual'
    | 'misinformation'
    | 'child_abuse'
    | 'other';
  description?: string; // 10-1000 caracteres
}

export interface CommentModerationDto {
  commentId: string;
  action: 'approve' | 'reject' | 'hold_for_review' | 'mark_as_spam';
  reason?: string; // Máximo 500 caracteres
}

export interface PinCommentDto {
  commentId: string;
}

export interface HeartCommentDto {
  commentId: string;
}

export interface CommentFilterDto {
  videoId?: string;
  userId?: string;
  status?: ('published' | 'pending' | 'held_for_review' | 'rejected' | 'deleted')[];
  hasReplies?: boolean;
  isPinned?: boolean;
  isEdited?: boolean;
  createdFrom?: Date;
  createdTo?: Date;
  search?: string;
  sortBy?: 'newest' | 'oldest' | 'most_liked' | 'most_replied';
}

export interface BulkCommentOperationDto {
  commentIds: string[]; // Mínimo 1
  operation: 'delete' | 'approve' | 'reject' | 'mark_as_spam';
}

export interface CommentSettingsDto {
  videoId: string;
  enabled?: boolean;
  moderationMode?: 'disabled' | 'hold_potentially_inappropriate' | 'hold_all';
  sortOrder?: 'top_comments' | 'newest_first';
  allowLinks?: boolean;
  blockWords?: string[];
  requireApproval?: boolean;
}

// ============================================================================
// STREAM SCHEMAS
// ============================================================================

export interface StreamSetupDto {
  title: string; // 1-100 caracteres
  description?: string; // Máximo 5000 caracteres
  categoryId: string;
  tags: string[]; // Mínimo 1, máximo 20
  privacy?: 'public' | 'unlisted' | 'private' | 'subscribers';
  chatEnabled?: boolean;
  chatDelay?: number; // 0-60 segundos
  ageRestricted?: boolean;
  notifySubscribers?: boolean;
  recordingEnabled?: boolean;
  dvrEnabled?: boolean;
  monetization?: {
    enabled: boolean;
    superChatEnabled?: boolean;
    membershipRequired?: boolean;
  };
}

export interface UpdateStreamConfigDto {
  streamId: string;
  title?: string; // 1-100 caracteres
  description?: string; // Máximo 5000 caracteres
  categoryId?: string;
  tags?: string[]; // Máximo 20
  privacy?: 'public' | 'unlisted' | 'private' | 'subscribers';
  chatEnabled?: boolean;
  ageRestricted?: boolean;
  recordingEnabled?: boolean;
}

export interface StartStreamDto {
  streamId: string;
}

export interface StopStreamDto {
  streamId: string;
  saveRecording?: boolean;
}

export interface PauseStreamDto {
  streamId: string;
}

export interface ResumeStreamDto {
  streamId: string;
}

export interface SendChatMessageDto {
  streamId: string;
  message: string; // 1-200 caracteres
  isSuperChat?: boolean;
  amount?: number; // ≥ 0
}

export interface ChatModerationDto {
  streamId: string;
  action: 'timeout' | 'ban' | 'delete_message' | 'unban';
  userId?: string;
  messageId?: string;
  duration?: number; // En segundos, ≥ 0
  reason?: string; // Máximo 500 caracteres
}

export interface ChatSettingsDto {
  streamId: string;
  enabled?: boolean;
  slowMode?: boolean;
  slowModeDelay?: number; // 0-300 segundos
  subscribersOnly?: boolean;
  followersOnly?: boolean;
  emoteOnly?: boolean;
  linksAllowed?: boolean;
  autoModLevel?: 'disabled' | 'low' | 'medium' | 'high' | 'aggressive';
  blockedWords?: string[];
}

export interface StreamDonationDto {
  streamId: string;
  amount: number; // Mínimo 1
  currency?: string; // Código ISO de 3 caracteres
  message?: string; // Máximo 280 caracteres
  anonymous?: boolean;
}

export interface CreateStreamPollDto {
  streamId: string;
  question: string; // 5-140 caracteres
  options: string[]; // 2-5 opciones, cada una 1-60 caracteres
  duration?: number; // 15-300 segundos
  subscribersOnly?: boolean;
}

export interface StreamQualityDto {
  streamId: string;
  quality: '144p' | '240p' | '360p' | '480p' | '720p' | '1080p' | '1440p' | '2160p';
  bitrate: number; // 500-50000 kbps
  fps: '24' | '30' | '60';
  keyframeInterval?: number; // 1-4 segundos
}

export interface ScheduleStreamDto {
  title: string; // 1-100 caracteres
  description?: string; // Máximo 5000 caracteres
  categoryId: string;
  scheduledFor: Date; // Debe ser fecha futura
  duration?: number; // Duración estimada en minutos, ≥ 5
  notifySubscribers?: boolean;
  sendReminders?: boolean;
}

// ============================================================================
// PLAYLIST SCHEMAS
// ============================================================================

export interface CreatePlaylistDto {
  title: string; // 1-150 caracteres
  description?: string; // Máximo 5000 caracteres
  privacy?: 'public' | 'unlisted' | 'private';
  videoIds?: string[];
  tags?: string[]; // Máximo 30
  allowCollaborators?: boolean;
}

export interface UpdatePlaylistDto {
  playlistId: string;
  title?: string; // 1-150 caracteres
  description?: string; // Máximo 5000 caracteres
  privacy?: 'public' | 'unlisted' | 'private';
  tags?: string[]; // Máximo 30
  allowCollaborators?: boolean;
}

export interface DeletePlaylistDto {
  playlistId: string;
}

export interface AddVideoToPlaylistDto {
  playlistId: string;
  videoId: string;
  position?: number; // ≥ 0
  note?: string; // Máximo 500 caracteres
}

export interface RemoveVideoFromPlaylistDto {
  playlistId: string;
  itemId: string;
}

export interface ReorderPlaylistDto {
  playlistId: string;
  items: Array<{
    itemId: string;
    position: number; // ≥ 0
  }>; // Mínimo 1 item
}

export interface MoveVideoDto {
  playlistId: string;
  itemId: string;
  newPosition: number; // ≥ 0
}

export interface BulkAddVideosDto {
  playlistId: string;
  videoIds: string[]; // Mínimo 1
}

export interface BulkRemoveVideosDto {
  playlistId: string;
  itemIds: string[]; // Mínimo 1
}

export interface AddCollaboratorDto {
  playlistId: string;
  userId: string;
  permissions: {
    canEdit?: boolean;
    canAddVideos?: boolean;
    canRemoveVideos?: boolean;
    canInviteOthers?: boolean;
  };
}

export interface RemoveCollaboratorDto {
  playlistId: string;
  userId: string;
}

export interface UpdateCollaboratorPermissionsDto {
  playlistId: string;
  userId: string;
  permissions: {
    canEdit?: boolean;
    canAddVideos?: boolean;
    canRemoveVideos?: boolean;
    canInviteOthers?: boolean;
  };
}

export interface SavePlaylistDto {
  playlistId: string;
}

export interface LikePlaylistDto {
  playlistId: string;
}

export interface ExportPlaylistDto {
  playlistId: string;
  format: 'json' | 'csv' | 'm3u' | 'xspf';
}

export interface ImportPlaylistDto {
  format: 'json' | 'csv' | 'm3u' | 'xspf' | 'youtube';
  privacy?: 'public' | 'unlisted' | 'private';
  // El archivo se enviaría como multipart/form-data
}

export interface CreateFromTemplateDto {
  templateId: string;
  title?: string; // 1-150 caracteres
  privacy?: 'public' | 'unlisted' | 'private';
}

// ============================================================================
// CHANNEL SCHEMAS
// ============================================================================

export interface CreateChannelDto {
  name: string; // 1-100 caracteres
  handle: string; // 3-30 caracteres, solo letras, números, guiones y guiones bajos
  description?: string; // Máximo 5000 caracteres
  categoryId: string;
  country?: string; // Código ISO de 2 caracteres
}

export interface UpdateChannelDto {
  channelId: string;
  name?: string; // 1-100 caracteres
  description?: string; // Máximo 5000 caracteres
  categoryId?: string;
  trailer?: string; // videoId
  country?: string; // Código ISO de 2 caracteres
  keywords?: string[]; // Máximo 30
  links?: Array<{
    title: string; // Máximo 30 caracteres
    url: string; // Debe ser URL válida
  }>; // Máximo 10 links
}

export interface ChannelBrandingDto {
  channelId: string;
  // Los archivos (banner, logo, watermark) se enviarían como multipart/form-data
  watermarkPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  watermarkOpacity?: number; // 0-1
  brandColor?: string; // Color hexadecimal #RRGGBB
}

export interface ChannelMonetizationSettingsDto {
  channelId: string;
  enabled: boolean;
  adsEnabled?: boolean;
  adFormats?: ('pre_roll' | 'mid_roll' | 'post_roll' | 'overlay' | 'sponsored')[];
  memberships?: {
    enabled: boolean;
    tiers?: Array<{
      name: string; // Máximo 50 caracteres
      price: number; // Mínimo 0.99
      perks: string[]; // Máximo 10
    }>; // Máximo 5 tiers
  };
  superChat?: {
    enabled: boolean;
    minAmount?: number; // Mínimo 1
    maxAmount?: number; // Mínimo 1
  };
  merchShelf?: {
    enabled: boolean;
    shopUrl?: string; // Debe ser URL válida
  };
}

export interface ChannelVerificationRequestDto {
  channelId: string;
  legalName: string;
  // El documento de identificación se enviaría como multipart/form-data
}

export interface AddChannelMemberDto {
  channelId: string;
  userId: string;
  role: 'owner' | 'admin' | 'editor' | 'moderator' | 'viewer';
  permissions?: {
    manageVideos?: boolean;
    manageComments?: boolean;
    manageLiveStreams?: boolean;
    manageSettings?: boolean;
    viewAnalytics?: boolean;
  };
}

export interface RemoveChannelMemberDto {
  channelId: string;
  userId: string;
}

export interface SubscribeToChannelDto {
  channelId: string;
  notifications?: 'all' | 'personalized' | 'none';
}

export interface UnsubscribeFromChannelDto {
  channelId: string;
}

export interface ChannelNotificationSettingsDto {
  channelId: string;
  notifications: 'all' | 'personalized' | 'none';
}

export interface FeaturedChannelsDto {
  channelId: string;
  featuredChannelIds: string[]; // Máximo 20
}

export interface ChannelCollaborationRequestDto {
  channelId: string;
  targetChannelId: string;
  message: string; // 10-500 caracteres
  collaborationType: 'video' | 'series' | 'live_stream' | 'cross_promotion';
}

// ============================================================================
// PAGINATION & FILTERING
// ============================================================================

export interface PaginationParams {
  page?: number; // ≥ 1
  limit?: number; // 1-100
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

// ============================================================================
// API RESPONSES
// ============================================================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: ValidationError[];
  timestamp: string;
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  timestamp: string;
}

// ============================================================================
// VALIDATION RULES DOCUMENTATION
// ============================================================================

/**
 * REGLAS DE VALIDACIÓN COMPLETAS PARA BACKEND
 *
 * Auth:
 * - email: Validar formato email RFC 5322
 * - password: Mínimo 8 caracteres, debe incluir [a-z], [A-Z], [0-9], [@$!%*?&]
 * - username: 3-30 caracteres, regex: /^[a-zA-Z0-9_]+$/
 *
 * Videos:
 * - title: 1-100 caracteres
 * - description: 10-5000 caracteres
 * - tags: Mínimo 1, máximo 20 elementos
 * - videoId: UUID válido
 *
 * Comments:
 * - content: 1-10000 caracteres
 * - No permitir HTML/scripts
 * - Sanitizar contenido antes de guardar
 *
 * Streams:
 * - chatMessage: 1-200 caracteres
 * - chatDelay: 0-60 segundos
 * - slowModeDelay: 0-300 segundos
 * - bitrate: 500-50000 kbps
 *
 * Playlists:
 * - title: 1-150 caracteres
 * - description: Máximo 5000 caracteres
 * - tags: Máximo 30
 * - Máximo 20 featured channels
 *
 * Channels:
 * - name: 1-100 caracteres
 * - handle: 3-30 caracteres, regex: /^[a-zA-Z0-9_-]+$/
 * - links: Máximo 10
 * - keywords: Máximo 30
 *
 * General:
 * - IDs: Validar formato UUID v4
 * - URLs: Validar formato URL válido
 * - Dates: Usar ISO 8601
 * - Country codes: ISO 3166-1 alpha-2
 * - Language codes: ISO 639-1 o ISO 639-2
 * - Currency codes: ISO 4217
 */
