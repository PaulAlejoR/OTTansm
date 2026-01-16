/**
 * Analytics Service Exports
 * Re-exporta todas las funciones, tipos y hooks del módulo de analytics
 */

// API Functions
export * from './analytics.api';

// Types (re-exported from types folder)
export type {
  // Enums
  AnalyticsEventType,
  DeviceType,
  TimeGranularity,
  MetricType,
  ReportStatus,
  ExportFormat,
  DashboardType,
  FilterOperator,
  // Interfaces
  IAnalyticsEvent,
  IWatchHistory,
  IVideoStats,
  IRealTimeMetrics,
  IAudienceAnalytics,
  IGeographyData,
  IDeviceData,
  IRetentionAnalytics,
  IRetentionCohort,
  IKPIDashboard,
  IKPI,
  ITimeSeries,
  ITimeSeriesPoint,
  IMetricFilter,
  // DTOs
  CreateAnalyticsEventDto,
  TrackVideoEventDto,
  TrackEngagementEventDto,
  TrackPageViewDto,
  TrackSearchEventDto,
  TrackEventBatchDto,
  UpdateWatchHistoryDto,
  QueryEventsDto,
  TimeSeriesQueryDto,
  AudienceQueryDto,
  RetentionQueryDto,
  KPIQueryDto,
  VideoStatsQueryDto,
  IncrementVideoStatsDto,
  CleanupDto,
  // Responses
  IEventsResponse,
  IWatchHistoryResponse,
  IEventCountByType,
  ICleanupResponse,
  ITopVideo,
  IEventRegisteredResponse,
  IBatchEventResponse,
} from '@/types/analytics.types';
