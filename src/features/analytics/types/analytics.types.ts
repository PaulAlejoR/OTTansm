// Analytics feature types

// Analytics dashboard
export interface AnalyticsDashboard {
  overview: AnalyticsOverview;
  charts: AnalyticsChart[];
  topVideos: TopVideo[];
  topChannels: TopChannel[];
  audienceInsights: AudienceInsights;
  revenueStats?: RevenueStats;
}

export interface AnalyticsOverview {
  views: number;
  watchTime: number;
  subscribers: number;
  likes: number;
  comments: number;
  shares: number;
  revenue?: number;
  timeRange: AnalyticsTimeRange;
  comparison?: AnalyticsComparison;
}

export interface AnalyticsComparison {
  views: number;
  watchTime: number;
  subscribers: number;
  percentChange: {
    views: number;
    watchTime: number;
    subscribers: number;
  };
}

export type AnalyticsTimeRange =
  | 'today'
  | 'yesterday'
  | 'week'
  | 'month'
  | 'quarter'
  | 'year'
  | 'custom';

export interface AnalyticsChart {
  id: string;
  title: string;
  type: 'line' | 'bar' | 'pie' | 'doughnut' | 'area' | 'scatter';
  metric: AnalyticsMetric;
  data: ChartData;
  timeRange: AnalyticsTimeRange;
}

export type AnalyticsMetric =
  | 'views'
  | 'watchTime'
  | 'subscribers'
  | 'engagement'
  | 'revenue'
  | 'retention'
  | 'traffic'
  | 'devices'
  | 'geography';

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string;
  borderWidth?: number;
  fill?: boolean;
  tension?: number;
}

// Video analytics
export interface VideoAnalytics {
  videoId: string;
  title: string;
  publishedAt: Date;
  overview: VideoAnalyticsOverview;
  engagement: VideoEngagement;
  audience: VideoAudience;
  traffic: VideoTraffic;
  retention: VideoRetention;
  revenue?: VideoRevenue;
}

export interface VideoAnalyticsOverview {
  views: number;
  watchTime: number;
  averageViewDuration: number;
  averageViewPercentage: number;
  likes: number;
  dislikes: number;
  comments: number;
  shares: number;
  favorites: number;
}

export interface VideoEngagement {
  likeRate: number;
  dislikeRate: number;
  commentRate: number;
  shareRate: number;
  clickThroughRate: number;
  averageEngagementTime: number;
}

export interface VideoAudience {
  demographics: Demographics;
  topCountries: CountryStats[];
  topCities: CityStats[];
  devices: DeviceStats[];
  platforms: PlatformStats[];
}

export interface Demographics {
  ageGroups: AgeGroupStats[];
  gender: GenderStats;
}

export interface AgeGroupStats {
  range: string;
  views: number;
  percentage: number;
}

export interface GenderStats {
  male: number;
  female: number;
  other: number;
  unknown: number;
}

export interface CountryStats {
  country: string;
  countryCode: string;
  views: number;
  watchTime: number;
  percentage: number;
}

export interface CityStats {
  city: string;
  country: string;
  views: number;
  percentage: number;
}

export interface DeviceStats {
  device: 'desktop' | 'mobile' | 'tablet' | 'tv' | 'other';
  views: number;
  watchTime: number;
  percentage: number;
}

export interface PlatformStats {
  platform: 'web' | 'ios' | 'android' | 'smart_tv' | 'other';
  views: number;
  percentage: number;
}

export interface VideoTraffic {
  sources: TrafficSource[];
  searchTerms: SearchTerm[];
  referrers: Referrer[];
}

export interface TrafficSource {
  source: 'direct' | 'search' | 'social' | 'external' | 'playlist' | 'channel' | 'suggested';
  views: number;
  percentage: number;
}

export interface SearchTerm {
  term: string;
  views: number;
  clicks: number;
  impressions: number;
  clickThroughRate: number;
}

export interface Referrer {
  url: string;
  domain: string;
  views: number;
  percentage: number;
}

export interface VideoRetention {
  averageRetention: number;
  retentionCurve: RetentionPoint[];
  keyMoments: KeyMoment[];
}

export interface RetentionPoint {
  timestamp: number;
  percentage: number;
  viewers: number;
}

export interface KeyMoment {
  timestamp: number;
  type: 'peak' | 'drop' | 'rewatch';
  percentage: number;
  description?: string;
}

export interface VideoRevenue {
  total: number;
  ads: number;
  subscriptions: number;
  donations: number;
  rpm: number; // Revenue per 1000 views
  cpm: number; // Cost per 1000 impressions
}

// Channel analytics
export interface ChannelAnalytics {
  channelId: string;
  overview: ChannelAnalyticsOverview;
  growth: ChannelGrowth;
  content: ChannelContentStats;
  audience: ChannelAudience;
  revenue?: ChannelRevenue;
}

export interface ChannelAnalyticsOverview {
  subscribers: number;
  totalViews: number;
  totalWatchTime: number;
  totalVideos: number;
  averageViewsPerVideo: number;
  averageWatchTimePerVideo: number;
}

export interface ChannelGrowth {
  subscribersGained: number;
  subscribersLost: number;
  netSubscribers: number;
  subscriberRate: number;
  projectedSubscribers?: number;
  milestones: GrowthMilestone[];
}

export interface GrowthMilestone {
  subscribers: number;
  achievedAt?: Date;
  projectedDate?: Date;
}

export interface ChannelContentStats {
  totalVideos: number;
  publishedThisPeriod: number;
  averageUploadFrequency: number;
  mostViewedCategories: CategoryStats[];
  performanceByCategory: CategoryPerformance[];
}

export interface CategoryStats {
  category: string;
  videoCount: number;
  views: number;
  percentage: number;
}

export interface CategoryPerformance {
  category: string;
  averageViews: number;
  averageWatchTime: number;
  averageEngagement: number;
}

export interface ChannelAudience {
  demographics: Demographics;
  topCountries: CountryStats[];
  returningViewers: number;
  newViewers: number;
  subscribedViewers: number;
  notificationSubscribers: number;
}

export interface ChannelRevenue {
  total: number;
  monthly: MonthlyRevenue[];
  sources: RevenueSource[];
  topEarningVideos: TopEarningVideo[];
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
  views: number;
  rpm: number;
}

export interface RevenueSource {
  source: 'ads' | 'subscriptions' | 'donations' | 'merchandise' | 'other';
  revenue: number;
  percentage: number;
}

export interface TopEarningVideo {
  videoId: string;
  title: string;
  revenue: number;
  views: number;
  rpm: number;
}

// Real-time analytics
export interface RealtimeAnalytics {
  currentViewers: number;
  activeStreams: number;
  recentViews: RecentView[];
  topVideos: RealtimeTopVideo[];
  viewersByCountry: ViewersByCountry[];
  viewersByDevice: ViewersByDevice[];
}

export interface RecentView {
  timestamp: Date;
  videoId: string;
  videoTitle: string;
  userId?: string;
  country?: string;
  device?: string;
}

export interface RealtimeTopVideo {
  videoId: string;
  title: string;
  currentViewers: number;
  trend: 'up' | 'down' | 'stable';
}

export interface ViewersByCountry {
  country: string;
  countryCode: string;
  viewers: number;
}

export interface ViewersByDevice {
  device: 'desktop' | 'mobile' | 'tablet' | 'tv';
  viewers: number;
}

// Top performers
export interface TopVideo {
  videoId: string;
  title: string;
  thumbnail: string;
  views: number;
  watchTime: number;
  engagementRate: number;
  publishedAt: Date;
  trend?: 'up' | 'down' | 'stable';
}

export interface TopChannel {
  channelId: string;
  name: string;
  avatar: string;
  subscribers: number;
  views: number;
  videoCount: number;
  trend?: 'up' | 'down' | 'stable';
}

// Audience insights
export interface AudienceInsights {
  totalAudience: number;
  uniqueViewers: number;
  returningViewers: number;
  newViewers: number;
  averageViewsPerViewer: number;
  loyaltyScore: number;
  demographics: Demographics;
  interests: Interest[];
  viewingPatterns: ViewingPattern[];
}

export interface Interest {
  category: string;
  affinity: number;
  percentage: number;
}

export interface ViewingPattern {
  dayOfWeek: string;
  hour: number;
  views: number;
  percentage: number;
}

// Revenue stats
export interface RevenueStats {
  total: number;
  thisMonth: number;
  lastMonth: number;
  percentChange: number;
  sources: RevenueSource[];
  trends: RevenueTrend[];
  projectedRevenue?: number;
}

export interface RevenueTrend {
  date: string;
  revenue: number;
  views: number;
  rpm: number;
}

// Export data
export interface AnalyticsExportRequest {
  type: 'video' | 'channel' | 'overall';
  id?: string;
  timeRange: AnalyticsTimeRange;
  startDate?: Date;
  endDate?: Date;
  metrics: AnalyticsMetric[];
  format: 'csv' | 'json' | 'xlsx';
}

export interface AnalyticsExportResponse {
  downloadUrl: string;
  expiresAt: Date;
  fileSize: number;
  format: string;
}
