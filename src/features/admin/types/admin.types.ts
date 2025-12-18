// Admin feature types

import type { User, UserRole } from '@/types/entities/user.types';
import type { PaginatedData } from '@/types/api/pagination.types';

// Admin dashboard types
export interface AdminDashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalVideos: number;
  totalStreams: number;
  totalChannels: number;
  totalRevenue: number;
  monthlyRevenue: number;
  storageUsed: number;
  bandwidthUsed: number;
  averageWatchTime: number;
  conversionRate: number;
  churnRate: number;
}

export interface AdminDashboardChart {
  id: string;
  title: string;
  type: 'line' | 'bar' | 'pie' | 'doughnut' | 'area';
  data: AdminChartData;
  timeRange: TimeRange;
}

export interface AdminChartData {
  labels: string[];
  datasets: AdminChartDataset[];
}

export interface AdminChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string;
  borderWidth?: number;
  fill?: boolean;
}

export type TimeRange = 'today' | 'week' | 'month' | 'quarter' | 'year' | 'custom';

// User management
export interface AdminUserListItem extends User {
  lastActivity: Date;
  totalWatchTime: number;
  subscriptionStatus: 'active' | 'inactive' | 'cancelled' | 'expired';
  accountStatus: 'active' | 'suspended' | 'banned' | 'pending';
}

export interface AdminUserFilter {
  role?: UserRole[];
  accountStatus?: AdminUserListItem['accountStatus'][];
  subscriptionStatus?: AdminUserListItem['subscriptionStatus'][];
  createdFrom?: Date;
  createdTo?: Date;
  search?: string;
}

export interface AdminUserAction {
  type: 'suspend' | 'ban' | 'activate' | 'delete' | 'changeRole';
  userId: string;
  reason?: string;
  duration?: number; // en días
  newRole?: UserRole;
}

export interface AdminUserBulkAction {
  action: AdminUserAction['type'];
  userIds: string[];
  reason?: string;
}

// Content management
export interface AdminContentListItem {
  id: string;
  type: 'video' | 'stream' | 'channel';
  title: string;
  author: {
    id: string;
    name: string;
    email: string;
  };
  status: ContentStatus;
  views: number;
  reports: number;
  createdAt: Date;
  updatedAt: Date;
  moderationStatus: ModerationStatus;
}

export enum ContentStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  UNLISTED = 'unlisted',
  PRIVATE = 'private',
  ARCHIVED = 'archived',
  DELETED = 'deleted',
}

export enum ModerationStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  FLAGGED = 'flagged',
  UNDER_REVIEW = 'under_review',
}

export interface AdminContentFilter {
  type?: AdminContentListItem['type'][];
  status?: ContentStatus[];
  moderationStatus?: ModerationStatus[];
  authorId?: string;
  createdFrom?: Date;
  createdTo?: Date;
  minViews?: number;
  maxViews?: number;
  hasReports?: boolean;
  search?: string;
}

export interface AdminContentAction {
  type: 'approve' | 'reject' | 'flag' | 'delete' | 'archive' | 'publish';
  contentId: string;
  contentType: 'video' | 'stream' | 'channel';
  reason?: string;
  notifyAuthor?: boolean;
}

// Reports management
export interface AdminReport {
  id: string;
  type: ReportType;
  targetType: 'user' | 'video' | 'stream' | 'comment' | 'channel';
  targetId: string;
  targetTitle?: string;
  reportedBy: {
    id: string;
    name: string;
    email: string;
  };
  reason: string;
  description?: string;
  evidence?: string[];
  status: ReportStatus;
  priority: ReportPriority;
  assignedTo?: string;
  resolution?: string;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
}

export enum ReportType {
  SPAM = 'spam',
  INAPPROPRIATE = 'inappropriate',
  COPYRIGHT = 'copyright',
  HARASSMENT = 'harassment',
  VIOLENCE = 'violence',
  HATE_SPEECH = 'hate_speech',
  MISINFORMATION = 'misinformation',
  OTHER = 'other',
}

export enum ReportStatus {
  PENDING = 'pending',
  INVESTIGATING = 'investigating',
  RESOLVED = 'resolved',
  DISMISSED = 'dismissed',
}

export enum ReportPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}

export interface AdminReportFilter {
  type?: ReportType[];
  targetType?: AdminReport['targetType'][];
  status?: ReportStatus[];
  priority?: ReportPriority[];
  assignedTo?: string;
  createdFrom?: Date;
  createdTo?: Date;
  search?: string;
}

export interface AdminReportAction {
  reportId: string;
  action: 'resolve' | 'dismiss' | 'escalate' | 'assign';
  resolution?: string;
  assignTo?: string;
  notifyReporter?: boolean;
  notifyTarget?: boolean;
}

// System settings
export interface AdminSystemSettings {
  general: AdminGeneralSettings;
  security: AdminSecuritySettings;
  email: AdminEmailSettings;
  storage: AdminStorageSettings;
  streaming: AdminStreamingSettings;
  monetization: AdminMonetizationSettings;
  moderation: AdminModerationSettings;
}

export interface AdminGeneralSettings {
  siteName: string;
  siteUrl: string;
  supportEmail: string;
  defaultLanguage: string;
  allowedLanguages: string[];
  timezone: string;
  maintenanceMode: boolean;
  registrationEnabled: boolean;
  guestBrowsing: boolean;
}

export interface AdminSecuritySettings {
  requireEmailVerification: boolean;
  passwordMinLength: number;
  passwordRequireUppercase: boolean;
  passwordRequireLowercase: boolean;
  passwordRequireNumbers: boolean;
  passwordRequireSpecialChars: boolean;
  sessionTimeout: number;
  maxLoginAttempts: number;
  enableTwoFactor: boolean;
  allowedIpRanges?: string[];
  blockedIpRanges?: string[];
}

export interface AdminEmailSettings {
  provider: 'smtp' | 'sendgrid' | 'ses' | 'mailgun';
  fromEmail: string;
  fromName: string;
  smtpHost?: string;
  smtpPort?: number;
  smtpUsername?: string;
  smtpPassword?: string;
  apiKey?: string;
  enableNotifications: boolean;
}

export interface AdminStorageSettings {
  provider: 'local' | 's3' | 'gcs' | 'azure';
  bucket?: string;
  region?: string;
  endpoint?: string;
  accessKeyId?: string;
  secretAccessKey?: string;
  maxFileSize: number;
  allowedFileTypes: string[];
  storagePath: string;
}

export interface AdminStreamingSettings {
  enabled: boolean;
  maxBitrate: number;
  maxResolution: string;
  enableAdaptiveBitrate: boolean;
  enableDVR: boolean;
  dvrWindowSize: number;
  maxStreamDuration: number;
  enableTranscoding: boolean;
  transcodingProfiles: string[];
}

export interface AdminMonetizationSettings {
  enabled: boolean;
  currency: string;
  paymentProvider: 'stripe' | 'paypal' | 'braintree';
  commissionRate: number;
  minimumPayout: number;
  payoutSchedule: 'daily' | 'weekly' | 'monthly';
  enableSubscriptions: boolean;
  enableDonations: boolean;
  enableAds: boolean;
}

export interface AdminModerationSettings {
  autoModeration: boolean;
  requireApprovalForNewContent: boolean;
  requireApprovalForNewUsers: boolean;
  profanityFilter: boolean;
  bannedWords: string[];
  maxReportsBeforeAutoFlag: number;
  enableCopyrightDetection: boolean;
}

// Audit log
export interface AdminAuditLog {
  id: string;
  action: string;
  actor: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
  };
  target?: {
    id: string;
    type: string;
    name?: string;
  };
  changes?: Record<string, { old: unknown; new: unknown }>;
  metadata?: Record<string, unknown>;
  ipAddress: string;
  userAgent: string;
  createdAt: Date;
}

export interface AdminAuditLogFilter {
  action?: string[];
  actorId?: string;
  targetType?: string[];
  targetId?: string;
  dateFrom?: Date;
  dateTo?: Date;
  search?: string;
}

// Analytics
export interface AdminAnalytics {
  period: TimeRange;
  metrics: AdminAnalyticsMetrics;
  charts: AdminDashboardChart[];
  topContent: AdminTopContent[];
  topUsers: AdminTopUser[];
}

export interface AdminAnalyticsMetrics {
  totalViews: number;
  totalWatchTime: number;
  averageWatchTime: number;
  totalRevenue: number;
  newUsers: number;
  activeUsers: number;
  retentionRate: number;
  engagementRate: number;
}

export interface AdminTopContent {
  id: string;
  type: 'video' | 'stream' | 'channel';
  title: string;
  author: string;
  views: number;
  watchTime: number;
  revenue?: number;
}

export interface AdminTopUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  totalViews: number;
  totalWatchTime: number;
  totalRevenue?: number;
  contentCount: number;
}

// API responses
export type AdminUsersResponse = PaginatedData<AdminUserListItem>;
export type AdminContentResponse = PaginatedData<AdminContentListItem>;
export type AdminReportsResponse = PaginatedData<AdminReport>;
export type AdminAuditLogsResponse = PaginatedData<AdminAuditLog>;
