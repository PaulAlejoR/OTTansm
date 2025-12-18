export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: NotificationData;
  isRead: boolean;
  actionUrl?: string;
  priority: NotificationPriority;
  createdAt: string;
  readAt?: string;
  expiresAt?: string;
}

export enum NotificationType {
  NEW_VIDEO = 'new_video',
  LIVE_STREAM = 'live_stream',
  STREAM_STARTING = 'stream_starting',
  COMMENT = 'comment',
  REPLY = 'reply',
  LIKE = 'like',
  SUBSCRIBE = 'subscribe',
  MENTION = 'mention',
  SYSTEM = 'system',
  ACHIEVEMENT = 'achievement',
  WARNING = 'warning',
  UPDATE = 'update',
}

export enum NotificationPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent',
}

export interface NotificationData {
  videoId?: string;
  streamId?: string;
  channelId?: string;
  commentId?: string;
  userId?: string;
  thumbnailUrl?: string;
  customData?: Record<string, unknown>;
}

export interface NotificationSettings {
  userId: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
  inAppNotifications: boolean;
  notificationTypes: {
    newVideos: boolean;
    liveStreams: boolean;
    comments: boolean;
    replies: boolean;
    likes: boolean;
    subscribes: boolean;
    mentions: boolean;
    systemUpdates: boolean;
  };
  quietHours: {
    enabled: boolean;
    startTime: string;
    endTime: string;
  };
}

export interface CreateNotificationDTO {
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: NotificationData;
  actionUrl?: string;
  priority?: NotificationPriority;
  expiresAt?: string;
}

export interface NotificationFilter {
  types?: NotificationType[];
  isRead?: boolean;
  priority?: NotificationPriority;
  fromDate?: string;
  toDate?: string;
  limit?: number;
  offset?: number;
}

export interface NotificationStats {
  total: number;
  unread: number;
  byType: Record<NotificationType, number>;
  byPriority: Record<NotificationPriority, number>;
}
