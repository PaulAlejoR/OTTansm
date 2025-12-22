'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/design-system/atoms/Badge';
import { Avatar } from '@/components/design-system/atoms/Avatar';
import type { Video } from '@/types/entities';

export interface VideoCardProps {
  video: Video;
  showChannel?: boolean;
  orientation?: 'horizontal' | 'vertical';
}

export const VideoCard: React.FC<VideoCardProps> = ({
  video,
  showChannel = true,
  orientation = 'vertical',
}) => {
  const formatViews = (views: number) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    }
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views.toString();
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  if (orientation === 'horizontal') {
    return (
      <div className="flex gap-4 mb-4">
        <Link href={`/video/${video.id}`} className="relative flex-shrink-0 w-60 h-36">
          <Image
            src={video.thumbnailUrl}
            alt={video.title}
            fill
            className="object-cover rounded-lg"
          />
          <div className="absolute px-2 py-1 text-xs text-white bg-black rounded bottom-2 right-2 bg-opacity-80">
            {formatDuration(video.duration)}
          </div>
        </Link>
        <div className="flex-1">
          <Link href={`/video/${video.id}`}>
            <h3 className="text-lg font-semibold line-clamp-2 hover:text-blue-600">
              {video.title}
            </h3>
          </Link>
          {showChannel && (
            <Link
              href={`/channel/${video.channelId}`}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              {video.channelId}
            </Link>
          )}
          <p className="mt-1 text-sm text-gray-600">
            {formatViews(video.views)} views • {new Date(video.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="group">
      <Link
        href={`/video/${video.id}`}
        className="relative block w-full mb-3 overflow-hidden transition-all border-2 rounded-lg aspect-video border-dark-border hover:border-primary-blue"
      >
        <Image
          src={video.thumbnailUrl}
          alt={video.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute px-2 py-1 font-sans text-xs font-semibold text-white bg-black rounded bottom-2 right-2 bg-opacity-90">
          {formatDuration(video.duration)}
        </div>
        {video.isLive && (
          <div className="absolute flex items-center gap-1 px-2 py-1 font-sans text-xs font-bold text-white bg-red-600 rounded top-2 left-2">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            EN VIVO
          </div>
        )}
      </Link>
      <div className="flex gap-3">
        {showChannel && (
          <Link href={`/channel/${video.channelId}`}>
            <Avatar size="sm" fallback={video.channelId} />
          </Link>
        )}
        <div className="flex-1">
          <Link href={`/video/${video.id}`}>
            <h3 className="font-sans font-semibold transition-colors text-dark-text-primary line-clamp-2 group-hover:text-primary-blue">
              {video.title}
            </h3>
          </Link>
          {showChannel && (
            <Link
              href={`/channel/${video.channelId}`}
              className="font-sans text-sm transition-colors text-dark-text-secondary hover:text-primary-blue"
            >
              {video.channelId}
            </Link>
          )}
          <p className="font-sans text-sm text-dark-text-tertiary">
            {formatViews(video.views)} views • {new Date(video.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};
