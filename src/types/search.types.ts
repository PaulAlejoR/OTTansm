// Search Types

export interface SearchQuery {
  query: string;
  filters?: SearchFilters;
  sort?: SearchSort;
  page?: number;
  pageSize?: number;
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
