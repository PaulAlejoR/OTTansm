/**
 * Search API Service
 * Based on SEARCH.md documentation
 */

import {
  SearchContentType,
  SearchSortBy,
  SearchSortOrder,
  DurationFilter,
  UploadDateFilter,
  VideoQualityFilter,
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
} from '@/types/search.types';

// ============================================================================
// Configuration
// ============================================================================

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Get authorization headers
 */
function getAuthHeaders(token?: string): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

/**
 * Build query string from params object
 */
function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      if (Array.isArray(value)) {
        value.forEach((v) => searchParams.append(key, String(v)));
      } else {
        searchParams.append(key, String(value));
      }
    }
  });
  
  return searchParams.toString();
}

/**
 * Handle API response
 */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }
  return response.json();
}

// ============================================================================
// Public Search Endpoints
// ============================================================================

/**
 * Búsqueda general de contenido
 * GET /search
 */
export async function search(
  params: ISearchQueryDto,
  token?: string
): Promise<ISearchResponse> {
  const queryString = buildQueryString({
    query: params.query,
    type: params.type,
    page: params.page,
    limit: params.limit,
    sortBy: params.sortBy,
    sortOrder: params.sortOrder,
    categoryIds: params.categoryIds,
    channelIds: params.channelIds,
    tags: params.tags,
    language: params.language,
    duration: params.duration,
    uploadDate: params.uploadDate,
    quality: params.quality,
    includeAdult: params.includeAdult,
    premiumOnly: params.premiumOnly,
    minViews: params.minViews,
    minRating: params.minRating,
    publishedAfter: params.publishedAfter,
    publishedBefore: params.publishedBefore,
  });

  const response = await fetch(`${API_BASE_URL}/search?${queryString}`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<ISearchResponse>(response);
}

/**
 * Búsqueda facetada con filtros avanzados
 * POST /search/faceted
 */
export async function facetedSearch(
  params: IFacetedSearchDto,
  token?: string
): Promise<ISearchResponse> {
  const response = await fetch(`${API_BASE_URL}/search/faceted`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(params),
  });

  return handleResponse<ISearchResponse>(response);
}

/**
 * Autocompletado de búsqueda
 * GET /search/autocomplete
 */
export async function autocomplete(
  params: IAutocompleteQueryDto,
  token?: string
): Promise<IAutocompleteResponse> {
  const queryString = buildQueryString({
    query: params.query,
    limit: params.limit,
    type: params.type,
    includeTrending: params.includeTrending,
  });

  const response = await fetch(`${API_BASE_URL}/search/autocomplete?${queryString}`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<IAutocompleteResponse>(response);
}

/**
 * Obtener búsquedas trending
 * GET /search/trending
 */
export async function getTrendingSearches(
  params?: ITrendingSearchDto
): Promise<ITrendingSearchesResponse> {
  const queryString = buildQueryString({
    period: params?.period,
    limit: params?.limit,
    categoryId: params?.categoryId,
    region: params?.region,
  });

  const response = await fetch(`${API_BASE_URL}/search/trending?${queryString}`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });

  return handleResponse<ITrendingSearchesResponse>(response);
}

/**
 * Descubrimiento de contenido
 * GET /search/discover
 */
export async function discover(
  params?: IDiscoverContentDto,
  token?: string
): Promise<IDiscoverResponse> {
  const queryString = buildQueryString({
    userId: params?.userId,
    type: params?.type,
    limit: params?.limit,
    categoryIds: params?.categoryIds,
    excludeIds: params?.excludeIds,
    seedVideoId: params?.seedVideoId,
  });

  const response = await fetch(`${API_BASE_URL}/search/discover?${queryString}`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<IDiscoverResponse>(response);
}

// ============================================================================
// Authenticated Search Endpoints
// ============================================================================

/**
 * Obtener historial de búsqueda del usuario
 * GET /search/history
 */
export async function getSearchHistory(
  params?: ISearchHistoryQueryDto,
  token?: string
): Promise<ISearchHistoryResponse> {
  if (!token) {
    throw new Error('Authentication required');
  }

  const queryString = buildQueryString({
    limit: params?.limit,
  });

  const response = await fetch(`${API_BASE_URL}/search/history?${queryString}`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<ISearchHistoryResponse>(response);
}

/**
 * Limpiar historial de búsqueda del usuario
 * DELETE /search/history
 */
export async function clearSearchHistory(token: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/search/history`, {
    method: 'DELETE',
    headers: getAuthHeaders(token),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }
}

// ============================================================================
// Admin Search Endpoints
// ============================================================================

/**
 * Reindexar todo el contenido (Admin)
 * POST /search/admin/reindex
 */
export async function adminReindexAll(token: string): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE_URL}/search/admin/reindex`, {
    method: 'POST',
    headers: getAuthHeaders(token),
  });

  return handleResponse<{ message: string }>(response);
}

/**
 * Obtener estadísticas de búsqueda (Admin)
 * GET /search/admin/stats
 */
export async function adminGetSearchStats(token: string): Promise<ISearchStatsResponse> {
  const response = await fetch(`${API_BASE_URL}/search/admin/stats`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<ISearchStatsResponse>(response);
}

/**
 * Obtener queries sin resultados (Admin)
 * GET /search/admin/no-results
 */
export async function adminGetNoResultsQueries(
  token: string,
  params?: { limit?: number; period?: TrendingPeriod }
): Promise<INoResultsQueriesResponse> {
  const queryString = buildQueryString({
    limit: params?.limit,
    period: params?.period,
  });

  const response = await fetch(`${API_BASE_URL}/search/admin/no-results?${queryString}`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<INoResultsQueriesResponse>(response);
}

/**
 * Obtener análisis de búsquedas (Admin)
 * GET /search/admin/analytics
 */
export async function adminGetSearchAnalytics(
  token: string,
  params?: { period?: TrendingPeriod; limit?: number }
): Promise<ISearchAnalyticsResponse> {
  const queryString = buildQueryString({
    period: params?.period,
    limit: params?.limit,
  });

  const response = await fetch(`${API_BASE_URL}/search/admin/analytics?${queryString}`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  return handleResponse<ISearchAnalyticsResponse>(response);
}

// ============================================================================
// Admin Response Types
// ============================================================================

export interface ISearchStatsResponse {
  totalSearches: number;
  uniqueQueries: number;
  averageResultsPerQuery: number;
  averageSearchTime: number;
  indexHealth: {
    status: 'green' | 'yellow' | 'red';
    documentsCount: number;
    indexSize: string;
    lastReindexAt?: string;
  };
}

export interface INoResultsQueriesResponse {
  data: Array<{
    query: string;
    count: number;
    lastSearchedAt: string;
  }>;
  total: number;
}

export interface ISearchAnalyticsResponse {
  topQueries: Array<{
    query: string;
    count: number;
    averagePosition: number;
    clickThroughRate: number;
  }>;
  searchesByType: Record<string, number>;
  searchesByHour: Array<{
    hour: number;
    count: number;
  }>;
  averageResultsPerQuery: number;
  averageSearchTime: number;
  clickThroughRate: number;
}

// ============================================================================
// Search API Object Export
// ============================================================================

export const searchApi = {
  // Public
  search,
  facetedSearch,
  autocomplete,
  getTrendingSearches,
  discover,
  
  // Authenticated
  getSearchHistory,
  clearSearchHistory,
  
  // Admin
  adminReindexAll,
  adminGetSearchStats,
  adminGetNoResultsQueries,
  adminGetSearchAnalytics,
};

export default searchApi;
