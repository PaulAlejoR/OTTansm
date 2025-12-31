// Analytics validation schemas
import { z } from 'zod/v3';

// Get video analytics schema
export const getVideoAnalyticsSchema = z.object({
  videoId: z.string().min(1, 'ID del video es requerido'),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  metrics: z
    .array(
      z.enum([
        'views',
        'watch_time',
        'average_view_duration',
        'impressions',
        'click_through_rate',
        'likes',
        'dislikes',
        'comments',
        'shares',
        'subscribers_gained',
        'subscribers_lost',
        'revenue',
      ])
    )
    .optional(),
  groupBy: z.enum(['day', 'week', 'month']).default('day'),
});

// Get channel analytics schema
export const getChannelAnalyticsSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  metrics: z
    .array(
      z.enum([
        'views',
        'watch_time',
        'subscribers',
        'videos_published',
        'revenue',
        'engagement_rate',
        'top_videos',
        'traffic_sources',
        'demographics',
      ])
    )
    .optional(),
  groupBy: z.enum(['day', 'week', 'month']).default('day'),
});

// Get audience demographics schema
export const getAudienceDemographicsSchema = z.object({
  resourceId: z.string().min(1, 'ID del recurso es requerido'),
  resourceType: z.enum(['video', 'channel']),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  breakdown: z
    .array(z.enum(['age', 'gender', 'country', 'device', 'platform', 'language']))
    .default(['age', 'gender', 'country']),
});

// Get traffic sources schema
export const getTrafficSourcesSchema = z.object({
  resourceId: z.string().min(1, 'ID del recurso es requerido'),
  resourceType: z.enum(['video', 'channel']),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
});

// Get revenue analytics schema
export const getRevenueAnalyticsSchema = z.object({
  channelId: z.string().optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  breakdown: z
    .array(z.enum(['ads', 'memberships', 'super_chat', 'merchandise', 'subscriptions']))
    .optional(),
  groupBy: z.enum(['day', 'week', 'month']).default('month'),
});

// Get engagement metrics schema
export const getEngagementMetricsSchema = z.object({
  resourceId: z.string().min(1, 'ID del recurso es requerido'),
  resourceType: z.enum(['video', 'channel', 'stream']),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  metrics: z
    .array(
      z.enum([
        'likes',
        'dislikes',
        'comments',
        'shares',
        'saves',
        'click_through_rate',
        'engagement_rate',
      ])
    )
    .optional(),
});

// Get retention analytics schema
export const getRetentionAnalyticsSchema = z.object({
  videoId: z.string().min(1, 'ID del video es requerido'),
  interval: z.enum(['seconds', 'percentage']).default('percentage'),
});

// Get real-time analytics schema
export const getRealTimeAnalyticsSchema = z.object({
  resourceId: z.string().min(1, 'ID del recurso es requerido'),
  resourceType: z.enum(['video', 'channel', 'stream']),
  metrics: z
    .array(
      z.enum([
        'concurrent_viewers',
        'peak_viewers',
        'chat_messages',
        'super_chat_amount',
        'new_subscribers',
      ])
    )
    .optional(),
});

// Track event schema
export const trackEventSchema = z.object({
  eventType: z.enum([
    'video_view',
    'video_watch_progress',
    'video_complete',
    'ad_impression',
    'ad_click',
    'subscription_start',
    'subscription_cancel',
    'purchase',
    'share',
    'like',
    'comment',
  ]),
  resourceId: z.string().min(1),
  resourceType: z.enum(['video', 'channel', 'stream', 'playlist']),
  metadata: z.record(z.unknown()).optional(),
  timestamp: z.coerce.date().default(() => new Date()),
});

// Export analytics report schema
export const exportAnalyticsReportSchema = z.object({
  reportType: z.enum(['video', 'channel', 'revenue', 'engagement', 'audience']),
  resourceId: z.string().optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  format: z.enum(['csv', 'xlsx', 'pdf', 'json']),
  includeGraphs: z.boolean().default(true),
});

// Export types
export type GetVideoAnalyticsSchema = z.infer<typeof getVideoAnalyticsSchema>;
export type GetChannelAnalyticsSchema = z.infer<typeof getChannelAnalyticsSchema>;
export type GetAudienceDemographicsSchema = z.infer<typeof getAudienceDemographicsSchema>;
export type GetTrafficSourcesSchema = z.infer<typeof getTrafficSourcesSchema>;
export type GetRevenueAnalyticsSchema = z.infer<typeof getRevenueAnalyticsSchema>;
export type GetEngagementMetricsSchema = z.infer<typeof getEngagementMetricsSchema>;
export type GetRetentionAnalyticsSchema = z.infer<typeof getRetentionAnalyticsSchema>;
export type GetRealTimeAnalyticsSchema = z.infer<typeof getRealTimeAnalyticsSchema>;
export type TrackEventSchema = z.infer<typeof trackEventSchema>;
export type ExportAnalyticsReportSchema = z.infer<typeof exportAnalyticsReportSchema>;
