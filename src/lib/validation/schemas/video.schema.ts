// Video validation schemas
import { z } from 'zod/v3';

// Video upload schema
export const videoUploadSchema = z.object({
  title: z
    .string()
    .min(1, 'El título es requerido')
    .max(100, 'El título no puede superar los 100 caracteres'),
  description: z
    .string()
    .min(10, 'La descripción debe tener al menos 10 caracteres')
    .max(5000, 'La descripción no puede superar los 5000 caracteres'),
  categoryId: z.string().min(1, 'La categoría es requerida'),
  tags: z
    .array(z.string())
    .min(1, 'Debe incluir al menos una etiqueta')
    .max(20, 'Máximo 20 etiquetas'),
  privacy: z.enum(['public', 'unlisted', 'private', 'subscribers']),
  monetization: z
    .object({
      enabled: z.boolean(),
      adsEnabled: z.boolean().optional(),
      membershipRequired: z.boolean().optional(),
    })
    .optional(),
  language: z.string().min(2).max(5).optional(),
  allowComments: z.boolean().default(true),
  allowRatings: z.boolean().default(true),
  ageRestricted: z.boolean().default(false),
  notifySubscribers: z.boolean().default(true),
});

// Video update schema
export const videoUpdateSchema = z.object({
  videoId: z.string().min(1, 'ID del video es requerido'),
  title: z.string().min(1).max(100).optional(),
  description: z.string().min(10).max(5000).optional(),
  categoryId: z.string().optional(),
  tags: z.array(z.string()).max(20).optional(),
  privacy: z.enum(['public', 'unlisted', 'private', 'subscribers']).optional(),
  allowComments: z.boolean().optional(),
  allowRatings: z.boolean().optional(),
  ageRestricted: z.boolean().optional(),
});

// Video delete schema
export const videoDeleteSchema = z.object({
  videoId: z.string().min(1, 'ID del video es requerido'),
  permanentDelete: z.boolean().default(false),
});

// Video metadata schema
export const videoMetadataSchema = z.object({
  duration: z.number().positive('La duración debe ser positiva'),
  resolution: z.object({
    width: z.number().int().positive(),
    height: z.number().int().positive(),
  }),
  fps: z.number().positive(),
  codec: z.string(),
  bitrate: z.number().positive(),
  size: z.number().positive(),
  format: z.string(),
});

// Video comment schema
export const videoCommentSchema = z.object({
  videoId: z.string().min(1, 'ID del video es requerido'),
  content: z
    .string()
    .min(1, 'El comentario no puede estar vacío')
    .max(10000, 'El comentario no puede superar los 10000 caracteres'),
  parentCommentId: z.string().optional(),
});

// Video rating schema
export const videoRatingSchema = z.object({
  videoId: z.string().min(1, 'ID del video es requerido'),
  rating: z.enum(['like', 'dislike']),
});

// Video report schema
export const videoReportSchema = z.object({
  videoId: z.string().min(1, 'ID del video es requerido'),
  reason: z.enum([
    'spam',
    'misleading',
    'hateful',
    'harassment',
    'violent',
    'sexual',
    'child_abuse',
    'terrorism',
    'copyright',
    'privacy',
    'other',
  ]),
  description: z.string().min(10, 'Proporciona más detalles sobre el reporte').max(1000).optional(),
  timestamp: z.number().optional(),
});

// Video filter schema
export const videoFilterSchema = z.object({
  channelId: z.string().optional(),
  categoryId: z.string().optional(),
  tags: z.array(z.string()).optional(),
  privacy: z.array(z.enum(['public', 'unlisted', 'private', 'subscribers'])).optional(),
  minViews: z.number().int().min(0).optional(),
  maxViews: z.number().int().min(0).optional(),
  minDuration: z.number().int().min(0).optional(),
  maxDuration: z.number().int().min(0).optional(),
  uploadedFrom: z.coerce.date().optional(),
  uploadedTo: z.coerce.date().optional(),
  quality: z
    .array(z.enum(['144p', '240p', '360p', '480p', '720p', '1080p', '1440p', '2160p']))
    .optional(),
  hasSubtitles: z.boolean().optional(),
  search: z.string().optional(),
  sortBy: z
    .enum([
      'newest',
      'oldest',
      'most_viewed',
      'most_liked',
      'trending',
      'duration_asc',
      'duration_desc',
      'alphabetical',
    ])
    .optional(),
});

// Batch video operation schema
export const batchVideoOperationSchema = z.object({
  videoIds: z.array(z.string()).min(1, 'Debe seleccionar al menos un video'),
  operation: z.enum(['publish', 'unpublish', 'delete', 'add_to_playlist', 'update_privacy']),
  params: z.record(z.unknown()).optional(),
});

// Export types
export type VideoUploadSchema = z.infer<typeof videoUploadSchema>;
export type VideoUpdateSchema = z.infer<typeof videoUpdateSchema>;
export type VideoDeleteSchema = z.infer<typeof videoDeleteSchema>;
export type VideoMetadataSchema = z.infer<typeof videoMetadataSchema>;
export type VideoCommentSchema = z.infer<typeof videoCommentSchema>;
export type VideoRatingSchema = z.infer<typeof videoRatingSchema>;
export type VideoReportSchema = z.infer<typeof videoReportSchema>;
export type VideoFilterSchema = z.infer<typeof videoFilterSchema>;
export type BatchVideoOperationSchema = z.infer<typeof batchVideoOperationSchema>;
