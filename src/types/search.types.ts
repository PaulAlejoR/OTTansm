// Search Types

export interface SearchQuery {
  query: string;
  filters?: SearchFilters;
  sort?: SearchSort;
  page?: number;
  pageSize?: number;
}

// ============================================================================
// Search API DTOs and Response Types (from SEARCH.md)
// ============================================================================

/**
 * Content types for search
 */
export enum SearchContentType {
  VIDEO = 'video',
  STREAM = 'stream',
  CHANNEL = 'channel',
  PLAYLIST = 'playlist',
  USER = 'user',
  ALL = 'all',
}

/**
 * Sort options for search
 */
export enum SearchSortBy {
  RELEVANCE = 'relevance',
  DATE = 'date',
  VIEWS = 'views',
  RATING = 'rating',
  DURATION = 'duration',
  TITLE = 'title',
}

/**
 * Sort order
 */
export enum SearchSortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

/**
 * Duration filter presets
 */
export enum DurationFilter {
  SHORT = 'short',       // < 4 min
  MEDIUM = 'medium',     // 4-20 min
  LONG = 'long',         // > 20 min
}

/**
 * Upload date filter presets
 */
export enum UploadDateFilter {
  TODAY = 'today',
  THIS_WEEK = 'this_week',
  THIS_MONTH = 'this_month',
  THIS_YEAR = 'this_year',
  ALL_TIME = 'all_time',
}

/**
 * Video quality filter
 */
export enum VideoQualityFilter {
  HD = 'hd',             // 720p+
  FHD = 'fhd',           // 1080p+
  UHD = 'uhd',           // 4K+
}

/**
 * Trending period options
 */
export enum TrendingPeriod {
  HOUR = 'hour',
  DAY = 'day',
  WEEK = 'week',
  MONTH = 'month',
}

/**
 * Search query DTO
 */
export interface ISearchQueryDto {
  query: string;
  type?: SearchContentType | SearchContentType[];
  page?: number;
  limit?: number;
  sortBy?: SearchSortBy;
  sortOrder?: SearchSortOrder;
  categoryIds?: string[];
  channelIds?: string[];
  tags?: string[];
  language?: string;
  duration?: DurationFilter;
  uploadDate?: UploadDateFilter;
  quality?: VideoQualityFilter;
  includeAdult?: boolean;
  premiumOnly?: boolean;
  minViews?: number;
  minRating?: number;
  publishedAfter?: string;
  publishedBefore?: string;
}

/**
 * Autocomplete query DTO
 */
export interface IAutocompleteQueryDto {
  query: string;
  limit?: number;
  type?: SearchContentType | SearchContentType[];
  includeTrending?: boolean;
}

/**
 * Faceted search DTO
 */
export interface IFacetedSearchDto extends ISearchQueryDto {
  facets?: string[];
  minFacetCount?: number;
  maxFacets?: number;
}

/**
 * Trending search DTO
 */
export interface ITrendingSearchDto {
  period?: TrendingPeriod;
  limit?: number;
  categoryId?: string;
  region?: string;
}

/**
 * Discover content DTO
 */
export interface IDiscoverContentDto {
  userId?: string;
  type?: SearchContentType | SearchContentType[];
  limit?: number;
  categoryIds?: string[];
  excludeIds?: string[];
  seedVideoId?: string;
}

/**
 * Search history query DTO
 */
export interface ISearchHistoryQueryDto {
  page?: number;
  limit?: number;
  from?: string;
  to?: string;
}

/**
 * Search result item
 */
export interface ISearchResultItem {
  id: string;
  type: SearchContentType;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  url: string;
  score: number;
  highlights?: {
    title?: string[];
    description?: string[];
    tags?: string[];
  };
  channel?: {
    id: string;
    name: string;
    avatar?: string;
  };
  metadata: {
    channelId?: string;
    channelName?: string;
    channelAvatar?: string;
    views?: number;
    likes?: number;
    duration?: number;
    publishedAt?: string;
    isLive?: boolean;
    isPremium?: boolean;
    categoryId?: string;
    categoryName?: string;
    tags?: string[];
    language?: string;
    quality?: string;
    rating?: number;
  };
}

/**
 * Video search result
 */
export interface IVideoSearchResult {
  id: string;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  url?: string;
  duration?: number;
  views?: number;
  likes?: number;
  publishedAt?: string;
  isPremium?: boolean;
  isLive?: boolean;
  quality?: string;
  channel?: {
    id: string;
    name: string;
    avatar?: string;
  };
  categoryId?: string;
  categoryName?: string;
  tags?: string[];
  score?: number;
}

/**
 * Channel search result
 */
export interface IChannelSearchResult {
  id: string;
  name?: string;
  handle?: string;
  description?: string;
  avatarUrl?: string;
  bannerUrl?: string;
  subscriberCount?: number;
  subscribersCount?: number;
  videoCount?: number;
  videosCount?: number;
  isVerified?: boolean;
  createdAt?: string;
  score?: number;
}

/**
 * Playlist search result
 */
export interface IPlaylistSearchResult {
  id: string;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  videoCount?: number;
  videosCount?: number;
  totalDuration?: number;
  visibility?: 'public' | 'private' | 'unlisted';
  channel?: {
    id: string;
    name: string;
    avatar?: string;
  };
  owner?: {
    id?: string;
    username?: string;
    displayName?: string;
    avatarUrl?: string;
  };
  createdAt?: string;
  updatedAt?: string;
  score?: number;
}

/**
 * Stream search result
 */
export interface IStreamSearchResult {
  id: string;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  status?: 'live' | 'scheduled' | 'ended';
  viewerCount?: number;
  currentViewers?: number;
  scheduledStartAt?: string;
  actualStartAt?: string;
  channel?: {
    id: string;
    name: string;
    avatar?: string;
  };
  categoryId?: string;
  categoryName?: string;
  tags?: string[];
  score?: number;
}

/**
 * Discover section type
 */
export enum DiscoverSectionType {
  TRENDING = 'trending',
  RECOMMENDED = 'recommended',
  RECENTLY_WATCHED = 'recently_watched',
  NEW_RELEASES = 'new_releases',
  POPULAR_CHANNELS = 'popular_channels',
  LIVE_NOW = 'live_now',
  CATEGORIES = 'categories',
  PERSONALIZED = 'personalized',
  SIMILAR = 'similar',
}

/**
 * Discover section
 */
export interface IDiscoverSection {
  id: string;
  type: DiscoverSectionType;
  title: string;
  subtitle?: string;
  items: ISearchResultItem[];
  viewAllUrl?: string;
  viewAllLink?: string;
  displayOrder?: number;
  metadata?: Record<string, unknown>;
}

/**
 * Search facet
 */
export interface ISearchFacet {
  field: string;
  values: Array<{
    value: string;
    count: number;
    label?: string;
  }>;
}

/**
 * Search response
 */
export interface ISearchResponse {
  results: ISearchResultItem[];
  data?: ISearchResultItem[]; // Alias for results used in some components
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  query: string;
  took: number;
  facets?: ISearchFacet[];
  suggestions?: string[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

/**
 * Autocomplete suggestion
 */
export interface IAutocompleteSuggestion {
  id?: string;
  text: string;
  type: SearchContentType;
  score: number;
  thumbnailUrl?: string;
  metadata?: {
    thumbnailUrl?: string;
    subtitle?: string;
    id?: string;
  };
}

/**
 * Autocomplete response
 */
export interface IAutocompleteResponse {
  suggestions: IAutocompleteSuggestion[];
  recentSearches?: string[];
  trendingSearches?: string[];
}

/**
 * Trend direction for search analytics
 */
export enum TrendDirection {
  UP = 'up',
  DOWN = 'down',
  STABLE = 'stable',
  NEW = 'new',
}

/**
 * Trending search item
 */
export interface ITrendingSearchItem {
  query: string;
  count: number;
  trend: TrendDirection;
  rank?: number;
  changePercent?: number;
  category?: string;
  region?: string;
}

/**
 * Trending searches response
 */
export interface ITrendingSearchesResponse {
  trending: ITrendingSearchItem[];
  /** @deprecated Use 'trending' instead */
  data?: ITrendingSearchItem[];
  period: TrendingPeriod;
  updatedAt: string;
}

/**
 * Discover content item
 */
export interface IDiscoverItem extends ISearchResultItem {
  reason: string;
  confidenceScore: number;
}

/**
 * Discover response
 */
export interface IDiscoverResponse {
  items: IDiscoverItem[];
  sections?: IDiscoverSection[];
  total: number;
  personalized: boolean;
  userId?: string;
  generatedAt?: string;
}

/**
 * Search history item
 */
export interface ISearchHistoryItem {
  id: string;
  query: string;
  type?: SearchContentType;
  filters?: Partial<ISearchQueryDto>;
  resultsCount: number;
  timestamp: string;
  searchedAt?: string;
  clickedResults?: string[];
}

/**
 * Search history response
 */
export interface ISearchHistoryResponse {
  history: ISearchHistoryItem[];
  total: number;
  page: number;
  limit: number;
}

export interface SearchFilters {
  type?: SearchType[];
  categories?: string[];
  channels?: string[];
  uploadDate?: DateRangeFilter;
  duration?: SearchDurationFilter;
  quality?: string[];
  language?: string[];
  features?: SearchFeature[];
}

export enum SearchType {
  VIDEO = 'video',
  STREAM = 'stream',
  CHANNEL = 'channel',
  PLAYLIST = 'playlist',
  USER = 'user',
}

export interface DateRangeFilter {
  from?: string;
  to?: string;
  preset?: DatePreset;
}

export enum DatePreset {
  LAST_HOUR = 'last_hour',
  TODAY = 'today',
  THIS_WEEK = 'this_week',
  THIS_MONTH = 'this_month',
  THIS_YEAR = 'this_year',
  ALL_TIME = 'all_time',
}

export interface SearchDurationFilter {
  min?: number;
  max?: number;
  preset?: DurationPreset;
}

export enum DurationPreset {
  SHORT = 'short',
  MEDIUM = 'medium',
  LONG = 'long',
}

export enum SearchFeature {
  HD = 'hd',
  SUBTITLES = 'subtitles',
  LIVE = 'live',
  CREATIVE_COMMONS = 'creative_commons',
  THREE_SIXTY = '360',
  VR = 'vr',
  HDR = 'hdr',
  LOCATION = 'location',
  PURCHASED = 'purchased',
}

export interface SearchSort {
  field: SearchSortField;
  order: 'asc' | 'desc';
}

export enum SearchSortField {
  RELEVANCE = 'relevance',
  UPLOAD_DATE = 'upload_date',
  VIEW_COUNT = 'view_count',
  RATING = 'rating',
  TITLE = 'title',
  DURATION = 'duration',
}

export interface SearchResults<T = SearchResult> {
  query: string;
  results: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  took: number;
  facets?: SearchFacets;
  suggestions?: SearchSuggestion[];
}

export interface SearchResult {
  id: string;
  type: SearchType;
  title: string;
  description: string;
  thumbnailUrl: string;
  url: string;
  score: number;
  highlights?: SearchHighlight[];
  metadata: SearchResultMetadata;
}

export interface SearchResultMetadata {
  channelName?: string;
  channelId?: string;
  channelAvatar?: string;
  views?: number;
  likes?: number;
  duration?: number;
  publishedAt?: string;
  isLive?: boolean;
  categoryName?: string;
  tags?: string[];
  language?: string;
}

export interface SearchHighlight {
  field: string;
  fragments: string[];
}

export interface SearchFacets {
  types?: FacetCount[];
  categories?: FacetCount[];
  channels?: FacetCount[];
  uploadDate?: FacetCount[];
  duration?: FacetCount[];
  features?: FacetCount[];
}

export interface FacetCount {
  value: string;
  count: number;
  selected?: boolean;
}

export interface SearchSuggestion {
  text: string;
  score: number;
  type?: 'completion' | 'correction';
}

export interface SearchHistory {
  id: string;
  userId: string;
  query: string;
  filters?: SearchFilters;
  resultsCount: number;
  timestamp: string;
}

export interface TrendingSearch {
  query: string;
  count: number;
  trending: boolean;
  category?: string;
}

export interface SearchAutocomplete {
  suggestions: AutocompleteSuggestion[];
  recentSearches: string[];
  trendingSearches: string[];
}

export interface AutocompleteSuggestion {
  text: string;
  type: SearchType;
  metadata?: {
    thumbnailUrl?: string;
    subtitle?: string;
  };
}

export interface AdvancedSearchOptions {
  exactPhrase?: string;
  excludeWords?: string[];
  anyOfWords?: string[];
  allOfWords?: string[];
  inTitle?: boolean;
  inDescription?: boolean;
  inTags?: boolean;
}

export interface SearchAnalytics {
  topQueries: QueryAnalytics[];
  noResultsQueries: string[];
  averageResultsPerQuery: number;
  averageSearchTime: number;
  clickThroughRate: number;
}

export interface QueryAnalytics {
  query: string;
  count: number;
  averagePosition: number;
  clickThroughRate: number;
}

export interface SearchState {
  query: string;
  filters: SearchFilters;
  results: SearchResult[];
  isLoading: boolean;
  error: string | null;
  total: number;
  page: number;
  hasMore: boolean;
}

export interface SearchContextValue extends SearchState {
  search: (query: string, filters?: SearchFilters) => Promise<void>;
  updateFilters: (filters: Partial<SearchFilters>) => void;
  loadMore: () => Promise<void>;
  clearSearch: () => void;
}
