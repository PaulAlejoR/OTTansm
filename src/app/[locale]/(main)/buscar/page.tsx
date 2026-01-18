'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, Loader2, Filter, X, TrendingUp, Clock, SlidersHorizontal } from 'lucide-react';
import {
  useSearch,
  useTrendingSearches,
  useAutocomplete,
  useSearchHistory,
  useClearSearchHistory,
  useDiscover,
} from '@/hooks/useSearch';
import {
  SearchContentType,
  SearchSortBy,
  SearchSortOrder,
  DurationFilter,
  UploadDateFilter,
  type ISearchQueryDto,
  type ISearchResultItem,
} from '@/types/search.types';

// Filter configuration
const CONTENT_FILTERS = [
  { id: 'all', type: SearchContentType.ALL, name: 'Todo', icon: '🔍' },
  { id: 'video', type: SearchContentType.VIDEO, name: 'Videos', icon: '🎬' },
  { id: 'channel', type: SearchContentType.CHANNEL, name: 'Canales', icon: '📡' },
  { id: 'playlist', type: SearchContentType.PLAYLIST, name: 'Playlists', icon: '📋' },
  { id: 'stream', type: SearchContentType.STREAM, name: 'En Vivo', icon: '🔴' },
];

const SORT_OPTIONS = [
  { value: SearchSortBy.RELEVANCE, label: 'Relevancia' },
  { value: SearchSortBy.DATE, label: 'Más recientes' },
  { value: SearchSortBy.VIEWS, label: 'Más vistas' },
  { value: SearchSortBy.RATING, label: 'Mejor valoradas' },
];

const DURATION_OPTIONS = [
  { value: '', label: 'Cualquier duración' },
  { value: DurationFilter.SHORT, label: 'Corta (< 4 min)' },
  { value: DurationFilter.MEDIUM, label: 'Media (4-20 min)' },
  { value: DurationFilter.LONG, label: 'Larga (> 20 min)' },
];

const UPLOAD_DATE_OPTIONS = [
  { value: '', label: 'Cualquier fecha' },
  { value: UploadDateFilter.TODAY, label: 'Hoy' },
  { value: UploadDateFilter.THIS_WEEK, label: 'Esta semana' },
  { value: UploadDateFilter.THIS_MONTH, label: 'Este mes' },
  { value: UploadDateFilter.THIS_YEAR, label: 'Este año' },
];

export default function BuscarPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryParam = searchParams.get('q') || '';
  
  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [debouncedQuery, setDebouncedQuery] = useState(queryParam);
  const [showFilters, setShowFilters] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  // Filters state
  const [contentType, setContentType] = useState<SearchContentType>(SearchContentType.ALL);
  const [sortBy, setSortBy] = useState<SearchSortBy>(SearchSortBy.RELEVANCE);
  const [duration, setDuration] = useState<DurationFilter | ''>('');
  const [uploadDate, setUploadDate] = useState<UploadDateFilter | ''>('');
  const [page, setPage] = useState(1);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Sync URL query param
  useEffect(() => {
    setSearchQuery(queryParam);
    setDebouncedQuery(queryParam);
  }, [queryParam]);

  // Build search params
  const searchQueryParams: ISearchQueryDto = useMemo(() => ({
    query: debouncedQuery,
    type: contentType === SearchContentType.ALL ? undefined : contentType,
    sortBy,
    sortOrder: SearchSortOrder.DESC,
    duration: duration || undefined,
    uploadDate: uploadDate || undefined,
    page,
    limit: 24,
  }), [debouncedQuery, contentType, sortBy, duration, uploadDate, page]);

  // API Hooks
  const { data: searchResults, isLoading: isSearching, error: searchError } = useSearch(
    searchQueryParams,
    undefined,
    { enabled: debouncedQuery.length > 0 }
  );
  
  const { data: autocompleteData } = useAutocomplete(
    { query: searchQuery, limit: 8, includeTrending: true },
    undefined,
    { enabled: searchQuery.length >= 2 && showSuggestions }
  );
  
  const { data: trendingData, isLoading: trendingLoading } = useTrendingSearches({ limit: 50 });
  const { data: discoverData, isLoading: discoverLoading } = useDiscover(
    { type: SearchContentType.VIDEO, limit: 24 },
    undefined,
    { enabled: !debouncedQuery }
  );
  const { data: historyData } = useSearchHistory({ limit: 50 });
  const clearHistoryMutation = useClearSearchHistory();

  const results = searchResults?.results || searchResults?.data || [];
  const totalResults = searchResults?.total || 0;
  const totalPages = searchResults?.totalPages || 1;
  const suggestions = autocompleteData?.suggestions || [];
  const trending = trendingData?.trending || trendingData?.data || [];
  const recentSearches = historyData?.history?.map(h => h.query) || [];
  const discoverItems = discoverData?.items || [];

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setShowSuggestions(false);
    setPage(1);
    // Update URL
    if (query) {
      router.push(`/buscar?q=${encodeURIComponent(query)}`);
    }
  }, [router]);

  const handleClearHistory = async () => {
    // Would need auth token in real implementation
    // await clearHistoryMutation.mutateAsync(token);
  };

  const handleFilterChange = (type: SearchContentType) => {
    setContentType(type);
    setPage(1);
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '';
    const mins = Math.floor(seconds / 60);
    const hrs = Math.floor(mins / 60);
    if (hrs > 0) return `${hrs}h ${mins % 60}m`;
    return `${mins}m`;
  };

  const formatViews = (views?: number) => {
    if (!views) return '';
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
  };

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white pb-20">
      {/* Search Header */}
      <div className="w-full bg-gradient-to-b from-zinc-900/90 to-[#0a0a0a] border-b border-zinc-800/50">
        <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 md:py-16">
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Title */}
            <div className="text-center space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                Buscar
              </h1>
              <p className="text-gray-400 text-base sm:text-lg">
                Encuentra videos, canales, playlists y más
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <div className="relative flex items-center">
                <Search className="absolute left-4 h-6 w-6 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSearch(searchQuery);
                    if (e.key === 'Escape') setShowSuggestions(false);
                  }}
                  placeholder="¿Qué quieres ver hoy?"
                  className="w-full bg-zinc-900/50 backdrop-blur-sm border-2 border-zinc-700 hover:border-purple-500/50 focus:border-purple-500 focus:outline-none rounded-2xl pl-12 pr-28 py-5 sm:py-6 text-white placeholder-gray-500 text-base sm:text-lg transition-all duration-300"
                />
                <div className="absolute right-4 flex items-center gap-2">
                  {searchQuery && (
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setShowSuggestions(false);
                      }}
                      className="p-2 text-gray-400 hover:text-white transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  )}
                  <button
                    onClick={() => handleSearch(searchQuery)}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl p-3 transition-all duration-300 hover:scale-110"
                  >
                    <Search className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              {/* Autocomplete Suggestions */}
              {showSuggestions && searchQuery.length >= 2 && suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-900 border border-zinc-700 rounded-xl overflow-hidden z-50 shadow-2xl">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearch(suggestion.text)}
                      className="w-full px-4 py-3 flex items-center gap-3 hover:bg-zinc-800 transition-colors text-left"
                    >
                      {(suggestion.type as string) === 'trending' ? (
                        <TrendingUp className="h-4 w-4 text-purple-400" />
                      ) : (
                        <Search className="h-4 w-4 text-gray-400" />
                      )}
                      <span className="text-white">{suggestion.text}</span>
                      {suggestion.type !== SearchContentType.ALL && (
                        <span className="ml-auto text-xs text-gray-500 capitalize">{suggestion.type}</span>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Search Stats */}
              {debouncedQuery && (
                <div className="mt-4 flex items-center justify-center gap-4 text-sm text-gray-400">
                  <span>
                    Resultados para: <span className="text-purple-400 font-semibold">"{debouncedQuery}"</span>
                  </span>
                  {totalResults > 0 && (
                    <span className="text-gray-500">({totalResults.toLocaleString()} resultados)</span>
                  )}
                </div>
              )}
            </div>

            {/* Content Type Filters */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {CONTENT_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => handleFilterChange(filter.type)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300 ${
                    contentType === filter.type
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50 scale-105'
                      : 'bg-zinc-900/50 text-gray-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                  }`}
                >
                  <span>{filter.icon}</span>
                  <span>{filter.name}</span>
                </button>
              ))}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300 ${
                  showFilters
                    ? 'bg-purple-600 text-white'
                    : 'bg-zinc-900/50 text-gray-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filtros</span>
              </button>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4 pb-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SearchSortBy)}
                  className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
                >
                  {SORT_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value as DurationFilter | '')}
                  className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
                >
                  {DURATION_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <select
                  value={uploadDate}
                  onChange={(e) => setUploadDate(e.target.value as UploadDateFilter | '')}
                  className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
                >
                  {UPLOAD_DATE_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8">
        {/* No Search Query - Show Trending & Discover */}
        {!debouncedQuery && (
          <div className="space-y-10">
            {/* Trending Searches */}
            {trending.length > 0 && (
              <section>
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="h-6 w-6 text-purple-400" />
                  <h2 className="text-xl sm:text-2xl font-bold text-white">Búsquedas Trending</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {trending.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearch(item.query)}
                      className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full text-sm transition-colors"
                    >
                      <span className="text-purple-400 font-bold">#{index + 1}</span>
                      <span className="text-white">{item.query}</span>
                      {item.trend === 'up' && <span className="text-green-400 text-xs">↑</span>}
                      {item.trend === 'new' && <span className="text-blue-400 text-xs">NEW</span>}
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Clock className="h-6 w-6 text-gray-400" />
                    <h2 className="text-xl sm:text-2xl font-bold text-white">Búsquedas Recientes</h2>
                  </div>
                  <button
                    onClick={handleClearHistory}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    Limpiar historial
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {recentSearches.map((query, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearch(query)}
                      className="flex items-center gap-2 px-4 py-2 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-800 rounded-full text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      <Clock className="h-4 w-4" />
                      {query}
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Discover Content */}
            <section>
              <h2 className="text-xl sm:text-2xl font-bold mb-6 text-white">Descubre Contenido</h2>
              {discoverLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-3 sm:gap-4">
                  {discoverItems.map((item) => (
                    <SearchResultCard key={item.id} item={item} formatViews={formatViews} formatDuration={formatDuration} />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* Search Results */}
        {debouncedQuery && (
          <div className="space-y-6">
            {/* Loading State */}
            {isSearching && (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
                <span className="ml-3 text-gray-400">Buscando...</span>
              </div>
            )}

            {/* Error State */}
            {searchError && (
              <div className="text-center py-12">
                <p className="text-red-400">Error al buscar: {(searchError as Error).message}</p>
              </div>
            )}

            {/* No Results */}
            {!isSearching && !searchError && results.length === 0 && (
              <div className="text-center py-12">
                <Search className="mx-auto h-16 w-16 text-gray-600 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Sin resultados</h3>
                <p className="text-gray-400">
                  No encontramos resultados para "{debouncedQuery}"
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  Intenta con otros términos o revisa los filtros
                </p>
              </div>
            )}

            {/* Results Grid */}
            {!isSearching && results.length > 0 && (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-3 sm:gap-4">
                  {results.map((item: ISearchResultItem) => (
                    <SearchResultCard key={item.id} item={item} formatViews={formatViews} formatDuration={formatDuration} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-4 pt-8">
                    <button
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 bg-zinc-800 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-700 transition-colors"
                    >
                      Anterior
                    </button>
                    <span className="text-gray-400">
                      Página {page} de {totalPages}
                    </span>
                    <button
                      onClick={() => setPage(p => p + 1)}
                      disabled={page >= totalPages}
                      className="px-4 py-2 bg-zinc-800 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-700 transition-colors"
                    >
                      Siguiente
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// Search Result Card Component
function SearchResultCard({ 
  item, 
  formatViews, 
  formatDuration 
}: { 
  item: ISearchResultItem;
  formatViews: (v?: number) => string;
  formatDuration: (s?: number) => string;
}) {
  const href = item.type === SearchContentType.VIDEO 
    ? `/videos/${item.id}`
    : item.type === SearchContentType.CHANNEL
    ? `/canales/${item.id}`
    : item.type === SearchContentType.PLAYLIST
    ? `/playlists/${item.id}`
    : item.type === SearchContentType.STREAM
    ? `/en-vivo/${item.id}`
    : '#';

  return (
    <a
      href={href}
      className="group block rounded-xl overflow-hidden bg-zinc-900/50 border border-zinc-800 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-zinc-800">
        {item.thumbnailUrl ? (
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600">
            <Search className="h-8 w-8" />
          </div>
        )}
        
        {/* Duration Badge */}
        {item.metadata?.duration && (
          <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
            {formatDuration(item.metadata.duration)}
          </span>
        )}
        
        {/* Live Badge */}
        {item.metadata?.isLive && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded font-semibold">
            EN VIVO
          </span>
        )}
        
        {/* Type Badge */}
        <span className="absolute top-2 right-2 bg-purple-600/80 text-white text-xs px-2 py-1 rounded capitalize">
          {item.type}
        </span>
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="font-semibold text-white text-sm line-clamp-2 group-hover:text-purple-400 transition-colors">
          {item.title}
        </h3>
        
        {item.channel && (
          <p className="text-xs text-gray-400 mt-1 truncate">
            {item.channel.name}
          </p>
        )}
        
        <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
          {item.metadata?.views && (
            <span>{formatViews(item.metadata.views)} vistas</span>
          )}
          {item.metadata?.rating && (
            <span>⭐ {item.metadata.rating.toFixed(1)}</span>
          )}
        </div>
      </div>
    </a>
  );
}
