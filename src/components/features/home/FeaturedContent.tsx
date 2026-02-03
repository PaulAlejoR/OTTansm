'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { Sparkles, ChevronRight, Loader2 } from 'lucide-react';
import { SearchResultCard, type SearchResultCardProps } from '@/components/search';
import { useVideos } from '@/hooks/useVideo';
import { VideoStatus, VideoVisibility, VideoSortBy, SortOrder } from '@/types/video.types';

export function FeaturedContent() {
  // Fetch featured/popular videos from backend
  const { data, isLoading, error } = useVideos({
    status: VideoStatus.PUBLISHED,
    visibility: VideoVisibility.PUBLIC,
    sortBy: VideoSortBy.VIEWS,
    sortOrder: SortOrder.DESC,
    limit: 6,
  });

  // Transform backend data to SearchResultCard format
  const featuredItems: SearchResultCardProps[] = useMemo(() => {
    if (!data?.data) return [];
    return data.data.map((video) => ({
      id: video.id,
      title: video.title,
      category: video.category?.name || 'General',
      type: 'movie' as const,
      rating: video.likeCount ? Math.min(5, 3 + (video.likeCount / 1000)) : 4.5,
      year: video.createdAt ? new Date(video.createdAt).getFullYear() : 2024,
      duration: video.duration
        ? `${Math.floor(video.duration / 60)}m`
        : undefined,
      thumbnailUrl: video.thumbnailUrl || video.posterUrl || undefined,
      description: video.description || '',
      views: video.views
        ? video.views >= 1000000
          ? `${(video.views / 1000000).toFixed(1)}M`
          : video.views >= 1000
            ? `${(video.views / 1000).toFixed(1)}K`
            : video.views.toString()
        : undefined,
    }));
  }, [data]);

  if (error) {
    return null;
  }

  return (
    <section className="mb-12 sm:mb-16 md:mb-20">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-2 sm:p-2.5 rounded-lg">
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Destacados</h2>
        </div>
        <Link
          href="/explorar"
          className="flex items-center gap-1 sm:gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm sm:text-base font-semibold"
        >
          <span className="hidden sm:inline">Ver todo</span>
          <span className="sm:hidden">Más</span>
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </Link>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        </div>
      ) : featuredItems.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          No hay contenido destacado disponible
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {featuredItems.map((item) => (
            <SearchResultCard key={item.id} {...item} />
          ))}
        </div>
      )}
    </section>
  );
}
