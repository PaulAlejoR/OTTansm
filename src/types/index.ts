// Main type exports
export * from './common.types';
export * from './utility.types';
export * from './perfiles';

// Authentication & Authorization
export * from './auth.types';

// Administration - excluir Permission y PermissionAction que están en auth.types
export {
  type AdminUser,
  type AdminRole,
  type AdminPermission,
  type AdminDashboardStats,
  type SystemHealth,
  type SystemMetrics,
  type AuditLog,
  type AdminSettings,
  type AdminNotification,
  RoleLevel,
  AdminSection,
  AdminAction,
} from './admin.types';

// Configuration
export * from './config.types';

// Moderation - excluir ContentStatus que puede estar en otros archivos
export {
  type Report,
  type ModerationAction as ModerationActionType,
  type ContentModeration,
  type ModerationStats,
  type ModerationLog,
  type ModerationRule,
  type AutoModerationConfig,
  ReportStatus,
  ReportReason,
  ModerationAction,
  ContentModerationStatus,
  RuleType,
  ActionType,
} from './moderation.types';

// Logs
export * from './logs.types';

// Schedule
export * from './schedule.types';

// Content - excluir tipos que conflictan con entities
export {
  type VideoQueryDto,
  type StreamQueryDto,
  type ChannelQueryDto,
  type CategoryQueryDto,
  type PlaylistQueryDto,
  type CreateVideoDto,
  type UpdateVideoDto,
  type CreateStreamDto,
  type UpdateStreamDto,
  type CreateChannelDto,
  type UpdateChannelDto,
  type CreateCategoryDto,
  type UpdateCategoryDto,
  type CreatePlaylistDto,
  type UpdatePlaylistDto,
  type ContentStats,
  StreamStatus,
  VideoStatus,
  ChannelStatus,
  ContentVisibility,
} from './content.types';

// Streaming - excluir tipos que conflictan
export {
  type StreamConfig,
  type StreamMetrics,
  type StreamEvent,
  type StreamChat,
  type ChatMessage,
  type StreamDonation,
  type StreamSubscription,
  type StreamKey,
  StreamType,
  StreamQuality,
  ChatMessageType,
} from './stream.types';

// Subscription & Payments - excluir SubscriptionTier que conflicta con auth.types
export {
  ChannelSubscriptionTier,
  SubscriptionStatus,
  BillingCycle,
  type ISubscriptionPlan,
  type CreateSubscriptionPlanDto,
  type UpdateSubscriptionPlanDto,
} from './subscription.types';

// Search - excluir tipos que conflictan con recommendation.types
export {
  SearchContentType,
  SearchSortBy,
  SearchSortOrder,
  VideoQualityFilter,
  type ISearchQueryDto,
  type IAutocompleteQueryDto,
  type IFacetedSearchDto,
  type ITrendingSearchDto,
  type IDiscoverContentDto,
  type ISearchHistoryQueryDto,
  type ISearchResultItem,
  type ISearchResponse,
  type IAutocompleteResponse,
  type ITrendingSearchesResponse,
  type IDiscoverResponse,
  type ISearchHistoryResponse,
  type ISearchFacet,
  type IAutocompleteSuggestion,
  type ITrendingSearchItem,
  type ISearchHistoryItem,
  type IVideoSearchResult,
  type IChannelSearchResult,
  type IPlaylistSearchResult,
  type IStreamSearchResult,
  type IDiscoverSection,
  DiscoverSectionType,
  TrendDirection,
} from './search.types';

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

// Re-export UI types - excluir ThemeConfig que está en config.types
export {
  type Toast,
  type ToastAction,
  type ModalProps,
  type DrawerProps,
  type TabItem,
  type MenuItem,
  type BreadcrumbItem,
  type TableColumn,
  type TableRow,
  type SortConfig,
  type FilterConfig,
  ToastType,
  ModalSize,
  DrawerPosition,
} from './ui';
