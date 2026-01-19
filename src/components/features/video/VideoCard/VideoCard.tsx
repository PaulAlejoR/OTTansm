/**
 * VideoCard Component
 * Tarjeta de video para mostrar en grids y listas
 */

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Play, Clock, Eye, Heart, MoreVertical } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { VideoSummary, VideoCard as VideoCardType } from '@/types/video.types';
import { videoService } from '@/services/video';

export interface VideoCardProps {
  video: VideoSummary | VideoCardType;
  variant?: 'default' | 'horizontal' | 'compact' | 'featured';
  showChannel?: boolean;
  showDuration?: boolean;
  showViews?: boolean;
  showActions?: boolean;
  onPlay?: (video: VideoSummary | VideoCardType) => void;
  className?: string;
}

export function VideoCard({
  video,
  variant = 'default',
  showChannel = true,
  showDuration = true,
  showViews = true,
  showActions = false,
  onPlay,
  className,
}: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  const thumbnailUrl = video.thumbnailUrl || '/assets/placeholder-video.jpg';
  const formattedDuration = video.duration ? videoService.formatDuration(video.duration) : null;
  const formattedViews = video.views ? videoService.formatViews(video.views) : null;

  // Construir href seguro - usar slug si existe, sino id
  const videoHref = video.slug ? `/videos/${video.slug}` : video.id ? `/videos/${video.id}` : '#';
  const isValidLink = !!(video.slug || video.id);

  const handleClick = (e: React.MouseEvent) => {
    if (!isValidLink) {
      e.preventDefault();
      return;
    }
    if (onPlay) {
      e.preventDefault();
      onPlay(video);
    }
  };

  if (variant === 'horizontal') {
    return (
      <Link
        href={videoHref}
        className={cn(
          'group flex gap-4 rounded-lg p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800',
          className
        )}
        onClick={handleClick}
      >
        {/* Thumbnail */}
        <div className="relative aspect-video w-40 flex-shrink-0 overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-700">
          <Image
            src={imageError ? '/assets/placeholder-video.jpg' : thumbnailUrl}
            alt={video.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            onError={() => setImageError(true)}
          />
          {showDuration && formattedDuration && (
            <span className="absolute right-1 bottom-1 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white">
              {formattedDuration}
            </span>
          )}
        </div>

        {/* Info */}
        <div className="min-w-0 flex-1">
          <h3 className="group-hover:text-primary line-clamp-2 text-sm font-medium">
            {video.title}
          </h3>
          {showChannel && video.channel && (
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{video.channel.name}</p>
          )}
          {showViews && formattedViews && (
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{formattedViews} vistas</p>
          )}
        </div>
      </Link>
    );
  }

  if (variant === 'compact') {
    return (
      <Link
        href={videoHref}
        className={cn(
          'group flex gap-3 rounded-md p-1.5 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800',
          className
        )}
        onClick={handleClick}
      >
        <div className="relative aspect-video w-24 flex-shrink-0 overflow-hidden rounded bg-gray-200 dark:bg-gray-700">
          <Image
            src={imageError ? '/assets/placeholder-video.jpg' : thumbnailUrl}
            alt={video.title}
            fill
            className="object-cover"
            onError={() => setImageError(true)}
          />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="line-clamp-2 text-xs font-medium">{video.title}</h4>
          {showViews && formattedViews && (
            <p className="mt-0.5 text-xs text-gray-500">{formattedViews}</p>
          )}
        </div>
      </Link>
    );
  }

  if (variant === 'featured') {
    return (
      <Link
        href={videoHref}
        className={cn(
          'group relative block aspect-video overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-700',
          className
        )}
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Image
          src={imageError ? '/assets/placeholder-video.jpg' : thumbnailUrl}
          alt={video.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          onError={() => setImageError(true)}
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Play Button */}
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center transition-opacity',
            isHovered ? 'opacity-100' : 'opacity-0'
          )}
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90">
            <Play className="ml-1 h-8 w-8 text-gray-900" fill="currentColor" />
          </div>
        </div>

        {/* Info */}
        <div className="absolute right-0 bottom-0 left-0 p-6">
          <h2 className="mb-2 line-clamp-2 text-2xl font-bold text-white">{video.title}</h2>
          {showChannel && video.channel && (
            <p className="text-sm text-gray-300">{video.channel.name}</p>
          )}
          <div className="mt-2 flex items-center gap-4 text-sm text-gray-300">
            {showViews && formattedViews && (
              <span className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                {formattedViews}
              </span>
            )}
            {showDuration && formattedDuration && (
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {formattedDuration}
              </span>
            )}
          </div>
        </div>
      </Link>
    );
  }

  // Default variant
  return (
    <div
      className={cn('group', className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={videoHref} onClick={handleClick}>
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-700">
          <Image
            src={imageError ? '/assets/placeholder-video.jpg' : thumbnailUrl}
            alt={video.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImageError(true)}
          />

          {/* Duration Badge */}
          {showDuration && formattedDuration && (
            <span className="absolute right-2 bottom-2 rounded-md bg-black/80 px-2 py-1 text-xs font-medium text-white">
              {formattedDuration}
            </span>
          )}

          {/* Hover Play Button */}
          <div
            className={cn(
              'absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity',
              isHovered ? 'opacity-100' : 'opacity-0'
            )}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90">
              <Play className="ml-0.5 h-6 w-6 text-gray-900" fill="currentColor" />
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="mt-3">
          <div className="flex gap-3">
            {/* Channel Avatar */}
            {showChannel && video.channel && (
              <div className="flex-shrink-0">
                <div className="h-9 w-9 overflow-hidden rounded-full bg-gray-300 dark:bg-gray-600">
                  {video.channel.avatarUrl ? (
                    <Image
                      src={video.channel.avatarUrl}
                      alt={video.channel.name}
                      width={36}
                      height={36}
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm font-medium text-gray-600 dark:text-gray-300">
                      {video.channel.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Title & Meta */}
            <div className="min-w-0 flex-1">
              <h3 className="group-hover:text-primary line-clamp-2 text-sm font-medium transition-colors">
                {video.title}
              </h3>
              {showChannel && video.channel && (
                <p className="mt-1 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
                  {video.channel.name}
                </p>
              )}
              <div className="mt-1 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                {showViews && formattedViews && <span>{formattedViews} vistas</span>}
                {'publishedAt' in video && video.publishedAt && (
                  <>
                    <span>•</span>
                    <span>{formatTimeAgo(video.publishedAt)}</span>
                  </>
                )}
              </div>
            </div>

            {/* Actions */}
            {showActions && (
              <button
                className="flex-shrink-0 rounded-full p-1 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-gray-200 dark:hover:bg-gray-700"
                onClick={(e) => e.preventDefault()}
              >
                <MoreVertical className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}

/**
 * Formatea tiempo relativo
 */
function formatTimeAgo(date: string | Date): string {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);

  if (diffYears > 0) return `hace ${diffYears} año${diffYears > 1 ? 's' : ''}`;
  if (diffMonths > 0) return `hace ${diffMonths} mes${diffMonths > 1 ? 'es' : ''}`;
  if (diffWeeks > 0) return `hace ${diffWeeks} semana${diffWeeks > 1 ? 's' : ''}`;
  if (diffDays > 0) return `hace ${diffDays} día${diffDays > 1 ? 's' : ''}`;
  if (diffHours > 0) return `hace ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
  if (diffMins > 0) return `hace ${diffMins} minuto${diffMins > 1 ? 's' : ''}`;
  return 'hace un momento';
}

export default VideoCard;
