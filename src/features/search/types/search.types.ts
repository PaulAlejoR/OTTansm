// Search feature types

import type { Video } from '@/types/entities/video.types';
import type { Channel } from '@/types/entities/channel.types';
import type { User } from '@/types/entities/user.types';
import type { Stream } from '@/types/entities/stream.types';

// Search query
export interface SearchQuery {
  q: string;
  type?: SearchType[];
  filters?: SearchFilters;
  sort?: SearchSortOption;
  page?: number;
  limit?: number;
}

export type SearchType = 'video' | 'channel' | 'playlist' | 'stream' | 'user' | 'all';

export type SearchSortOption = 'relevance' | 'date' | 'views' | 'rating' | 'duration' | 'title';

// Search filters
export interface SearchFilters {
  uploadDate?: UploadDateFilter;
  duration?: DurationFilter;
  quality?: QualityFilter[];
  category?: string[];
  features?: FeatureFilter[];
  location?: string;
  language?: string;
  subtitles?: boolean;
  creativeCommons?: boolean;
  verified?: boolean;
  live?: boolean;
}

export type UploadDateFilter = 'hour' | 'today' | 'week' | 'month' | 'year';

export type DurationFilter = 'short' | 'medium' | 'long'; // <4min, 4-20min, >20min

export type QualityFilter = '4k' | '1080p' | '720p' | 'hd' | '360p';

export type FeatureFilter =
  | '3d'
  | '360'
  | 'hdr'
  | 'vr'
  | 'live'
  | 'subtitles'
  | 'creative_commons'
  | 'location'
  | 'purchased';

// Search results
export interface SearchResults {
  query: string;
  total: number;
  results: SearchResult[];
  facets?: SearchFacets;
  suggestions?: string[];
  relatedSearches?: string[];
  page: number;
  totalPages: number;
  hasMore: boolean;
}

export type SearchResult =
  | VideoSearchResult
  | ChannelSearchResult
  | PlaylistSearchResult
  | StreamSearchResult
  | UserSearchResult;

export interface BaseSearchResult {
  id: string;
  type: SearchType;
  score: number;
  highlights?: SearchHighlight[];
}

export interface VideoSearchResult extends BaseSearchResult {
  type: 'video';
  video: Video;
}

export interface ChannelSearchResult extends BaseSearchResult {
  type: 'channel';
  channel: Channel;
}

export interface PlaylistSearchResult extends BaseSearchResult {
  type: 'playlist';
  playlist: {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    videoCount: number;
    channel: {
      id: string;
      name: string;
      avatar: string;
    };
  };
}

export interface StreamSearchResult extends BaseSearchResult {
  type: 'stream';
  stream: Stream;
}

export interface UserSearchResult extends BaseSearchResult {
  type: 'user';
  user: User;
}

export interface SearchHighlight {
  field: string;
  matches: string[];
}

// Search facets (filtros agregados)
export interface SearchFacets {
  categories: FacetValue[];
  uploadDates: FacetValue[];
  durations: FacetValue[];
  qualities: FacetValue[];
  features: FacetValue[];
  languages: FacetValue[];
}

export interface FacetValue {
  value: string;
  label: string;
  count: number;
  selected: boolean;
}

// Autocomplete
export interface AutocompleteRequest {
  q: string;
  type?: SearchType[];
  limit?: number;
}

export interface AutocompleteResponse {
  suggestions: AutocompleteSuggestion[];
}

export interface AutocompleteSuggestion {
  text: string;
  type: 'query' | 'channel' | 'video' | 'trending';
  score: number;
  metadata?: {
    id?: string;
    thumbnail?: string;
    subtitle?: string;
  };
}

// Search history
export interface SearchHistoryItem {
  id: string;
  userId: string;
  query: string;
  filters?: SearchFilters;
  type?: SearchType[];
  resultCount: number;
  searchedAt: Date;
}

export interface ClearSearchHistoryRequest {
  itemIds?: string[];
  before?: Date;
}

// Trending searches
export interface TrendingSearch {
  query: string;
  rank: number;
  change: number; // +/- desde el ranking anterior
  volume: number;
  category?: string;
  region?: string;
}

export interface GetTrendingRequest {
  category?: string;
  region?: string;
  limit?: number;
}

// Search suggestions
export interface SearchSuggestions {
  didYouMean?: string[];
  relatedSearches: string[];
  trending: string[];
  popular: string[];
}

// Advanced search
export interface AdvancedSearchQuery extends SearchQuery {
  exactPhrase?: string;
  exclude?: string[];
  orTerms?: string[];
  dateRange?: DateRangeFilter;
  viewRange?: NumberRangeFilter;
  durationRange?: NumberRangeFilter;
  channelIds?: string[];
  userIds?: string[];
}

export interface DateRangeFilter {
  from?: Date;
  to?: Date;
}

export interface NumberRangeFilter {
  min?: number;
  max?: number;
}

// Saved searches
export interface SavedSearch {
  id: string;
  userId: string;
  name: string;
  query: SearchQuery;
  notifyOnNewResults: boolean;
  lastNotifiedAt?: Date;
  createdAt: Date;
}

export interface CreateSavedSearchRequest {
  name: string;
  query: SearchQuery;
  notifyOnNewResults?: boolean;
}

export interface UpdateSavedSearchRequest {
  searchId: string;
  name?: string;
  query?: SearchQuery;
  notifyOnNewResults?: boolean;
}

// Search analytics
export interface SearchAnalytics {
  topSearches: TopSearch[];
  failedSearches: FailedSearch[];
  avgResultsPerSearch: number;
  avgClickPosition: number;
  clickThroughRate: number;
  zeroResultRate: number;
}

export interface TopSearch {
  query: string;
  count: number;
  avgResults: number;
  clickThroughRate: number;
}

export interface FailedSearch {
  query: string;
  count: number;
  suggestedQuery?: string;
}

// Search filters UI
export interface SearchFilterGroup {
  id: string;
  label: string;
  type: 'checkbox' | 'radio' | 'range' | 'select' | 'date';
  options?: SearchFilterOption[];
  min?: number;
  max?: number;
  value?: unknown;
}

export interface SearchFilterOption {
  value: string;
  label: string;
  count?: number;
  icon?: string;
}

// Search context
export interface SearchContext {
  query: string;
  results: SearchResults | null;
  loading: boolean;
  error: string | null;
  filters: SearchFilters;
  suggestions: AutocompleteSuggestion[];
  history: SearchHistoryItem[];
}

export interface SearchContextValue extends SearchContext {
  search: (query: string, filters?: SearchFilters) => Promise<void>;
  loadMore: () => Promise<void>;
  updateFilters: (filters: Partial<SearchFilters>) => void;
  clearFilters: () => void;
  clearHistory: (itemIds?: string[]) => Promise<void>;
  saveSearch: (name: string) => Promise<void>;
}

// Search export
export interface ExportSearchResultsRequest {
  query: string;
  filters?: SearchFilters;
  format: 'csv' | 'json' | 'xlsx';
  limit?: number;
}

export interface ExportSearchResultsResponse {
  downloadUrl: string;
  expiresAt: Date;
  format: string;
  count: number;
}
