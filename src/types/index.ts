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

// Social & Sharing - export as namespace to avoid conflicts
import * as socialTypes from './social.types';
export { socialTypes };

// Re-export all entity types - export as namespace to avoid conflicts  
import * as entityTypes from './entities';
export { entityTypes };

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

// Payment types
export * from './payment.types';

// Billing types
export * from './billing.types';

// Email types
export * from './email.types';

// Chat types
export * from './chat.types';

// Comment types - using named exports to avoid conflicts
export type {
  IComment,
  ICommentWithRelations,
  CommentStatus,
  CommentSortBy,
  // Note: ICommentReport, ReportQueryDto, ResolveReportDto conflict with reporting.types
  CreateCommentDto,
  UpdateCommentDto,
  ReplyCommentDto,
  CommentQueryDto,
  RepliesQueryDto,
  CommentReactionDto,
  AdminUpdateCommentDto,
  HighlightCommentDto,
  ModerationActionDto,
  BulkModerationDto,
  PaginatedCommentsResponse,
  ICommentStats,
  IVideoCommentStats,
  ReportCommentDto,
  PaginatedReportsResponse,
  PendingReportsCountResponse,
} from './comment.types';

// Re-export comment report types with aliases to avoid conflicts
export type {
  ICommentReport as ICommentReportType,
  ReportQueryDto as CommentReportQueryDto,
  ResolveReportDto as CommentResolveReportDto,
} from './comment.types';

// EPG types
export * from './epg.types';

// SMS types
export * from './sms.types';

// Ads types - exclude DeviceType (conflicts with auth.types and analytics.types) and AdType (conflicts with player.types)
export {
  AdStatus,
  CampaignStatus,
  AdSlotType,
  type IAd,
  type IAdImpression,
  type IAdStats,
  type IAdPreview,
  type ICampaign,
  type ICampaignStats,
  type ICampaignBudget,
  type IAdsOverview,
  type IRealTimeMetrics,
  type IAdTrends,
  type IVideoAdAnalytics,
  type IChannelAdAnalytics,
  type IAdRevenue,
  type ICreatorRevenue,
  type IEstimatedRevenue,
  type IAdvertiserSpend,
  type IPayoutInfo,
  type IAdDecisionResponse,
  type IAudienceEstimate,
  type ITargetingSuggestion,
  type CreateAdDto,
  type UpdateAdDto,
  type UpdateAdStatusDto,
  type BulkUpdateStatusDto,
  type AdsQueryDto,
  type CreateCampaignDto,
  type UpdateCampaignDto,
  type CampaignsQueryDto,
  type RecordImpressionDto,
  type RecordClickDto,
  type RecordConversionDto,
  type AdDecisionRequestDto,
  type AnalyticsQueryDto,
  type AudienceEstimateDto,
  type AdsResponse,
  type CampaignsResponse,
} from './ads.types';

// Re-export ads specific types with aliases
export { AdType as AdsAdType, DeviceType as AdsDeviceType } from './ads.types';

// Scheduler types - exclude ScheduleType (conflicts with schedule.types)
export {
  JobType,
  JobStatus,
  type ISchedulerJob,
  type ISchedulerStatistics,
  type IUpcomingJob,
  type IJobExecutionResult,
  type IJobExecutionHistory,
  type CreateSchedulerJobDto,
  type CreateOneTimeJobDto,
  type CreateRecurringJobDto,
  type CreateCronJobDto,
  type UpdateSchedulerJobDto,
  type RunJobNowDto,
  type PauseJobDto,
  type RescheduleJobDto,
  type UpdatePayloadDto,
  type BulkUpdateJobsDto,
  type SchedulerJobQueryDto,
  type ISchedulerJobsResponse,
  type ISchedulerStatisticsResponse,
  type ISchedulerJobResponse,
  type IJobExecutionResponse,
  type IJobExecutionHistoryResponse,
} from './scheduler.types';

// Re-export scheduler ScheduleType with alias
export { ScheduleType as SchedulerScheduleType } from './scheduler.types';

// Reporting types
export * from './reporting.types';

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
