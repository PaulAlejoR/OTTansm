'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Play, Heart, MoreVertical, Share2, Download, Plus, Grid, List, Search, X, Trash2, Clock, Star, Calendar, Film, Tv, Radio, Video } from 'lucide-react';
import Footer from '@/components/layout/Footer';

export default function FavoritosPage() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showActionMenu, setShowActionMenu] = useState<string | null>(null);

  const filters = [
    { id: 'all', label: 'Todo', icon: '📚', count: 156 },
    { id: 'movies', label: 'Películas', icon: '🎬', count: 67 },
    { id: 'series', label: 'Series', icon: '📺', count: 45 },
    { id: 'live', label: 'En Vivo', icon: '🔴', count: 12 },
    { id: 'channels', label: 'Canales', icon: '📡', count: 32 },
  ];

  const favorites = [
    {
      id: '1',
      title: 'El Último Horizonte',
      type: 'movie' as const,
      category: 'Ciencia Ficción',
      rating: 4.8,
      year: 2024,
      duration: '2h 15m',
      addedDate: 'Hace 2 días',
      progress: 45,
      thumbnail: '/placeholder-movie.jpg',
      description: 'Una épica aventura espacial que desafía los límites de la humanidad',
    },
    {
      id: '2',
      title: 'Misterio en la Sombra',
      type: 'series' as const,
      category: 'Thriller',
      rating: 4.9,
      year: 2024,
      duration: '3 temporadas',
      addedDate: 'Hace 1 semana',
      progress: 67,
      thumbnail: '/placeholder-series.jpg',
      description: 'Un thriller psicológico que te mantendrá al borde del asiento',
    },
    {
      id: '3',
      title: 'ANESMA TV',
      type: 'channel' as const,
      category: 'Entretenimiento',
      subscribers: '2.5M',
      addedDate: 'Hace 2 semanas',
      thumbnail: '/placeholder-channel.jpg',
      description: 'El canal líder en entretenimiento y noticias',
      isLive: true,
    },
    {
      id: '4',
      title: 'La Naturaleza Salvaje',
      type: 'series' as const,
      category: 'Documental',
      rating: 4.7,
      year: 2024,
      duration: '6 episodios',
      addedDate: 'Hace 3 semanas',
      progress: 33,
      thumbnail: '/placeholder-documentary.jpg',
      description: 'Explora los rincones más salvajes del planeta',
    },
    {
      id: '5',
      title: 'Furia Nocturna',
      type: 'movie' as const,
      category: 'Acción',
      rating: 4.6,
      year: 2024,
      duration: '1h 58m',
      addedDate: 'Hace 1 mes',
      progress: 80,
      thumbnail: '/placeholder-action.jpg',
      description: 'Acción explosiva en las calles de la ciudad',
    },
    {
      id: '6',
      title: 'El Reino Olvidado',
      type: 'series' as const,
      category: 'Fantasía',
      rating: 4.8,
      year: 2023,
      duration: '5 temporadas',
      addedDate: 'Hace 1 mes',
      progress: 90,
      thumbnail: '/placeholder-fantasy.jpg',
      description: 'Una saga épica de magia, dragones y aventuras',
    },
    {
      id: '7',
      title: 'Código Rojo',
      type: 'movie' as const,
      category: 'Suspenso',
      rating: 4.5,
      year: 2024,
      duration: '2h 5m',
      addedDate: 'Hace 1 mes',
      progress: 25,
      thumbnail: '/placeholder-thriller.jpg',
      description: 'Un thriller de espionaje que te mantendrá atento',
    },
    {
      id: '8',
      title: 'Deportes EN VIVO',
      type: 'live' as const,
      category: 'Deportes',
      addedDate: 'Hace 2 meses',
      thumbnail: '/placeholder-sports.jpg',
      description: 'Los mejores eventos deportivos en vivo',
      isLive: true,
      viewers: '45.2K',
    },
    {
      id: '9',
      title: 'Cocina con Estilo',
      type: 'series' as const,
      category: 'Lifestyle',
      rating: 4.4,
      year: 2024,
      duration: '2 temporadas',
      addedDate: 'Hace 2 meses',
      progress: 50,
      thumbnail: '/placeholder-cooking.jpg',
      description: 'Recetas deliciosas y técnicas culinarias profesionales',
    },
    {
      id: '10',
      title: 'Historia del Arte',
      type: 'series' as const,
      category: 'Educativo',
      rating: 4.6,
      year: 2023,
      duration: '12 episodios',
      addedDate: 'Hace 2 meses',
      progress: 40,
      thumbnail: '/placeholder-art.jpg',
      description: 'Un viaje a través de los grandes movimientos artísticos',
    },
    {
      id: '11',
      title: 'Noticias 24/7',
      type: 'channel' as const,
      category: 'Noticias',
      subscribers: '3.8M',
      addedDate: 'Hace 3 meses',
      thumbnail: '/placeholder-news.jpg',
      description: 'Información actualizada las 24 horas del día',
      isLive: true,
    },
    {
      id: '12',
      title: 'Los Secretos del Océano',
      type: 'movie' as const,
      category: 'Documental',
      rating: 4.9,
      year: 2024,
      duration: '1h 45m',
      addedDate: 'Hace 3 meses',
      progress: 100,
      thumbnail: '/placeholder-ocean.jpg',
      description: 'Descubre las maravillas ocultas bajo las olas',
    },
  ];

  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      'Película': '🎬',
      'Serie': '📺',
      'Canal': '📡',
      'Documental': '🎥',
      'En Vivo': '🔴',
    };
    return icons[type] || '📱';
  };

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white">
      <div className="w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 pb-8 sm:pb-12 md:pb-16 lg:pb-20">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                  Mis Favoritos
                </span>
              </h1>
              <p className="text-sm sm:text-base text-zinc-400">156 elementos guardados</p>
            </div>
            <Link
              href="/perfil"
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 text-sm sm:text-base whitespace-nowrap"
            >
              Volver al perfil
            </Link>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold transition-all duration-300 ${
                  selectedFilter === filter.id
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50 scale-105'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                <span className="text-base sm:text-lg">{filter.icon}</span>
                <span className="hidden sm:inline">{filter.label}</span>
                <span className="sm:hidden">{filter.label.slice(0, 3)}</span>
                <span className="text-xs opacity-75">({filter.count})</span>
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="text-xs sm:text-sm text-zinc-400">Ordenar:</span>
            {['recent', 'title', 'rating'].map((sort) => (
              <button
                key={sort}
                onClick={() => setSortBy(sort)}
                className={`text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-all duration-300 ${
                  sortBy === sort
                    ? 'bg-purple-600 text-white'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
              >
                {sort === 'recent' && 'Más reciente'}
                {sort === 'title' && 'Título'}
                {sort === 'rating' && 'Valoración'}
              </button>
            ))}
          </div>
        </div>

        {/* Favorites Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {favorites.map((item) => (
            <div
              key={item.id}
              className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video bg-zinc-800">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity z-10" />
                
                {/* Type Badge */}
                <div className="absolute top-3 right-3 z-20">
                  <div className="bg-black/80 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-lg border border-zinc-700 flex items-center gap-1">
                    {getTypeIcon(item.type)}
                    <span>{item.type}</span>
                  </div>
                </div>

                {/* Play Button */}
                <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-purple-600 hover:bg-purple-500 rounded-full p-5 shadow-2xl transform group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                </div>

                {/* Icon Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-20">
                  {getTypeIcon(item.type)}
                </div>
              </div>

              {/* Info */}
              <div className="p-3 sm:p-4">
                <h3 className="font-bold text-white text-base sm:text-lg line-clamp-1 group-hover:text-purple-400 transition-colors mb-2">
                  {item.title}
                </h3>
                
                <div className="flex items-center flex-wrap gap-2 sm:gap-3 text-xs text-zinc-400 mb-3">
                  {item.rating && (
                    <span className="flex items-center gap-1">
                      ⭐ {item.rating}
                    </span>
                  )}
                  {item.year && <span>📅 {item.year}</span>}
                  {item.duration && <span>⏱️ {item.duration}</span>}
                  {item.subscribers && <span>👥 {item.subscribers}</span>}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-zinc-500 bg-zinc-800 px-2 sm:px-3 py-1 rounded-full truncate">
                    {item.category}
                  </span>
                  <button className="text-red-500 hover:text-red-400 transition-colors">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                    </svg>
                  </button>
                </div>

                <div className="mt-3 pt-3 border-t border-zinc-800">
                  <span className="text-xs text-gray-500">
                    Agregado {item.addedDate}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {favorites.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-6">❤️</div>
            <h3 className="text-2xl font-bold mb-4">Aún no tienes favoritos</h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Explora nuestro catálogo y agrega contenido a tus favoritos
            </p>
            <Link
              href="/explorar"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50"
            >
              Explorar Contenido
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
