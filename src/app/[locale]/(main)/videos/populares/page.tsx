'use client';

import React, { useState } from 'react';
import { TrendingUp, Star, Eye, Loader2 } from 'lucide-react';
import { VideoGrid, VideoCard } from '@/components/features/video';
import { useVideos } from '@/hooks/useVideo';
import { VideoStatus, VideoVisibility, VideoSortBy, SortOrder } from '@/types/video.types';
import { cn } from '@/lib/utils';

export default function PopularesPage() {
  const [timeRange, setTimeRange] = useState<'all' | 'month' | 'week'>('all');

  const { data, isLoading, error } = useVideos({
    status: VideoStatus.PUBLISHED,
    visibility: VideoVisibility.PUBLIC,
    sortBy: VideoSortBy.VIEWS,
    sortOrder: SortOrder.DESC,
    limit: 50,
  });

  const videos = data?.data ?? [];
  const featuredVideo = videos[0];
  const remainingVideos = videos.slice(1);

  const timeRanges = [
    { value: 'all' as const, label: 'Todo el tiempo' },
    { value: 'month' as const, label: 'Este mes' },
    { value: 'week' as const, label: 'Esta semana' },
  ];

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="py-16 text-center">
          <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
            Error al cargar videos populares
          </h2>
          <p className="text-gray-500 dark:text-gray-400">Por favor, intenta de nuevo más tarde.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-purple-100 p-3 dark:bg-purple-900/30">
          <Star className="h-8 w-8 text-purple-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Videos Populares</h1>
          <p className="text-gray-500 dark:text-gray-400">Los más vistos de nuestra plataforma</p>
        </div>
      </div>

      {/* Time Range Filter */}
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {timeRanges.map((range) => (
          <button
            key={range.value}
            onClick={() => setTimeRange(range.value)}
            className={cn(
              'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors',
              timeRange === range.value
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            )}
          >
            {range.label}
          </button>
        ))}
      </div>

      {/* Featured Video */}
      {featuredVideo && !isLoading && (
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-2">
            <span className="rounded-full bg-purple-600 px-3 py-1 text-sm font-bold text-white">
              #1
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">Video más popular</span>
          </div>
          <VideoCard video={featuredVideo} variant="featured" className="max-w-4xl" />
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        </div>
      )}

      {/* Popular Videos List */}
      {!isLoading && (
        <div className="space-y-4">
          {remainingVideos.map((video, index) => (
            <div
              key={video.id}
              className="flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50"
            >
              {/* Rank */}
              <div className="w-8 flex-shrink-0 text-center">
                <span
                  className={cn(
                    'text-2xl font-bold',
                    index < 3 ? 'text-purple-600' : 'text-gray-400 dark:text-gray-500'
                  )}
                >
                  {index + 2}
                </span>
              </div>

              {/* Video Card */}
              <div className="flex-1">
                <VideoCard video={video} variant="horizontal" showChannel showViews />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && videos.length === 0 && (
        <div className="py-16 text-center">
          <Eye className="mx-auto mb-4 h-16 w-16 text-gray-300 dark:text-gray-600" />
          <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
            No hay videos populares
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Vuelve más tarde para ver los videos más vistos
          </p>
        </div>
      )}
    </div>
  );
}
