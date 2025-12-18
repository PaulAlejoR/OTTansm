// Search and Discovery validation schemas
import { z } from 'zod/v3';

// Global search schema
export const globalSearchSchema = z.object({
  query: z.string().min(1, 'La búsqueda no puede estar vacía').max(200),
  type: z
    .array(z.enum(['video', 'channel', 'playlist', 'user', 'stream']))
    .default(['video', 'channel']),
  filters: z
    .object({
      categoryId: z.string().optional(),
      tags: z.array(z.string()).optional(),
      duration: z.enum(['short', 'medium', 'long', 'any']).default('any'),
      uploadDate: z.enum(['today', 'week', 'month', 'year', 'any']).default('any'),
      quality: z.array(z.enum(['480p', '720p', '1080p', '1440p', '2160p'])).optional(),
      features: z
        .array(z.enum(['live', 'hd', '4k', 'subtitles', 'creative_commons', '360']))
        .optional(),
      sortBy: z
        .enum(['relevance', 'upload_date', 'view_count', 'rating', 'title'])
        .default('relevance'),
    })
    .optional(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(50).default(20),
});

// Video search schema
export const videoSearchSchema = z.object({
  query: z.string().min(1).max(200),
  categoryId: z.string().optional(),
  tags: z.array(z.string()).optional(),
  channelId: z.string().optional(),
  duration: z
    .object({
      min: z.number().int().min(0).optional(),
      max: z.number().int().min(0).optional(),
    })
    .optional(),
  uploadDate: z
    .object({
      from: z.coerce.date().optional(),
      to: z.coerce.date().optional(),
    })
    .optional(),
  views: z
    .object({
      min: z.number().int().min(0).optional(),
      max: z.number().int().min(0).optional(),
    })
    .optional(),
  sortBy: z
    .enum(['relevance', 'upload_date', 'view_count', 'rating', 'duration'])
    .default('relevance'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(50).default(20),
});

// Channel search schema
export const channelSearchSchema = z.object({
  query: z.string().min(1).max(200),
  categoryId: z.string().optional(),
  verified: z.boolean().optional(),
  subscribers: z
    .object({
      min: z.number().int().min(0).optional(),
      max: z.number().int().min(0).optional(),
    })
    .optional(),
  sortBy: z
    .enum(['relevance', 'subscriber_count', 'video_count', 'created_date'])
    .default('relevance'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(50).default(20),
});

// Get recommendations schema
export const getRecommendationsSchema = z.object({
  userId: z.string().optional(),
  videoId: z.string().optional(),
  channelId: z.string().optional(),
  limit: z.number().int().min(1).max(50).default(20),
  excludeWatched: z.boolean().default(true),
  includeReasons: z.boolean().default(false),
});

// Get trending schema
export const getTrendingSchema = z.object({
  categoryId: z.string().optional(),
  country: z.string().length(2).optional(),
  period: z.enum(['hour', 'day', 'week', 'month']).default('day'),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(50).default(20),
});

// Get suggestions schema
export const getSuggestionsSchema = z.object({
  query: z.string().min(1).max(200),
  type: z.enum(['video', 'channel', 'tag', 'query']).default('query'),
  limit: z.number().int().min(1).max(10).default(5),
});

// Save search history schema
export const saveSearchHistorySchema = z.object({
  userId: z.string().min(1, 'ID del usuario es requerido'),
  query: z.string().min(1).max(200),
  resultCount: z.number().int().min(0),
  clickedResults: z
    .array(
      z.object({
        type: z.enum(['video', 'channel', 'playlist', 'user']),
        id: z.string(),
      })
    )
    .optional(),
});

// Delete search history schema
export const deleteSearchHistorySchema = z.object({
  userId: z.string().min(1, 'ID del usuario es requerido'),
  searchId: z.string().optional(),
  deleteAll: z.boolean().default(false),
});

// Get related videos schema
export const getRelatedVideosSchema = z.object({
  videoId: z.string().min(1, 'ID del video es requerido'),
  limit: z.number().int().min(1).max(50).default(20),
  excludeChannelVideos: z.boolean().default(false),
});

// Get search filters schema
export const getSearchFiltersSchema = z.object({
  query: z.string().optional(),
  type: z.enum(['video', 'channel', 'all']).default('all'),
});

// Export types
export type GlobalSearchSchema = z.infer<typeof globalSearchSchema>;
export type VideoSearchSchema = z.infer<typeof videoSearchSchema>;
export type ChannelSearchSchema = z.infer<typeof channelSearchSchema>;
export type GetRecommendationsSchema = z.infer<typeof getRecommendationsSchema>;
export type GetTrendingSchema = z.infer<typeof getTrendingSchema>;
export type GetSuggestionsSchema = z.infer<typeof getSuggestionsSchema>;
export type SaveSearchHistorySchema = z.infer<typeof saveSearchHistorySchema>;
export type DeleteSearchHistorySchema = z.infer<typeof deleteSearchHistorySchema>;
export type GetRelatedVideosSchema = z.infer<typeof getRelatedVideosSchema>;
export type GetSearchFiltersSchema = z.infer<typeof getSearchFiltersSchema>;
