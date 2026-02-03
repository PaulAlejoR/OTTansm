/**
 * Notification Types
 * Tipos, interfaces y DTOs para el sistema de notificaciones
 */

// ============================================================================
// ENUMERACIONES
// ============================================================================

/**
 * Tipos de notificación
 */
export enum NotificationType {
  // Video
  VIDEO_UPLOADED = 'video_uploaded',
  VIDEO_PROCESSED = 'video_processed',
  VIDEO_PUBLISHED = 'video_published',
  VIDEO_LIKED = 'video_liked',
  VIDEO_COMMENTED = 'video_commented',
  VIDEO_SHARED = 'video_shared',
  NEW_VIDEO = 'new_video',
  COMMENT_REPLY = 'comment_reply',

  // Channel
  CHANNEL_SUBSCRIBED = 'channel_subscribed',
  CHANNEL_MILESTONE = 'channel_milestone',

  // Social
  NEW_FOLLOWER = 'new_follower',
  MENTION = 'mention',
  REPLY = 'reply',

  // System
  SYSTEM_ALERT = 'system_alert',
  SYSTEM_UPDATE = 'system_update',
  SECURITY_ALERT = 'security_alert',
  ACCOUNT_UPDATE = 'account_update',
  REMINDER = 'reminder',

  // Live
  LIVE_STARTED = 'live_started',
  LIVE_SCHEDULED = 'live_scheduled',
  LIVE_REMINDER = 'live_reminder',

  // Payment
  PAYMENT_SUCCESS = 'payment_success',
  PAYMENT_FAILED = 'payment_failed',
  SUBSCRIPTION_EXPIRING = 'subscription_expiring',
  SUBSCRIPTION_RENEWED = 'subscription_renewed',

  // Moderation
  CONTENT_FLAGGED = 'content_flagged',
  CONTENT_REMOVED = 'content_removed',
  STRIKE_RECEIVED = 'strike_received',

  // Custom
  CUSTOM = 'custom',
}

/**
 * Prioridad de notificación
 */
export enum NotificationPriority {
  LOW = 'low',
  NORMAL = 'normal',
  HIGH = 'high',
  URGENT = 'urgent',
}

/**
 * Frecuencia de notificación
 */
export enum NotificationFrequency {
  IMMEDIATE = 'immediate',
  HOURLY = 'hourly',
  DAILY = 'daily',
  WEEKLY = 'weekly',
  NEVER = 'never',
}

/**
 * Canal de notificación
 */
export enum NotificationChannel {
  PUSH = 'push',
  EMAIL = 'email',
  SMS = 'sms',
  IN_APP = 'in_app',
  WEBSOCKET = 'websocket',
}

/**
 * Estado de notificación
 */
export enum NotificationStatus {
  PENDING = 'pending',
  SENT = 'sent',
  DELIVERED = 'delivered',
  READ = 'read',
  FAILED = 'failed',
}

/**
 * Plataforma de push
 */
export enum PushPlatform {
  IOS = 'ios',
  ANDROID = 'android',
  WEB = 'web',
}

// ============================================================================
// INTERFACES BASE
// ============================================================================

/**
 * Notificación
 */
export interface INotification {
  id: string;
  userId: string;
  type: NotificationType | string;
  title: string;
  message?: string | null;
  body?: string | null; // Alias for message
  relatedType?: string | null;
  relatedId?: string | null;
  actionUrl?: string | null;
  imageUrl?: string | null;
  isRead: boolean;
  readAt?: string | null;
  priority: NotificationPriority;
  metadata: Record<string, unknown>;
  createdAt: string;
}

/**
 * Configuración de notificaciones del usuario
 */
export interface INotificationSettings {
  id: string;
  userId: string;

  // Email notifications
  emailEnabled: boolean;
  emailVideoUploads: boolean;
  emailComments: boolean;
  emailLikes: boolean;
  emailSubscriptions: boolean;
  emailMarketing: boolean;

  // Push notifications
  pushEnabled: boolean;
  pushVideoUploads: boolean;
  pushComments: boolean;
  pushLikes: boolean;
  pushLiveStreams: boolean;

  // SMS notifications
  smsEnabled: boolean;
  sms2fa: boolean;
  smsSecurityAlerts: boolean;

  // In-app notifications
  inappEnabled: boolean;

  // Frequency settings
  emailFrequency: NotificationFrequency;
  pushFrequency: NotificationFrequency;

  createdAt: string;
  updatedAt: string;
}

/**
 * Token de push
 */
export interface IPushToken {
  id: string;
  userId: string;
  token: string;
  platform: PushPlatform;
  deviceInfo?: Record<string, unknown>;
  isActive: boolean;
  createdAt: string;
  lastUsedAt: string;
}

/**
 * Payload de notificación
 */
export interface INotificationPayload {
  notification: INotification;
  channel: NotificationChannel;
  timestamp: string;
}

/**
 * Payload de push notification
 */
export interface IPushNotificationPayload {
  to: string | string[];
  title: string;
  body: string;
  icon?: string;
  badge?: number;
  sound?: string;
  data?: Record<string, unknown>;
  clickAction?: string;
  priority?: 'high' | 'normal';
  ttl?: number;
}

// ============================================================================
// INTERFACES DE RESPUESTA
// ============================================================================

/**
 * Respuesta paginada de notificaciones
 */
export interface IPaginatedNotifications {
  notifications: INotification[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
  unreadCount: number;
}

/**
 * Contador por tipo
 */
export interface INotificationCountByType {
  [type: string]: number;
}

/**
 * Respuesta de contador
 */
export interface IUnreadCountResponse {
  count: number;
}

/**
 * Respuesta de operación batch
 */
export interface IBatchOperationResponse {
  count: number;
}

// ============================================================================
// DTOs - CREACIÓN Y ACTUALIZACIÓN
// ============================================================================

/**
 * DTO para crear una notificación
 */
export interface CreateNotificationDto {
  userId: string;
  type: NotificationType | string;
  title: string;
  message?: string;
  relatedType?: string;
  relatedId?: string;
  actionUrl?: string;
  priority?: NotificationPriority;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para crear notificaciones en bulk
 */
export interface BulkCreateNotificationDto {
  userIds: string[];
  type: NotificationType | string;
  title: string;
  message?: string;
  relatedType?: string;
  relatedId?: string;
  actionUrl?: string;
  priority?: NotificationPriority;
  metadata?: Record<string, unknown>;
}

/**
 * DTO para marcar notificaciones como leídas
 */
export interface MarkNotificationsReadDto {
  notificationIds: string[];
}

/**
 * DTO para registrar token de push
 */
export interface RegisterPushTokenDto {
  token: string;
  platform: PushPlatform;
  deviceInfo?: Record<string, unknown>;
}

/**
 * DTO para actualizar configuración de notificaciones
 */
export interface UpdateNotificationSettingsDto {
  // Email notifications
  emailEnabled?: boolean;
  emailVideoUploads?: boolean;
  emailComments?: boolean;
  emailLikes?: boolean;
  emailSubscriptions?: boolean;
  emailMarketing?: boolean;

  // Push notifications
  pushEnabled?: boolean;
  pushVideoUploads?: boolean;
  pushComments?: boolean;
  pushLikes?: boolean;
  pushLiveStreams?: boolean;

  // SMS notifications
  smsEnabled?: boolean;
  sms2fa?: boolean;
  smsSecurityAlerts?: boolean;

  // In-app notifications
  inappEnabled?: boolean;

  // Frequency settings
  emailFrequency?: NotificationFrequency;
  pushFrequency?: NotificationFrequency;
}

// ============================================================================
// DTOs - CONSULTAS
// ============================================================================

/**
 * DTO para consultar notificaciones
 */
export interface NotificationQueryDto {
  type?: NotificationType | string;
  types?: Array<NotificationType | string>;
  isRead?: boolean;
  priority?: NotificationPriority;
  priorities?: NotificationPriority[];
  relatedType?: string;
  relatedId?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
  sortBy?: 'createdAt' | 'priority' | 'type';
  sortOrder?: 'asc' | 'desc';
}

// ============================================================================
// WEBSOCKET TYPES
// ============================================================================

/**
 * Evento de autenticación WebSocket
 */
export interface IWSAuthenticateEvent {
  userId: string;
  token?: string;
}

/**
 * Evento de suscripción WebSocket
 */
export interface IWSSubscribeEvent {
  types?: string[];
  priorities?: NotificationPriority[];
}

/**
 * Respuesta de autenticación WebSocket
 */
export interface IWSAuthenticatedResponse {
  success: boolean;
  unreadCount?: number;
}

/**
 * Respuesta de suscripción WebSocket
 */
export interface IWSSubscribedResponse {
  success: boolean;
}

/**
 * Evento de notificación WebSocket
 */
export interface IWSNotificationEvent {
  notification: INotification;
  timestamp: string;
}

/**
 * Respuesta de marcar leída WebSocket
 */
export interface IWSMarkedReadResponse {
  success: boolean;
  notificationId: string;
}

/**
 * Respuesta de contador WebSocket
 */
export interface IWSUnreadCountResponse {
  count: number;
}

// ============================================================================
// CONSTANTES
// ============================================================================

/**
 * Colores por prioridad
 */
export const PRIORITY_COLORS: Record<NotificationPriority, string> = {
  [NotificationPriority.LOW]: 'gray',
  [NotificationPriority.NORMAL]: 'blue',
  [NotificationPriority.HIGH]: 'orange',
  [NotificationPriority.URGENT]: 'red',
};

/**
 * Colores por tipo
 */
export const TYPE_COLORS: Record<string, string> = {
  [NotificationType.VIDEO_UPLOADED]: 'blue',
  [NotificationType.VIDEO_LIKED]: 'pink',
  [NotificationType.VIDEO_COMMENTED]: 'green',
  [NotificationType.NEW_FOLLOWER]: 'purple',
  [NotificationType.LIVE_STARTED]: 'red',
  [NotificationType.PAYMENT_SUCCESS]: 'green',
  [NotificationType.PAYMENT_FAILED]: 'red',
  [NotificationType.SECURITY_ALERT]: 'red',
  [NotificationType.SYSTEM_ALERT]: 'yellow',
};

/**
 * Colores por canal
 */
export const CHANNEL_COLORS: Record<NotificationChannel, string> = {
  [NotificationChannel.PUSH]: 'blue',
  [NotificationChannel.EMAIL]: 'purple',
  [NotificationChannel.SMS]: 'green',
  [NotificationChannel.IN_APP]: 'cyan',
  [NotificationChannel.WEBSOCKET]: 'orange',
};

/**
 * Colores por estado
 */
export const STATUS_COLORS: Record<NotificationStatus, string> = {
  [NotificationStatus.PENDING]: 'yellow',
  [NotificationStatus.SENT]: 'blue',
  [NotificationStatus.DELIVERED]: 'cyan',
  [NotificationStatus.READ]: 'green',
  [NotificationStatus.FAILED]: 'red',
};

/**
 * Tipos de alta prioridad
 */
export const HIGH_PRIORITY_TYPES = [
  NotificationType.SECURITY_ALERT,
  NotificationType.PAYMENT_FAILED,
  NotificationType.CONTENT_REMOVED,
  NotificationType.STRIKE_RECEIVED,
];

/**
 * Tipos urgentes
 */
export const URGENT_TYPES = [NotificationType.SECURITY_ALERT];

/**
 * Configuración por defecto
 */
export const NOTIFICATION_CONFIG = {
  retentionDays: 90,
  maxNotificationsPerUser: 1000,
  maxBulkRecipients: 1000,
  maxNotificationsPerMinute: 100,
  pingInterval: 30000,
  pingTimeout: 5000,
  pushTtl: 86400,
  maxPushTokensPerUser: 10,
  emailBatchSize: 100,
  emailBatchInterval: 3600,
  defaultPriority: NotificationPriority.NORMAL,
};
