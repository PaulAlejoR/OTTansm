/**
 * Search Service Layer
 * Business logic wrapper for search operations
 */

import {
  SearchContentType,
  SearchSortBy,
  SearchSortOrder,
  TrendingPeriod,
  ISearchQueryDto,
  IAutocompleteQueryDto,
  IFacetedSearchDto,
  ITrendingSearchDto,
  IDiscoverContentDto,
  ISearchHistoryQueryDto,
  ISearchResponse,
  IAutocompleteResponse,
  ITrendingSearchesResponse,
  IDiscoverResponse,
  ISearchHistoryResponse,
  ISearchResultItem,
} from '@/types/search.types';

import { searchApi } from './search.api';
import {
  mapSearchResultToCard,
  mapDiscoverSectionToCarousel,
  formatSearchDuration,
  formatSearchViews,
} from './search.mappers';

// ============================================================================
// Search Service Class
// ============================================================================

export class SearchService {
  private token?: string;

  constructor(token?: string) {
    this.token = token;
  }

  /**
   * Set authentication token
   */
  setToken(token: string): void {
    this.token = token;
  }

  /**
   * Clear authentication token
   */
  clearToken(): void {
    this.token = undefined;
  }

  // ==========================================================================
  // Public Search Methods
  // ==========================================================================

  /**
   * Perform a general search
   */
  async search(params: ISearchQueryDto): Promise<ISearchResponse> {
    return searchApi.search(params, this.token);
  }

  /**
   * Perform a faceted search with filters
   */
  async facetedSearch(params: IFacetedSearchDto): Promise<ISearchResponse> {
    return searchApi.facetedSearch(params, this.token);
  }

  /**
   * Get autocomplete suggestions
   */
  async autocomplete(params: IAutocompleteQueryDto): Promise<IAutocompleteResponse> {
    return searchApi.autocomplete(params, this.token);
  }

  /**
   * Get trending searches
   */
  async getTrendingSearches(params?: ITrendingSearchDto): Promise<ITrendingSearchesResponse> {
    return searchApi.getTrendingSearches(params);
  }

  /**
   * Get discover content
   */
  async discover(params?: IDiscoverContentDto): Promise<IDiscoverResponse> {
    return searchApi.discover(params, this.token);
  }

  // ==========================================================================
  // Authenticated Methods
  // ==========================================================================

  /**
   * Get user's search history
   */
  async getSearchHistory(params?: ISearchHistoryQueryDto): Promise<ISearchHistoryResponse> {
    if (!this.token) {
      throw new Error('Authentication required');
    }
    return searchApi.getSearchHistory(params, this.token);
  }

  /**
   * Clear user's search history
   */
  async clearSearchHistory(): Promise<void> {
    if (!this.token) {
      throw new Error('Authentication required');
    }
    return searchApi.clearSearchHistory(this.token);
  }

  // ==========================================================================
  // Admin Methods
  // ==========================================================================

  /**
   * Reindex all content (Admin only)
   */
  async adminReindexAll(): Promise<{ message: string }> {
    if (!this.token) {
      throw new Error('Admin authentication required');
    }
    return searchApi.adminReindexAll(this.token);
  }

  /**
   * Get search statistics (Admin only)
   */
  async adminGetStats() {
    if (!this.token) {
      throw new Error('Admin authentication required');
    }
    return searchApi.adminGetSearchStats(this.token);
  }

  /**
   * Get queries with no results (Admin only)
   */
  async adminGetNoResultsQueries(params?: { limit?: number; period?: TrendingPeriod }) {
    if (!this.token) {
      throw new Error('Admin authentication required');
    }
    return searchApi.adminGetNoResultsQueries(this.token, params);
  }

  /**
   * Get search analytics (Admin only)
   */
  async adminGetAnalytics(params?: { period?: TrendingPeriod; limit?: number }) {
    if (!this.token) {
      throw new Error('Admin authentication required');
    }
    return searchApi.adminGetSearchAnalytics(this.token, params);
  }

  // ==========================================================================
  // Helper Methods
  // ==========================================================================

  /**
   * Search with mapped results for UI cards
   */
  async searchForCards(params: ISearchQueryDto): Promise<{
    cards: ReturnType<typeof mapSearchResultToCard>[];
    meta: ISearchResponse['meta'];
    facets?: ISearchResponse['facets'];
  }> {
    const response = await this.search(params);
    return {
      cards: (response.data ?? response.results).map(mapSearchResultToCard),
      meta: response.meta,
      facets: response.facets,
    };
  }

  /**
   * Get discover content for carousels
   */
  async discoverForCarousels(params?: IDiscoverContentDto) {
    const response = await this.discover(params);
    return {
      carousels: (response.sections ?? []).map(mapDiscoverSectionToCarousel),
      userId: response.userId,
      generatedAt: response.generatedAt,
    };
  }

  /**
   * Quick search - simplified search for basic queries
   */
  async quickSearch(
    query: string,
    type?: SearchContentType,
    limit = 10
  ): Promise<ISearchResultItem[]> {
    const response = await this.search({
      query,
      type,
      limit,
      sortBy: SearchSortBy.RELEVANCE,
    });
    return response.data ?? response.results;
  }

  /**
   * Search videos only
   */
  async searchVideos(
    query: string,
    options?: Partial<Omit<ISearchQueryDto, 'query' | 'type'>>
  ): Promise<ISearchResponse> {
    return this.search({
      query,
      type: SearchContentType.VIDEO,
      ...options,
    });
  }

  /**
   * Search channels only
   */
  async searchChannels(
    query: string,
    options?: Partial<Omit<ISearchQueryDto, 'query' | 'type'>>
  ): Promise<ISearchResponse> {
    return this.search({
      query,
      type: SearchContentType.CHANNEL,
      ...options,
    });
  }

  /**
   * Search playlists only
   */
  async searchPlaylists(
    query: string,
    options?: Partial<Omit<ISearchQueryDto, 'query' | 'type'>>
  ): Promise<ISearchResponse> {
    return this.search({
      query,
      type: SearchContentType.PLAYLIST,
      ...options,
    });
  }

  /**
   * Search streams only
   */
  async searchStreams(
    query: string,
    options?: Partial<Omit<ISearchQueryDto, 'query' | 'type'>>
  ): Promise<ISearchResponse> {
    return this.search({
      query,
      type: SearchContentType.STREAM,
      ...options,
    });
  }

  /**
   * Get related content based on a seed video
   */
  async getRelatedContent(seedVideoId: string, limit = 20): Promise<ISearchResultItem[]> {
    const response = await this.discover({
      seedVideoId,
      limit,
    });
    
    // Find the "similar" section
    const similarSection = response.sections?.find(s => s.type === 'similar');
    return similarSection?.items || [];
  }

  /**
   * Get personalized recommendations
   */
  async getRecommendations(userId: string, limit = 20): Promise<ISearchResultItem[]> {
    const response = await this.discover({
      userId,
      limit,
    });
    
    // Find the "recommended" section
    const recommendedSection = response.sections?.find(s => s.type === 'recommended');
    return recommendedSection?.items || [];
  }

  /**
   * Get trending content
   */
  async getTrendingContent(
    type?: SearchContentType,
    categoryIds?: string[],
    limit = 20
  ): Promise<ISearchResultItem[]> {
    const response = await this.discover({
      type,
      categoryIds,
      limit,
    });
    
    // Find the "trending" section
    const trendingSection = response.sections?.find(s => s.type === 'trending');
    return trendingSection?.items || [];
  }
}

// ============================================================================
// Singleton Instance
// ============================================================================

let searchServiceInstance: SearchService | null = null;

/**
 * Get or create the search service singleton
 */
export function getSearchService(token?: string): SearchService {
  if (!searchServiceInstance) {
    searchServiceInstance = new SearchService(token);
  } else if (token) {
    searchServiceInstance.setToken(token);
  }
  return searchServiceInstance;
}

/**
 * Create a new search service instance
 */
export function createSearchService(token?: string): SearchService {
  return new SearchService(token);
}

// ============================================================================
// Export
// ============================================================================

export default SearchService;
