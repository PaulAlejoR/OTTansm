/**
 * LiveChannelCard - Tarjeta de canal en vivo
 */

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Play, Radio } from 'lucide-react';

export interface LiveChannelCardProps {
  id: string | number;
  name: string;
  category?: string;
  viewers?: string | number;
  thumbnailUrl?: string;
  slug?: string;
  href?: string;
  isLive?: boolean;
}

export function LiveChannelCard({
  id,
  name,
  category,
  viewers,
  thumbnailUrl,
  slug,
  href,
  isLive = true,
}: LiveChannelCardProps) {
  const linkHref = href || `/en-vivo/${slug || id}`;

  const formatViewers = (count: string | number | undefined) => {
    if (!count) return null;
    if (typeof count === 'string') return count;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  return (
    <Link
      href={linkHref}
      className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition-all duration-300 hover:scale-[1.02] hover:border-red-500/50 sm:rounded-2xl"
    >
      <div className="relative aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900">
        {/* Thumbnail */}
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <Radio className="h-20 w-20" />
          </div>
        )}

        {/* Live Badge */}
        {isLive && (
          <div className="absolute left-3 top-3 z-20 flex animate-pulse items-center gap-1 rounded-lg bg-red-600 px-2 py-1 text-xs font-bold text-white sm:px-2.5">
            <span className="h-2 w-2 rounded-full bg-white"></span>
            EN VIVO
          </div>
        )}

        {/* Viewers */}
        {viewers && (
          <div className="absolute right-3 top-3 z-20 flex items-center gap-1 rounded-lg bg-black/80 px-2 py-1 text-xs text-white backdrop-blur-sm sm:px-2.5">
            👁️ {formatViewers(viewers)}
          </div>
        )}

        {/* Play Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <div className="rounded-full bg-red-600 p-4 transition-transform group-hover:scale-110 sm:p-5">
            <Play className="h-6 w-6 fill-current text-white sm:h-8 sm:w-8" />
          </div>
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <h3 className="text-base font-bold transition-colors group-hover:text-red-400 sm:text-lg">
          {name}
        </h3>
        {category && <p className="mt-1 text-xs text-zinc-400 sm:text-sm">{category}</p>}
      </div>
    </Link>
  );
}

export default LiveChannelCard;
