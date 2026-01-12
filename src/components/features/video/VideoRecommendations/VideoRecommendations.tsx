/**
 * VideoRecommendations Component
 * Lista de videos recomendados/relacionados
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { VideoCard, VideoCardSkeleton } from '../VideoCard';
import { useRelatedVideos } from '@/hooks/useVideo';
import type { VideoSummary, VideoCard as VideoCardType } from '@/types/video.types';

export interface VideoRecommendationsProps {
  videoId: string;
  title?: string;
  limit?: number;
  variant?: 'default' | 'horizontal' | 'compact';
  className?: string;
  onVideoClick?: (video: VideoSummary | VideoCardType) => void;
}

export function VideoRecommendations({
  videoId,
  title = 'Videos relacionados',
  limit = 10,
  variant = 'horizontal',
  className,
  onVideoClick,
}: VideoRecommendationsProps) {
  const { data: videos, isLoading, error } = useRelatedVideos(videoId, limit);

  if (error) {
    return (
      <div className={cn('py-8 text-center text-gray-500', className)}>
        Error al cargar recomendaciones
      </div>
    );
  }

  return (
    <div className={className}>
      {title && <h3 className="mb-4 text-lg font-semibold">{title}</h3>}

      <div className="space-y-3">
        {isLoading ? (
          // Skeletons
          Array.from({ length: limit }).map((_, i) => (
            <VideoCardSkeleton key={i} variant={variant} />
          ))
        ) : videos && videos.length > 0 ? (
          videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              variant={variant}
              showChannel={true}
              onPlay={onVideoClick}
            />
          ))
        ) : (
          <p className="py-8 text-center text-gray-500">No hay videos relacionados</p>
        )}
      </div>
    </div>
  );
}

export default VideoRecommendations;
