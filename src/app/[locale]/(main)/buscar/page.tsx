'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  SearchBar,
  SearchResultCard,
  SearchResultsGrid,
  SearchFilters,
  TrendingSearches,
  RecentSearches,
  type SearchResultCardProps,
  type FilterItem,
  type TrendingItem,
} from '@/components/search';

export default function BuscarPage() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [isSearching, setIsSearching] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    setSearchQuery(queryParam);
  }, [queryParam]);

  const filters: FilterItem[] = [
    { id: 'all', name: 'Todo', icon: '🔍', count: 142 },
    { id: 'movies', name: 'Películas', icon: '🎬', count: 45 },
    { id: 'series', name: 'Series', icon: '📺', count: 32 },
    { id: 'channels', name: 'Canales', icon: '📡', count: 12 },
    { id: 'live', name: 'En Vivo', icon: '🔴', count: 8 },
    { id: 'documentaries', name: 'Documentales', icon: '🎥', count: 25 },
  ];

  const trendingSearches: TrendingItem[] = [
    { query: 'películas de acción', icon: '💥', trending: true },
    { query: 'documentales naturaleza', icon: '🌿', trending: true },
    { query: 'series comedia', icon: '😂', trending: false },
    { query: 'fútbol en vivo', icon: '⚽', trending: true },
    { query: 'cocina internacional', icon: '👨‍🍳', trending: false },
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

  const mockResults: SearchResultCardProps[] = [
    {
      id: '1',
      title: 'El Último Horizonte',
      type: 'movie',
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Canal oficial de ANESMA con contenido exclusivo de entretenimiento.',
      views: '2.5M suscriptores',
      category: 'Entretenimiento',
    },
    {
      id: '4',
      title: 'La Naturaleza Salvaje',
      type: 'documentary',
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Transmisión en directo de los mejores eventos deportivos.',
      views: '125K',
      category: 'Deportes',
    },
    {
      id: '6',
      title: 'Furia Nocturna',
      type: 'movie',
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Las mejores recetas y técnicas culinarias de chefs profesionales.',
      views: '1.5M suscriptores',
      category: 'Variedades',
    },
    {
      id: '9',
      title: 'Bienvenido a Derry',
      type: 'series',
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Película animada de DC con los héroes más poderosos.',
      year: 2024,
      rating: 4.9,
      views: '3.5M',
      badge: 'Se Va Pronto',
      category: 'Animación',
    },
    {
      id: '14',
      title: 'El Mentalista',
      type: 'series',
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Batman enfrenta al Joker en una batalla épica.',
      year: 2024,
      rating: 4.9,
      views: '18M',
      badge: 'Se Va Pronto',
      category: 'Acción',
    },
    {
      id: '21',
      title: 'La Liga de la Justicia: Crisis',
      type: 'movie',
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Los superhéroes se unen para salvar el multiverso.',
      year: 2024,
      rating: 4.8,
      views: '5.9M',
      badge: 'Se Va Pronto',
      category: 'Acción',
    },
    {
      id: '22',
      title: 'El Patriota',
      type: 'movie',
      thumbnailUrl: '/api/placeholder/300/450',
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
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Historia alternativa de la Segunda Guerra Mundial.',
      year: 2023,
      rating: 4.9,
      views: '7.8M',
      badge: 'Se Va Pronto',
      category: 'Guerra',
    },
    {
      id: '24',
      title: 'Verano Infernal',
      type: 'movie',
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Thriller de terror ambientado en un verano mortal.',
      year: 2024,
      rating: 4.5,
      views: '2.9M',
      duration: '1h 52m',
      category: 'Terror',
    },
  ];

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setIsSearching(true);
    // Simular búsqueda
    setTimeout(() => setIsSearching(false), 500);
  }, []);

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white pb-20">
      {/* Full-width Search Bar Section */}
      <div className="w-full bg-gradient-to-b from-zinc-900/90 to-[#0a0a0a] border-b border-zinc-800/50">
        <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 md:py-16">
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Title */}
            <div className="text-center space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                Buscar
              </h1>
              <p className="text-gray-400 text-base sm:text-lg">
                Encuentra películas, series, canales y más
              </p>
            </div>

            {/* Search Bar - Full Width */}
            <div className="relative">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="¿Qué quieres ver hoy?"
                  className="w-full bg-zinc-900/50 backdrop-blur-sm border-2 border-zinc-700 hover:border-purple-500/50 focus:border-purple-500 focus:outline-none rounded-2xl px-6 py-5 sm:py-6 text-white placeholder-gray-500 text-base sm:text-lg transition-all duration-300 pr-14"
                />
                <button className="absolute right-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl p-3 transition-all duration-300 hover:scale-110">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>

              {/* Search Stats */}
              {searchQuery && (
                <div className="mt-4 text-center text-sm text-gray-400">
                  Buscando: <span className="text-purple-400 font-semibold">"{searchQuery}"</span>
                </div>
              )}
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300 ${
                    activeFilter === filter.id
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50 scale-105'
                      : 'bg-zinc-900/50 text-gray-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                  }`}
                >
                  <span>{filter.icon}</span>
                  <span>{filter.name}</span>
                  <span className="text-xs opacity-70">({filter.count})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8">
        {/* Show trending/recent when no search query */}
        {!searchQuery && (
          <div className="space-y-8">

            {/* Popular Titles */}
            <div className="w-full">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-white">
                Títulos populares
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-3 sm:gap-4">
                {mockResults.map((result) => (
                  <SearchResultCard key={result.id} {...result} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Search Results */}
        {searchQuery && (
          <SearchResultsGrid
            results={mockResults}
            isLoading={isSearching}
            query={searchQuery}
          />
        )}
      </div>
    </div>
  );
}
