// Channel validation schemas
import { z } from 'zod/v3';

// Create channel schema
export const createChannelSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre del canal es requerido')
    .max(100, 'El nombre no puede superar los 100 caracteres'),
  handle: z
    .string()
    .min(3, 'El handle debe tener al menos 3 caracteres')
    .max(30)
    .regex(/^[a-zA-Z0-9_-]+$/, 'Solo letras, números, guiones y guiones bajos'),
  description: z
    .string()
    .max(5000, 'La descripción no puede superar los 5000 caracteres')
    .optional(),
  categoryId: z.string().min(1, 'La categoría es requerida'),
  country: z.string().length(2).optional(),
});

// Update channel schema
export const updateChannelSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  name: z.string().min(1).max(100).optional(),
  description: z.string().max(5000).optional(),
  categoryId: z.string().optional(),
  trailer: z.string().optional(),
  country: z.string().length(2).optional(),
  keywords: z.array(z.string()).max(30).optional(),
  links: z
    .array(
      z.object({
        title: z.string().max(30),
        url: z.string().url(),
      })
    )
    .max(10)
    .optional(),
});

// Channel branding schema (sin validación de File en runtime)
export const channelBrandingSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  watermarkPosition: z.enum(['top-left', 'top-right', 'bottom-left', 'bottom-right']).optional(),
  watermarkOpacity: z.number().min(0).max(1).optional(),
  brandColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Color hexadecimal inválido')
    .optional(),
});

// Channel monetization settings schema
export const channelMonetizationSettingsSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  enabled: z.boolean(),
  adsEnabled: z.boolean().default(true),
  adFormats: z
    .array(z.enum(['pre_roll', 'mid_roll', 'post_roll', 'overlay', 'sponsored']))
    .optional(),
  memberships: z
    .object({
      enabled: z.boolean(),
      tiers: z
        .array(
          z.object({
            name: z.string().max(50),
            price: z.number().min(0.99),
            perks: z.array(z.string()).max(10),
          })
        )
        .max(5)
        .optional(),
    })
    .optional(),
  superChat: z
    .object({
      enabled: z.boolean(),
      minAmount: z.number().min(1).default(1),
      maxAmount: z.number().min(1).default(500),
    })
    .optional(),
  merchShelf: z
    .object({
      enabled: z.boolean(),
      shopUrl: z.string().url().optional(),
    })
    .optional(),
});

// Channel verification request schema (sin validación de File en runtime)
export const channelVerificationRequestSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  legalName: z.string().min(1, 'El nombre legal es requerido'),
});

// Add channel member schema
export const addChannelMemberSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  userId: z.string().min(1, 'ID del usuario es requerido'),
  role: z.enum(['owner', 'admin', 'editor', 'moderator', 'viewer']),
  permissions: z
    .object({
      manageVideos: z.boolean().default(false),
      manageComments: z.boolean().default(false),
      manageLiveStreams: z.boolean().default(false),
      manageSettings: z.boolean().default(false),
      viewAnalytics: z.boolean().default(false),
    })
    .optional(),
});

// Remove channel member schema
export const removeChannelMemberSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  userId: z.string().min(1, 'ID del usuario es requerido'),
});

// Subscribe to channel schema
export const subscribeToChannelSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  notifications: z.enum(['all', 'personalized', 'none']).default('personalized'),
});

// Unsubscribe from channel schema
export const unsubscribeFromChannelSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
});

// Channel notification settings schema
export const channelNotificationSettingsSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  notifications: z.enum(['all', 'personalized', 'none']),
});

// Featured channels schema
export const featuredChannelsSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  featuredChannelIds: z.array(z.string()).max(20, 'Máximo 20 canales destacados'),
});

// Channel collaboration request schema
export const channelCollaborationRequestSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  targetChannelId: z.string().min(1, 'ID del canal objetivo es requerido'),
  message: z.string().min(10).max(500),
  collaborationType: z.enum(['video', 'series', 'live_stream', 'cross_promotion']),
});

// Export types
export type CreateChannelSchema = z.infer<typeof createChannelSchema>;
export type UpdateChannelSchema = z.infer<typeof updateChannelSchema>;
export type ChannelBrandingSchema = z.infer<typeof channelBrandingSchema>;
export type ChannelMonetizationSettingsSchema = z.infer<typeof channelMonetizationSettingsSchema>;
export type ChannelVerificationRequestSchema = z.infer<typeof channelVerificationRequestSchema>;
export type AddChannelMemberSchema = z.infer<typeof addChannelMemberSchema>;
export type RemoveChannelMemberSchema = z.infer<typeof removeChannelMemberSchema>;
export type SubscribeToChannelSchema = z.infer<typeof subscribeToChannelSchema>;
export type UnsubscribeFromChannelSchema = z.infer<typeof unsubscribeFromChannelSchema>;
export type ChannelNotificationSettingsSchema = z.infer<typeof channelNotificationSettingsSchema>;
export type FeaturedChannelsSchema = z.infer<typeof featuredChannelsSchema>;
export type ChannelCollaborationRequestSchema = z.infer<typeof channelCollaborationRequestSchema>;
