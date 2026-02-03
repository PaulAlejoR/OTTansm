// Social & Sharing Types

// =============================================================================
// ENUMS ADICIONALES (SOCIAL API)
// =============================================================================

/**
 * Estado de seguimiento
 */
export enum FollowStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
}

/**
 * Tipo de objetivo (target)
 */
export enum TargetType {
  VIDEO = 'video',
  CHANNEL = 'channel',
  PLAYLIST = 'playlist',
  COMMENT = 'comment',
  USER = 'user',
  POST = 'post',
}

/**
 * Tipo de reacción
 */
export enum ReactionType {
  LIKE = 'like',
  DISLIKE = 'dislike',
  LOVE = 'love',
  HAHA = 'haha',
  WOW = 'wow',
  SAD = 'sad',
  ANGRY = 'angry',
}

/**
 * Tipo de actividad extendido
 */
export enum ActivityType {
  // Basic activity types used by social.service.ts
  FOLLOW = 'follow',
  UNFOLLOW = 'unfollow',
  LIKE = 'like',
  COMMENT = 'comment',
  SHARE = 'share',
  WATCH = 'watch',
  UPLOAD = 'upload',
  SUBSCRIBE = 'subscribe',
  REACTION = 'reaction',
  MENTION = 'mention',
  REPLY = 'reply',
  PLAYLIST_ADD = 'playlist_add',
  FAVORITE = 'favorite',
  RATE = 'rate',
  // Extended activity types
  VIDEO_UPLOAD = 'video_upload',
  VIDEO_LIKE = 'video_like',
  VIDEO_COMMENT = 'video_comment',
  VIDEO_SHARE = 'video_share',
  USER_FOLLOW = 'user_follow',
  USER_UNFOLLOW = 'user_unfollow',
  USER_MENTION = 'user_mention',
  CHANNEL_SUBSCRIBE = 'channel_subscribe',
  CHANNEL_UNSUBSCRIBE = 'channel_unsubscribe',
  PLAYLIST_CREATE = 'playlist_create',
  PLAYLIST_ADD_VIDEO = 'playlist_add_video',
  BADGE_EARNED = 'badge_earned',
  MILESTONE_REACHED = 'milestone_reached',
}

/**
 * Plataforma de compartir
 */
export enum SharePlatform {
  FACEBOOK = 'facebook',
  TWITTER = 'twitter',
  WHATSAPP = 'whatsapp',
  TELEGRAM = 'telegram',
  REDDIT = 'reddit',
  LINKEDIN = 'linkedin',
  EMAIL = 'email',
  COPY_LINK = 'copy_link',
  NATIVE = 'native',
  PINTEREST = 'pinterest',
}

// =============================================================================
// INTERFACES - SOCIAL API ENTITIES
// =============================================================================

/**
 * Resumen de usuario
 */
export interface IUserSummary {
  id: string;
  username: string;
  displayName?: string;
  avatarUrl?: string;
  isVerified?: boolean;
  isPrivate?: boolean;
}

/**
 * Entidad de seguimiento completa
 */
export interface IFollow {
  id: string;
  followerId: string;
  followingId: string;
  notificationsEnabled: boolean;
  status: FollowStatus;
  expiresAt?: string;
  createdAt: string;
  updatedAt: string;
  follower?: IUserSummary;
  following?: IUserSummary;
}

/**
 * Entidad de bloqueo
 */
export interface IBlock {
  id: string;
  blockerId: string;
  blockedId: string;
  reason?: string;
  expiresAt?: string;
  createdAt: string;
  blocker?: IUserSummary;
  blocked?: IUserSummary;
}

/**
 * Metadata de compartir
 */
export interface IShareMetadata {
  recipientUserIds?: string[];
  startTime?: number;
  embedCode?: string;
  shortUrl?: string;
  campaign?: string;
  referrer?: string;
}

/**
 * Entidad de compartir
 */
export interface IShare {
  id: string;
  userId: string;
  targetType: TargetType;
  targetId: string;
  platform: SharePlatform;
  message?: string;
  shareUrl: string;
  clickCount: number;
  metadata: IShareMetadata;
  createdAt: string;
  user?: IUserSummary;
  target?: unknown;
}

/**
 * Entidad de reacción
 */
export interface IReaction {
  id: string;
  userId: string;
  targetType: TargetType;
  targetId: string;
  reactionType: ReactionType;
  createdAt: string;
  updatedAt: string;
  user?: IUserSummary;
}

/**
 * Metadata de actividad
 */
export interface IActivityMetadata {
  videoTitle?: string;
  channelName?: string;
  playlistName?: string;
  commentPreview?: string;
  badgeName?: string;
  milestoneValue?: number;
  [key: string]: unknown;
}

/**
 * Entidad de actividad
 */
export interface IActivity {
  id: string;
  userId: string;
  targetUserId?: string;
  type: ActivityType;
  targetType?: TargetType;
  targetId?: string;
  content?: string;
  description?: string; // Alias for content
  metadata: IActivityMetadata;
  isPublic: boolean;
  expiresAt?: string;
  createdAt: string;
  user?: IUserSummary;
  targetUser?: IUserSummary;
  target?: unknown;
}

/**
 * Entidad de mención
 */
export interface IMention {
  id: string;
  mentionedUserId: string;
  mentionedByUserId: string;
  context: string;
  sourceType: TargetType;
  sourceId: string;
  content?: string;
  isRead: boolean;
  readAt?: string;
  createdAt: string;
  mentionedUser?: IUserSummary;
  mentionedByUser?: IUserSummary;
}

/**
 * Conteo de reacciones
 */
export interface IReactionCounts {
  likes: number;
  dislikes: number;
  love: number;
  haha: number;
  wow: number;
  sad: number;
  angry: number;
  total: number;
}

/**
 * Estadísticas sociales completas
 */
export interface ISocialStats {
  userId: string;
  followersCount: number;
  followingCount: number;
  mutualFollowsCount: number;
  totalLikes: number;
  totalShares: number;
  totalComments: number;
  totalVideos: number;
  totalViews: number;
  engagementRate: number;
  lastActivityAt?: string;
  // Additional properties for compatibility
  totalWatchTime?: number;
  favoritesCount?: number;
}

/**
 * Estadísticas de seguimiento
 */
export interface IFollowStats {
  followersCount: number;
  followingCount: number;
  mutualCount: number;
  pendingRequestsCount: number;
}

/**
 * Estadísticas de compartir
 */
export interface IShareStats {
  totalShares: number;
  byPlatform: Record<SharePlatform, number>;
  totalClicks: number;
  conversionRate: number;
}

// =============================================================================
// DTOs - SOCIAL API
// =============================================================================

export interface FollowQueryDto {
  page?: number;
  limit?: number;
  search?: string;
  status?: FollowStatus;
}

export interface FeedQueryDto {
  page?: number;
  limit?: number;
  types?: ActivityType[];
  includeFollowing?: boolean;
}

export interface ShareContentDto {
  targetType: TargetType;
  targetId: string;
  platform: SharePlatform;
  message?: string;
  metadata?: IShareMetadata;
}

export interface AddReactionDto {
  targetType: TargetType;
  targetId: string;
  reactionType: ReactionType;
}

export interface MentionQueryDto {
  page?: number;
  limit?: number;
  isRead?: boolean;
}

export interface BlockUserDto {
  reason?: string;
}

// =============================================================================
// RESPONSES - SOCIAL API
// =============================================================================

export interface PaginatedSocialResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export type FollowersResponse = PaginatedSocialResponse<IFollow>;
export type BlocksResponse = PaginatedSocialResponse<IBlock>;
export type SharesResponse = PaginatedSocialResponse<IShare>;
export type ReactionsResponse = PaginatedSocialResponse<IReaction>;
export type ActivityFeedResponse = PaginatedSocialResponse<IActivity>;
export type MentionsResponse = PaginatedSocialResponse<IMention>;

// =============================================================================
// CONSTANTES - SOCIAL
// =============================================================================

export const REACTION_ICONS: Record<ReactionType, string> = {
  [ReactionType.LIKE]: '👍',
  [ReactionType.DISLIKE]: '👎',
  [ReactionType.LOVE]: '❤️',
  [ReactionType.HAHA]: '😂',
  [ReactionType.WOW]: '😮',
  [ReactionType.SAD]: '😢',
  [ReactionType.ANGRY]: '😠',
};

export const REACTION_NAMES: Record<ReactionType, string> = {
  [ReactionType.LIKE]: 'Me gusta',
  [ReactionType.DISLIKE]: 'No me gusta',
  [ReactionType.LOVE]: 'Me encanta',
  [ReactionType.HAHA]: 'Me divierte',
  [ReactionType.WOW]: 'Me asombra',
  [ReactionType.SAD]: 'Me entristece',
  [ReactionType.ANGRY]: 'Me enoja',
};

export const REACTION_COLORS: Record<ReactionType, string> = {
  [ReactionType.LIKE]: 'text-blue-400',
  [ReactionType.DISLIKE]: 'text-gray-400',
  [ReactionType.LOVE]: 'text-red-400',
  [ReactionType.HAHA]: 'text-yellow-400',
  [ReactionType.WOW]: 'text-purple-400',
  [ReactionType.SAD]: 'text-blue-300',
  [ReactionType.ANGRY]: 'text-orange-400',
};

export const PLATFORM_ICONS: Record<SharePlatform, string> = {
  [SharePlatform.FACEBOOK]: '📘',
  [SharePlatform.TWITTER]: '𝕏',
  [SharePlatform.WHATSAPP]: '💬',
  [SharePlatform.TELEGRAM]: '✈️',
  [SharePlatform.REDDIT]: '🔴',
  [SharePlatform.LINKEDIN]: '💼',
  [SharePlatform.EMAIL]: '📧',
  [SharePlatform.COPY_LINK]: '📋',
  [SharePlatform.NATIVE]: '📤',
  [SharePlatform.PINTEREST]: '📌',
};

export const PLATFORM_NAMES: Record<SharePlatform, string> = {
  [SharePlatform.FACEBOOK]: 'Facebook',
  [SharePlatform.TWITTER]: 'Twitter/X',
  [SharePlatform.WHATSAPP]: 'WhatsApp',
  [SharePlatform.TELEGRAM]: 'Telegram',
  [SharePlatform.REDDIT]: 'Reddit',
  [SharePlatform.LINKEDIN]: 'LinkedIn',
  [SharePlatform.EMAIL]: 'Email',
  [SharePlatform.COPY_LINK]: 'Copiar enlace',
  [SharePlatform.NATIVE]: 'Compartir',
  [SharePlatform.PINTEREST]: 'Pinterest',
};

export const ACTIVITY_ICONS: Record<ActivityType, string> = {
  [ActivityType.FOLLOW]: '👤',
  [ActivityType.UNFOLLOW]: '👋',
  [ActivityType.LIKE]: '👍',
  [ActivityType.COMMENT]: '💬',
  [ActivityType.SHARE]: '🔗',
  [ActivityType.WATCH]: '👁️',
  [ActivityType.UPLOAD]: '📹',
  [ActivityType.SUBSCRIBE]: '🔔',
  [ActivityType.REACTION]: '😄',
  [ActivityType.MENTION]: '@',
  [ActivityType.REPLY]: '↩️',
  [ActivityType.PLAYLIST_ADD]: '➕',
  [ActivityType.FAVORITE]: '❤️',
  [ActivityType.RATE]: '⭐',
  [ActivityType.VIDEO_UPLOAD]: '📹',
  [ActivityType.VIDEO_LIKE]: '👍',
  [ActivityType.VIDEO_COMMENT]: '💬',
  [ActivityType.VIDEO_SHARE]: '🔗',
  [ActivityType.USER_FOLLOW]: '👤',
  [ActivityType.USER_UNFOLLOW]: '👋',
  [ActivityType.USER_MENTION]: '@',
  [ActivityType.CHANNEL_SUBSCRIBE]: '🔔',
  [ActivityType.CHANNEL_UNSUBSCRIBE]: '🔕',
  [ActivityType.PLAYLIST_CREATE]: '📁',
  [ActivityType.PLAYLIST_ADD_VIDEO]: '➕',
  [ActivityType.BADGE_EARNED]: '🏆',
  [ActivityType.MILESTONE_REACHED]: '🎯',
};

export const ACTIVITY_NAMES: Record<ActivityType, string> = {
  [ActivityType.FOLLOW]: 'Siguió a',
  [ActivityType.UNFOLLOW]: 'Dejó de seguir a',
  [ActivityType.LIKE]: 'Le gustó',
  [ActivityType.COMMENT]: 'Comentó',
  [ActivityType.SHARE]: 'Compartió',
  [ActivityType.WATCH]: 'Vio',
  [ActivityType.UPLOAD]: 'Subió',
  [ActivityType.SUBSCRIBE]: 'Se suscribió',
  [ActivityType.REACTION]: 'Reaccionó',
  [ActivityType.MENTION]: 'Mencionó a',
  [ActivityType.REPLY]: 'Respondió',
  [ActivityType.PLAYLIST_ADD]: 'Añadió a playlist',
  [ActivityType.FAVORITE]: 'Añadió a favoritos',
  [ActivityType.RATE]: 'Calificó',
  [ActivityType.VIDEO_UPLOAD]: 'Subió un video',
  [ActivityType.VIDEO_LIKE]: 'Le gustó un video',
  [ActivityType.VIDEO_COMMENT]: 'Comentó',
  [ActivityType.VIDEO_SHARE]: 'Compartió',
  [ActivityType.USER_FOLLOW]: 'Siguió a',
  [ActivityType.USER_UNFOLLOW]: 'Dejó de seguir a',
  [ActivityType.USER_MENTION]: 'Mencionó a',
  [ActivityType.CHANNEL_SUBSCRIBE]: 'Se suscribió a',
  [ActivityType.CHANNEL_UNSUBSCRIBE]: 'Se desuscribió de',
  [ActivityType.PLAYLIST_CREATE]: 'Creó playlist',
  [ActivityType.PLAYLIST_ADD_VIDEO]: 'Añadió a playlist',
  [ActivityType.BADGE_EARNED]: 'Ganó insignia',
  [ActivityType.MILESTONE_REACHED]: 'Alcanzó hito',
};

export const TARGET_TYPE_ICONS: Record<TargetType, string> = {
  [TargetType.VIDEO]: '🎬',
  [TargetType.CHANNEL]: '📺',
  [TargetType.PLAYLIST]: '📁',
  [TargetType.COMMENT]: '💬',
  [TargetType.USER]: '👤',
  [TargetType.POST]: '📝',
};

export const FOLLOW_STATUS_NAMES: Record<FollowStatus, string> = {
  [FollowStatus.PENDING]: 'Pendiente',
  [FollowStatus.ACCEPTED]: 'Aceptado',
  [FollowStatus.REJECTED]: 'Rechazado',
};

// =============================================================================
// ORIGINAL TYPES
// =============================================================================

export interface SocialPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  contentType: PostContentType;
  media?: PostMedia[];
  sharedContent?: SharedContent;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  isLiked: boolean;
  isSaved: boolean;
  tags: string[];
  mentions: string[];
  visibility: PostVisibility;
  createdAt: string;
  updatedAt: string;
}

export enum PostContentType {
  TEXT = 'text',
  VIDEO = 'video',
  IMAGE = 'image',
  POLL = 'poll',
  ARTICLE = 'article',
  SHARED = 'shared',
}

export interface PostMedia {
  id: string;
  type: 'image' | 'video' | 'gif';
  url: string;
  thumbnailUrl?: string;
  width?: number;
  height?: number;
  duration?: number;
}

export interface SharedContent {
  type: 'video' | 'stream' | 'playlist' | 'channel' | 'post';
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  url: string;
  metadata?: Record<string, unknown>;
}

export enum PostVisibility {
  PUBLIC = 'public',
  FOLLOWERS = 'followers',
  PRIVATE = 'private',
}

export interface CreatePostDTO {
  content: string;
  contentType: PostContentType;
  media?: File[];
  sharedContentId?: string;
  sharedContentType?: string;
  tags?: string[];
  mentions?: string[];
  visibility?: PostVisibility;
}

export interface SocialComment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  likes: number;
  isLiked: boolean;
  parentId?: string;
  replies?: SocialComment[];
  replyCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Follow {
  id: string;
  followerId: string;
  followingId: string;
  followingName: string;
  followingAvatar: string;
  notificationsEnabled: boolean;
  followedAt: string;
}

export interface Follower {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  isFollowingBack: boolean;
  followedAt: string;
}

export interface ShareOptions {
  platform: SharePlatform;
  url: string;
  title: string;
  description?: string;
  image?: string;
  hashtags?: string[];
}

export interface ShareResult {
  platform: SharePlatform;
  success: boolean;
  error?: string;
}

export interface SocialStats {
  followers: number;
  following: number;
  posts: number;
  likes: number;
  shares: number;
  comments: number;
  views: number;
  engagementRate: number;
}

export interface Activity {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  type: SocialActivityType;
  action: string;
  target?: ActivityTarget;
  timestamp: string;
}

export enum SocialActivityType {
  POST = 'post',
  COMMENT = 'comment',
  LIKE = 'like',
  SHARE = 'share',
  FOLLOW = 'follow',
  SUBSCRIBE = 'subscribe',
  UPLOAD = 'upload',
  STREAM = 'stream',
}

export interface ActivityTarget {
  type: string;
  id: string;
  title: string;
  thumbnailUrl?: string;
  url: string;
}

export interface Mention {
  id: string;
  userId: string;
  userName: string;
  postId?: string;
  commentId?: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface SocialFeed {
  id: string;
  type: FeedType;
  posts: SocialPost[];
  cursor?: string;
  hasMore: boolean;
}

export enum FeedType {
  HOME = 'home',
  FOLLOWING = 'following',
  TRENDING = 'trending',
  EXPLORE = 'explore',
  USER = 'user',
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  totalVotes: number;
  endsAt?: string;
  allowMultiple: boolean;
  userVote?: string[];
  isExpired: boolean;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
  percentage: number;
}

export interface SocialSettings {
  allowFollows: boolean;
  allowMentions: boolean;
  allowTags: boolean;
  showActivity: boolean;
  showFollowers: boolean;
  showFollowing: boolean;
  commentPermission: CommentPermission;
  messagePermission: MessagePermission;
}

export enum CommentPermission {
  EVERYONE = 'everyone',
  FOLLOWERS = 'followers',
  NONE = 'none',
}

export enum MessagePermission {
  EVERYONE = 'everyone',
  FOLLOWERS = 'followers',
  NONE = 'none',
}

export interface DirectMessage {
  id: string;
  conversationId: string;
  senderId: string;
  receiverId: string;
  content: string;
  media?: PostMedia[];
  isRead: boolean;
  readAt?: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  participants: ConversationParticipant[];
  lastMessage?: DirectMessage;
  unreadCount: number;
  updatedAt: string;
}

export interface ConversationParticipant {
  userId: string;
  userName: string;
  userAvatar: string;
  isOnline: boolean;
  lastSeen?: string;
}
