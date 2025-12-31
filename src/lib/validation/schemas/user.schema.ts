// User validation schemas
import { z } from 'zod/v3';

// User profile update schema
export const userProfileUpdateSchema = z.object({
  firstName: z.string().min(1, 'El nombre es requerido').max(50).optional(),
  lastName: z.string().min(1, 'El apellido es requerido').max(50).optional(),
  username: z
    .string()
    .min(3, 'El nombre de usuario debe tener al menos 3 caracteres')
    .max(30)
    .regex(/^[a-zA-Z0-9_]+$/, 'Solo letras, números y guiones bajos')
    .optional(),
  bio: z.string().max(500, 'La biografía no puede superar los 500 caracteres').optional(),
  location: z.string().max(100).optional(),
  website: z.string().url('URL inválida').optional(),
  socialLinks: z
    .object({
      twitter: z.string().url().optional(),
      facebook: z.string().url().optional(),
      instagram: z.string().url().optional(),
      youtube: z.string().url().optional(),
      tiktok: z.string().url().optional(),
    })
    .optional(),
});

// Privacy settings schema
export const privacySettingsSchema = z.object({
  showEmail: z.boolean().default(false),
  showSubscribers: z.boolean().default(true),
  showSubscriptions: z.boolean().default(true),
  showWatchHistory: z.boolean().default(false),
  showLikedVideos: z.boolean().default(false),
  showPlaylists: z.boolean().default(true),
  allowComments: z.boolean().default(true),
  allowMessages: z.boolean().default(true),
  whoCanComment: z.enum(['everyone', 'subscribers', 'none']).default('everyone'),
  whoCanMessage: z.enum(['everyone', 'subscribers', 'none']).default('everyone'),
});

// Notification preferences schema
export const notificationPreferencesSchema = z.object({
  email: z.object({
    enabled: z.boolean(),
    subscriptions: z.boolean(),
    comments: z.boolean(),
    likes: z.boolean(),
    mentions: z.boolean(),
    uploads: z.boolean(),
    marketing: z.boolean(),
  }),
  push: z.object({
    enabled: z.boolean(),
    subscriptions: z.boolean(),
    comments: z.boolean(),
    likes: z.boolean(),
    mentions: z.boolean(),
    liveStreams: z.boolean(),
  }),
  inApp: z.object({
    enabled: z.boolean(),
    subscriptions: z.boolean(),
    comments: z.boolean(),
    likes: z.boolean(),
    mentions: z.boolean(),
  }),
});

// User block schema
export const userBlockSchema = z.object({
  userId: z.string().min(1, 'ID de usuario es requerido'),
  reason: z.string().max(500).optional(),
});

// User report schema
export const userReportSchema = z.object({
  userId: z.string().min(1, 'ID de usuario es requerido'),
  reason: z.enum([
    'spam',
    'harassment',
    'hateful',
    'impersonation',
    'inappropriate_content',
    'scam',
    'other',
  ]),
  description: z.string().min(10).max(1000).optional(),
});

// User follow schema
export const userFollowSchema = z.object({
  userId: z.string().min(1, 'ID de usuario es requerido'),
  notifications: z.boolean().default(false),
});

// Watch history item schema
export const watchHistoryItemSchema = z.object({
  videoId: z.string().min(1),
  watchedAt: z.coerce.date(),
  progress: z.number().min(0).max(100),
  completed: z.boolean().default(false),
});

// Watch later schema
export const watchLaterSchema = z.object({
  videoId: z.string().min(1, 'ID del video es requerido'),
});

// User preferences schema
export const userPreferencesSchema = z.object({
  theme: z.enum(['light', 'dark', 'auto']).default('auto'),
  language: z.string().length(2).default('es'),
  autoplay: z.boolean().default(true),
  quality: z
    .enum(['auto', '144p', '240p', '360p', '480p', '720p', '1080p', '1440p', '2160p'])
    .default('auto'),
  subtitles: z.object({
    enabled: z.boolean().default(false),
    language: z.string().optional(),
    fontSize: z.enum(['small', 'medium', 'large']).default('medium'),
  }),
  playbackSpeed: z.number().min(0.25).max(2).default(1),
  theaterMode: z.boolean().default(false),
  annotations: z.boolean().default(true),
  restrictedMode: z.boolean().default(false),
});

// Export types
export type UserProfileUpdateSchema = z.infer<typeof userProfileUpdateSchema>;
export type PrivacySettingsSchema = z.infer<typeof privacySettingsSchema>;
export type NotificationPreferencesSchema = z.infer<typeof notificationPreferencesSchema>;
export type UserBlockSchema = z.infer<typeof userBlockSchema>;
export type UserReportSchema = z.infer<typeof userReportSchema>;
export type UserFollowSchema = z.infer<typeof userFollowSchema>;
export type WatchHistoryItemSchema = z.infer<typeof watchHistoryItemSchema>;
export type WatchLaterSchema = z.infer<typeof watchLaterSchema>;
export type UserPreferencesSchema = z.infer<typeof userPreferencesSchema>;
