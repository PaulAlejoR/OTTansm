/**
 * ContentCard - Componente de tarjeta universal para contenido
 * Componente estándar reutilizable para mostrar cualquier tipo de contenido multimedia
 */

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Film, Tv, Radio, Video, FileVideo, Play, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

export type ContentType = 
  | 'movie' 
  | 'series' 
  | 'channel' 
  | 'live' 
  | 'documentary' 
  | 'video'
  | 'playlist'
  | 'category'
  | 'custom';

export interface ContentCardProps {
  // Identificación y navegación
  id: string;
  title: string;
  href?: string;
  
  // Tipo de contenido
  type: ContentType;
  
  // Visual
  thumbnailUrl?: string;
  placeholder?: string;
  aspectRatio?: 'video' | 'poster' | 'square' | 'landscape';
  
  // Información descriptiva
  description?: string;
  category?: string;
  
  // Metadata
  year?: number;
  rating?: number;
  views?: string | number;
  duration?: string;
  episodeCount?: number;
  subscriberCount?: string | number;
  
  // Badges y estados
  badge?: string;
  isLive?: boolean;
  isNew?: boolean;
  isPremium?: boolean;
  progress?: number; // 0-100 para barra de progreso
  
  // Personalización
  customIcon?: LucideIcon;
  customEmoji?: string;
  customLabel?: string;
  showHoverInfo?: boolean;
  showTypeIcon?: boolean;
  
  // Estilos
  className?: string;
  imageClassName?: string;
  
  // Interacción
  onClick?: () => void;
  onContextMenu?: (e: React.MouseEvent) => void;
}

const typeConfig: Record<
  ContentType,
  { label: string; icon: LucideIcon; emoji: string; baseHref: string }
> = {
  movie: { label: 'Película', icon: Film, emoji: '🎬', baseHref: '/videos' },
  series: { label: 'Serie', icon: Tv, emoji: '📺', baseHref: '/videos' },
  channel: { label: 'Canal', icon: Radio, emoji: '📡', baseHref: '/canales' },
  live: { label: 'En Vivo', icon: Video, emoji: '🔴', baseHref: '/en-vivo' },
  documentary: { label: 'Documental', icon: FileVideo, emoji: '🎥', baseHref: '/videos' },
  video: { label: 'Video', icon: Play, emoji: '▶️', baseHref: '/videos' },
  playlist: { label: 'Playlist', icon: Video, emoji: '📋', baseHref: '/playlists' },
  category: { label: 'Categoría', icon: Video, emoji: '📂', baseHref: '/categoria' },
  custom: { label: 'Contenido', icon: Video, emoji: '📦', baseHref: '' },
};

const aspectRatioClasses = {
  video: 'aspect-video', // 16:9
  poster: 'aspect-[2/3]', // Poster vertical
  square: 'aspect-square', // 1:1
  landscape: 'aspect-[4/3]', // 4:3
};

export function ContentCard({
  id,
  title,
  href,
  type,
  thumbnailUrl,
  placeholder,
  aspectRatio = 'poster',
  description,
  category,
  year,
  rating,
  views,
  duration,
  episodeCount,
  subscriberCount,
  badge,
  isLive,
  isNew,
  isPremium,
  progress,
  customIcon,
  customEmoji,
  customLabel,
  showHoverInfo = true,
  showTypeIcon = true,
  className,
  imageClassName,
  onClick,
  onContextMenu,
}: ContentCardProps) {
  const config = typeConfig[type] || typeConfig.custom;
  const Icon = customIcon || config.icon;
  const emoji = customEmoji || config.emoji;
  const typeLabel = customLabel || config.label;

  // Determinar href basado en tipo si no se proporciona
  const linkHref = href || `${config.baseHref}/${id}`;

  // Formatear números grandes
  const formatCount = (count: string | number | undefined) => {
    if (!count) return null;
    if (typeof count === 'string') return count;
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  const content = (
    <>
      {/* Thumbnail Container */}
      <div
        className={cn(
          'relative overflow-hidden bg-zinc-800',
          aspectRatioClasses[aspectRatio]
        )}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-transparent to-transparent opacity-40 transition-opacity group-hover:opacity-60" />

        {/* Image */}
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={title}
            fill
            className={cn('object-cover', imageClassName)}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-10 transition-opacity group-hover:opacity-20">
            {emoji}
          </div>
        )}

        {/* Progress Bar */}
        {progress !== undefined && progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 z-30 h-1 bg-zinc-700">
            <div
              className="h-full bg-purple-500 transition-all"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute left-2 top-2 z-20 flex flex-wrap gap-1">
          {/* Type Badge */}
          {showTypeIcon && (
            <div className="flex items-center gap-1 rounded-md border border-zinc-700 bg-black/80 px-2 py-1 text-[10px] text-white backdrop-blur-sm">
              <Icon className="h-3 w-3" />
              <span className="hidden sm:inline">{typeLabel}</span>
            </div>
          )}

          {/* New Badge */}
          {isNew && (
            <div className="rounded-md bg-green-600 px-2 py-1 text-[10px] font-bold text-white">
              NUEVO
            </div>
          )}

          {/* Premium Badge */}
          {isPremium && (
            <div className="rounded-md bg-yellow-600 px-2 py-1 text-[10px] font-bold text-white">
              ⭐ PREMIUM
            </div>
          )}
        </div>

        {/* Top Right Badges */}
        <div className="absolute right-2 top-2 z-20 flex flex-col gap-1">
          {/* Live Badge */}
          {(isLive || type === 'live') && (
            <div className="flex items-center gap-1 rounded-full bg-red-600 px-2 py-1 text-[10px] font-bold text-white shadow-lg">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
              EN VIVO
            </div>
          )}

          {/* Custom Badge */}
          {badge && !isLive && type !== 'live' && (
            <div className="rounded-md bg-purple-600 px-2 py-1 text-[10px] font-bold text-white shadow-md">
              {badge}
            </div>
          )}
        </div>

        {/* Hover Info Overlay */}
        {showHoverInfo && (
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black via-black/90 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <h3 className="line-clamp-2 text-sm font-bold text-white">{title}</h3>
            
            {description && (
              <p className="mt-1 line-clamp-2 text-xs text-gray-400">{description}</p>
            )}

            {/* Meta Info */}
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] text-gray-500">
              {year && <span>📅 {year}</span>}
              {rating && (
                <span className="flex items-center gap-0.5">
                  ⭐ {rating.toFixed(1)}
                </span>
              )}
              {views && (
                <span className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  {formatCount(views)}
                </span>
              )}
              {duration && <span>⏱️ {duration}</span>}
              {episodeCount && <span>📺 {episodeCount} eps</span>}
              {subscriberCount && (
                <span>👥 {formatCount(subscriberCount)}</span>
              )}
              {category && (
                <span className="rounded bg-purple-600/30 px-1.5 py-0.5 text-purple-300">
                  {category}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Title (Always Visible) */}
      <div className="p-2">
        <h3 className="line-clamp-2 text-sm font-semibold text-white group-hover:text-purple-400 transition-colors">
          {title}
        </h3>
        {!showHoverInfo && category && (
          <p className="mt-1 text-xs text-gray-500">{category}</p>
        )}
      </div>
    </>
  );

  return (
    <div
      className={cn('group block', className)}
      onClick={handleClick}
      onContextMenu={onContextMenu}
    >
      <div className="relative overflow-hidden rounded-lg bg-zinc-900/50 transition-all duration-300 hover:scale-105 hover:ring-2 hover:ring-purple-500/50">
        {onClick ? (
          <div className="cursor-pointer">{content}</div>
        ) : (
          <Link href={linkHref}>{content}</Link>
        )}
      </div>
    </div>
  );
}

export default ContentCard;
