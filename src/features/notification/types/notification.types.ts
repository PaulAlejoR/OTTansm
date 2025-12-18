// Notification feature types

import type { User } from '@/types/entities/user.types';
import type { PaginatedData } from '@/types/api/pagination.types';

// Notification
export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: NotificationData;
  link?: string;
  image?: string;
  icon?: string;
  isRead: boolean;
  isPinned: boolean;
  priority: NotificationPriority;
  category: NotificationCategory;
  expiresAt?: Date;
  createdAt: Date;
  readAt?: Date;
}

export enum NotificationType {
  // User interactions
  NEW_FOLLOWER = 'new_follower',
  NEW_SUBSCRIBER = 'new_subscriber',
  NEW_MENTION = 'new_mention',
  NEW_MESSAGE = 'new_message',

  // Content
  NEW_VIDEO = 'new_video',
  NEW_STREAM = 'new_stream',
  STREAM_STARTING = 'stream_starting',
  VIDEO_PUBLISHED = 'video_published',
  VIDEO_PROCESSED = 'video_processed',
  VIDEO_PROCESSING_FAILED = 'video_processing_failed',

  // Engagement
  NEW_COMMENT = 'new_comment',
  COMMENT_REPLY = 'comment_reply',
  NEW_LIKE = 'new_like',
  NEW_SHARE = 'new_share',

  // Channel
  CHANNEL_UPDATE = 'channel_update',
  CHANNEL_MILESTONE = 'channel_milestone',
  COLLABORATION_INVITE = 'collaboration_invite',

  // System
  ACCOUNT_UPDATE = 'account_update',
  SECURITY_ALERT = 'security_alert',
  SUBSCRIPTION_UPDATE = 'subscription_update',
  PAYMENT_SUCCESS = 'payment_success',
  PAYMENT_FAILED = 'payment_failed',

  // Moderation
  CONTENT_APPROVED = 'content_approved',
  CONTENT_REJECTED = 'content_rejected',
  CONTENT_FLAGGED = 'content_flagged',
  REPORT_UPDATE = 'report_update',

  // Other
  ANNOUNCEMENT = 'announcement',
  REMINDER = 'reminder',
  CUSTOM = 'custom',
}

export enum NotificationPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent',
}

export enum NotificationCategory {
  SOCIAL = 'social',
  CONTENT = 'content',
  ENGAGEMENT = 'engagement',
  CHANNEL = 'channel',
  SYSTEM = 'system',
  MODERATION = 'moderation',
  FINANCIAL = 'financial',
  OTHER = 'other',
}

// Notification data (payload específico por tipo)
export type NotificationData =
  | FollowerNotificationData
  | CommentNotificationData
  | VideoNotificationData
  | StreamNotificationData
  | MilestoneNotificationData
  | PaymentNotificationData
  | ModerationNotificationData
  | GenericNotificationData;

export interface FollowerNotificationData {
  followerId: string;
  followerName: string;
  followerAvatar: string;
  channelId?: string;
}

export interface CommentNotificationData {
  commentId: string;
  commentContent: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  targetId: string;
  targetType: 'video' | 'stream' | 'post';
  targetTitle: string;
}

export interface VideoNotificationData {
  videoId: string;
  videoTitle: string;
  videoThumbnail: string;
  channelId: string;
  channelName: string;
  channelAvatar: string;
}

export interface StreamNotificationData {
  streamId: string;
  streamTitle: string;
  streamThumbnail: string;
  channelId: string;
  channelName: string;
  scheduledFor?: Date;
  isLive?: boolean;
}

export interface MilestoneNotificationData {
  type: 'subscribers' | 'views' | 'watch_time' | 'revenue';
  value: number;
  milestone: number;
}

export interface PaymentNotificationData {
  transactionId: string;
  amount: number;
  currency: string;
  description: string;
  status: 'success' | 'failed' | 'pending';
}

export interface ModerationNotificationData {
  contentId: string;
  contentType: 'video' | 'stream' | 'comment' | 'post';
  contentTitle: string;
  action: 'approved' | 'rejected' | 'flagged' | 'removed';
  reason?: string;
}

export interface GenericNotificationData {
  [key: string]: unknown;
}

// Notification preferences
export interface NotificationPreferences {
  email: NotificationChannelPreferences;
  push: NotificationChannelPreferences;
  inApp: NotificationChannelPreferences;
}

export interface NotificationChannelPreferences {
  enabled: boolean;
  types: NotificationTypePreference[];
}

export interface NotificationTypePreference {
  type: NotificationType;
  enabled: boolean;
  frequency?: 'instant' | 'hourly' | 'daily' | 'weekly';
  quietHours?: QuietHours;
}

export interface QuietHours {
  enabled: boolean;
  startTime: string; // HH:mm format
  endTime: string; // HH:mm format
  timezone: string;
}

export interface UpdateNotificationPreferencesRequest {
  preferences: Partial<NotificationPreferences>;
}

// Notification actions
export interface MarkAsReadRequest {
  notificationIds: string[];
}

export interface MarkAllAsReadRequest {
  before?: Date;
  category?: NotificationCategory;
}

export interface DeleteNotificationRequest {
  notificationIds: string[];
}

export interface SnoozeNotificationRequest {
  notificationId: string;
  until: Date;
}

// Notification filters
export interface NotificationFilter {
  types?: NotificationType[];
  categories?: NotificationCategory[];
  priorities?: NotificationPriority[];
  isRead?: boolean;
  isPinned?: boolean;
  createdFrom?: Date;
  createdTo?: Date;
  search?: string;
}

// Notification stats
export interface NotificationStats {
  total: number;
  unread: number;
  byCategory: CategoryStats[];
  byPriority: PriorityStats[];
  recentActivity: number;
}

export interface CategoryStats {
  category: NotificationCategory;
  count: number;
  unread: number;
}

export interface PriorityStats {
  priority: NotificationPriority;
  count: number;
  unread: number;
}

// Push notification
export interface PushSubscription {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
  userId: string;
  deviceName?: string;
  createdAt: Date;
}

export interface RegisterPushRequest {
  subscription: PushSubscriptionJSON;
  deviceName?: string;
}

export interface PushSubscriptionJSON {
  endpoint: string;
  expirationTime?: number | null;
  keys: {
    p256dh: string;
    auth: string;
  };
}

// Real-time notifications
export interface NotificationEvent {
  type: 'new' | 'update' | 'delete';
  notification: Notification;
}

export interface NotificationConnection {
  connect: () => void;
  disconnect: () => void;
  subscribe: (callback: (event: NotificationEvent) => void) => void;
  unsubscribe: () => void;
  isConnected: boolean;
}

// Notification templates
export interface NotificationTemplate {
  type: NotificationType;
  title: string;
  message: string;
  icon?: string;
  variables: string[];
}

export interface CreateNotificationRequest {
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: NotificationData;
  link?: string;
  image?: string;
  icon?: string;
  priority?: NotificationPriority;
  expiresAt?: Date;
}

// Notification batching
export interface NotificationBatch {
  id: string;
  type: NotificationType;
  count: number;
  notifications: Notification[];
  summary: string;
  createdAt: Date;
}

export interface NotificationDigest {
  period: 'hourly' | 'daily' | 'weekly';
  batches: NotificationBatch[];
  totalCount: number;
  unreadCount: number;
  generatedAt: Date;
}

// API responses
export type NotificationsResponse = PaginatedData<Notification>;
export type NotificationBatchesResponse = PaginatedData<NotificationBatch>;
