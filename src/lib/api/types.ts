// API Request and Response types

import type { ErrorCode } from '@/lib/validation/constants';

/**
 * Base API response
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: ResponseMeta;
}

/**
 * API error structure
 */
export interface ApiError {
  message: string;
  code: ErrorCode;
  details?: unknown;
  stack?: string;
}

/**
 * Response metadata
 */
export interface ResponseMeta {
  timestamp: string;
  requestId?: string;
  version?: string;
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: Pagination;
}

/**
 * Pagination metadata
 */
export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

/**
 * Base pagination params
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Upload progress callback
 */
export type UploadProgressCallback = (progress: number) => void;

/**
 * Request configuration
 */
export interface RequestConfig {
  headers?: Record<string, string>;
  timeout?: number;
  withCredentials?: boolean;
  signal?: AbortSignal;
  onUploadProgress?: UploadProgressCallback;
  params?: Record<string, unknown>;
}

/**
 * Video data from API
 */
export interface VideoData {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnailUrl: string;
  duration: number;
  views: number;
  likes: number;
  dislikes: number;
  privacy: 'public' | 'unlisted' | 'private' | 'members_only';
  categoryId: string;
  tags: string[];
  channelId: string;
  channel: {
    id: string;
    name: string;
    avatarUrl?: string;
    isVerified: boolean;
  };
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

/**
 * User data from API
 */
export interface UserData {
  id: string;
  username: string;
  email: string;
  displayName?: string;
  avatarUrl?: string;
  bio?: string;
  isVerified: boolean;
  createdAt: string;
  stats?: {
    subscribers?: number;
    videos?: number;
    totalViews?: number;
  };
}

/**
 * Channel data from API
 */
export interface ChannelData {
  id: string;
  name: string;
  handle: string;
  description?: string;
  avatarUrl?: string;
  bannerUrl?: string;
  isVerified: boolean;
  subscriberCount: number;
  videoCount: number;
  totalViews: number;
  createdAt: string;
}

/**
 * Comment data from API
 */
export interface CommentData {
  id: string;
  content: string;
  userId: string;
  user: {
    id: string;
    username: string;
    avatarUrl?: string;
  };
  videoId: string;
  parentId?: string;
  likes: number;
  dislikes: number;
  replyCount: number;
  isPinned: boolean;
  isHearted: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Stream data from API
 */
export interface StreamData {
  id: string;
  title: string;
  description?: string;
  streamUrl: string;
  thumbnailUrl?: string;
  status: 'scheduled' | 'live' | 'ended';
  viewerCount: number;
  peakViewerCount: number;
  channelId: string;
  channel: {
    id: string;
    name: string;
    avatarUrl?: string;
  };
  scheduledStartTime?: string;
  actualStartTime?: string;
  endTime?: string;
  createdAt: string;
}

/**
 * Playlist data from API
 */
export interface PlaylistData {
  id: string;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  privacy: 'public' | 'unlisted' | 'private';
  videoCount: number;
  channelId: string;
  channel: {
    id: string;
    name: string;
  };
  createdAt: string;
  updatedAt: string;
}

/**
 * Notification data from API
 */
export interface NotificationData {
  id: string;
  type: string;
  title: string;
  message: string;
  actionUrl?: string;
  isRead: boolean;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  createdAt: string;
}

/**
 * Subscription plan data from API
 */
export interface SubscriptionPlanData {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  interval: 'day' | 'week' | 'month' | 'year';
  intervalCount: number;
  trialDays?: number;
  features: string[];
  isActive: boolean;
}

/**
 * Analytics data from API
 */
export interface AnalyticsData {
  metric: string;
  value: number;
  change?: number;
  changePercentage?: number;
  period: {
    start: string;
    end: string;
  };
  breakdown?: Array<{
    label: string;
    value: number;
  }>;
}

/**
 * Search results from API
 */
export interface SearchResults {
  videos?: VideoData[];
  channels?: ChannelData[];
  playlists?: PlaylistData[];
  users?: UserData[];
  total: number;
  query: string;
}

/**
 * Upload status
 */
export interface UploadStatus {
  id: string;
  status: 'uploading' | 'processing' | 'completed' | 'failed';
  progress: number;
  error?: string;
}

/**
 * Webhook data from API
 */
export interface WebhookData {
  id: string;
  url: string;
  events: string[];
  isActive: boolean;
  secret: string;
  createdAt: string;
  lastTriggered?: string;
}

/**
 * Authentication tokens
 */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
}

/**
 * Login response
 */
export type LoginResponse = ApiResponse<{
  user: UserData;
  tokens: AuthTokens;
}>;

/**
 * Refresh token response
 */
export type RefreshTokenResponse = ApiResponse<{
  tokens: AuthTokens;
}>;
