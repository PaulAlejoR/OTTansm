// Validation constants and enums

// Video constants
export const VIDEO_CONSTANTS = {
  MAX_TITLE_LENGTH: 100,
  MAX_DESCRIPTION_LENGTH: 5000,
  MIN_DURATION: 1, // segundos
  MAX_DURATION: 43200, // 12 horas
  MAX_FILE_SIZE: 10737418240, // 10GB en bytes
  MAX_TAGS: 30,
  ALLOWED_FORMATS: ['mp4', 'webm', 'mov', 'avi', 'mkv', 'flv'],
  ALLOWED_QUALITIES: ['144p', '240p', '360p', '480p', '720p', '1080p', '1440p', '2160p'] as const,
} as const;

// User constants
export const USER_CONSTANTS = {
  MIN_USERNAME_LENGTH: 3,
  MAX_USERNAME_LENGTH: 30,
  MIN_PASSWORD_LENGTH: 8,
  MAX_PASSWORD_LENGTH: 128,
  MAX_BIO_LENGTH: 500,
  USERNAME_REGEX: /^[a-zA-Z0-9_-]+$/,
  MAX_BLOCKED_USERS: 1000,
} as const;

// Comment constants
export const COMMENT_CONSTANTS = {
  MAX_COMMENT_LENGTH: 10000,
  MAX_NESTED_LEVEL: 5,
  MAX_MENTIONS: 10,
} as const;

// Stream constants
export const STREAM_CONSTANTS = {
  MAX_TITLE_LENGTH: 100,
  MAX_DESCRIPTION_LENGTH: 5000,
  MIN_BITRATE: 500, // kbps
  MAX_BITRATE: 50000, // kbps
  ALLOWED_PROTOCOLS: ['RTMP', 'HLS', 'DASH', 'WebRTC'] as const,
  MAX_CHAT_MESSAGE_LENGTH: 500,
} as const;

// Channel constants
export const CHANNEL_CONSTANTS = {
  MIN_NAME_LENGTH: 3,
  MAX_NAME_LENGTH: 100,
  MAX_DESCRIPTION_LENGTH: 5000,
  MAX_HANDLE_LENGTH: 30,
  HANDLE_REGEX: /^[a-zA-Z0-9_-]+$/,
} as const;

// Content moderation reasons
export const REPORT_REASONS = [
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
] as const;

export type ReportReason = (typeof REPORT_REASONS)[number];

// Moderation actions
export const MODERATION_ACTIONS = [
  'remove',
  'age_restrict',
  'demonetize',
  'strike',
  'suspend',
  'ban',
  'restrict',
  'warn',
  'approve',
] as const;

export type ModerationAction = (typeof MODERATION_ACTIONS)[number];

// Notification types
export const NOTIFICATION_TYPES = [
  'video_upload',
  'live_stream',
  'comment_reply',
  'mention',
  'like',
  'new_subscriber',
  'subscription_renewal',
  'payment_failed',
  'channel_update',
  'community_post',
  'custom',
] as const;

export type NotificationType = (typeof NOTIFICATION_TYPES)[number];

// Video privacy levels
export const VIDEO_PRIVACY_LEVELS = ['public', 'unlisted', 'private', 'members_only'] as const;

export type VideoPrivacy = (typeof VIDEO_PRIVACY_LEVELS)[number];

// Video categories (ejemplo, ajustar según necesidad)
export const VIDEO_CATEGORIES = [
  'entertainment',
  'music',
  'gaming',
  'sports',
  'news',
  'education',
  'science',
  'technology',
  'howto',
  'comedy',
  'film',
  'animation',
  'autos',
  'pets',
  'travel',
  'people',
  'nonprofit',
] as const;

export type VideoCategory = (typeof VIDEO_CATEGORIES)[number];

// Subscription intervals
export const SUBSCRIPTION_INTERVALS = ['day', 'week', 'month', 'year'] as const;

export type SubscriptionInterval = (typeof SUBSCRIPTION_INTERVALS)[number];

// Payment providers
export const PAYMENT_PROVIDERS = [
  'stripe',
  'paypal',
  'bank_transfer',
  'crypto',
  'mobile_payment',
] as const;

export type PaymentProvider = (typeof PAYMENT_PROVIDERS)[number];

// Stream quality presets
export const STREAM_QUALITY_PRESETS = {
  '1080p60': { width: 1920, height: 1080, fps: 60, bitrate: 6000 },
  '1080p': { width: 1920, height: 1080, fps: 30, bitrate: 4500 },
  '720p60': { width: 1280, height: 720, fps: 60, bitrate: 4500 },
  '720p': { width: 1280, height: 720, fps: 30, bitrate: 2500 },
  '480p': { width: 854, height: 480, fps: 30, bitrate: 1000 },
  '360p': { width: 640, height: 360, fps: 30, bitrate: 600 },
} as const;

// Language codes (ISO 639-1)
export const SUPPORTED_LANGUAGES = [
  'es', // Español
  'en', // English
  'pt', // Português
  'fr', // Français
  'de', // Deutsch
  'it', // Italiano
  'ja', // 日本語
  'ko', // 한국어
  'zh', // 中文
  'ru', // Русский
  'ar', // العربية
  'hi', // हिन्दी
] as const;

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

// Error codes
export const ERROR_CODES = {
  // Authentication errors
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  EMAIL_ALREADY_EXISTS: 'EMAIL_ALREADY_EXISTS',
  USERNAME_TAKEN: 'USERNAME_TAKEN',
  INVALID_TOKEN: 'INVALID_TOKEN',
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',

  // Authorization errors
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  INSUFFICIENT_PERMISSIONS: 'INSUFFICIENT_PERMISSIONS',

  // Resource errors
  NOT_FOUND: 'NOT_FOUND',
  RESOURCE_DELETED: 'RESOURCE_DELETED',
  DUPLICATE_RESOURCE: 'DUPLICATE_RESOURCE',

  // Validation errors
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  INVALID_FORMAT: 'INVALID_FORMAT',
  REQUIRED_FIELD: 'REQUIRED_FIELD',

  // Rate limiting
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  QUOTA_EXCEEDED: 'QUOTA_EXCEEDED',

  // Video processing
  UPLOAD_FAILED: 'UPLOAD_FAILED',
  PROCESSING_FAILED: 'PROCESSING_FAILED',
  INVALID_VIDEO_FORMAT: 'INVALID_VIDEO_FORMAT',
  VIDEO_TOO_LARGE: 'VIDEO_TOO_LARGE',

  // Payment errors
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  INVALID_PAYMENT_METHOD: 'INVALID_PAYMENT_METHOD',
  SUBSCRIPTION_EXPIRED: 'SUBSCRIPTION_EXPIRED',

  // Server errors
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  DATABASE_ERROR: 'DATABASE_ERROR',
} as const;

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

// HTTP status codes mapping
export const HTTP_STATUS_CODES = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

// Pagination defaults
export const PAGINATION_DEFAULTS = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
} as const;

// File upload limits
export const UPLOAD_LIMITS = {
  MAX_VIDEO_SIZE: 10737418240, // 10GB
  MAX_IMAGE_SIZE: 10485760, // 10MB
  MAX_THUMBNAIL_SIZE: 2097152, // 2MB
  MAX_AVATAR_SIZE: 5242880, // 5MB
  MAX_BANNER_SIZE: 10485760, // 10MB
  ALLOWED_IMAGE_FORMATS: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
  ALLOWED_VIDEO_FORMATS: ['mp4', 'webm', 'mov', 'avi', 'mkv'],
} as const;

// Cache TTL (Time To Live) in seconds
export const CACHE_TTL = {
  SHORT: 60, // 1 minuto
  MEDIUM: 300, // 5 minutos
  LONG: 3600, // 1 hora
  VERY_LONG: 86400, // 24 horas
} as const;

// Regex patterns
export const REGEX_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  USERNAME: /^[a-zA-Z0-9_-]{3,30}$/,
  URL: /^https?:\/\/.+/,
  HEX_COLOR: /^#[0-9A-Fa-f]{6}$/,
  SLUG: /^[a-z0-9-]+$/,
  YOUTUBE_VIDEO_ID: /^[a-zA-Z0-9_-]{11}$/,
  VIMEO_VIDEO_ID: /^\d+$/,
} as const;
