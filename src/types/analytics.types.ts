/**
 * Analytics Types
 * Tipos, interfaces y DTOs para el módulo de analytics
 */

// ============================================================================
// ENUMS
// ============================================================================

/**
 * Tipos de eventos de analytics
 */
export enum AnalyticsEventType {
  // Eventos de video
  VIDEO_VIEW = 'video_view',
  VIDEO_START = 'video_start',
  VIDEO_PAUSE = 'video_pause',
  VIDEO_RESUME = 'video_resume',
  VIDEO_SEEK = 'video_seek',
  VIDEO_COMPLETE = 'video_complete',
  VIDEO_BUFFER = 'video_buffer',
  VIDEO_ERROR = 'video_error',
  VIDEO_QUALITY_CHANGE = 'video_quality_change',

  // Eventos de engagement
  LIKE = 'like',
  UNLIKE = 'unlike',
  DISLIKE = 'dislike',
  COMMENT = 'comment',
  SHARE = 'share',
  FAVORITE = 'favorite',
  UNFAVORITE = 'unfavorite',
  SUBSCRIBE = 'subscribe',
  UNSUBSCRIBE = 'unsubscribe',

  // Eventos de navegación
  PAGE_VIEW = 'page_view',
  SEARCH = 'search',
  CLICK = 'click',
  SCROLL = 'scroll',
  NAVIGATION = 'navigation',

  // Eventos de usuario
  USER_SIGNUP = 'user_signup',
  USER_LOGIN = 'user_login',
  USER_LOGOUT = 'user_logout',
  USER_PROFILE_UPDATE = 'user_profile_update',
  USER_SETTINGS_CHANGE = 'user_settings_change',

  // Eventos de monetización
  SUBSCRIPTION_START = 'subscription_start',
  SUBSCRIPTION_CANCEL = 'subscription_cancel',
  SUBSCRIPTION_RENEW = 'subscription_renew',
  PAYMENT_SUCCESS = 'payment_success',
  PAYMENT_FAILURE = 'payment_failure',
  AD_IMPRESSION = 'ad_impression',
  AD_CLICK = 'ad_click',
  AD_SKIP = 'ad_skip',
  AD_COMPLETE = 'ad_complete',

  // Eventos de sistema
  ERROR = 'error',
  PERFORMANCE = 'performance',
  CUSTOM = 'custom',
}

/** @deprecated Use AnalyticsEventType instead */
export enum EventType {
  PAGE_VIEW = 'page_view',
  CLICK = 'click',
  FORM_SUBMIT = 'form_submit',
  VIDEO_PLAY = 'video_play',
  VIDEO_PAUSE = 'video_pause',
  VIDEO_COMPLETE = 'video_complete',
  SEARCH = 'search',
  SHARE = 'share',
  LIKE = 'like',
  COMMENT = 'comment',
  SUBSCRIBE = 'subscribe',
  PURCHASE = 'purchase',
  ERROR = 'error',
}

/**
 * Granularidad temporal
 */
export enum TimeGranularity {
  MINUTE = 'minute',
  HOUR = 'hour',
  DAY = 'day',
  WEEK = 'week',
  MONTH = 'month',
  QUARTER = 'quarter',
  YEAR = 'year',
}

/**
 * Tipos de métricas
 */
export enum MetricType {
  COUNT = 'count',
  SUM = 'sum',
  AVERAGE = 'average',
  MIN = 'min',
  MAX = 'max',
  PERCENTILE = 'percentile',
  UNIQUE = 'unique',
  RATE = 'rate',
}

/**
 * Estados de reporte
 */
export enum ReportStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

/**
 * Formatos de exportación
 */
export enum ExportFormat {
  JSON = 'json',
  CSV = 'csv',
  XLSX = 'xlsx',
  PDF = 'pdf',
}

/**
 * Tipos de dashboard
 */
export enum DashboardType {
  ADMIN = 'admin',
  CREATOR = 'creator',
  EXECUTIVE = 'executive',
  MARKETING = 'marketing',
  CONTENT = 'content',
  CUSTOM = 'custom',
}

/**
 * Operadores de filtro
 */
export enum FilterOperator {
  EQUALS = 'eq',
  NOT_EQUALS = 'neq',
  GREATER_THAN = 'gt',
  GREATER_THAN_OR_EQUALS = 'gte',
  LESS_THAN = 'lt',
  LESS_THAN_OR_EQUALS = 'lte',
  IN = 'in',
  NOT_IN = 'nin',
  CONTAINS = 'contains',
  STARTS_WITH = 'starts_with',
  ENDS_WITH = 'ends_with',
  BETWEEN = 'between',
  IS_NULL = 'is_null',
  IS_NOT_NULL = 'is_not_null',
}

// ============================================================================
// INTERFACES - Modelos principales
// ============================================================================

/**
 * Evento de analytics completo
 */
export interface IAnalyticsEvent {
  id: string;
  userId?: string | null;
  videoId?: string | null;
  eventType: string;
  eventName: string;
  properties?: Record<string, unknown>;
  sessionId?: string | null;
  deviceId?: string | null;
  deviceType?: string | null;
  os?: string | null;
  browser?: string | null;
  ipAddress?: string | null;
  userAgent?: string | null;
  country?: string | null;
  region?: string | null;
  city?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  referrerUrl?: string | null;
  referrerDomain?: string | null;
  createdAt: string;
}

/**
 * Historial de reproducción
 */
export interface IWatchHistory {
  id: string;
  userId: string;
  videoId: string;
  progressSeconds: number;
  durationSeconds?: number;
  watchTimeSeconds: number;
  completed: boolean;
  lastWatchedAt: string;
  updatedAt?: string; // Alias for lastWatchedAt
  sessionId?: string;
  deviceType?: DeviceType;
  video?: {
    id: string;
    title: string;
    thumbnail?: string;
    thumbnailUrl?: string; // Alias for thumbnail
    slug?: string;
    duration: number;
    channel?: {
      id: string;
      name: string;
    };
    category?: {
      id: string;
      name: string;
    };
  };
}

/**
 * Estadísticas de video
 */
export interface IVideoStats {
  videoId: string;
  totalViews: number;
  uniqueViewers: number;
  totalWatchTime: number;
  averageWatchTime: number;
  completionRate: number;
  likes: number;
  dislikes: number;
  comments: number;
  shares: number;
  engagementRate: number;
}

/**
 * Métricas en tiempo real
 */
export interface IRealTimeMetrics {
  activeUsers: number;
  activeViewers: number;
  viewsLastMinute: number;
  viewsLastHour: number;
}

/**
 * Analytics de audiencia
 */
export interface IAudienceAnalytics {
  totalUsers: number;
  newUsers: number;
  returningUsers: number;
  dau: number;
  wau: number;
  mau: number;
  avgSessionDuration: number;
  geography?: IGeographyData[];
  devices?: IDeviceData[];
}

/**
 * Datos geográficos
 */
export interface IGeographyData {
  country: string;
  countryName: string;
  users: number;
  percentage: number;
  regions?: {
    region: string;
    users: number;
  }[];
}

/**
 * Datos de dispositivos
 */
export interface IDeviceData {
  deviceType: DeviceType;
  users: number;
  percentage: number;
  browsers?: {
    browser: string;
    users: number;
  }[];
  os?: {
    os: string;
    users: number;
  }[];
}

/**
 * Análisis de retención
 */
export interface IRetentionAnalytics {
  cohorts: IRetentionCohort[];
  averageRetention: number[];
}

/**
 * Cohorte de retención
 */
export interface IRetentionCohort {
  cohortDate: string;
  cohortSize: number;
  retention: number[];
}

/**
 * Dashboard de KPIs
 */
export interface IKPIDashboard {
  period: {
    startDate: string;
    endDate: string;
  };
  comparison?: {
    startDate: string;
    endDate: string;
  };
  kpis: IKPI[];
}

/**
 * KPI individual
 */
export interface IKPI {
  name: string;
  value: number;
  previousValue?: number;
  change?: number;
  changePercent?: number;
  trend: 'up' | 'down' | 'stable';
}

/**
 * Serie temporal
 */
export interface ITimeSeries {
  metric: string;
  granularity: TimeGranularity;
  data: ITimeSeriesPoint[];
}

/**
 * Punto de serie temporal
 */
export interface ITimeSeriesPoint {
  timestamp: string;
  value: number;
  metadata?: Record<string, unknown>;
}

/**
 * Filtro de métricas
 */
export interface IMetricFilter {
  field: string;
  operator: FilterOperator;
  value: unknown;
}

// ============================================================================
// DTOs - Data Transfer Objects
// ============================================================================

/**
 * DTO para crear evento de analytics
 */
export interface CreateAnalyticsEventDto {
  userId?: string;
  videoId?: string;
  eventType: string;
  eventName: string;
  properties?: Record<string, unknown>;
  sessionId?: string;
  deviceId?: string;
  deviceType?: DeviceType;
  os?: string;
  browser?: string;
  ipAddress?: string;
  userAgent?: string;
  country?: string;
  region?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  referrerUrl?: string;
  referrerDomain?: string;
}

/**
 * DTO para tracking de evento de video
 */
export interface TrackVideoEventDto {
  videoId: string;
  eventType: AnalyticsEventType;
  currentTime?: number;
  duration?: number;
  percentage?: number;
  quality?: string;
  playbackRate?: number;
  volume?: number;
  isMuted?: boolean;
  isFullscreen?: boolean;
  errorCode?: string;
  errorMessage?: string;
}

/**
 * DTO para tracking de evento de engagement
 */
export interface TrackEngagementEventDto {
  targetId: string;
  targetType: string;
  eventType: AnalyticsEventType;
  value?: number;
  commentId?: string;
  shareMethod?: string;
  sharePlatform?: string;
}

/**
 * DTO para tracking de page view
 */
export interface TrackPageViewDto {
  pageUrl: string;
  pagePath?: string;
  pageTitle?: string;
  previousPage?: string;
  timeOnPreviousPage?: number;
}

/**
 * DTO para tracking de búsqueda
 */
export interface TrackSearchEventDto {
  searchQuery: string;
  resultsCount?: number;
  filters?: Record<string, unknown>;
  clickedPosition?: number;
  clickedResultId?: string;
}

/**
 * DTO para lote de eventos
 */
export interface TrackEventBatchDto {
  events: CreateAnalyticsEventDto[];
  batchId?: string;
  clientTimestamp?: string;
}

/**
 * DTO para actualizar historial de reproducción
 */
export interface UpdateWatchHistoryDto {
  videoId: string;
  progressSeconds: number;
  durationSeconds?: number;
  watchTimeSeconds?: number;
  completed?: boolean;
  sessionId?: string;
  deviceType?: DeviceType;
}

/**
 * DTO para consultar eventos
 */
export interface QueryEventsDto {
  userId?: string;
  videoId?: string;
  channelId?: string;
  eventType?: string;
  eventTypes?: string[];
  sessionId?: string;
  deviceType?: DeviceType;
  country?: string;
  countries?: string[];
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

/**
 * DTO para consultar series temporales
 */
export interface TimeSeriesQueryDto {
  metric: string;
  startTime: string;
  endTime: string;
  granularity: TimeGranularity;
  filters?: Record<string, unknown>;
  groupBy?: string[];
  fillGaps?: boolean;
  fillValue?: number;
}

/**
 * DTO para consulta de audience
 */
export interface AudienceQueryDto {
  startDate: string;
  endDate: string;
  includeGeography?: boolean;
  includeDevices?: boolean;
}

/**
 * DTO para consulta de retention
 */
export interface RetentionQueryDto {
  startDate: string;
  endDate: string;
  cohortGranularity?: TimeGranularity;
  retentionPeriods?: number;
}

/**
 * DTO para consulta de KPIs
 */
export interface KPIQueryDto {
  startDate: string;
  endDate: string;
  comparisonStartDate?: string;
  comparisonEndDate?: string;
}

/**
 * DTO para consulta de stats de video
 */
export interface VideoStatsQueryDto {
  startDate: string;
  endDate: string;
  granularity?: TimeGranularity;
  metric?: 'views' | 'watchTime' | 'likes' | 'comments';
}

/**
 * DTO para incrementar stats de video
 */
export interface IncrementVideoStatsDto {
  views?: number;
  watchTime?: number;
  likes?: number;
  dislikes?: number;
  comments?: number;
  shares?: number;
}

/**
 * DTO para limpieza de datos
 */
export interface CleanupDto {
  retentionDays: number;
}

// ============================================================================
// RESPONSES
// ============================================================================

/**
 * Respuesta paginada de eventos
 */
export interface IEventsResponse {
  data: IAnalyticsEvent[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Respuesta paginada de historial
 */
export interface IWatchHistoryResponse {
  data: IWatchHistory[];
  history?: IWatchHistory[]; // Alias for data
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Respuesta de conteo por tipo
 */
export interface IEventCountByType {
  eventType: string;
  count: number;
}

/**
 * Respuesta de limpieza
 */
export interface ICleanupResponse {
  eventsDeleted: number;
  statsDeleted: number;
}

/**
 * Respuesta de top videos
 */
export interface ITopVideo {
  videoId: string;
  title: string;
  thumbnail?: string;
  views: number;
  watchTime: number;
  engagementRate: number;
}

/**
 * Respuesta de evento registrado
 */
export interface IEventRegisteredResponse {
  success: boolean;
  eventId: string;
}

/**
 * Respuesta de lote de eventos
 */
export interface IBatchEventResponse {
  success: boolean;
  processed: number;
  failed: number;
  eventIds: string[];
}

// ============================================================================
// LEGACY - Interfaces existentes (mantener compatibilidad)
// ============================================================================

export interface AnalyticsEvent {
  id: string;
  userId?: string;
  sessionId: string;
  eventType: EventType;
  eventName: string;
  timestamp: string;
  properties?: Record<string, unknown>;
  context: EventContext;
}

export interface EventContext {
  page: PageContext;
  device: DeviceContext;
  user?: UserContext;
  session: SessionContext;
  location?: LocationContext;
}

export interface PageContext {
  url: string;
  path: string;
  title: string;
  referrer?: string;
  search?: string;
}

export interface DeviceContext {
  type: DeviceType;
  os: string;
  osVersion: string;
  browser: string;
  browserVersion: string;
  screenWidth: number;
  screenHeight: number;
  userAgent: string;
}

export enum DeviceType {
  DESKTOP = 'desktop',
  MOBILE = 'mobile',
  TABLET = 'tablet',
  TV = 'tv',
  CONSOLE = 'console',
}

export interface UserContext {
  id: string;
  email?: string;
  username?: string;
  role?: string;
  subscriptionPlan?: string;
}

export interface SessionContext {
  id: string;
  startedAt: string;
  duration: number;
  pageViews: number;
  events: number;
}

export interface LocationContext {
  country: string;
  region: string;
  city: string;
  timezone: string;
  latitude?: number;
  longitude?: number;
}

export interface AnalyticsMetrics {
  pageViews: number;
  uniqueVisitors: number;
  sessions: number;
  averageSessionDuration: number;
  bounceRate: number;
  conversionRate: number;
  eventsTracked: number;
}

export interface TimeSeriesMetric {
  date: string;
  value: number;
  label?: string;
}

export interface PerformanceMetrics {
  pageLoadTime: number;
  domContentLoaded: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  firstInputDelay: number;
  cumulativeLayoutShift: number;
  timeToInteractive: number;
}

export interface VideoAnalyticsMetrics {
  videoId: string;
  totalViews: number;
  uniqueViews: number;
  averageWatchTime: number;
  averageWatchPercentage: number;
  completionRate: number;
  engagementRate: number;
  likes: number;
  shares: number;
  comments: number;
  clickThroughRate: number;
}

export interface AudienceMetrics {
  totalUsers: number;
  activeUsers: number;
  newUsers: number;
  returningUsers: number;
  demographics: DemographicMetrics;
  interests: InterestMetrics[];
  devices: DeviceMetrics[];
}

export interface DemographicMetrics {
  ageGroups: Record<string, number>;
  genders: Record<string, number>;
  countries: Record<string, number>;
  languages: Record<string, number>;
}

export interface InterestMetrics {
  category: string;
  score: number;
  percentage: number;
}

export interface DeviceMetrics {
  type: DeviceType;
  count: number;
  percentage: number;
  sessions: number;
  averageDuration: number;
}

export interface TrafficSource {
  source: string;
  medium: string;
  campaign?: string;
  visits: number;
  conversions: number;
  conversionRate: number;
  revenue?: number;
}

export interface ConversionFunnel {
  id: string;
  name: string;
  steps: FunnelStep[];
  conversionRate: number;
  dropoffRate: number;
  averageTime: number;
}

export interface FunnelStep {
  id: string;
  name: string;
  order: number;
  users: number;
  conversions: number;
  conversionRate: number;
  dropoff: number;
  dropoffRate: number;
  averageTime: number;
}

export interface RealtimeMetrics {
  activeUsers: number;
  pageViews: number;
  topPages: PageMetric[];
  topEvents: EventMetric[];
  liveStreams: LiveStreamMetric[];
}

export interface PageMetric {
  path: string;
  title: string;
  activeUsers: number;
  pageViews: number;
}

export interface EventMetric {
  name: string;
  count: number;
  users: number;
}

export interface LiveStreamMetric {
  streamId: string;
  title: string;
  viewers: number;
  chatMessages: number;
}

export interface DashboardConfig {
  id: string;
  name: string;
  widgets: Widget[];
  layout: LayoutConfig;
  filters: DashboardFilters;
}

export interface Widget {
  id: string;
  type: WidgetType;
  title: string;
  metrics: string[];
  size: WidgetSize;
  position: WidgetPosition;
  config?: Record<string, unknown>;
}

export enum WidgetType {
  LINE_CHART = 'line_chart',
  BAR_CHART = 'bar_chart',
  PIE_CHART = 'pie_chart',
  TABLE = 'table',
  STAT = 'stat',
  FUNNEL = 'funnel',
  HEATMAP = 'heatmap',
  REALTIME = 'realtime',
}

export interface WidgetSize {
  width: number;
  height: number;
}

export interface WidgetPosition {
  x: number;
  y: number;
}

export interface LayoutConfig {
  columns: number;
  rowHeight: number;
  gap: number;
}

export interface DashboardFilters {
  dateRange: DateRange;
  segment?: string;
  dimension?: string;
}

export interface DateRange {
  start: string;
  end: string;
  preset?: DateRangePreset;
}

export enum DateRangePreset {
  TODAY = 'today',
  YESTERDAY = 'yesterday',
  LAST_7_DAYS = 'last_7_days',
  LAST_30_DAYS = 'last_30_days',
  THIS_MONTH = 'this_month',
  LAST_MONTH = 'last_month',
  THIS_YEAR = 'this_year',
  CUSTOM = 'custom',
}

export interface AnalyticsReport {
  id: string;
  name: string;
  type: ReportType;
  period: DateRange;
  metrics: AnalyticsMetrics;
  dimensions: Record<string, unknown>;
  generatedAt: string;
}

export enum ReportType {
  OVERVIEW = 'overview',
  AUDIENCE = 'audience',
  CONTENT = 'content',
  ENGAGEMENT = 'engagement',
  REVENUE = 'revenue',
  CUSTOM = 'custom',
}

export interface GoalTracking {
  id: string;
  name: string;
  type: GoalType;
  target: number;
  current: number;
  progress: number;
  deadline?: string;
  status: GoalStatus;
}

export enum GoalType {
  SUBSCRIBERS = 'subscribers',
  VIEWS = 'views',
  WATCH_TIME = 'watch_time',
  REVENUE = 'revenue',
  ENGAGEMENT = 'engagement',
}

export enum GoalStatus {
  ON_TRACK = 'on_track',
  AT_RISK = 'at_risk',
  BEHIND = 'behind',
  ACHIEVED = 'achieved',
}
