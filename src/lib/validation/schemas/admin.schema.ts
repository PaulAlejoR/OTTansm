// Admin panel validation schemas
import { z } from 'zod/v3';

// Create admin user schema
export const createAdminUserSchema = z.object({
  email: z.string().email('Email inválido'),
  username: z.string().min(3).max(50),
  role: z.enum(['super_admin', 'admin', 'moderator', 'content_manager', 'support']),
  permissions: z.array(z.string()).optional(),
  departments: z.array(z.string()).optional(),
});

// Update admin user schema
export const updateAdminUserSchema = z.object({
  adminId: z.string().min(1, 'ID del admin es requerido'),
  role: z.enum(['super_admin', 'admin', 'moderator', 'content_manager', 'support']).optional(),
  permissions: z.array(z.string()).optional(),
  departments: z.array(z.string()).optional(),
  isActive: z.boolean().optional(),
});

// Get system stats schema
export const getSystemStatsSchema = z.object({
  period: z.enum(['hour', 'day', 'week', 'month', 'year', 'all']).default('day'),
  metrics: z
    .array(
      z.enum([
        'total_users',
        'active_users',
        'new_users',
        'total_videos',
        'videos_uploaded',
        'total_views',
        'watch_time',
        'revenue',
        'subscriptions',
        'storage_used',
        'bandwidth_used',
      ])
    )
    .optional(),
});

// Get user management schema
export const getUserManagementSchema = z.object({
  search: z.string().optional(),
  status: z.enum(['active', 'suspended', 'banned', 'deleted', 'all']).default('all'),
  role: z.enum(['user', 'creator', 'partner', 'admin', 'all']).default('all'),
  subscriptionStatus: z.enum(['free', 'premium', 'all']).default('all'),
  sortBy: z
    .enum(['created_at', 'last_active', 'subscribers', 'videos', 'revenue'])
    .default('created_at'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
});

// Manage user account schema
export const manageUserAccountSchema = z.object({
  userId: z.string().min(1, 'ID del usuario es requerido'),
  action: z.enum([
    'suspend',
    'unsuspend',
    'ban',
    'unban',
    'verify',
    'unverify',
    'delete',
    'restore',
    'reset_password',
  ]),
  reason: z.string().min(1).max(500),
  duration: z.number().int().min(1).optional(), // Días para suspensión temporal
  notifyUser: z.boolean().default(true),
});

// Platform settings schema
export const platformSettingsSchema = z.object({
  general: z
    .object({
      siteName: z.string().max(100).optional(),
      siteDescription: z.string().max(500).optional(),
      supportEmail: z.string().email().optional(),
      defaultLanguage: z.string().length(2).optional(),
      timezone: z.string().optional(),
    })
    .optional(),
  features: z
    .object({
      registrationEnabled: z.boolean().optional(),
      uploadEnabled: z.boolean().optional(),
      liveStreamEnabled: z.boolean().optional(),
      commentsEnabled: z.boolean().optional(),
      downloadsEnabled: z.boolean().optional(),
    })
    .optional(),
  limits: z
    .object({
      maxVideoSize: z.number().int().min(0).optional(), // MB
      maxVideoDuration: z.number().int().min(0).optional(), // Minutos
      maxStoragePerUser: z.number().int().min(0).optional(), // GB
      maxUploadsPerDay: z.number().int().min(0).optional(),
    })
    .optional(),
  security: z
    .object({
      requireEmailVerification: z.boolean().optional(),
      require2FA: z.boolean().optional(),
      passwordMinLength: z.number().int().min(6).max(128).optional(),
      sessionTimeout: z.number().int().min(1).optional(), // Minutos
    })
    .optional(),
});

// Get audit logs schema
export const getAuditLogsSchema = z.object({
  userId: z.string().optional(),
  action: z.array(z.string()).optional(),
  resourceType: z.array(z.string()).optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  severity: z.array(z.enum(['info', 'warning', 'error', 'critical'])).optional(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(50),
});

// System maintenance schema
export const systemMaintenanceSchema = z.object({
  action: z.enum(['enable', 'disable', 'schedule']),
  startTime: z.coerce.date().optional(),
  endTime: z.coerce.date().optional(),
  message: z.string().max(500).optional(),
  allowedIps: z.array(z.string()).optional(),
});

// Backup database schema
export const backupDatabaseSchema = z.object({
  type: z.enum(['full', 'incremental', 'differential']),
  tables: z.array(z.string()).optional(),
  compress: z.boolean().default(true),
  encrypt: z.boolean().default(true),
});

// Feature flag schema
export const featureFlagSchema = z.object({
  name: z.string().min(1).max(100),
  enabled: z.boolean(),
  percentage: z.number().min(0).max(100).optional(), // Rollout gradual
  userIds: z.array(z.string()).optional(),
  environments: z.array(z.enum(['development', 'staging', 'production'])).optional(),
});

// Export types
export type CreateAdminUserSchema = z.infer<typeof createAdminUserSchema>;
export type UpdateAdminUserSchema = z.infer<typeof updateAdminUserSchema>;
export type GetSystemStatsSchema = z.infer<typeof getSystemStatsSchema>;
export type GetUserManagementSchema = z.infer<typeof getUserManagementSchema>;
export type ManageUserAccountSchema = z.infer<typeof manageUserAccountSchema>;
export type PlatformSettingsSchema = z.infer<typeof platformSettingsSchema>;
export type GetAuditLogsSchema = z.infer<typeof getAuditLogsSchema>;
export type SystemMaintenanceSchema = z.infer<typeof systemMaintenanceSchema>;
export type BackupDatabaseSchema = z.infer<typeof backupDatabaseSchema>;
export type FeatureFlagSchema = z.infer<typeof featureFlagSchema>;
