/**
 * SearchResultCard - Tarjeta de resultado de búsqueda
 */

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Film, Tv, Radio, Video, FileVideo } from 'lucide-react';
import { cn } from '@/lib/utils';

export type SearchResultType = 'movie' | 'series' | 'channel' | 'live' | 'documentary' | 'video';

export interface SearchResultCardProps {
  id: string;
  title: string;
  type: SearchResultType;
  thumbnailUrl?: string;
  description?: string;
  year?: number;
  rating?: number;
  views?: string | number;
  duration?: string;
  category?: string;
  href?: string;
  badge?: string;
  className?: string;
}

const typeConfig: Record<
  SearchResultType,
  { label: string; icon: React.ElementType; emoji: string }
> = {
  movie: { label: 'Película', icon: Film, emoji: '🎬' },
  series: { label: 'Serie', icon: Tv, emoji: '📺' },
  channel: { label: 'Canal', icon: Radio, emoji: '📡' },
  live: { label: 'En Vivo', icon: Video, emoji: '🔴' },
  documentary: { label: 'Documental', icon: FileVideo, emoji: '🎥' },
  video: { label: 'Video', icon: Video, emoji: '▶️' },
};

export function SearchResultCard({
  id,
  title,
  type,
  thumbnailUrl,
  description,
  year,
  rating,
  views,
  duration,
  category,
  href,
  badge,
  className,
}: SearchResultCardProps) {
  const config = typeConfig[type] || typeConfig.video;
  const Icon = config.icon;

  // Determinar href basado en tipo
  const linkHref =
    href ||
    (type === 'channel'
      ? `/canales/${id}`
      : type === 'live'
        ? `/en-vivo/${id}`
        : `/videos/${id}`);

  const formatViews = (count: string | number | undefined) => {
    if (!count) return null;
    if (typeof count === 'string') return count;
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  return (
    <Link href={linkHref} className={cn('group block', className)}>
      <div className="relative overflow-hidden rounded-lg bg-zinc-900/50 transition-all duration-300 hover:scale-105 hover:ring-2 hover:ring-purple-500/50">
        {/* Thumbnail */}
        <div className="relative aspect-[2/3] overflow-hidden bg-zinc-800">
          {/* Gradient Overlay */}
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-transparent to-transparent opacity-40 transition-opacity group-hover:opacity-60" />

          {/* Image */}
          {thumbnailUrl ? (
            <Image
              src={thumbnailUrl}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-10 transition-opacity group-hover:opacity-5">
              {config.emoji}
            </div>
          )}

          {/* Type Badge */}
          <div className="absolute left-2 top-2 z-20">
            <div className="flex items-center gap-1 rounded-md border border-zinc-700 bg-black/80 px-2 py-1 text-[10px] text-white backdrop-blur-sm">
              <Icon className="h-3 w-3" />
              <span>{config.label}</span>
            </div>
          </div>

          {/* Live Badge */}
          {type === 'live' && (
            <div className="absolute right-2 top-2 z-20">
              <div className="flex items-center gap-1 rounded-full bg-red-600 px-2 py-1 text-[10px] font-bold text-white shadow-lg">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                EN VIVO
              </div>
            </div>
          )}

          {/* Custom Badge */}
          {badge && type !== 'live' && (
            <div className="absolute right-2 top-2 z-20">
              <div className="rounded-md bg-purple-600 px-2 py-1 text-[10px] font-bold text-white">
                {badge}
              </div>
            </div>
          )}

          {/* Hover Info Overlay */}
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black via-black/90 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <h3 className="line-clamp-2 text-sm font-bold text-white">{title}</h3>
            {description && (
              <p className="mt-1 line-clamp-2 text-xs text-gray-400">{description}</p>
            )}
            {/* Meta Info */}
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] text-gray-500">
              {year && <span>{year}</span>}
              {rating && (
                <span className="flex items-center gap-0.5">
                  ⭐ {rating.toFixed(1)}
                </span>
              )}
              {views && <span>{formatViews(views)} vistas</span>}
              {duration && <span>{duration}</span>}
              {category && <span className="text-purple-400">{category}</span>}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default SearchResultCard;
