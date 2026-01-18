/**
 * Search React Query Hooks
 * Based on SEARCH.md documentation
 */

import {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
  UseQueryOptions,
  UseMutationOptions,
  UseInfiniteQueryOptions,
} from '@tanstack/react-query';

import {
  SearchContentType,
  SearchSortBy,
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

import {
  searchApi,
  ISearchStatsResponse,
  INoResultsQueriesResponse,
  ISearchAnalyticsResponse,
} from '@/services/search/search.api';

// ============================================================================
// Query Keys
// ============================================================================

export const searchKeys = {
  all: ['search'] as const,
  
  // Search results
  results: () => [...searchKeys.all, 'results'] as const,
  result: (params: ISearchQueryDto) => [...searchKeys.results(), params] as const,
  
  // Faceted search
  faceted: () => [...searchKeys.all, 'faceted'] as const,
  facetedResult: (params: IFacetedSearchDto) => [...searchKeys.faceted(), params] as const,
  
  // Autocomplete
  autocomplete: () => [...searchKeys.all, 'autocomplete'] as const,
  autocompleteResult: (params: IAutocompleteQueryDto) => [...searchKeys.autocomplete(), params] as const,
  
  // Trending
  trending: () => [...searchKeys.all, 'trending'] as const,
  trendingByParams: (params?: ITrendingSearchDto) => [...searchKeys.trending(), params] as const,
  
  // Discover
  discover: () => [...searchKeys.all, 'discover'] as const,
  discoverByParams: (params?: IDiscoverContentDto) => [...searchKeys.discover(), params] as const,
  
  // History
  history: () => [...searchKeys.all, 'history'] as const,
  historyByParams: (params?: ISearchHistoryQueryDto) => [...searchKeys.history(), params] as const,
  
  // Admin
  admin: () => [...searchKeys.all, 'admin'] as const,
  adminStats: () => [...searchKeys.admin(), 'stats'] as const,
  adminNoResults: (params?: { limit?: number; period?: TrendingPeriod }) => 
    [...searchKeys.admin(), 'no-results', params] as const,
  adminAnalytics: (params?: { period?: TrendingPeriod; limit?: number }) => 
    [...searchKeys.admin(), 'analytics', params] as const,
};

// ============================================================================
// Public Search Hooks
// ============================================================================

/**
 * Hook para búsqueda general
 */
export function useSearch(
  params: ISearchQueryDto,
  token?: string,
  options?: Omit<UseQueryOptions<ISearchResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: searchKeys.result(params),
    queryFn: () => searchApi.search(params, token),
    enabled: !!params.query && params.query.length > 0,
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  });
}

/**
 * Hook para búsqueda con paginación infinita
 */
export function useInfiniteSearch(
  params: Omit<ISearchQueryDto, 'page'>,
  token?: string,
  options?: Omit<UseInfiniteQueryOptions<ISearchResponse, Error>, 'queryKey' | 'queryFn' | 'getNextPageParam' | 'initialPageParam'>
) {
  return useInfiniteQuery({
    queryKey: [...searchKeys.results(), 'infinite', params],
    queryFn: ({ pageParam = 1 }) => 
      searchApi.search({ ...params, page: pageParam as number }, token),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.meta?.hasNextPage) {
        return (lastPage.meta?.page ?? lastPage.page) + 1;
      }
      return undefined;
    },
    enabled: !!params.query && params.query.length > 0,
    staleTime: 1000 * 60 * 5,
    ...options,
  });
}

/**
 * Hook para búsqueda facetada
 */
export function useFacetedSearch(
  params: IFacetedSearchDto,
  token?: string,
  options?: Omit<UseQueryOptions<ISearchResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: searchKeys.facetedResult(params),
    queryFn: () => searchApi.facetedSearch(params, token),
    enabled: !!params.query && params.query.length > 0,
    staleTime: 1000 * 60 * 5,
    ...options,
  });
}

/**
 * Hook para autocompletado
 */
export function useAutocomplete(
  params: IAutocompleteQueryDto,
  token?: string,
  options?: Omit<UseQueryOptions<IAutocompleteResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: searchKeys.autocompleteResult(params),
    queryFn: () => searchApi.autocomplete(params, token),
    enabled: !!params.query && params.query.length >= 2, // Mínimo 2 caracteres
    staleTime: 1000 * 30, // 30 seconds
    ...options,
  });
}

/**
 * Hook para autocompletado con debounce manual
 * Útil cuando se necesita control más fino sobre el debounce
 */
export function useAutocompleteDebounced(
  query: string,
  options?: {
    type?: SearchContentType;
    limit?: number;
    includeTrending?: boolean;
    token?: string;
    enabled?: boolean;
  }
) {
  const params: IAutocompleteQueryDto = {
    query,
    type: options?.type,
    limit: options?.limit,
    includeTrending: options?.includeTrending,
  };

  return useAutocomplete(params, options?.token, {
    enabled: (options?.enabled ?? true) && query.length >= 2,
  });
}

/**
 * Hook para búsquedas trending
 */
export function useTrendingSearches(
  params?: ITrendingSearchDto,
  options?: Omit<UseQueryOptions<ITrendingSearchesResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: searchKeys.trendingByParams(params),
    queryFn: () => searchApi.getTrendingSearches(params),
    staleTime: 1000 * 60 * 15, // 15 minutes
    ...options,
  });
}

/**
 * Hook para descubrimiento de contenido
 */
export function useDiscover(
  params?: IDiscoverContentDto,
  token?: string,
  options?: Omit<UseQueryOptions<IDiscoverResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: searchKeys.discoverByParams(params),
    queryFn: () => searchApi.discover(params, token),
    staleTime: 1000 * 60 * 10, // 10 minutes
    ...options,
  });
}

// ============================================================================
// Authenticated Search Hooks
// ============================================================================

/**
 * Hook para obtener historial de búsqueda
 */
export function useSearchHistory(
  params?: ISearchHistoryQueryDto,
  token?: string,
  options?: Omit<UseQueryOptions<ISearchHistoryResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: searchKeys.historyByParams(params),
    queryFn: () => searchApi.getSearchHistory(params, token),
    enabled: !!token,
    staleTime: 1000 * 60 * 5,
    ...options,
  });
}

/**
 * Hook para limpiar historial de búsqueda
 */
export function useClearSearchHistory(
  options?: UseMutationOptions<void, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (token: string) => searchApi.clearSearchHistory(token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: searchKeys.history() });
    },
    ...options,
  });
}

// ============================================================================
// Admin Search Hooks
// ============================================================================

/**
 * Hook para reindexar contenido (Admin)
 */
export function useAdminReindex(
  options?: UseMutationOptions<{ message: string }, Error, string>
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (token: string) => searchApi.adminReindexAll(token),
    onSuccess: () => {
      // Invalidar todas las queries de búsqueda después de reindexar
      queryClient.invalidateQueries({ queryKey: searchKeys.all });
    },
    ...options,
  });
}

/**
 * Hook para obtener estadísticas de búsqueda (Admin)
 */
export function useAdminSearchStats(
  token?: string,
  options?: Omit<UseQueryOptions<ISearchStatsResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: searchKeys.adminStats(),
    queryFn: () => searchApi.adminGetSearchStats(token!),
    enabled: !!token,
    staleTime: 1000 * 60 * 2, // 2 minutes
    ...options,
  });
}

/**
 * Hook para obtener queries sin resultados (Admin)
 */
export function useAdminNoResultsQueries(
  params?: { limit?: number; period?: TrendingPeriod },
  token?: string,
  options?: Omit<UseQueryOptions<INoResultsQueriesResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: searchKeys.adminNoResults(params),
    queryFn: () => searchApi.adminGetNoResultsQueries(token!, params),
    enabled: !!token,
    staleTime: 1000 * 60 * 5,
    ...options,
  });
}

/**
 * Hook para obtener análisis de búsquedas (Admin)
 */
export function useAdminSearchAnalytics(
  params?: { period?: TrendingPeriod; limit?: number },
  token?: string,
  options?: Omit<UseQueryOptions<ISearchAnalyticsResponse, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: searchKeys.adminAnalytics(params),
    queryFn: () => searchApi.adminGetSearchAnalytics(token!, params),
    enabled: !!token,
    staleTime: 1000 * 60 * 5,
    ...options,
  });
}

// ============================================================================
// Prefetch Helpers
// ============================================================================

/**
 * Prefetch de búsqueda
 */
export function usePrefetchSearch() {
  const queryClient = useQueryClient();

  return (params: ISearchQueryDto, token?: string) => {
    return queryClient.prefetchQuery({
      queryKey: searchKeys.result(params),
      queryFn: () => searchApi.search(params, token),
    });
  };
}

/**
 * Prefetch de trending searches
 */
export function usePrefetchTrending() {
  const queryClient = useQueryClient();

  return (params?: ITrendingSearchDto) => {
    return queryClient.prefetchQuery({
      queryKey: searchKeys.trendingByParams(params),
      queryFn: () => searchApi.getTrendingSearches(params),
    });
  };
}

/**
 * Prefetch de discover
 */
export function usePrefetchDiscover() {
  const queryClient = useQueryClient();

  return (params?: IDiscoverContentDto, token?: string) => {
    return queryClient.prefetchQuery({
      queryKey: searchKeys.discoverByParams(params),
      queryFn: () => searchApi.discover(params, token),
    });
  };
}

// ============================================================================
// Utility Hooks
// ============================================================================

/**
 * Hook combinado para página de búsqueda
 * Incluye resultados, facetas y autocompletado
 */
export function useSearchPage(
  query: string,
  filters?: Partial<ISearchQueryDto>,
  token?: string
) {
  const searchParams: ISearchQueryDto = {
    query,
    ...filters,
  };

  const searchResults = useSearch(searchParams, token);
  const trending = useTrendingSearches({ limit: 50 });

  return {
    results: searchResults.data,
    isLoading: searchResults.isLoading,
    error: searchResults.error,
    trending: trending.data,
    isTrendingLoading: trending.isLoading,
    refetch: searchResults.refetch,
  };
}

/**
 * Hook para búsqueda con todos los filtros facetados
 */
export function useFacetedSearchPage(
  params: IFacetedSearchDto,
  token?: string
) {
  const queryClient = useQueryClient();
  const facetedResults = useFacetedSearch(params, token);

  const updateFacets = (newFacets: IFacetedSearchDto['facets']) => {
    queryClient.invalidateQueries({
      queryKey: searchKeys.facetedResult({ ...params, facets: newFacets }),
    });
  };

  return {
    results: facetedResults.data?.data,
    meta: facetedResults.data?.meta,
    facets: facetedResults.data?.facets,
    isLoading: facetedResults.isLoading,
    error: facetedResults.error,
    updateFacets,
    refetch: facetedResults.refetch,
  };
}

// ============================================================================
// Export all
// ============================================================================

export {
  // Types re-export for convenience
  type ISearchQueryDto,
  type IAutocompleteQueryDto,
  type IFacetedSearchDto,
  type ITrendingSearchDto,
  type IDiscoverContentDto,
  type ISearchHistoryQueryDto,
  type ISearchResponse,
  type IAutocompleteResponse,
  type ITrendingSearchesResponse,
  type IDiscoverResponse,
  type ISearchHistoryResponse,
  type ISearchStatsResponse,
  type INoResultsQueriesResponse,
  type ISearchAnalyticsResponse,
};
