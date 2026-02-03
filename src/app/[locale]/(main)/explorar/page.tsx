'use client';

import Link from 'next/link';
import { useState, useMemo } from 'react';
import { Loader2, TrendingUp, Star, Sparkles } from 'lucide-react';
import { useTrendingVideos, useVideos } from '@/hooks/useVideo';
import { useCategories } from '@/hooks/useCategory';
import { VideoStatus, VideoVisibility, VideoSortBy, SortOrder } from '@/types/video.types';

export default function ExplorarPage() {
  const [selectedCategory, setSelectedCategory] = useState('todos');

  // Fetch categories from backend
  const { data: categoriesData, isLoading: categoriesLoading } = useCategories({
    limit: 20,
    isActive: true
  });

  // Fetch trending videos
  const { data: trendingData, isLoading: trendingLoading } = useTrendingVideos({
    limit: 12,
    period: 'week',
  });

  // Fetch featured/popular videos
  const { data: featuredData, isLoading: featuredLoading } = useVideos({
    status: VideoStatus.PUBLISHED,
    visibility: VideoVisibility.PUBLIC,
    sortBy: VideoSortBy.VIEWS,
    sortOrder: SortOrder.DESC,
    limit: 8,
  });

  // Fetch recent videos for recommendations
  const { data: recentData, isLoading: recentLoading } = useVideos({
    status: VideoStatus.PUBLISHED,
    visibility: VideoVisibility.PUBLIC,
    sortBy: VideoSortBy.CREATED_AT,
    sortOrder: SortOrder.DESC,
    limit: 12,
    categoryId: selectedCategory !== 'todos' ? selectedCategory : undefined,
  });

  // Prepare categories with "Todos" option
  const categories = useMemo(() => {
    const baseCategories = [{ id: 'todos', name: 'Todos', icon: '🌐' }];
    if (categoriesData?.data) {
      const iconMap: Record<string, string> = {
        'accion': '💥', 'comedia': '😂', 'drama': '🎭', 'terror': '👻',
        'ciencia-ficcion': '🚀', 'romance': '💕', 'documental': '📺',
        'animacion': '🎨', 'thriller': '🔪', 'aventura': '🗺️', 'fantasia': '🧙',
      };
      return [
        ...baseCategories,
        ...categoriesData.data.map(cat => ({
          id: cat.id,
          name: cat.name,
          icon: iconMap[cat.slug || ''] || '📁'
        }))
      ];
    }
    return baseCategories;
  }, [categoriesData]);

  // Format views
  const formatViews = (views: number): string => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
  };

  // Format duration
  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  // Prepare video data
  const trendingVideos = trendingData || [];
  const featuredVideos = featuredData?.data || [];
  const recentVideos = recentData?.data || [];

  const isLoading = trendingLoading && featuredLoading && recentLoading;

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white pb-8 sm:pb-12 md:pb-16 lg:pb-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-pink-900/20" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 pb-8 sm:pb-12 md:pb-16">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-6 py-2 text-sm font-semibold">
              <span className="animate-pulse">🔍</span>
              Descubre contenido increíble
            </div>

            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                Explorar
              </span>
            </h1>

            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Miles de videos y contenido en vivo esperándote
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-6 sm:pt-8">
              {[
                { label: 'Videos', value: `${featuredData?.meta?.total || 0}+`, icon: '🎬' },
                { label: 'Categorías', value: `${categories.length - 1}`, icon: '📁' },
                { label: 'En Tendencia', value: `${trendingVideos.length}`, icon: '🔥' },
                { label: 'Nuevos', value: `${recentVideos.length}+`, icon: '✨' },
              ].map((stat) => (
                <div key={stat.label} className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-xl p-3 sm:p-4 hover:border-purple-500/50 transition-all duration-300">
                  <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">{stat.icon}</div>
                  <div className="text-xl sm:text-2xl font-bold text-purple-400">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-3 sm:py-4">
        <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 flex items-center gap-2">
          <span className="text-2xl sm:text-3xl">🎭</span>
          Categorías
        </h2>
        {categoriesLoading ? (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50 scale-105'
                    : 'bg-zinc-900 text-gray-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                <span className="text-2xl">{category.icon}</span>
                <span className="text-sm">{category.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Featured Content */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10 lg:py-12">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold flex items-center gap-2 sm:gap-3">
            <Star className="h-8 w-8 text-yellow-400" />
            Destacados
          </h2>
          <Link
            href="/videos?sort=views"
            className="text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-2 transition-colors"
          >
            Ver todos
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        {featuredLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
          </div>
        ) : featuredVideos.length === 0 ? (
          <div className="text-center py-12 text-gray-400">No hay videos destacados disponibles</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {featuredVideos.map((video) => (
              <VideoCard key={video.id} video={video} formatViews={formatViews} formatDuration={formatDuration} />
            ))}
          </div>
        )}
      </div>

      {/* Trending Now */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10 lg:py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-red-500 animate-pulse" />
            En Tendencia
          </h2>
          <Link
            href="/videos/trending"
            className="text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-2 transition-colors"
          >
            Ver todos
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        {trendingLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
          </div>
        ) : trendingVideos.length === 0 ? (
          <div className="text-center py-12 text-gray-400">No hay videos en tendencia</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {trendingVideos.map((video) => (
              <VideoCard key={video.id} video={video} formatViews={formatViews} formatDuration={formatDuration} badge="🔥" />
            ))}
          </div>
        )}
      </div>

      {/* Recent/Recommended */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10 lg:py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-blue-400" />
            {selectedCategory !== 'todos' ? 'Videos de la Categoría' : 'Recién Agregados'}
          </h2>
          <Link
            href="/videos/recientes"
            className="text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-2 transition-colors"
          >
            Ver todos
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        {recentLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
          </div>
        ) : recentVideos.length === 0 ? (
          <div className="text-center py-12 text-gray-400">No hay videos disponibles</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {recentVideos.map((video) => (
              <VideoCard key={video.id} video={video} formatViews={formatViews} formatDuration={formatDuration} />
            ))}
          </div>
        )}
      </div>

      {/* Call to Action */}
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10 lg:py-12">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-900/50 via-blue-900/50 to-pink-900/50 border border-purple-500/30">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-20" />

          <div className="relative p-12 text-center space-y-6">
            <h2 className="text-4xl font-bold text-white">
              ¿No encuentras lo que buscas?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Suscríbete para acceder a contenido exclusivo y miles de títulos premium
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/suscripciones"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-purple-500/50 transition-all duration-300 hover:scale-105"
              >
                Ver Planes
              </Link>
              <Link
                href="/canales"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105"
              >
                Explorar Canales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Video Card Component
function VideoCard({
  video,
  formatViews,
  formatDuration,
  badge
}: {
  video: any;
  formatViews: (v: number) => string;
  formatDuration: (s: number) => string;
  badge?: string;
}) {
  return (
    <Link
      href={`/video/${video.id}`}
      className="group block rounded-xl overflow-hidden bg-zinc-900/50 border border-zinc-800 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
    >
      <div className="relative aspect-video bg-zinc-800">
        {video.thumbnailUrl || video.posterUrl ? (
          <img
            src={video.thumbnailUrl || video.posterUrl}
            alt={video.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600 text-4xl">
            🎬
          </div>
        )}

        {video.duration && (
          <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
            {formatDuration(video.duration)}
          </span>
        )}

        {badge && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded font-semibold">
            {badge}
          </span>
        )}

        {video.category?.name && (
          <span className="absolute top-2 right-2 bg-purple-600/80 text-white text-xs px-2 py-1 rounded">
            {video.category.name}
          </span>
        )}
      </div>

      <div className="p-3">
        <h3 className="font-semibold text-white text-sm line-clamp-2 group-hover:text-purple-400 transition-colors">
          {video.title}
        </h3>

        {video.channel?.name && (
          <p className="text-xs text-gray-400 mt-1 truncate">
            {video.channel.name}
          </p>
        )}

        <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
          {video.views !== undefined && (
            <span>{formatViews(video.views)} vistas</span>
          )}
          {video.likeCount !== undefined && video.likeCount > 0 && (
            <span>• {formatViews(video.likeCount)} likes</span>
          )}
        </div>
      </div>
    </Link>
  );
}
