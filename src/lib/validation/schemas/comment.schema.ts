// Comment validation schemas
import { z } from 'zod/v3';

// Create comment schema
export const createCommentSchema = z.object({
  videoId: z.string().min(1, 'ID del video es requerido'),
  content: z
    .string()
    .min(1, 'El comentario no puede estar vacío')
    .max(10000, 'El comentario no puede superar los 10000 caracteres'),
  parentCommentId: z.string().optional(),
});

// Update comment schema
export const updateCommentSchema = z.object({
  commentId: z.string().min(1, 'ID del comentario es requerido'),
  content: z
    .string()
    .min(1, 'El comentario no puede estar vacío')
    .max(10000, 'El comentario no puede superar los 10000 caracteres'),
});

// Delete comment schema
export const deleteCommentSchema = z.object({
  commentId: z.string().min(1, 'ID del comentario es requerido'),
});

// Comment reaction schema
export const commentReactionSchema = z.object({
  commentId: z.string().min(1, 'ID del comentario es requerido'),
  reactionType: z.enum(['like', 'dislike', 'love', 'laugh', 'wow', 'sad', 'angry']),
});

// Comment report schema
export const commentReportSchema = z.object({
  commentId: z.string().min(1, 'ID del comentario es requerido'),
  reason: z.enum([
    'spam',
    'hateful',
    'harassment',
    'violent',
    'sexual',
    'misinformation',
    'child_abuse',
    'other',
  ]),
  description: z.string().min(10, 'Proporciona más detalles').max(1000).optional(),
});

// Comment moderation schema
export const commentModerationSchema = z.object({
  commentId: z.string().min(1, 'ID del comentario es requerido'),
  action: z.enum(['approve', 'reject', 'hold_for_review', 'mark_as_spam']),
  reason: z.string().max(500).optional(),
});

// Pin comment schema
export const pinCommentSchema = z.object({
  commentId: z.string().min(1, 'ID del comentario es requerido'),
});

// Heart comment schema (creator likes)
export const heartCommentSchema = z.object({
  commentId: z.string().min(1, 'ID del comentario es requerido'),
});

// Comment filter schema
export const commentFilterSchema = z.object({
  videoId: z.string().optional(),
  userId: z.string().optional(),
  status: z
    .array(z.enum(['published', 'pending', 'held_for_review', 'rejected', 'deleted']))
    .optional(),
  hasReplies: z.boolean().optional(),
  isPinned: z.boolean().optional(),
  isEdited: z.boolean().optional(),
  createdFrom: z.coerce.date().optional(),
  createdTo: z.coerce.date().optional(),
  search: z.string().optional(),
  sortBy: z.enum(['newest', 'oldest', 'most_liked', 'most_replied']).optional(),
});

// Bulk comment operation schema
export const bulkCommentOperationSchema = z.object({
  commentIds: z.array(z.string()).min(1, 'Debe seleccionar al menos un comentario'),
  operation: z.enum(['delete', 'approve', 'reject', 'mark_as_spam']),
});

// Comment settings schema
export const commentSettingsSchema = z.object({
  videoId: z.string().min(1, 'ID del video es requerido'),
  enabled: z.boolean().default(true),
  moderationMode: z
    .enum(['disabled', 'hold_potentially_inappropriate', 'hold_all'])
    .default('disabled'),
  sortOrder: z.enum(['top_comments', 'newest_first']).default('top_comments'),
  allowLinks: z.boolean().default(false),
  blockWords: z.array(z.string()).optional(),
  requireApproval: z.boolean().default(false),
});

// Export types
export type CreateCommentSchema = z.infer<typeof createCommentSchema>;
export type UpdateCommentSchema = z.infer<typeof updateCommentSchema>;
export type DeleteCommentSchema = z.infer<typeof deleteCommentSchema>;
export type CommentReactionSchema = z.infer<typeof commentReactionSchema>;
export type CommentReportSchema = z.infer<typeof commentReportSchema>;
export type CommentModerationSchema = z.infer<typeof commentModerationSchema>;
export type PinCommentSchema = z.infer<typeof pinCommentSchema>;
export type HeartCommentSchema = z.infer<typeof heartCommentSchema>;
export type CommentFilterSchema = z.infer<typeof commentFilterSchema>;
export type BulkCommentOperationSchema = z.infer<typeof bulkCommentOperationSchema>;
export type CommentSettingsSchema = z.infer<typeof commentSettingsSchema>;
