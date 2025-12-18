// Notification validation schemas
import { z } from 'zod/v3';

// Create notification schema
export const createNotificationSchema = z.object({
  userId: z.string().min(1, 'ID del usuario es requerido'),
  type: z.enum([
    'video_upload',
    'live_stream',
    'comment_reply',
    'mention',
    'like',
    'new_subscriber',
    'subscription_renewal',
    'payment_failed',
    'channel_update',
    'community_post',
    'custom',
  ]),
  title: z.string().min(1).max(200),
  message: z.string().min(1).max(500),
  actionUrl: z.string().url().optional(),
  metadata: z.record(z.unknown()).optional(),
  priority: z.enum(['low', 'normal', 'high', 'urgent']).default('normal'),
  expiresAt: z.coerce.date().optional(),
});

// Mark notification as read schema
export const markNotificationAsReadSchema = z.object({
  notificationId: z.string().min(1, 'ID de la notificación es requerido'),
});

// Mark all notifications as read schema
export const markAllNotificationsAsReadSchema = z.object({
  userId: z.string().min(1, 'ID del usuario es requerido'),
  olderThan: z.coerce.date().optional(),
});

// Delete notification schema
export const deleteNotificationSchema = z.object({
  notificationId: z.string().min(1, 'ID de la notificación es requerido'),
});

// Get notifications schema
export const getNotificationsSchema = z.object({
  userId: z.string().min(1, 'ID del usuario es requerido'),
  status: z.enum(['read', 'unread', 'all']).default('all'),
  types: z
    .array(
      z.enum([
        'video_upload',
        'live_stream',
        'comment_reply',
        'mention',
        'like',
        'new_subscriber',
        'subscription_renewal',
        'payment_failed',
        'channel_update',
        'community_post',
        'custom',
      ])
    )
    .optional(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  sortBy: z.enum(['newest', 'oldest', 'priority']).default('newest'),
});

// Update notification settings schema
export const updateNotificationSettingsSchema = z.object({
  userId: z.string().min(1, 'ID del usuario es requerido'),
  email: z
    .object({
      enabled: z.boolean(),
      videoUpload: z.boolean(),
      liveStream: z.boolean(),
      commentReply: z.boolean(),
      mentions: z.boolean(),
      likes: z.boolean(),
      newSubscriber: z.boolean(),
      subscriptionRenewal: z.boolean(),
      paymentIssues: z.boolean(),
      marketing: z.boolean(),
      digest: z.enum(['never', 'daily', 'weekly']).default('never'),
    })
    .optional(),
  push: z
    .object({
      enabled: z.boolean(),
      videoUpload: z.boolean(),
      liveStream: z.boolean(),
      commentReply: z.boolean(),
      mentions: z.boolean(),
      likes: z.boolean(),
      newSubscriber: z.boolean(),
    })
    .optional(),
  inApp: z
    .object({
      enabled: z.boolean(),
      sound: z.boolean(),
      desktop: z.boolean(),
    })
    .optional(),
});

// Subscribe to push notifications schema
export const subscribeToPushNotificationsSchema = z.object({
  userId: z.string().min(1, 'ID del usuario es requerido'),
  subscription: z.object({
    endpoint: z.string().url(),
    keys: z.object({
      p256dh: z.string(),
      auth: z.string(),
    }),
  }),
  deviceInfo: z
    .object({
      userAgent: z.string(),
      platform: z.string(),
    })
    .optional(),
});

// Unsubscribe from push notifications schema
export const unsubscribeFromPushNotificationsSchema = z.object({
  userId: z.string().min(1, 'ID del usuario es requerido'),
  endpoint: z.string().url(),
});

// Send bulk notification schema
export const sendBulkNotificationSchema = z.object({
  userIds: z.array(z.string()).min(1, 'Debe incluir al menos un usuario'),
  type: z.enum(['video_upload', 'live_stream', 'channel_update', 'community_post', 'custom']),
  title: z.string().min(1).max(200),
  message: z.string().min(1).max(500),
  actionUrl: z.string().url().optional(),
  scheduleFor: z.coerce.date().optional(),
});

// Export types
export type CreateNotificationSchema = z.infer<typeof createNotificationSchema>;
export type MarkNotificationAsReadSchema = z.infer<typeof markNotificationAsReadSchema>;
export type MarkAllNotificationsAsReadSchema = z.infer<typeof markAllNotificationsAsReadSchema>;
export type DeleteNotificationSchema = z.infer<typeof deleteNotificationSchema>;
export type GetNotificationsSchema = z.infer<typeof getNotificationsSchema>;
export type UpdateNotificationSettingsSchema = z.infer<typeof updateNotificationSettingsSchema>;
export type SubscribeToPushNotificationsSchema = z.infer<typeof subscribeToPushNotificationsSchema>;
export type UnsubscribeFromPushNotificationsSchema = z.infer<
  typeof unsubscribeFromPushNotificationsSchema
>;
export type SendBulkNotificationSchema = z.infer<typeof sendBulkNotificationSchema>;
