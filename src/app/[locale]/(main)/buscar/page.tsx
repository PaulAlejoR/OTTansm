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
    {
      id: '9',
      title: 'Bienvenido a Derry',
      type: 'series',
      thumbnail: '/api/placeholder/300/450',
      description: 'Serie de terror basada en el universo de Stephen King.',
      year: 2024,
      rating: 4.7,
      views: '2.8M',
      duration: 'Nuevos Episodios',
      category: 'Terror',
    },
    {
      id: '10',
      title: 'Georgie & Mandy',
      type: 'series',
      thumbnail: '/api/placeholder/300/450',
      description: 'Spin-off de Young Sheldon con comedia familiar.',
      year: 2024,
      rating: 4.5,
      views: '1.9M',
      duration: '1 nominada al EMMY',
      category: 'Comedia',
    },
    {
      id: '11',
      title: 'El Conjuro 4',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Nueva entrega de la saga de terror sobrenatural.',
      year: 2024,
      rating: 4.6,
      views: '5.2M',
      duration: '2h 5m',
      category: 'Terror',
    },
    {
      id: '12',
      title: 'Una Película de Minecraft',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Adaptación del popular videojuego a la gran pantalla.',
      year: 2024,
      rating: 4.3,
      views: '8.1M',
      duration: '1h 45m',
      category: 'Aventura',
    },
    {
      id: '13',
      title: 'Justice League: Crisis on Infinite Earths',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Película animada de DC con los héroes más poderosos.',
      year: 2024,
      rating: 4.9,
      views: '3.5M',
      duration: 'Se Va Pronto',
      category: 'Animación',
    },
    {
      id: '14',
      title: 'El Mentalista',
      type: 'series',
      thumbnail: '/api/placeholder/300/450',
      description: 'Serie de misterio y crímenes con un consultor excepcional.',
      year: 2024,
      rating: 4.8,
      views: '4.2M',
      duration: '7 temporadas',
      category: 'Crimen',
    },
    {
      id: '15',
      title: 'Jumanji: Bienvenidos a la Jungla',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Aventura épica en un videojuego mágico y peligroso.',
      year: 2023,
      rating: 4.7,
      views: '12M',
      duration: '2h 10m',
      category: 'Aventura',
    },
    {
      id: '16',
      title: 'La Lista de Schindler',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Drama histórico sobre el Holocausto dirigido por Spielberg.',
      year: 1993,
      rating: 5.0,
      views: '15M',
      duration: '3h 15m',
      category: 'Drama',
    },
    {
      id: '17',
      title: 'La Gran Muralla',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Acción épica en la antigua China con criaturas míticas.',
      year: 2023,
      rating: 4.4,
      views: '6.3M',
      duration: '1h 50m',
      category: 'Acción',
    },
    {
      id: '18',
      title: 'Mickey 17',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Ciencia ficción sobre clones en una misión espacial.',
      year: 2024,
      rating: 4.6,
      views: '2.1M',
      duration: '2h 20m',
      category: 'Ciencia Ficción',
    },
    {
      id: '19',
      title: 'Gigoló por Accidente en Europa',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Comedia romántica con situaciones hilarantes.',
      year: 2024,
      rating: 4.2,
      views: '3.7M',
      duration: '1h 35m',
      category: 'Comedia',
    },
    {
      id: '20',
      title: 'El Caballero de la Noche',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Batman enfrenta al Joker en una batalla épica.',
      year: 2024,
      rating: 4.9,
      views: '18M',
      duration: 'Se Va Pronto',
      category: 'Acción',
    },
    {
      id: '21',
      title: 'La Liga de la Justicia: Crisis',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Los superhéroes se unen para salvar el multiverso.',
      year: 2024,
      rating: 4.8,
      views: '5.9M',
      duration: 'Se Va Pronto',
      category: 'Acción',
    },
    {
      id: '22',
      title: 'El Patriota',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Drama histórico sobre la Guerra de Independencia.',
      year: 2024,
      rating: 4.7,
      views: '4.5M',
      duration: '2h 45m',
      category: 'Drama',
    },
    {
      id: '23',
      title: 'Bastardos sin Gloria',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Historia alternativa de la Segunda Guerra Mundial.',
      year: 2023,
      rating: 4.9,
      views: '7.8M',
      duration: 'Se Va Pronto',
      category: 'Guerra',
    },
    {
      id: '24',
      title: 'Verano Infernal',
      type: 'movie',
      thumbnail: '/api/placeholder/300/450',
      description: 'Thriller de terror ambientado en un verano mortal.',
      year: 2024,
      rating: 4.5,
      views: '2.9M',
      duration: '1h 52m',
      category: 'Terror',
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
      <div className="relative rounded-lg overflow-hidden bg-zinc-900/50 transition-all duration-300 hover:scale-105 hover:ring-2 hover:ring-purple-500/50">
        {/* Thumbnail */}
        <div className="relative aspect-[2/3] overflow-hidden bg-zinc-800">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity z-10" />
          
          {/* Type Badge */}
          <div className="absolute top-2 left-2 z-20">
            <div className="bg-black/80 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-md border border-zinc-700 flex items-center gap-1">
              {getTypeIcon(result.type)}
              <span>{getTypeLabel(result.type)}</span>
            </div>
          </div>

          {/* Live Badge */}
          {result.type === 'live' && (
            <div className="absolute top-2 right-2 z-20">
              <div className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                EN VIVO
              </div>
            </div>
          )}

          {/* Placeholder Icon */}
          <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-10 group-hover:opacity-5 transition-opacity">
            {getTypeIcon(result.type)}
          </div>

          {/* Title Overlay - Only visible on hover */}
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black via-black/90 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <h3 className="font-bold text-white text-sm line-clamp-2">
              {result.title}
            </h3>
            {result.description && (
              <p className="text-xs text-gray-400 line-clamp-2 mt-1">
                {result.description}
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white pb-20">
      {/* Search Header */}
      <div className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-zinc-800">
        <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 mt-16 sm:mt-20">
          {/* Search Bar */}
          <div className="max-w-4xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl sm:rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity" />
              <div className="relative flex items-center bg-zinc-900 border-2 border-zinc-800 group-hover:border-purple-500/50 rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 ml-3 sm:ml-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  className="w-full bg-transparent text-white placeholder-gray-500 px-2 sm:px-4 py-3 sm:py-4 focus:outline-none text-base sm:text-lg"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setShowSuggestions(false);
                    }}
                    className="text-gray-400 hover:text-white px-2 sm:px-3 transition-colors"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
                <button
                  onClick={() => searchQuery.trim() && handleSearch(searchQuery)}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-4 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!searchQuery.trim()}
                >
                  Buscar
                </button>
              </div>

              {/* Suggestions Dropdown */}
              {showSuggestions && searchQuery && (
                <div className="absolute w-full mt-2 bg-zinc-900 border border-zinc-800 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl z-50">
                  {suggestions
                    .filter(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
                    .slice(0, 5)
                    .map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSearch(suggestion)}
                        className="w-full text-left px-4 sm:px-6 py-3 hover:bg-zinc-800 transition-colors flex items-center gap-2 sm:gap-3 text-sm sm:text-base text-gray-300 hover:text-white"
                      >
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8">
        {/* Títulos Populares - Show when no search query */}
        {!searchQuery && (
          <div className="w-full">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-white">
              Títulos populares
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-3 sm:gap-4">
              {mockResults.map((result) => (
                <ResultCard key={result.id} result={result} />
              ))}
            </div>
          </div>
        )}

        {/* Search Results */}
        {searchQuery && (
          <div className="w-full">
            {/* Results Header */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Resultados para <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">"{searchQuery}"</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-400">
                Se encontraron <span className="text-white font-semibold">{mockResults.length}</span> resultados
              </p>
            </div>

            {/* Loading State */}
            {isSearching ? (
              <div className="flex items-center justify-center py-12 sm:py-20">
                <div className="text-center space-y-3 sm:space-y-4">
                  <div className="inline-block">
                    <svg className="w-12 h-12 sm:w-16 sm:h-16 text-purple-500 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <p className="text-sm sm:text-base text-gray-400">Buscando...</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 sm:gap-4 md:gap-6">
                {mockResults.map((result) => (
                  <ResultCard key={result.id} result={result} />
                ))}
              </div>
            )}

            {/* No Results */}
            {!isSearching && mockResults.length === 0 && (
              <div className="text-center py-12 sm:py-20">
                <div className="text-5xl sm:text-6xl mb-4 sm:mb-6">🔍</div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">No se encontraron resultados</h3>
                <p className="text-sm sm:text-base text-gray-400 mb-6 sm:mb-8 max-w-md mx-auto px-4">
                  Intenta con otros términos de búsqueda o explora nuestras categorías
                </p>
                <Link
                  href="/explorar"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base rounded-lg sm:rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
