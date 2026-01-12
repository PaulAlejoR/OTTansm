/**
 * Trending Videos Page
 * Videos en tendencia
 */

'use client';

import React, { useState } from 'react';
import { TrendingUp, Flame, Clock } from 'lucide-react';
import { VideoGrid, VideoCard } from '@/components/features/video';
import { useTrendingVideos } from '@/hooks/useVideo';
import { cn } from '@/lib/utils';
import type { VideoSummary } from '@/types/video.types';

type TimePeriod = 'today' | 'week' | 'month' | 'year';

export default function TrendingPage() {
  const [period, setPeriod] = useState<TimePeriod>('today');

  const { data, isLoading, error } = useTrendingVideos({
    timeframe: period,
    limit: 50,
  });

  const videos = data ?? [];
  const featuredVideo = videos[0];
  const remainingVideos = videos.slice(1);

  const periods: { value: TimePeriod; label: string; icon?: React.ReactNode }[] = [
    { value: 'today', label: 'Hoy', icon: <Flame className="h-4 w-4" /> },
    { value: 'week', label: 'Esta semana' },
    { value: 'month', label: 'Este mes' },
    { value: 'year', label: 'Todo el tiempo' },
  ];

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="py-16 text-center">
          <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
            Error al cargar tendencias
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
        <div className="rounded-xl bg-red-100 p-3 dark:bg-red-900/30">
          <TrendingUp className="h-8 w-8 text-red-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tendencias</h1>
          <p className="text-gray-500 dark:text-gray-400">Los videos más populares</p>
        </div>
      </div>

      {/* Period Filter */}
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {periods.map((p) => (
          <button
            key={p.value}
            onClick={() => setPeriod(p.value)}
            className={cn(
              'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors',
              period === p.value
                ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            )}
          >
            {p.icon}
            {p.label}
          </button>
        ))}
      </div>

      {/* Featured Video */}
      {featuredVideo && !isLoading && (
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-2">
            <span className="rounded-full bg-red-600 px-3 py-1 text-sm font-bold text-white">
              #1
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">Video más popular</span>
          </div>
          <VideoCard video={featuredVideo} variant="featured" className="max-w-4xl" />
        </div>
      )}

      {/* Trending List */}
      <div className="space-y-4">
        {isLoading ? (
          <VideoGrid
            videos={[]}
            isLoading={true}
            skeletonCount={10}
            columns={1}
            variant="compact"
          />
        ) : (
          remainingVideos.map((video: VideoSummary, index: number) => (
            <div
              key={video.id}
              className="flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50"
            >
              {/* Rank */}
              <div className="w-8 flex-shrink-0 text-center">
                <span
                  className={cn(
                    'text-2xl font-bold',
                    index < 3 ? 'text-red-600' : 'text-gray-400 dark:text-gray-500'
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
          ))
        )}
      </div>

      {/* Empty State */}
      {!isLoading && videos.length === 0 && (
        <div className="py-16 text-center">
          <TrendingUp className="mx-auto mb-4 h-16 w-16 text-gray-300 dark:text-gray-600" />
          <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
            No hay tendencias
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Vuelve más tarde para ver los videos en tendencia
          </p>
        </div>
      )}
    </div>
  );
}
