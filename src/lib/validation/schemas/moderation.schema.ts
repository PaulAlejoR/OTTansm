// Moderation validation schemas
import { z } from 'zod/v3';

// Report content schema
export const reportContentSchema = z.object({
  resourceId: z.string().min(1, 'ID del recurso es requerido'),
  resourceType: z.enum(['video', 'comment', 'channel', 'user', 'stream', 'playlist']),
  reason: z.enum([
    'spam',
    'harassment',
    'hate_speech',
    'violence',
    'sexual_content',
    'child_safety',
    'copyright',
    'misleading',
    'terrorism',
    'other',
  ]),
  description: z.string().min(10, 'Proporciona más detalles').max(1000),
  timestamp: z.number().min(0).optional(), // Para videos, posición del contenido ofensivo
  screenshots: z.array(z.string()).max(5).optional(),
});

// Review report schema
export const reviewReportSchema = z.object({
  reportId: z.string().min(1, 'ID del reporte es requerido'),
  action: z.enum(['approve', 'reject', 'escalate', 'request_info']),
  notes: z.string().max(1000).optional(),
  severity: z.enum(['low', 'medium', 'high', 'critical']).optional(),
});

// Take moderation action schema
export const takeModerationActionSchema = z.object({
  resourceId: z.string().min(1, 'ID del recurso es requerido'),
  resourceType: z.enum(['video', 'comment', 'channel', 'user', 'stream']),
  action: z.enum([
    'remove',
    'age_restrict',
    'demonetize',
    'strike',
    'suspend',
    'ban',
    'restrict',
    'warn',
    'approve',
  ]),
  reason: z.string().min(1).max(500),
  duration: z.number().int().min(1).optional(), // En días, para suspensiones temporales
  notifyUser: z.boolean().default(true),
  publicReason: z.string().max(200).optional(),
});

// Appeal moderation schema
export const appealModerationSchema = z.object({
  actionId: z.string().min(1, 'ID de la acción es requerido'),
  reason: z.string().min(50, 'Explica por qué apelas').max(2000),
  evidence: z.array(z.string()).max(10).optional(),
});

// Review appeal schema
export const reviewAppealSchema = z.object({
  appealId: z.string().min(1, 'ID de la apelación es requerido'),
  decision: z.enum(['approve', 'reject', 'partial']),
  notes: z.string().max(1000),
  newAction: z.enum(['restore', 'reduce_penalty', 'maintain', 'increase_penalty']).optional(),
});

// Auto-moderation settings schema
export const autoModerationSettingsSchema = z.object({
  channelId: z.string().optional(),
  enabled: z.boolean().default(true),
  filters: z.object({
    spam: z
      .object({
        enabled: z.boolean(),
        sensitivity: z.enum(['low', 'medium', 'high']),
        action: z.enum(['flag', 'hold', 'remove']),
      })
      .optional(),
    profanity: z
      .object({
        enabled: z.boolean(),
        customWords: z.array(z.string()).optional(),
        action: z.enum(['flag', 'hold', 'remove']),
      })
      .optional(),
    links: z
      .object({
        enabled: z.boolean(),
        whitelist: z.array(z.string()).optional(),
        action: z.enum(['flag', 'hold', 'remove']),
      })
      .optional(),
  }),
  duplicateComments: z.boolean().default(true),
  newUsers: z.boolean().default(false),
});

// Get moderation queue schema
export const getModerationQueueSchema = z.object({
  status: z.enum(['pending', 'in_review', 'resolved', 'escalated', 'all']).default('pending'),
  type: z.array(z.enum(['video', 'comment', 'channel', 'user', 'stream', 'report'])).optional(),
  severity: z.array(z.enum(['low', 'medium', 'high', 'critical'])).optional(),
  assignedTo: z.string().optional(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  sortBy: z.enum(['date', 'severity', 'type']).default('date'),
});

// Assign moderator schema
export const assignModeratorSchema = z.object({
  itemId: z.string().min(1, 'ID del item es requerido'),
  moderatorId: z.string().min(1, 'ID del moderador es requerido'),
  priority: z.enum(['low', 'normal', 'high', 'urgent']).default('normal'),
});

// Bulk moderation action schema
export const bulkModerationActionSchema = z.object({
  itemIds: z.array(z.string()).min(1, 'Debe incluir al menos un item'),
  action: z.enum(['approve', 'remove', 'flag', 'assign']),
  reason: z.string().max(500).optional(),
  assignTo: z.string().optional(),
});

// Content rating schema
export const contentRatingSchema = z.object({
  videoId: z.string().min(1, 'ID del video es requerido'),
  rating: z.enum([
    'G',
    'PG',
    'PG-13',
    'R',
    'NC-17',
    'TV-Y',
    'TV-Y7',
    'TV-G',
    'TV-PG',
    'TV-14',
    'TV-MA',
  ]),
  warnings: z
    .array(z.enum(['violence', 'language', 'sexual_content', 'drug_use', 'smoking', 'frightening']))
    .optional(),
  notes: z.string().max(500).optional(),
});

// Export types
export type ReportContentSchema = z.infer<typeof reportContentSchema>;
export type ReviewReportSchema = z.infer<typeof reviewReportSchema>;
export type TakeModerationActionSchema = z.infer<typeof takeModerationActionSchema>;
export type AppealModerationSchema = z.infer<typeof appealModerationSchema>;
export type ReviewAppealSchema = z.infer<typeof reviewAppealSchema>;
export type AutoModerationSettingsSchema = z.infer<typeof autoModerationSettingsSchema>;
export type GetModerationQueueSchema = z.infer<typeof getModerationQueueSchema>;
export type AssignModeratorSchema = z.infer<typeof assignModeratorSchema>;
export type BulkModerationActionSchema = z.infer<typeof bulkModerationActionSchema>;
export type ContentRatingSchema = z.infer<typeof contentRatingSchema>;
