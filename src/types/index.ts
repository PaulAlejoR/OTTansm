// Main type exports
export * from './common.types';
export * from './utility.types';
export * from './perfiles';

// Authentication & Authorization
export * from './auth.types';

// Subscription & Payments
export * from './subscription.types';

// Search
export * from './search.types';

// Video Player
export * from './player.types';

// Analytics - excluir DeviceType que ya está en auth.types
export {
  type AnalyticsEvent,
  EventType,
  type EventContext,
  type PageContext,
  type DeviceContext,
  type UserContext,
  type SessionContext,
  type LocationContext,
  type PerformanceMetrics,
} from './analytics.types';

// Downloads & Offline
export * from './download.types';

// Recommendations & Discovery
export * from './recommendation.types';

// Social & Sharing
export * from './social.types';

// Re-export all entity types
export * from './entities';

// Re-export all API types - excluir conflictos con auth.types
export {
  type PaginatedResponse,
  type Pagination,
  type ApiResponseError,
  HttpStatus,
  type ApiRequestConfig,
  type QueryParams,
  type UploadProgress,
  type PaginationParams,
  type PaginationMeta,
  type PaginatedData,
  type CursorPaginationParams,
  type CursorPaginationMeta,
  type CursorPaginatedData,
} from './api';

// Re-export all form types
export * from './form';

// Re-export all UI types
export * from './ui';
