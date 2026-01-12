/**
 * VideoCardSkeleton Component
 * Placeholder de carga para VideoCard
 */

import React from 'react';
import { cn } from '@/lib/utils';

export interface VideoCardSkeletonProps {
  variant?: 'default' | 'horizontal' | 'compact';
  className?: string;
}

export function VideoCardSkeleton({ variant = 'default', className }: VideoCardSkeletonProps) {
  if (variant === 'horizontal') {
    return (
      <div className={cn('flex animate-pulse gap-4 p-2', className)}>
        <div className="aspect-video w-40 flex-shrink-0 rounded-lg bg-gray-200 dark:bg-gray-700" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-3 w-1/2 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-3 w-1/4 rounded bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={cn('flex animate-pulse gap-3 p-1.5', className)}>
        <div className="aspect-video w-24 flex-shrink-0 rounded bg-gray-200 dark:bg-gray-700" />
        <div className="flex-1 space-y-1">
          <div className="h-3 w-full rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-3 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className={cn('animate-pulse', className)}>
      <div className="aspect-video rounded-xl bg-gray-200 dark:bg-gray-700" />
      <div className="mt-3 flex gap-3">
        <div className="h-9 w-9 flex-shrink-0 rounded-full bg-gray-200 dark:bg-gray-700" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-3 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-3 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    </div>
  );
}

export default VideoCardSkeleton;
