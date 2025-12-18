// Analytics & Metrics Types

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
