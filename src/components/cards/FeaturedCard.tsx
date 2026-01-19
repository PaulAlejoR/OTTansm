/**
 * FeaturedCard - Tarjeta de contenido destacado (películas/series)
 */

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Play, Star, Flame, Film, Tv } from 'lucide-react';

export interface FeaturedCardProps {
  id: string | number;
  title: string;
  category: string;
  type: 'movie' | 'series' | 'video';
  rating?: number;
  year?: number;
  duration?: string;
  seasons?: number;
  episodes?: number;
  trending?: boolean;
  thumbnailUrl?: string;
  slug?: string;
  href?: string;
}

export function FeaturedCard({
  id,
  title,
  category,
  type,
  rating,
  year,
  duration,
  seasons,
  episodes,
  trending,
  thumbnailUrl,
  slug,
  href,
}: FeaturedCardProps) {
  // Generar href seguro, evitando null/undefined
  const identifier = slug || id;
  const linkHref = href || (identifier ? `/videos/${identifier}` : '#');

  return (
    <Link href={linkHref} className="group relative">
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-zinc-800 bg-gradient-to-br from-zinc-800 to-zinc-900 transition-all duration-300 hover:border-purple-500/50 sm:rounded-xl">
        {/* Thumbnail */}
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            {type === 'movie' ? (
              <Film className="h-16 w-16 sm:h-20 sm:w-20" />
            ) : (
              <Tv className="h-16 w-16 sm:h-20 sm:w-20" />
            )}
          </div>
        )}

        {/* Trending Badge */}
        {trending && (
          <div className="absolute left-2 top-2 z-20 flex items-center gap-1 rounded-lg bg-red-600 px-2 py-1 text-xs font-bold text-white">
            <Flame className="h-3 w-3" />
            <span className="hidden sm:inline">TOP</span>
          </div>
        )}

        {/* Rating */}
        {rating && (
          <div className="absolute right-2 top-2 z-20 flex items-center gap-1 rounded-lg bg-black/80 px-2 py-1 text-xs text-white backdrop-blur-sm">
            <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
            <span>{rating}</span>
          </div>
        )}

        {/* Play Button Overlay */}
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="transform rounded-full bg-purple-600 p-3 transition-transform group-hover:scale-100 sm:p-4">
            <Play className="h-5 w-5 fill-current text-white sm:h-6 sm:w-6" />
          </div>
        </div>
      </div>

      <div className="mt-2 sm:mt-3">
        <h3 className="line-clamp-2 text-sm font-bold transition-colors group-hover:text-purple-400 sm:text-base">
          {title}
        </h3>
        <p className="mt-1 text-xs text-zinc-400 sm:text-sm">{category}</p>
        <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
          {year && <span>{year}</span>}
          {duration && <span>• {duration}</span>}
          {seasons && <span>• {seasons} temp.</span>}
          {episodes && <span>• {episodes} ep.</span>}
        </div>
      </div>
    </Link>
  );
}

export default FeaturedCard;
