// Stream validation schemas
import { z } from 'zod/v3';

// Stream setup schema
export const streamSetupSchema = z.object({
  title: z
    .string()
    .min(1, 'El título es requerido')
    .max(100, 'El título no puede superar los 100 caracteres'),
  description: z
    .string()
    .max(5000, 'La descripción no puede superar los 5000 caracteres')
    .optional(),
  categoryId: z.string().min(1, 'La categoría es requerida'),
  tags: z.array(z.string()).min(1, 'Debe incluir al menos una etiqueta').max(20),
  privacy: z.enum(['public', 'unlisted', 'private', 'subscribers']).default('public'),
  chatEnabled: z.boolean().default(true),
  chatDelay: z.number().int().min(0).max(60).optional(),
  ageRestricted: z.boolean().default(false),
  notifySubscribers: z.boolean().default(true),
  recordingEnabled: z.boolean().default(true),
  dvrEnabled: z.boolean().default(true),
  monetization: z
    .object({
      enabled: z.boolean(),
      superChatEnabled: z.boolean().optional(),
      membershipRequired: z.boolean().optional(),
    })
    .optional(),
});

// Update stream config schema
export const updateStreamConfigSchema = z.object({
  streamId: z.string().min(1, 'ID del stream es requerido'),
  title: z.string().min(1).max(100).optional(),
  description: z.string().max(5000).optional(),
  categoryId: z.string().optional(),
  tags: z.array(z.string()).max(20).optional(),
  privacy: z.enum(['public', 'unlisted', 'private', 'subscribers']).optional(),
  chatEnabled: z.boolean().optional(),
  ageRestricted: z.boolean().optional(),
  recordingEnabled: z.boolean().optional(),
});

// Stream control schemas
export const startStreamSchema = z.object({
  streamId: z.string().min(1, 'ID del stream es requerido'),
});

export const stopStreamSchema = z.object({
  streamId: z.string().min(1, 'ID del stream es requerido'),
  saveRecording: z.boolean().default(true),
});

export const pauseStreamSchema = z.object({
  streamId: z.string().min(1, 'ID del stream es requerido'),
});

export const resumeStreamSchema = z.object({
  streamId: z.string().min(1, 'ID del stream es requerido'),
});

// Chat message schema
export const sendChatMessageSchema = z.object({
  streamId: z.string().min(1, 'ID del stream es requerido'),
  message: z.string().min(1, 'El mensaje no puede estar vacío').max(200),
  isSuperChat: z.boolean().default(false),
  amount: z.number().min(0).optional(),
});

// Chat moderation schema
export const chatModerationSchema = z.object({
  streamId: z.string().min(1, 'ID del stream es requerido'),
  action: z.enum(['timeout', 'ban', 'delete_message', 'unban']),
  userId: z.string().optional(),
  messageId: z.string().optional(),
  duration: z.number().int().min(0).optional(),
  reason: z.string().max(500).optional(),
});

// Chat settings schema
export const chatSettingsSchema = z.object({
  streamId: z.string().min(1, 'ID del stream es requerido'),
  enabled: z.boolean().default(true),
  slowMode: z.boolean().default(false),
  slowModeDelay: z.number().int().min(0).max(300).optional(),
  subscribersOnly: z.boolean().default(false),
  followersOnly: z.boolean().default(false),
  emoteOnly: z.boolean().default(false),
  linksAllowed: z.boolean().default(false),
  autoModLevel: z.enum(['disabled', 'low', 'medium', 'high', 'aggressive']).default('medium'),
  blockedWords: z.array(z.string()).optional(),
});

// Stream donation schema
export const streamDonationSchema = z.object({
  streamId: z.string().min(1, 'ID del stream es requerido'),
  amount: z.number().min(1, 'El monto debe ser mayor a 0'),
  currency: z.string().length(3).default('USD'),
  message: z.string().max(280).optional(),
  anonymous: z.boolean().default(false),
});

// Stream poll schema
export const createStreamPollSchema = z.object({
  streamId: z.string().min(1, 'ID del stream es requerido'),
  question: z.string().min(5, 'La pregunta debe tener al menos 5 caracteres').max(140),
  options: z
    .array(z.string().min(1).max(60))
    .min(2, 'Debe haber al menos 2 opciones')
    .max(5, 'Máximo 5 opciones'),
  duration: z.number().int().min(15).max(300).default(60),
  subscribersOnly: z.boolean().default(false),
});

// Stream quality schema
export const streamQualitySchema = z.object({
  streamId: z.string().min(1, 'ID del stream es requerido'),
  quality: z.enum(['144p', '240p', '360p', '480p', '720p', '1080p', '1440p', '2160p']),
  bitrate: z.number().int().min(500).max(50000),
  fps: z.enum(['24', '30', '60']),
  keyframeInterval: z.number().int().min(1).max(4).default(2),
});

// Stream schedule schema
export const scheduleStreamSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().max(5000).optional(),
  categoryId: z.string().min(1),
  scheduledFor: z.coerce
    .date()
    .refine((date) => date > new Date(), { message: 'La fecha debe ser futura' }),
  duration: z.number().int().min(5).optional(),
  notifySubscribers: z.boolean().default(true),
  sendReminders: z.boolean().default(true),
});

// Export types
export type StreamSetupSchema = z.infer<typeof streamSetupSchema>;
export type UpdateStreamConfigSchema = z.infer<typeof updateStreamConfigSchema>;
export type StartStreamSchema = z.infer<typeof startStreamSchema>;
export type StopStreamSchema = z.infer<typeof stopStreamSchema>;
export type PauseStreamSchema = z.infer<typeof pauseStreamSchema>;
export type ResumeStreamSchema = z.infer<typeof resumeStreamSchema>;
export type SendChatMessageSchema = z.infer<typeof sendChatMessageSchema>;
export type ChatModerationSchema = z.infer<typeof chatModerationSchema>;
export type ChatSettingsSchema = z.infer<typeof chatSettingsSchema>;
export type StreamDonationSchema = z.infer<typeof streamDonationSchema>;
export type CreateStreamPollSchema = z.infer<typeof createStreamPollSchema>;
export type StreamQualitySchema = z.infer<typeof streamQualitySchema>;
export type ScheduleStreamSchema = z.infer<typeof scheduleStreamSchema>;
