// Advertising validation schemas
import { z } from 'zod/v3';

// Create ad campaign schema
export const createAdCampaignSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(200),
  description: z.string().max(1000).optional(),
  type: z.enum(['video', 'display', 'overlay', 'sponsored']),
  budget: z.object({
    total: z.number().min(0),
    daily: z.number().min(0).optional(),
    currency: z.string().length(3).default('USD'),
  }),
  schedule: z.object({
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    timezone: z.string().optional(),
  }),
  targeting: z
    .object({
      countries: z.array(z.string()).optional(),
      languages: z.array(z.string()).optional(),
      ageRanges: z.array(z.enum(['13-17', '18-24', '25-34', '35-44', '45-54', '55+'])).optional(),
      genders: z.array(z.enum(['male', 'female', 'other'])).optional(),
      interests: z.array(z.string()).optional(),
      devices: z.array(z.enum(['desktop', 'mobile', 'tablet', 'tv'])).optional(),
    })
    .optional(),
  status: z.enum(['draft', 'pending', 'active', 'paused']).default('draft'),
});

// Update ad campaign schema
export const updateAdCampaignSchema = z.object({
  campaignId: z.string().min(1, 'ID de la campaña es requerido'),
  name: z.string().min(1).max(200).optional(),
  description: z.string().max(1000).optional(),
  budget: z
    .object({
      total: z.number().min(0).optional(),
      daily: z.number().min(0).optional(),
    })
    .optional(),
  schedule: z
    .object({
      startDate: z.coerce.date().optional(),
      endDate: z.coerce.date().optional(),
    })
    .optional(),
  targeting: z
    .object({
      countries: z.array(z.string()).optional(),
      languages: z.array(z.string()).optional(),
      ageRanges: z.array(z.enum(['13-17', '18-24', '25-34', '35-44', '45-54', '55+'])).optional(),
      genders: z.array(z.enum(['male', 'female', 'other'])).optional(),
      interests: z.array(z.string()).optional(),
      devices: z.array(z.enum(['desktop', 'mobile', 'tablet', 'tv'])).optional(),
    })
    .optional(),
  status: z.enum(['draft', 'pending', 'active', 'paused', 'completed']).optional(),
});

// Create ad creative schema
export const createAdCreativeSchema = z.object({
  campaignId: z.string().min(1, 'ID de la campaña es requerido'),
  name: z.string().min(1).max(200),
  type: z.enum(['video', 'image', 'html5']),
  format: z.enum(['skippable', 'non_skippable', 'bumper', 'overlay', 'display']),
  videoUrl: z.string().url().optional(),
  imageUrl: z.string().url().optional(),
  clickUrl: z.string().url(),
  callToAction: z.string().max(30).optional(),
  duration: z.number().int().min(0).optional(), // Segundos
});

// Update ad creative schema
export const updateAdCreativeSchema = z.object({
  creativeId: z.string().min(1, 'ID del creativo es requerido'),
  name: z.string().min(1).max(200).optional(),
  clickUrl: z.string().url().optional(),
  callToAction: z.string().max(30).optional(),
  isActive: z.boolean().optional(),
});

// Get campaign analytics schema
export const getCampaignAnalyticsSchema = z.object({
  campaignId: z.string().min(1, 'ID de la campaña es requerido'),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  metrics: z
    .array(
      z.enum([
        'impressions',
        'clicks',
        'views',
        'view_rate',
        'ctr',
        'cpc',
        'cpm',
        'cpv',
        'conversions',
        'spend',
      ])
    )
    .optional(),
  groupBy: z.enum(['day', 'week', 'month', 'device', 'country']).default('day'),
});

// Enable monetization schema
export const enableMonetizationSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  adFormats: z
    .array(z.enum(['pre_roll', 'mid_roll', 'post_roll', 'overlay', 'display', 'sponsored']))
    .min(1, 'Debe seleccionar al menos un formato'),
  preferences: z
    .object({
      allowSkippableAds: z.boolean().default(true),
      minVideoLength: z.number().int().min(0).default(480), // Segundos
      midRollInterval: z.number().int().min(0).default(600), // Segundos
    })
    .optional(),
});

// Update monetization settings schema
export const updateMonetizationSettingsSchema = z.object({
  channelId: z.string().min(1, 'ID del canal es requerido'),
  videoId: z.string().optional(),
  adFormats: z
    .array(z.enum(['pre_roll', 'mid_roll', 'post_roll', 'overlay', 'display']))
    .optional(),
  preferences: z
    .object({
      allowSkippableAds: z.boolean().optional(),
      midRollInterval: z.number().int().min(0).optional(),
      adsEnabled: z.boolean().optional(),
    })
    .optional(),
});

// Get revenue report schema
export const getRevenueReportSchema = z.object({
  channelId: z.string().optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  breakdown: z.array(z.enum(['ad_format', 'video', 'country', 'device', 'date'])).optional(),
  format: z.enum(['json', 'csv', 'pdf']).default('json'),
});

// Export types
export type CreateAdCampaignSchema = z.infer<typeof createAdCampaignSchema>;
export type UpdateAdCampaignSchema = z.infer<typeof updateAdCampaignSchema>;
export type CreateAdCreativeSchema = z.infer<typeof createAdCreativeSchema>;
export type UpdateAdCreativeSchema = z.infer<typeof updateAdCreativeSchema>;
export type GetCampaignAnalyticsSchema = z.infer<typeof getCampaignAnalyticsSchema>;
export type EnableMonetizationSchema = z.infer<typeof enableMonetizationSchema>;
export type UpdateMonetizationSettingsSchema = z.infer<typeof updateMonetizationSettingsSchema>;
export type GetRevenueReportSchema = z.infer<typeof getRevenueReportSchema>;
