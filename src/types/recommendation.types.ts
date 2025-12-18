// Recommendation & Discovery Types

export interface Recommendation {
  id: string;
  type: RecommendationType;
  title: string;
  items: RecommendationItem[];
  algorithm: string;
  score: number;
  reason?: string;
  position: number;
}

export enum RecommendationType {
  PERSONALIZED = 'personalized',
  TRENDING = 'trending',
  POPULAR = 'popular',
  SIMILAR = 'similar',
  CONTINUE_WATCHING = 'continue_watching',
  BECAUSE_YOU_WATCHED = 'because_you_watched',
  NEW_RELEASES = 'new_releases',
  TOP_RATED = 'top_rated',
  CATEGORY_BASED = 'category_based',
  CHANNEL_BASED = 'channel_based',
}

export interface RecommendationItem {
  id: string;
  type: 'video' | 'stream' | 'playlist' | 'channel';
  title: string;
  description: string;
  thumbnailUrl: string;
  duration?: number;
  views?: number;
  rating?: number;
  channelName?: string;
  channelId?: string;
  categoryName?: string;
  publishedAt?: string;
  score: number;
  metadata?: Record<string, unknown>;
}

export interface PersonalizationProfile {
  userId: string;
  preferences: PersonalizationPreferences;
  watchHistory: WatchHistoryEntry[];
  interactions: UserInteraction[];
  interests: Interest[];
  embeddings: number[];
  lastUpdated: string;
}

export interface PersonalizationPreferences {
  favoriteCategories: string[];
  favoriteChannels: string[];
  preferredLanguages: string[];
  contentRating: string[];
  blockedChannels: string[];
  blockedCategories: string[];
}

export interface WatchHistoryEntry {
  videoId: string;
  watchedAt: string;
  watchDuration: number;
  completionPercentage: number;
  rating?: number;
  liked?: boolean;
}

export interface UserInteraction {
  type: InteractionType;
  itemId: string;
  itemType: string;
  timestamp: string;
  weight: number;
}

export enum InteractionType {
  VIEW = 'view',
  LIKE = 'like',
  DISLIKE = 'dislike',
  COMMENT = 'comment',
  SHARE = 'share',
  SAVE = 'save',
  SUBSCRIBE = 'subscribe',
  SKIP = 'skip',
  SEARCH = 'search',
}

export interface Interest {
  category: string;
  score: number;
  trending: boolean;
  lastInteraction: string;
}

export interface TrendingContent {
  period: TrendingPeriod;
  region?: string;
  category?: string;
  items: TrendingItem[];
  updatedAt: string;
}

export enum TrendingPeriod {
  NOW = 'now',
  TODAY = 'today',
  THIS_WEEK = 'this_week',
  THIS_MONTH = 'this_month',
}

export interface TrendingItem extends RecommendationItem {
  trendingScore: number;
  velocityScore: number;
  rank: number;
  previousRank?: number;
  changeDirection?: 'up' | 'down' | 'new' | 'same';
}

export interface DiscoveryFeed {
  id: string;
  name: string;
  sections: FeedSection[];
  cursor?: string;
  hasMore: boolean;
  refreshInterval: number;
}

export interface FeedSection {
  id: string;
  type: RecommendationType;
  title: string;
  subtitle?: string;
  items: RecommendationItem[];
  layout: FeedLayout;
  priority: number;
}

export enum FeedLayout {
  CAROUSEL = 'carousel',
  GRID = 'grid',
  LIST = 'list',
  HERO = 'hero',
  FEATURED = 'featured',
}

export interface ContentCollection {
  id: string;
  title: string;
  description: string;
  curatorId?: string;
  curatorName?: string;
  items: RecommendationItem[];
  thumbnailUrl: string;
  isPublic: boolean;
  isFeatured: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface RecommendationEngine {
  name: string;
  version: string;
  algorithms: AlgorithmConfig[];
  weights: Record<string, number>;
}

export interface AlgorithmConfig {
  name: string;
  type: AlgorithmType;
  enabled: boolean;
  weight: number;
  parameters: Record<string, unknown>;
}

export enum AlgorithmType {
  COLLABORATIVE_FILTERING = 'collaborative_filtering',
  CONTENT_BASED = 'content_based',
  HYBRID = 'hybrid',
  POPULARITY = 'popularity',
  TRENDING = 'trending',
  RECENCY = 'recency',
  DIVERSITY = 'diversity',
}

export interface ABTest {
  id: string;
  name: string;
  variants: ABVariant[];
  metric: string;
  startDate: string;
  endDate?: string;
  status: ABTestStatus;
  results?: ABTestResults;
}

export interface ABVariant {
  id: string;
  name: string;
  algorithm: string;
  weight: number;
  trafficAllocation: number;
}

export enum ABTestStatus {
  DRAFT = 'draft',
  RUNNING = 'running',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export interface ABTestResults {
  winner?: string;
  confidence: number;
  metrics: Record<string, VariantMetric[]>;
  significance: number;
}

export interface VariantMetric {
  variantId: string;
  value: number;
  sampleSize: number;
  confidenceInterval: [number, number];
}
