/**
 * VideoGrid Component
 * Grid de videos con carga infinita
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { VideoCard, VideoCardSkeleton } from '../VideoCard';
import type { VideoSummary, VideoCard as VideoCardType } from '@/types/video.types';

export interface VideoGridProps {
  videos: (VideoSummary | VideoCardType)[];
  isLoading?: boolean;
  skeletonCount?: number;
  columns?: 1 | 2 | 3 | 4 | 5 | 6;
  variant?: 'default' | 'compact';
  showChannel?: boolean;
  onVideoClick?: (video: VideoSummary | VideoCardType) => void;
  className?: string;
  emptyMessage?: string;
}

const columnClasses = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  5: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
  6: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6',
};

export function VideoGrid({
  videos,
  isLoading = false,
  skeletonCount = 12,
  columns = 4,
  variant = 'default',
  showChannel = true,
  onVideoClick,
  className,
  emptyMessage = 'No hay videos disponibles',
}: VideoGridProps) {
  if (isLoading) {
    return (
      <div className={cn('grid gap-4 md:gap-6', columnClasses[columns], className)}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <VideoCardSkeleton key={i} variant={variant === 'compact' ? 'compact' : 'default'} />
        ))}
      </div>
    );
  }

  if (!videos || videos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
          <svg
            className="h-12 w-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
        </div>
        <p className="text-gray-500 dark:text-gray-400">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={cn('grid gap-4 md:gap-6', columnClasses[columns], className)}>
      {videos.map((video) => (
        <VideoCard
          key={video.id}
          video={video}
          variant={variant === 'compact' ? 'compact' : 'default'}
          showChannel={showChannel}
          onPlay={onVideoClick}
        />
      ))}
    </div>
  );
}

export default VideoGrid;
