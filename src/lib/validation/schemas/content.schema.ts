// Community Content validation schemas
import { z } from 'zod/v3';

// Create community post schema
export const createCommunityPostSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  type: z.enum(['text', 'image', 'video', 'poll', 'quiz']),
  content: z.string().min(1, 'El contenido es requerido').max(5000),
  images: z.array(z.string()).max(10).optional(),
  videoId: z.string().optional(),
  poll: z
    .object({
      question: z.string().min(1).max(200),
      options: z.array(z.string()).min(2).max(10),
      duration: z.number().int().min(1).max(168), // Horas
      allowMultiple: z.boolean().default(false),
    })
    .optional(),
  visibility: z.enum(['public', 'members', 'subscribers']).default('public'),
  isPinned: z.boolean().default(false),
});

// Update community post schema
export const updateCommunityPostSchema = z.object({
  postId: z.string().min(1, 'ID del post es requerido'),
  content: z.string().min(1).max(5000).optional(),
  images: z.array(z.string()).max(10).optional(),
  visibility: z.enum(['public', 'members', 'subscribers']).optional(),
  isPinned: z.boolean().optional(),
});

// Delete community post schema
export const deleteCommunityPostSchema = z.object({
  postId: z.string().min(1, 'ID del post es requerido'),
});

// React to post schema
export const reactToPostSchema = z.object({
  postId: z.string().min(1, 'ID del post es requerido'),
  reaction: z.enum(['like', 'love', 'laugh', 'wow', 'sad', 'angry']),
});

// Vote on poll schema
export const voteOnPollSchema = z.object({
  postId: z.string().min(1, 'ID del post es requerido'),
  optionIds: z.array(z.string()).min(1, 'Debe seleccionar al menos una opción'),
});

// Create story schema
export const createStorySchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  type: z.enum(['image', 'video']),
  mediaUrl: z.string().min(1, 'URL del medio es requerida'),
  duration: z.number().int().min(1).max(30).default(10), // Segundos
  text: z.string().max(200).optional(),
  stickers: z
    .array(
      z.object({
        type: z.string(),
        x: z.number().min(0).max(100),
        y: z.number().min(0).max(100),
        data: z.record(z.unknown()).optional(),
      })
    )
    .optional(),
  visibility: z.enum(['public', 'subscribers', 'close_friends']).default('public'),
});

// View story schema
export const viewStorySchema = z.object({
  storyId: z.string().min(1, 'ID de la historia es requerido'),
  viewDuration: z.number().min(0).optional(),
});

// Delete story schema
export const deleteStorySchema = z.object({
  storyId: z.string().min(1, 'ID de la historia es requerido'),
});

// Create highlight schema
export const createHighlightSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  title: z.string().min(1).max(100),
  storyIds: z.array(z.string()).min(1, 'Debe incluir al menos una historia'),
  coverImage: z.string().optional(),
});

// Update highlight schema
export const updateHighlightSchema = z.object({
  highlightId: z.string().min(1, 'ID del highlight es requerido'),
  title: z.string().min(1).max(100).optional(),
  storyIds: z.array(z.string()).optional(),
  coverImage: z.string().optional(),
});

// Delete highlight schema
export const deleteHighlightSchema = z.object({
  highlightId: z.string().min(1, 'ID del highlight es requerido'),
});

// Get community posts schema
export const getCommunityPostsSchema = z.object({
  channelId: z.string().optional(),
  type: z.array(z.enum(['text', 'image', 'video', 'poll', 'quiz'])).optional(),
  sortBy: z.enum(['recent', 'popular', 'trending']).default('recent'),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(50).default(20),
});

// Export types
export type CreateCommunityPostSchema = z.infer<typeof createCommunityPostSchema>;
export type UpdateCommunityPostSchema = z.infer<typeof updateCommunityPostSchema>;
export type DeleteCommunityPostSchema = z.infer<typeof deleteCommunityPostSchema>;
export type ReactToPostSchema = z.infer<typeof reactToPostSchema>;
export type VoteOnPollSchema = z.infer<typeof voteOnPollSchema>;
export type CreateStorySchema = z.infer<typeof createStorySchema>;
export type ViewStorySchema = z.infer<typeof viewStorySchema>;
export type DeleteStorySchema = z.infer<typeof deleteStorySchema>;
export type CreateHighlightSchema = z.infer<typeof createHighlightSchema>;
export type UpdateHighlightSchema = z.infer<typeof updateHighlightSchema>;
export type DeleteHighlightSchema = z.infer<typeof deleteHighlightSchema>;
export type GetCommunityPostsSchema = z.infer<typeof getCommunityPostsSchema>;
