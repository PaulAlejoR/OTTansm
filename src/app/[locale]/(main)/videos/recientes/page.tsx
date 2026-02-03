'use client';

import React from 'react';
import { Clock, Calendar, Eye, Loader2 } from 'lucide-react';
import { VideoGrid, VideoCard } from '@/components/features/video';
import { useVideos } from '@/hooks/useVideo';
import { VideoStatus, VideoVisibility, VideoSortBy, SortOrder } from '@/types/video.types';
import { cn } from '@/lib/utils';

export default function RecientesPage() {
  const { data, isLoading, error } = useVideos({
    status: VideoStatus.PUBLISHED,
    visibility: VideoVisibility.PUBLIC,
    sortBy: VideoSortBy.PUBLISHED_AT,
    sortOrder: SortOrder.DESC,
    limit: 50,
  });

  const videos = data?.data ?? [];

  // Group videos by date
  const groupedVideos = React.useMemo(() => {
    const groups: { [key: string]: typeof videos } = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);

    videos.forEach((video) => {
      const publishedAt = new Date(video.publishedAt || video.createdAt);
      publishedAt.setHours(0, 0, 0, 0);

      let groupKey: string;
      if (publishedAt.getTime() === today.getTime()) {
        groupKey = 'Hoy';
      } else if (publishedAt.getTime() === yesterday.getTime()) {
        groupKey = 'Ayer';
      } else if (publishedAt >= lastWeek) {
        groupKey = 'Esta semana';
      } else {
        groupKey = 'Anteriores';
      }

      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(video);
    });

    return groups;
  }, [videos]);

  const groupOrder = ['Hoy', 'Ayer', 'Esta semana', 'Anteriores'];

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="py-16 text-center">
          <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
            Error al cargar videos recientes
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
        <div className="rounded-xl bg-green-100 p-3 dark:bg-green-900/30">
          <Clock className="h-8 w-8 text-green-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Videos Recientes</h1>
          <p className="text-gray-500 dark:text-gray-400">Las últimas publicaciones de nuestra plataforma</p>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-green-500" />
        </div>
      )}

      {/* Videos by Date Group */}
      {!isLoading && (
        <div className="space-y-8">
          {groupOrder.map((groupName) => {
            const groupVideos = groupedVideos[groupName];
            if (!groupVideos || groupVideos.length === 0) return null;

            return (
              <section key={groupName}>
                <div className="mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-green-600" />
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {groupName}
                  </h2>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    ({groupVideos.length} {groupVideos.length === 1 ? 'video' : 'videos'})
                  </span>
                </div>
                <VideoGrid>
                  {groupVideos.map((video) => (
                    <VideoCard key={video.id} video={video} showChannel showViews />
                  ))}
                </VideoGrid>
              </section>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && videos.length === 0 && (
        <div className="py-16 text-center">
          <Eye className="mx-auto mb-4 h-16 w-16 text-gray-300 dark:text-gray-600" />
          <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
            No hay videos recientes
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Vuelve más tarde para ver las últimas publicaciones
          </p>
        </div>
      )}
    </div>
  );
}
