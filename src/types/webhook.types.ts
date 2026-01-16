/**
 * Webhook Types
 * Based on WEBHOOK.md documentation
 */

// ============================================================================
// ENUMS
// ============================================================================

export enum WebhookStatus {
  ACTIVE = 'active',
  PAUSED = 'paused',
  FAILED = 'failed',
  DISABLED = 'disabled',
}

export enum WebhookAuthType {
  NONE = 'none',
  BASIC = 'basic',
  BEARER = 'bearer',
  API_KEY = 'api_key',
  HMAC_SHA256 = 'hmac_sha256',
  HMAC_SHA512 = 'hmac_sha512',
}

// ============================================================================
// EVENT TYPES
// ============================================================================

export enum WebhookEventCategory {
  VIDEO = 'video',
  USER = 'user',
  CHANNEL = 'channel',
  COMMENT = 'comment',
  PAYMENT = 'payment',
  STREAM = 'stream',
}

// Video Events
export const VIDEO_EVENTS = [
  'video.created',
  'video.updated',
  'video.deleted',
  'video.published',
  'video.unpublished',
  'video.processing.started',
  'video.processing.completed',
  'video.processing.failed',
] as const;

// User Events
export const USER_EVENTS = [
  'user.created',
  'user.updated',
  'user.deleted',
  'user.verified',
  'user.suspended',
  'user.login',
  'user.logout',
] as const;

// Channel Events
export const CHANNEL_EVENTS = [
  'channel.created',
  'channel.updated',
  'channel.deleted',
  'channel.subscribed',
  'channel.unsubscribed',
] as const;

// Comment Events
export const COMMENT_EVENTS = [
  'comment.created',
  'comment.updated',
  'comment.deleted',
  'comment.flagged',
] as const;

// Payment Events
export const PAYMENT_EVENTS = [
  'payment.completed',
  'payment.failed',
  'payment.refunded',
  'subscription.created',
  'subscription.renewed',
  'subscription.cancelled',
  'subscription.expired',
] as const;

// Stream Events
export const STREAM_EVENTS = [
  'stream.started',
  'stream.ended',
  'stream.viewer.joined',
  'stream.viewer.left',
] as const;

// All Events
export const ALL_WEBHOOK_EVENTS = [
  ...VIDEO_EVENTS,
  ...USER_EVENTS,
  ...CHANNEL_EVENTS,
  ...COMMENT_EVENTS,
  ...PAYMENT_EVENTS,
  ...STREAM_EVENTS,
] as const;

export type WebhookEventType = (typeof ALL_WEBHOOK_EVENTS)[number];

// ============================================================================
// ENTITIES
// ============================================================================

/**
 * Webhook Entity
 */
export interface IWebhookEntity {
  id: string;
  userId?: string | null;
  name: string;
  description?: string | null;
  url: string;
  events: string[];
  secret?: string | null;
  authType?: WebhookAuthType | null;
  isActive: boolean;
  status: WebhookStatus;
  retryEnabled: boolean;
  maxRetries: number;
  timeoutSeconds: number;
  totalDeliveries: number;
  successfulDeliveries: number;
  failedDeliveries: number;
  lastDeliveryAt?: string | null;
  lastDeliveryStatus?: string | null;
  lastError?: string | null;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

/**
 * Webhook with User Entity
 */
export interface IWebhookWithUserEntity extends IWebhookEntity {
  user?: {
    id: string;
    username: string;
    email: string;
  } | null;
}

/**
 * Webhook Delivery Entity
 */
export interface IWebhookDeliveryEntity {
  id: string;
  webhookId: string;
  eventType: string;
  payload: Record<string, unknown>;
  statusCode: number;
  response?: string | null;
  requestHeaders: Record<string, string>;
  responseHeaders?: Record<string, string> | null;
  durationMs: number;
  success: boolean;
  error?: string | null;
  attempt: number;
  deliveredAt: string;
}

/**
 * Webhook Statistics Entity
 */
export interface IWebhookStatisticsEntity {
  total: number;
  active: number;
  paused: number;
  failed: number;
  totalDeliveries: number;
  successfulDeliveries: number;
  failedDeliveries: number;
  successRate: number;
  avgResponseTime: number;
  byEventType: Record<string, number>;
  byStatus: Record<string, number>;
}

/**
 * Webhook Test Result Entity
 */
export interface IWebhookTestResultEntity {
  success: boolean;
  statusCode: number;
  response?: string;
  durationMs: number;
  error?: string;
  request: {
    url: string;
    method: string;
    headers: Record<string, string>;
    body: Record<string, unknown>;
  };
}

/**
 * Send Result Entity
 */
export interface ISendResultEntity {
  totalWebhooks: number;
  queued: number;
  skipped: number;
  eventType: string;
}

/**
 * Webhook Event Info
 */
export interface IWebhookEventInfo {
  name: string;
  description: string;
  category: string;
}

/**
 * Webhook Event Schema
 */
export interface IWebhookEventSchema {
  event: string;
  description: string;
  schema: {
    type: string;
    properties: Record<string, unknown>;
  };
  example: Record<string, unknown>;
}

// ============================================================================
// DTOs
// ============================================================================

/**
 * Auth Credentials for webhook
 */
export interface IWebhookAuthCredentials {
  username?: string;
  password?: string;
  token?: string;
  apiKey?: string;
  headerName?: string;
}

/**
 * Create Webhook DTO
 */
export interface ICreateWebhookDto {
  name: string;
  description?: string;
  url: string;
  events: string[];
  secret?: string;
  authType?: WebhookAuthType;
  authCredentials?: IWebhookAuthCredentials;
  retryEnabled?: boolean;
  maxRetries?: number;
  timeoutSeconds?: number;
  metadata?: Record<string, unknown>;
}

/**
 * Update Webhook DTO
 */
export interface IUpdateWebhookDto {
  name?: string;
  description?: string;
  url?: string;
  events?: string[];
  secret?: string;
  authType?: WebhookAuthType;
  authCredentials?: Record<string, string>;
  retryEnabled?: boolean;
  maxRetries?: number;
  timeoutSeconds?: number;
  isActive?: boolean;
  metadata?: Record<string, unknown>;
}

/**
 * Test Webhook DTO
 */
export interface ITestWebhookDto {
  eventType?: string;
  payload?: Record<string, unknown>;
}

/**
 * Webhook Query DTO
 */
export interface IWebhookQueryDto {
  page?: number;
  limit?: number;
  status?: WebhookStatus;
  event?: string;
  isActive?: boolean;
  search?: string;
  sortBy?: 'createdAt' | 'name' | 'lastDeliveryAt';
  sortOrder?: 'asc' | 'desc';
}

/**
 * Delivery Query DTO
 */
export interface IDeliveryQueryDto {
  page?: number;
  limit?: number;
  webhookId?: string;
  eventType?: string;
  success?: boolean;
  fromDate?: string;
  toDate?: string;
}

/**
 * Admin Send Event DTO
 */
export interface IAdminSendEventDto {
  eventType: string;
  payload: Record<string, unknown>;
}

// ============================================================================
// RESPONSES
// ============================================================================

/**
 * Webhook List Response
 */
export interface IWebhookListResponse {
  data: IWebhookEntity[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Webhook Delivery List Response
 */
export interface IWebhookDeliveryListResponse {
  data: IWebhookDeliveryEntity[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Webhook Events Response
 */
export interface IWebhookEventsResponse {
  events: IWebhookEventInfo[];
  categories: string[];
}

/**
 * Admin Webhooks List Response
 */
export interface IAdminWebhooksListResponse {
  data: IWebhookWithUserEntity[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Cleanup Result Response
 */
export interface ICleanupResultResponse {
  deletedCount: number;
  message: string;
}
