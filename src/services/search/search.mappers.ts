/**
 * Search Mappers
 * Transform search data for UI components
 */

import {
  ISearchResultItem,
  IVideoSearchResult,
  IChannelSearchResult,
  IPlaylistSearchResult,
  IStreamSearchResult,
  IDiscoverSection,
  IAutocompleteSuggestion,
  ITrendingSearchItem,
  ISearchHistoryItem,
  TrendDirection,
  DiscoverSectionType,
} from '@/types/search.types';

// ============================================================================
// Card Mappings
// ============================================================================

export interface ISearchCard {
  id: string;
  type: 'video' | 'channel' | 'playlist' | 'stream' | string;
  title: string;
  description?: string;
  thumbnailUrl: string;
  url: string;
  badge?: string;
  badgeVariant?: 'default' | 'live' | 'premium' | 'new';
  metadata: {
    primary?: string;
    secondary?: string;
    tertiary?: string;
  };
  channel?: {
    id: string;
    name: string;
    avatarUrl?: string;
    isVerified?: boolean;
  };
}

/**
 * Map search result item to UI card
 */
export function mapSearchResultToCard(item: ISearchResultItem): ISearchCard {
  const baseCard: ISearchCard = {
    id: item.id,
    type: item.type,
    title: item.title,
    description: item.description,
    thumbnailUrl: item.thumbnailUrl || '/image/placeholder-thumbnail.jpg',
    url: getItemUrl(item),
    channel: item.channel,
    metadata: {},
  };

  switch (item.type) {
    case 'video':
      return mapVideoToCard(item as IVideoSearchResult, baseCard);
    case 'channel':
      return mapChannelToCard(item as IChannelSearchResult, baseCard);
    case 'playlist':
      return mapPlaylistToCard(item as IPlaylistSearchResult, baseCard);
    case 'stream':
      return mapStreamToCard(item as IStreamSearchResult, baseCard);
    default:
      return baseCard;
  }
}

/**
 * Map video result to card
 */
function mapVideoToCard(video: IVideoSearchResult, baseCard: ISearchCard): ISearchCard {
  return {
    ...baseCard,
    badge: video.isPremium ? 'Premium' : undefined,
    badgeVariant: video.isPremium ? 'premium' : undefined,
    metadata: {
      primary: video.duration ? formatSearchDuration(video.duration) : undefined,
      secondary: video.views !== undefined ? formatSearchViews(video.views) : undefined,
      tertiary: video.publishedAt ? formatRelativeTime(video.publishedAt) : undefined,
    },
  };
}

/**
 * Map channel result to card
 */
function mapChannelToCard(channel: IChannelSearchResult, baseCard: ISearchCard): ISearchCard {
  return {
    ...baseCard,
    badge: channel.isVerified ? 'Verified' : undefined,
    badgeVariant: channel.isVerified ? 'default' : undefined,
    metadata: {
      primary: channel.subscribersCount !== undefined 
        ? `${formatSearchViews(channel.subscribersCount)} subscribers` 
        : undefined,
      secondary: channel.videosCount !== undefined 
        ? `${channel.videosCount} videos` 
        : undefined,
    },
  };
}

/**
 * Map playlist result to card
 */
function mapPlaylistToCard(playlist: IPlaylistSearchResult, baseCard: ISearchCard): ISearchCard {
  return {
    ...baseCard,
    metadata: {
      primary: playlist.videosCount !== undefined 
        ? `${playlist.videosCount} videos` 
        : undefined,
      secondary: playlist.owner?.username 
        ? `by ${playlist.owner.username}` 
        : undefined,
      tertiary: playlist.visibility,
    },
  };
}

/**
 * Map stream result to card
 */
function mapStreamToCard(stream: IStreamSearchResult, baseCard: ISearchCard): ISearchCard {
  const isLive = stream.status === 'live';
  
  return {
    ...baseCard,
    badge: isLive ? 'LIVE' : stream.status,
    badgeVariant: isLive ? 'live' : 'default',
    metadata: {
      primary: isLive && stream.currentViewers !== undefined 
        ? `${formatSearchViews(stream.currentViewers)} watching` 
        : undefined,
      secondary: !isLive && stream.scheduledStartAt 
        ? `Scheduled: ${formatDateTime(stream.scheduledStartAt)}` 
        : undefined,
    },
  };
}

/**
 * Get URL for search result item
 */
function getItemUrl(item: ISearchResultItem): string {
  switch (item.type) {
    case 'video':
      return `/watch/${item.id}`;
    case 'channel':
      return `/channel/${item.id}`;
    case 'playlist':
      return `/playlist/${item.id}`;
    case 'stream':
      return `/live/${item.id}`;
    default:
      return `/${item.type}/${item.id}`;
  }
}

// ============================================================================
// Discover Section Mappings
// ============================================================================

export interface ICarouselSection {
  id: string;
  title: string;
  type: DiscoverSectionType;
  items: ISearchCard[];
  viewAllUrl?: string;
}

/**
 * Map discover section to carousel
 */
export function mapDiscoverSectionToCarousel(section: IDiscoverSection): ICarouselSection {
  return {
    id: section.id,
    title: section.title,
    type: section.type,
    items: section.items.map(mapSearchResultToCard),
    viewAllUrl: section.viewAllLink,
  };
}

// ============================================================================
// Autocomplete Mappings
// ============================================================================

export interface IAutocompleteSuggestionDisplay {
  text: string;
  type: string;
  icon: string;
  thumbnailUrl?: string;
  url?: string;
}

/**
 * Map autocomplete suggestion for display
 */
export function mapAutocompleteSuggestion(
  suggestion: IAutocompleteSuggestion
): IAutocompleteSuggestionDisplay {
  const icons: Record<string, string> = {
    query: 'search',
    video: 'play',
    channel: 'user',
    tag: 'hash',
    trending: 'trending-up',
  };

  let url: string | undefined;
  if (suggestion.id) {
    switch (suggestion.type) {
      case 'video':
        url = `/watch/${suggestion.id}`;
        break;
      case 'channel':
        url = `/channel/${suggestion.id}`;
        break;
    }
  }

  return {
    text: suggestion.text,
    type: suggestion.type,
    icon: icons[suggestion.type] || 'search',
    thumbnailUrl: suggestion.thumbnailUrl,
    url,
  };
}

// ============================================================================
// Trending Mappings
// ============================================================================

export interface ITrendingSearchDisplay {
  query: string;
  count: string;
  trend: TrendDirection;
  trendIcon: string;
  trendColor: string;
  changePercent?: string;
  rank?: number;
  searchUrl: string;
}

/**
 * Map trending search for display
 */
export function mapTrendingSearch(item: ITrendingSearchItem): ITrendingSearchDisplay {
  const trendConfig: Record<TrendDirection, { icon: string; color: string }> = {
    [TrendDirection.UP]: { icon: 'arrow-up', color: 'text-green-500' },
    [TrendDirection.DOWN]: { icon: 'arrow-down', color: 'text-red-500' },
    [TrendDirection.STABLE]: { icon: 'minus', color: 'text-gray-500' },
    [TrendDirection.NEW]: { icon: 'sparkles', color: 'text-yellow-500' },
  };

  const config = trendConfig[item.trend];

  return {
    query: item.query,
    count: formatSearchViews(item.count),
    trend: item.trend,
    trendIcon: config.icon,
    trendColor: config.color,
    changePercent: item.changePercent !== undefined 
      ? `${item.changePercent > 0 ? '+' : ''}${item.changePercent}%` 
      : undefined,
    rank: item.rank,
    searchUrl: `/search?q=${encodeURIComponent(item.query)}`,
  };
}

// ============================================================================
// History Mappings
// ============================================================================

export interface ISearchHistoryDisplay {
  id: string;
  query: string;
  resultsCount?: string;
  searchedAt?: string;
  searchUrl: string;
}

/**
 * Map search history item for display
 */
export function mapSearchHistoryItem(item: ISearchHistoryItem): ISearchHistoryDisplay {
  return {
    id: item.id,
    query: item.query,
    resultsCount: item.resultsCount !== undefined 
      ? `${formatSearchViews(item.resultsCount)} results` 
      : undefined,
    searchedAt: item.searchedAt ? formatRelativeTime(item.searchedAt) : undefined,
    searchUrl: `/search?q=${encodeURIComponent(item.query)}`,
  };
}

// ============================================================================
// Formatting Utilities
// ============================================================================

/**
 * Format duration in seconds to human readable
 */
export function formatSearchDuration(seconds: number): string {
  if (seconds < 60) {
    return `0:${seconds.toString().padStart(2, '0')}`;
  }
  
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Format view count to human readable
 */
export function formatSearchViews(count: number): string {
  if (count < 1000) {
    return count.toString();
  }
  
  if (count < 1000000) {
    const k = count / 1000;
    return k >= 10 ? `${Math.floor(k)}K` : `${k.toFixed(1)}K`;
  }
  
  if (count < 1000000000) {
    const m = count / 1000000;
    return m >= 10 ? `${Math.floor(m)}M` : `${m.toFixed(1)}M`;
  }
  
  const b = count / 1000000000;
  return b >= 10 ? `${Math.floor(b)}B` : `${b.toFixed(1)}B`;
}

/**
 * Format date to relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) {
    return 'Just now';
  }
  
  if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
  }
  
  if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
  }
  
  if (diffInSeconds < 604800) {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days} day${days !== 1 ? 's' : ''} ago`;
  }
  
  if (diffInSeconds < 2592000) {
    const weeks = Math.floor(diffInSeconds / 604800);
    return `${weeks} week${weeks !== 1 ? 's' : ''} ago`;
  }
  
  if (diffInSeconds < 31536000) {
    const months = Math.floor(diffInSeconds / 2592000);
    return `${months} month${months !== 1 ? 's' : ''} ago`;
  }
  
  const years = Math.floor(diffInSeconds / 31536000);
  return `${years} year${years !== 1 ? 's' : ''} ago`;
}

/**
 * Format date time for display
 */
export function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Highlight search terms in text
 */
export function highlightSearchTerms(text: string, query: string): string {
  if (!query || !text) return text;
  
  const terms = query.toLowerCase().split(/\s+/);
  let result = text;
  
  terms.forEach((term) => {
    if (term.length > 1) {
      const regex = new RegExp(`(${escapeRegex(term)})`, 'gi');
      result = result.replace(regex, '<mark>$1</mark>');
    }
  });
  
  return result;
}

/**
 * Escape special regex characters
 */
function escapeRegex(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ============================================================================
// Filter Mappings
// ============================================================================

export interface IFilterOption {
  value: string;
  label: string;
  count?: number;
}

/**
 * Map facet buckets to filter options
 */
export function mapFacetToFilterOptions(
  facets: Array<{ key: string; count: number; label?: string }>
): IFilterOption[] {
  return facets.map((facet) => ({
    value: facet.key,
    label: facet.label || facet.key,
    count: facet.count,
  }));
}

/**
 * Duration filter options
 */
export const durationFilterOptions: IFilterOption[] = [
  { value: 'short', label: 'Under 4 minutes' },
  { value: 'medium', label: '4-20 minutes' },
  { value: 'long', label: 'Over 20 minutes' },
];

/**
 * Upload date filter options
 */
export const uploadDateFilterOptions: IFilterOption[] = [
  { value: 'today', label: 'Today' },
  { value: 'this_week', label: 'This week' },
  { value: 'this_month', label: 'This month' },
  { value: 'this_year', label: 'This year' },
];

/**
 * Quality filter options
 */
export const qualityFilterOptions: IFilterOption[] = [
  { value: 'hd', label: 'HD (720p+)' },
  { value: 'full_hd', label: 'Full HD (1080p+)' },
  { value: 'uhd', label: '4K (UHD)' },
];

/**
 * Sort by options
 */
export const sortByOptions: IFilterOption[] = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'date', label: 'Upload date' },
  { value: 'views', label: 'View count' },
  { value: 'rating', label: 'Rating' },
  { value: 'duration', label: 'Duration' },
  { value: 'title', label: 'Title' },
];

/**
 * Content type filter options
 */
export const contentTypeOptions: IFilterOption[] = [
  { value: 'all', label: 'All' },
  { value: 'video', label: 'Videos' },
  { value: 'channel', label: 'Channels' },
  { value: 'playlist', label: 'Playlists' },
  { value: 'stream', label: 'Live streams' },
];
