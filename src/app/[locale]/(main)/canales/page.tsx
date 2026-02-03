/**
 * Channels Page - Lista pública de canales organizados por categorías
 * Route: /canales
 */

'use client';

import Link from 'next/link';
import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { useChannels, usePopularChannels, useChannelStats } from '@/hooks/useChannel';
import { usePopularCategories } from '@/hooks/useCategory';
import { ChannelSortBy, type Channel } from '@/types/channel.types';
import { Search, TrendingUp, CheckCircle, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

// ============================================================================
// COMPONENTE: Carrusel Infinito de Canales
// ============================================================================

interface InfiniteCarouselProps {
  channels: Channel[];
  speed?: number; // velocidad en segundos para completar un ciclo
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
  category?: {
    name: string;
    icon: string;
    color: string;
  };
}

function InfiniteCarousel({ 
  channels, 
  speed = 30, 
  direction = 'left',
  pauseOnHover = true,
  category
}: InfiniteCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Duplicar canales para efecto infinito
  const duplicatedChannels = useMemo(() => {
    if (channels.length === 0) return [];
    // Duplicamos 3 veces para asegurar continuidad
    return [...channels, ...channels, ...channels];
  }, [channels]);

  // Generar color de gradiente basado en el ID
  const getGradient = (id: string) => {
    const gradients = [
      'from-red-600 to-orange-600',
      'from-blue-600 to-cyan-600',
      'from-green-600 to-emerald-600',
      'from-purple-600 to-pink-600',
      'from-yellow-600 to-orange-600',
      'from-indigo-600 to-blue-600',
      'from-rose-600 to-pink-600',
      'from-teal-600 to-cyan-600',
    ];
    const index = id.charCodeAt(0) % gradients.length;
    return gradients[index];
  };

  // Formatear número de suscriptores
  const formatSubscribers = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  if (channels.length === 0) return null;

  const animationDirection = direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right';

  return (
    <div 
      className="relative overflow-hidden"
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      {/* Gradientes de fade en los bordes */}
      <div className="absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-[#0a0a0a] to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none" />
      
      <div 
        ref={scrollRef}
        className={`flex gap-4 ${isPaused ? '' : animationDirection}`}
        style={{ 
          animationDuration: `${speed}s`,
          animationPlayState: isPaused ? 'paused' : 'running',
        }}
      >
        {duplicatedChannels.map((channel, idx) => (
          <Link
            key={`${channel.id}-${idx}`}
            href={`/canales/${channel.slug || channel.id}`}
            className="group relative flex-shrink-0 w-[200px] sm:w-[240px] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/80 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/20"
          >
            {/* Banner/Cover */}
            <div className={`relative h-24 overflow-hidden bg-gradient-to-br ${getGradient(channel.id)}`}>
              {channel.bannerUrl && (
                <img src={channel.bannerUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
              
              {/* Badge de categoría */}
              {category && (
                <div className={`absolute top-2 right-2 flex items-center gap-1 rounded-full bg-gradient-to-r ${category.color} px-2 py-0.5 text-[10px] font-bold text-white shadow-lg backdrop-blur-sm`}>
                  <span>{category.icon}</span>
                  <span className="hidden sm:inline">{category.name}</span>
                </div>
              )}
            </div>

            {/* Avatar */}
            <div className="absolute left-1/2 top-16 -translate-x-1/2">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-zinc-900 bg-zinc-800 shadow-xl overflow-hidden">
                {channel.avatarUrl ? (
                  <img src={channel.avatarUrl} alt={channel.name} className="h-full w-full object-cover" />
                ) : (
                  <span className="text-2xl">📺</span>
                )}
              </div>
              {channel.isVerified && (
                <div className="absolute -bottom-1 -right-1 rounded-full bg-blue-500 p-1">
                  <CheckCircle className="h-3 w-3 text-white" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="px-4 pb-4 pt-10 text-center">
              <h3 className="truncate text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                {channel.name}
              </h3>
              <p className="mt-1 text-xs text-gray-400">
                {formatSubscribers(channel.subscribersCount)} suscriptores
              </p>
              <div className="mt-2 flex items-center justify-center gap-3 text-[10px] text-gray-500">
                <span>{channel.videosCount} videos</span>
                <span>•</span>
                <span>{formatSubscribers(channel.totalViews)} vistas</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENTE: Sección de Categoría con Carrusel
// ============================================================================

interface CategorySectionProps {
  category: {
    id: string;
    name: string;
    slug: string;
    icon: string;
    color: string;
  };
  channels: Channel[];
  index: number;
}

function CategorySection({ category, channels, index }: CategorySectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = useCallback(() => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  }, []);

  useEffect(() => {
    checkScroll();
    const ref = scrollRef.current;
    if (ref) {
      ref.addEventListener('scroll', checkScroll);
      return () => ref.removeEventListener('scroll', checkScroll);
    }
  }, [checkScroll]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Generar color de gradiente basado en el ID
  const getGradient = (id: string) => {
    const gradients = [
      'from-red-600 to-orange-600',
      'from-blue-600 to-cyan-600',
      'from-green-600 to-emerald-600',
      'from-purple-600 to-pink-600',
      'from-yellow-600 to-orange-600',
      'from-indigo-600 to-blue-600',
      'from-rose-600 to-pink-600',
      'from-teal-600 to-cyan-600',
    ];
    return gradients[id.charCodeAt(0) % gradients.length];
  };

  const formatSubscribers = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  if (channels.length === 0) return null;

  // Alternar dirección del carrusel infinito
  const carouselDirection = index % 2 === 0 ? 'left' : 'right';

  return (
    <section className="mb-10 sm:mb-12">
      {/* Header de categoría */}
      <div className="mb-4 flex items-center justify-between sm:mb-6">
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${category.color} text-xl shadow-lg sm:h-12 sm:w-12 sm:text-2xl`}>
            {category.icon}
          </div>
          <div>
            <h2 className="text-lg font-bold text-white sm:text-xl md:text-2xl">{category.name}</h2>
            <p className="text-xs text-gray-400 sm:text-sm">{channels.length} canales</p>
          </div>
        </div>
        <Link 
          href={`/canales?categoria=${category.slug}`}
          className="flex items-center gap-1 rounded-lg bg-zinc-800/50 px-3 py-1.5 text-xs font-medium text-gray-300 transition hover:bg-zinc-700 hover:text-white sm:px-4 sm:py-2 sm:text-sm"
        >
          Ver todos
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Carrusel infinito para categorías con muchos canales */}
      {channels.length >= 6 ? (
        <InfiniteCarousel 
          channels={channels} 
          speed={channels.length * 5}
          direction={carouselDirection}
          category={category}
        />
      ) : (
        /* Carrusel manual para pocas opciones */
        <div className="group relative">
          {/* Botones de navegación */}
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute -left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/80 p-2 text-white opacity-0 shadow-xl backdrop-blur-sm transition-all hover:bg-black hover:scale-110 group-hover:opacity-100 sm:-left-5 sm:p-3"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute -right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/80 p-2 text-white opacity-0 shadow-xl backdrop-blur-sm transition-all hover:bg-black hover:scale-110 group-hover:opacity-100 sm:-right-5 sm:p-3"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          )}

          {/* Contenido del carrusel */}
          <div 
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scroll-smooth pb-4 scrollbar-hide"
          >
            {channels.map((channel) => (
              <Link
                key={channel.id}
                href={`/canales/${channel.slug || channel.id}`}
                className="group/card relative flex-shrink-0 w-[200px] sm:w-[240px] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/80 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/20"
              >
                <div className={`relative h-24 overflow-hidden bg-gradient-to-br ${getGradient(channel.id)}`}>
                  {channel.bannerUrl && (
                    <img src={channel.bannerUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                  
                  {/* Badge de categoría */}
                  <div className={`absolute top-2 right-2 flex items-center gap-1 rounded-full bg-gradient-to-r ${category.color} px-2 py-0.5 text-[10px] font-bold text-white shadow-lg backdrop-blur-sm`}>
                    <span>{category.icon}</span>
                    <span className="hidden sm:inline">{category.name}</span>
                  </div>
                </div>

                <div className="absolute left-1/2 top-16 -translate-x-1/2">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-zinc-900 bg-zinc-800 shadow-xl overflow-hidden">
                    {channel.avatarUrl ? (
                      <img src={channel.avatarUrl} alt={channel.name} className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-2xl">📺</span>
                    )}
                  </div>
                  {channel.isVerified && (
                    <div className="absolute -bottom-1 -right-1 rounded-full bg-blue-500 p-1">
                      <CheckCircle className="h-3 w-3 text-white" />
                    </div>
                  )}
                </div>

                <div className="px-4 pb-4 pt-10 text-center">
                  <h3 className="truncate text-sm font-bold text-white group-hover/card:text-blue-400 transition-colors">
                    {channel.name}
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    {formatSubscribers(channel.subscribersCount)} suscriptores
                  </p>
                  <div className="mt-2 flex items-center justify-center gap-3 text-[10px] text-gray-500">
                    <span>{channel.videosCount} videos</span>
                    <span>•</span>
                    <span>{formatSubscribers(channel.totalViews)} vistas</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

// ============================================================================
// PÁGINA PRINCIPAL
// ============================================================================

export default function ChannelsPage() {
  const [search, setSearch] = useState('');

  // Queries
  const {
    data: channelsData,
    isLoading: isLoadingChannels,
    error: channelsError,
  } = useChannels({
    limit: 100, // Obtener más canales para distribuir en categorías
    search: search || undefined,
    sortBy: ChannelSortBy.SUBSCRIBERS,
    sortOrder: 'desc',
    isActive: true,
  });

  const { data: popularChannels, isLoading: isLoadingPopular } = usePopularChannels({
    limit: 20,
  });

  const { data: stats, isLoading: isLoadingStats } = useChannelStats();
  const { data: popularCategories } = usePopularCategories({ limit: 20 });

  const isLoading = isLoadingChannels || isLoadingStats;

  // Categorías con iconos y colores
  const channelCategories = useMemo(() => {
    if (popularCategories && popularCategories.length > 0) {
      return popularCategories.map(cat => ({
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        icon: getCategoryIcon(cat.slug),
        color: getCategoryColor(cat.slug),
      }));
    }
    
    return [
      { id: 'infantil', name: 'Infantil', slug: 'infantil', icon: '👶', color: 'from-pink-500 to-rose-500' },
      { id: 'entretenimiento', name: 'Entretenimiento', slug: 'entretenimiento', icon: '🎭', color: 'from-purple-500 to-violet-500' },
      { id: 'musica', name: 'Música', slug: 'musica', icon: '🎵', color: 'from-green-500 to-emerald-500' },
      { id: 'deportes', name: 'Deportes', slug: 'deportes', icon: '⚽', color: 'from-orange-500 to-amber-500' },
      { id: 'noticias', name: 'Noticias', slug: 'noticias', icon: '📰', color: 'from-blue-500 to-cyan-500' },
      { id: 'educacion', name: 'Educación', slug: 'educacion', icon: '📚', color: 'from-indigo-500 to-blue-500' },
      { id: 'gaming', name: 'Gaming', slug: 'gaming', icon: '🎮', color: 'from-red-500 to-pink-500' },
      { id: 'peliculas', name: 'Películas', slug: 'peliculas', icon: '🎬', color: 'from-yellow-500 to-orange-500' },
      { id: 'documentales', name: 'Documentales', slug: 'documentales', icon: '🌍', color: 'from-teal-500 to-cyan-500' },
      { id: 'anime', name: 'Anime', slug: 'anime', icon: '🎌', color: 'from-fuchsia-500 to-pink-500' },
    ];
  }, [popularCategories]);

  // Organizar canales por categoría
  const channelsByCategory = useMemo(() => {
    if (!channelsData?.data) return {};
    
    const categorized: Record<string, Channel[]> = {};
    
    channelCategories.forEach(cat => {
      categorized[cat.slug] = channelsData.data.filter((channel: Channel) => {
        const categoryMatch = (channel.metadata?.category as string | undefined)?.toLowerCase() === cat.slug.toLowerCase();
        const nameMatch = channel.name.toLowerCase().includes(cat.slug.toLowerCase());
        const descMatch = channel.description?.toLowerCase().includes(cat.slug.toLowerCase());
        return categoryMatch || nameMatch || descMatch;
      });
    });

    // Categoría "otros" para canales sin categoría específica
    const categorizedIds = new Set(
      Object.values(categorized).flat().map(c => c.id)
    );
    categorized['otros'] = channelsData.data.filter(
      (channel: Channel) => !categorizedIds.has(channel.id)
    );
    
    return categorized;
  }, [channelsData?.data, channelCategories]);

  // Helper functions
  function getCategoryIcon(slug: string): string {
    const icons: Record<string, string> = {
      infantil: '👶', kids: '👶', children: '👶',
      entretenimiento: '🎭', entertainment: '🎭',
      musica: '🎵', music: '🎵',
      deportes: '⚽', sports: '⚽',
      noticias: '📰', news: '📰',
      educacion: '📚', education: '📚',
      gaming: '🎮', games: '🎮',
      peliculas: '🎬', movies: '🎬', films: '🎬',
      documentales: '🌍', documentaries: '🌍',
      anime: '🎌',
      comedia: '😂', comedy: '😂',
      accion: '💥', action: '💥',
      ciencia: '🔬', science: '🔬',
      tecnologia: '💻', technology: '💻', tech: '💻',
      cocina: '👨‍🍳', cooking: '👨‍🍳', food: '🍳',
      viajes: '✈️', travel: '✈️',
      naturaleza: '🌿', nature: '🌿',
      arte: '🎨', art: '🎨',
      otros: '📺',
    };
    return icons[slug.toLowerCase()] || '📺';
  }

  function getCategoryColor(slug: string): string {
    const colors: Record<string, string> = {
      infantil: 'from-pink-500 to-rose-500',
      entretenimiento: 'from-purple-500 to-violet-500',
      musica: 'from-green-500 to-emerald-500',
      deportes: 'from-orange-500 to-amber-500',
      noticias: 'from-blue-500 to-cyan-500',
      educacion: 'from-indigo-500 to-blue-500',
      gaming: 'from-red-500 to-pink-500',
      peliculas: 'from-yellow-500 to-orange-500',
      documentales: 'from-teal-500 to-cyan-500',
      anime: 'from-fuchsia-500 to-pink-500',
      otros: 'from-gray-500 to-zinc-500',
    };
    return colors[slug.toLowerCase()] || 'from-gray-500 to-zinc-500';
  }

  const formatSubscribers = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  const getGradient = (id: string) => {
    const gradients = [
      'from-red-600 to-orange-600',
      'from-blue-600 to-cyan-600',
      'from-green-600 to-emerald-600',
      'from-purple-600 to-pink-600',
      'from-yellow-600 to-orange-600',
      'from-indigo-600 to-blue-600',
      'from-rose-600 to-pink-600',
      'from-teal-600 to-cyan-600',
    ];
    return gradients[id.charCodeAt(0) % gradients.length];
  };

  return (
    <main className="min-h-screen w-full bg-[#0a0a0a] text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-zinc-950 via-black to-black pb-8 pt-20 sm:pb-12 sm:pt-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(147,51,234,0.1),transparent_50%)]" />

        <div className="relative mx-auto w-full max-w-[2000px] px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-blue-600/30 bg-blue-600/20 px-3 py-1.5 backdrop-blur-sm sm:mb-6 sm:gap-2 sm:px-4 sm:py-2">
            <svg className="h-3.5 w-3.5 text-blue-400 sm:h-4 sm:w-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
            </svg>
            <span className="text-xs font-semibold text-blue-400 sm:text-sm">CANALES OFICIALES</span>
          </div>

          <h1 className="mb-3 text-3xl font-bold leading-tight text-white sm:mb-4 sm:text-4xl md:text-5xl lg:text-6xl">
            Descubre{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Canales
            </span>
          </h1>
          <p className="mb-6 max-w-2xl text-base text-gray-300 sm:mb-8 sm:text-lg md:text-xl">
            Explora contenido exclusivo organizado por categorías
          </p>

          {/* Estadísticas */}
          <div className="grid max-w-2xl grid-cols-3 gap-2 sm:gap-3 md:gap-4">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3 backdrop-blur-sm sm:rounded-xl sm:p-4">
              <div className="text-xl font-bold text-blue-400 sm:text-2xl md:text-3xl">
                {isLoadingStats ? '...' : stats?.totalChannels ?? 0}
              </div>
              <div className="text-xs text-gray-400 sm:text-sm">Canales</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3 backdrop-blur-sm sm:rounded-xl sm:p-4">
              <div className="text-xl font-bold text-green-400 sm:text-2xl md:text-3xl">
                {isLoadingStats ? '...' : stats?.verifiedChannels ?? 0}
              </div>
              <div className="text-xs text-gray-400 sm:text-sm">Verificados</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3 backdrop-blur-sm sm:rounded-xl sm:p-4">
              <div className="text-xl font-bold text-purple-400 sm:text-2xl md:text-3xl">
                {isLoadingStats ? '...' : formatSubscribers(stats?.totalSubscriptions ?? 0)}
              </div>
              <div className="text-xs text-gray-400 sm:text-sm">Suscriptores</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[2000px] px-3 py-6 sm:px-4 sm:py-8 md:px-6 md:py-10 lg:px-8 xl:px-12">
        {/* Search bar */}
        <div className="mb-8 sm:mb-10">
          <div className="relative max-w-xl">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 sm:left-4 sm:h-5 sm:w-5" />
            <input
              type="text"
              placeholder="Buscar canales..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-3 pl-10 pr-4 text-sm text-white placeholder-gray-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:py-3.5 sm:pl-12 sm:text-base"
            />
          </div>
        </div>

        {/* Canales Populares - Carrusel Infinito Principal */}
        {!isLoadingPopular && popularChannels && popularChannels.length > 0 && (
          <section className="mb-12 sm:mb-16">
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 shadow-lg sm:h-12 sm:w-12">
                <TrendingUp className="h-5 w-5 text-white sm:h-6 sm:w-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white sm:text-xl md:text-2xl">Canales Populares</h2>
                <p className="text-xs text-gray-400 sm:text-sm">Los más vistos esta semana</p>
              </div>
            </div>
            
            <InfiniteCarousel 
              channels={popularChannels as unknown as Channel[]} 
              speed={40}
              direction="left"
            />
          </section>
        )}

        {/* Loading state */}
        {isLoading && (
          <div className="space-y-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-4">
                <div className="h-8 w-48 animate-pulse rounded-lg bg-zinc-800" />
                <div className="flex gap-4">
                  {[1, 2, 3, 4, 5].map((j) => (
                    <div key={j} className="h-48 w-60 flex-shrink-0 animate-pulse rounded-2xl bg-zinc-800" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {channelsError && (
          <div className="rounded-xl bg-red-900/20 p-8 text-center text-red-400">
            Error al cargar canales: {channelsError.message}
          </div>
        )}

        {/* Categorías con carruseles */}
        {!isLoading && !channelsError && (
          <div className="space-y-2">
            {channelCategories.map((category, index) => (
              <CategorySection
                key={category.id}
                category={category}
                channels={channelsByCategory[category.slug] || []}
                index={index}
              />
            ))}
            
            {/* Sección "Otros" para canales sin categoría */}
            {channelsByCategory['otros'] && channelsByCategory['otros'].length > 0 && (
              <CategorySection
                category={{
                  id: 'otros',
                  name: 'Otros Canales',
                  slug: 'otros',
                  icon: '📺',
                  color: 'from-gray-500 to-zinc-500',
                }}
                channels={channelsByCategory['otros']}
                index={channelCategories.length}
              />
            )}
          </div>
        )}

        {/* Sin resultados de búsqueda */}
        {!isLoading && search && channelsData?.data?.length === 0 && (
          <div className="py-16 text-center">
            <div className="mb-4 text-5xl">🔍</div>
            <h3 className="mb-2 text-xl font-bold text-white">No se encontraron canales</h3>
            <p className="mb-6 text-gray-400">Intenta con otra búsqueda</p>
            <button
              onClick={() => setSearch('')}
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Limpiar búsqueda
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
