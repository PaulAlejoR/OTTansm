'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

interface SearchResult {
  id: string;
  title: string;
  type: 'movie' | 'series' | 'channel' | 'live' | 'documentary';
  thumbnail: string;
  description: string;
  year?: number;
  rating?: number;
  views?: string;
  duration?: string;
  category?: string;
}

export default function BuscarPage() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    setSearchQuery(queryParam);
  }, [queryParam]);

  const filters = [
    { id: 'all', name: 'Todo', icon: '🔍', count: 142 },
    { id: 'movies', name: 'Películas', icon: '🎬', count: 45 },
    { id: 'series', name: 'Series', icon: '📺', count: 32 },
    { id: 'channels', name: 'Canales', icon: '📡', count: 12 },
    { id: 'live', name: 'En Vivo', icon: '🔴', count: 8 },
    { id: 'documentaries', name: 'Documentales', icon: '🎥', count: 25 },
  ];

  const trendingSearches = [
    { query: 'películas de acción', icon: '💥', trending: true },
    { query: 'documentales naturaleza', icon: '🌿', trending: true },
    { query: 'series comedia', icon: '😂', trending: false },
    { query: 'fútbol en vivo', icon: '⚽', trending: true },
    { query: 'cocina internacional', icon: '👨\u200d🍳', trending: false },
    { query: 'terror 2024', icon: '👻', trending: true },
  ];

  const recentSearches = [
    'El último horizonte',
    'ANESMA TV',
    'documentales de historia',
    'música latina',
  ];

  const suggestions = [
    'el último horizonte',
    'el reino olvidado',
    'el cosmos infinito',
    'el secreto de familia',
  ];

  const mockResults: SearchResult[] = [
    {
      id: '1',
      title: 'El Último Horizonte',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Una épica aventura espacial que desafía los límites de la humanidad.',
      year: 2024,
      rating: 4.8,
      views: '2.5M',
      duration: '2h 15m',
      category: 'Ciencia Ficción',
    },
    {
      id: '2',
      title: 'Misterio en la Sombra',
      type: 'series',
      thumbnail: '/api/placeholder/300/450',
      description: 'Un thriller psicológico que mantiene en suspenso hasta el final.',
      year: 2024,
      rating: 4.9,
      views: '3.2M',
      duration: '3 temporadas',
      category: 'Thriller',
    },
    {
      id: '3',
      title: 'ANESMA TV',
      type: 'channel',
      thumbnail: '/api/placeholder/300/450',
      description: 'Canal oficial de ANESMA con contenido exclusivo de entretenimiento.',
      views: '2.5M suscriptores',
      category: 'Entretenimiento',
    },
    {
      id: '4',
      title: 'La Naturaleza Salvaje',
      type: 'documentary',
      thumbnail: '/api/placeholder/300/450',
      description: 'Descubre los secretos más fascinantes del reino animal.',
      year: 2024,
      rating: 4.7,
      views: '950K',
      duration: '6 episodios',
      category: 'Documental',
    },
    {
      id: '5',
      title: 'Deportes en Vivo',
      type: 'live',
      thumbnail: '/api/placeholder/300/450',
      description: 'Transmisión en directo de los mejores eventos deportivos.',
      views: '125K',
      category: 'Deportes',
    },
    {
      id: '6',
      title: 'Furia Nocturna',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Acción trepidante en una misión imposible.',
      year: 2024,
      rating: 4.6,
      views: '4.1M',
      duration: '1h 58m',
      category: 'Acción',
    },
    {
      id: '7',
      title: 'El Reino Olvidado',
      type: 'series',
      thumbnail: '/api/placeholder/300/450',
      description: 'Una aventura épica en un mundo de fantasía y magia.',
      year: 2023,
      rating: 4.8,
      views: '3.8M',
      duration: '5 temporadas',
      category: 'Fantasía',
    },
    {
      id: '8',
      title: 'Cocina Creativa',
      type: 'channel',
      thumbnail: '/api/placeholder/300/450',
      description: 'Las mejores recetas y técnicas culinarias de chefs profesionales.',
      views: '1.5M suscriptores',
      category: 'Variedades',
    },
  ];

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      movie: 'Película',
      series: 'Serie',
      channel: 'Canal',
      live: 'En Vivo',
      documentary: 'Documental',
    };
    return labels[type] || type;
  };

  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      movie: '🎬',
      series: '📺',
      channel: '📡',
      live: '🔴',
      documentary: '🎥',
    };
    return icons[type] || '📱';
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setIsSearching(true);
    setShowSuggestions(false);
    // Simular búsqueda
    setTimeout(() => setIsSearching(false), 500);
  };

  const ResultCard = ({ result }: { result: SearchResult }) => (
    <Link
      href={`/${result.type === 'channel' ? 'canales' : result.type === 'live' ? 'en-vivo' : 'explorar'}/${result.id}`}
      className="group block"
    >
      <div className="relative rounded-2xl overflow-hidden bg-zinc-900/50 border border-zinc-800 hover:border-purple-500/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20">
        {/* Thumbnail */}
        <div className="relative aspect-video md:aspect-[2/3] overflow-hidden bg-zinc-800">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity z-10" />
          
          {/* Type Badge */}
          <div className="absolute top-3 right-3 z-20">
            <div className="bg-black/80 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-lg border border-zinc-700 flex items-center gap-1">
              {getTypeIcon(result.type)}
              <span>{getTypeLabel(result.type)}</span>
            </div>
          </div>

          {/* Live Badge */}
          {result.type === 'live' && (
            <div className="absolute top-3 left-3 z-20">
              <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                EN VIVO
              </div>
            </div>
          )}

          {/* Play Button Overlay */}
          <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-purple-600 hover:bg-purple-500 rounded-full p-5 shadow-2xl transform group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            </div>
          </div>

          {/* Placeholder Icon */}
          <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-20">
            {getTypeIcon(result.type)}
          </div>
        </div>

        {/* Content Info */}
        <div className="p-4 space-y-2">
          <h3 className="font-bold text-white text-lg line-clamp-2 group-hover:text-purple-400 transition-colors">
            {result.title}
          </h3>
          
          <p className="text-sm text-gray-400 line-clamp-2">
            {result.description}
          </p>

          <div className="flex items-center gap-3 text-xs text-gray-500">
            {result.rating && (
              <span className="flex items-center gap-1">
                ⭐ {result.rating}
              </span>
            )}
            {result.year && (
              <span>📅 {result.year}</span>
            )}
            {result.duration && (
              <span>⏱️ {result.duration}</span>
            )}
          </div>

          <div className="flex items-center justify-between pt-2">
            {result.category && (
              <span className="text-xs text-gray-500 bg-zinc-800 px-3 py-1 rounded-full">
                {result.category}
              </span>
            )}
            {result.views && (
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                </svg>
                {result.views}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Search Header */}
      <div className="sticky top-0 z-50 bg-black/95 backdrop-blur-xl border-b border-zinc-800">
        <div className="container mx-auto px-4 py-8 mt-20">
          {/* Search Bar */}
          <div className="max-w-4xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity" />
              <div className="relative flex items-center bg-zinc-900 border-2 border-zinc-800 group-hover:border-purple-500/50 rounded-2xl overflow-hidden transition-all duration-300">
                <svg className="w-6 h-6 text-gray-400 ml-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(e.target.value.length > 0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      handleSearch(searchQuery);
                    }
                  }}
                  placeholder="Buscar películas, series, canales, documentales..."
                  className="w-full bg-transparent text-white placeholder-gray-500 px-4 py-4 focus:outline-none text-lg"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setShowSuggestions(false);
                    }}
                    className="text-gray-400 hover:text-white px-3 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
                <button
                  onClick={() => searchQuery.trim() && handleSearch(searchQuery)}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-4 font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!searchQuery.trim()}
                >
                  Buscar
                </button>
              </div>

              {/* Suggestions Dropdown */}
              {showSuggestions && searchQuery && (
                <div className="absolute w-full mt-2 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-50">
                  {suggestions
                    .filter(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
                    .slice(0, 5)
                    .map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSearch(suggestion)}
                        className="w-full text-left px-6 py-3 hover:bg-zinc-800 transition-colors flex items-center gap-3 text-gray-300 hover:text-white"
                      >
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <span className="flex-1">{suggestion}</span>
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Empty State - No Query */}
        {!searchQuery && (
          <div className="max-w-6xl mx-auto">
            {/* Trending Searches */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="text-3xl animate-pulse">🔥</span>
                Búsquedas Populares
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {trendingSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(search.query)}
                    className="group relative bg-zinc-900/50 border border-zinc-800 hover:border-purple-500/50 rounded-xl p-5 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{search.icon}</div>
                      <div className="flex-1">
                        <div className="text-white font-semibold group-hover:text-purple-400 transition-colors">
                          {search.query}
                        </div>
                        {search.trending && (
                          <div className="text-xs text-orange-400 mt-1 flex items-center gap-1">
                            <span className="animate-pulse">🔥</span>
                            Tendencia
                          </div>
                        )}
                      </div>
                      <svg className="w-5 h-5 text-gray-600 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold flex items-center gap-3">
                    <span className="text-3xl">🕐</span>
                    Búsquedas Recientes
                  </h2>
                  <button className="text-sm text-purple-400 hover:text-purple-300 font-semibold transition-colors">
                    Limpiar todo
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {recentSearches.map((search, index) => (
                    <div
                      key={index}
                      className="group flex items-center gap-2 bg-zinc-900/50 border border-zinc-800 hover:border-purple-500/50 rounded-xl px-5 py-3 transition-all duration-300 hover:scale-105"
                    >
                      <button
                        onClick={() => handleSearch(search)}
                        className="flex items-center gap-2 flex-1"
                      >
                        <svg className="w-4 h-4 text-gray-500 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-gray-300 group-hover:text-white transition-colors">{search}</span>
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle delete
                        }}
                        className="text-gray-600 hover:text-red-400 transition-colors ml-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Categories Quick Access */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="text-3xl">🎭</span>
                Explorar por Categoría
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[
                  { name: 'Acción', icon: '💥', color: 'from-red-600 to-orange-600' },
                  { name: 'Comedia', icon: '😂', color: 'from-yellow-600 to-orange-600' },
                  { name: 'Drama', icon: '🎭', color: 'from-purple-600 to-pink-600' },
                  { name: 'Terror', icon: '👻', color: 'from-gray-600 to-zinc-600' },
                  { name: 'Ciencia Ficción', icon: '🚀', color: 'from-blue-600 to-cyan-600' },
                  { name: 'Romance', icon: '💕', color: 'from-pink-600 to-rose-600' },
                  { name: 'Documental', icon: '📺', color: 'from-green-600 to-teal-600' },
                  { name: 'Animación', icon: '🎨', color: 'from-indigo-600 to-purple-600' },
                ].map((category, index) => (
                  <Link
                    key={index}
                    href={`/explorar?category=${category.name.toLowerCase()}`}
                    className="group relative overflow-hidden rounded-2xl p-6 bg-zinc-900 border border-zinc-800 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-20 transition-opacity`} />
                    <div className="relative text-center space-y-2">
                      <div className="text-5xl mb-2">{category.icon}</div>
                      <div className="font-semibold text-white group-hover:text-purple-400 transition-colors">
                        {category.name}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Search Results */}
        {searchQuery && (
          <div className="max-w-7xl mx-auto">
            {/* Results Header */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">
                Resultados para <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">"{searchQuery}"</span>
              </h2>
              <p className="text-gray-400">
                Se encontraron <span className="text-white font-semibold">{mockResults.length}</span> resultados
              </p>
            </div>

            {/* Loading State */}
            {isSearching ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center space-y-4">
                  <div className="inline-block">
                    <svg className="w-16 h-16 text-purple-500 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <p className="text-gray-400">Buscando...</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {mockResults.map((result) => (
                  <ResultCard key={result.id} result={result} />
                ))}
              </div>
            )}

            {/* No Results */}
            {!isSearching && mockResults.length === 0 && (
              <div className="text-center py-20">
                <div className="text-6xl mb-6">🔍</div>
                <h3 className="text-2xl font-bold mb-4">No se encontraron resultados</h3>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                  Intenta con otros términos de búsqueda o explora nuestras categorías
                </p>
                <Link
                  href="/explorar"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Explorar Contenido
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
