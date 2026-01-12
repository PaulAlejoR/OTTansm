/**
 * CategoryCard Component
 * Tarjeta individual de categoría
 */

import Link from 'next/link';
import { Film, Play, ChevronRight } from 'lucide-react';
import type { Category, CategorySummary } from '@/types/category.types';

interface CategoryCardProps {
  category: Category | CategorySummary;
  variant?: 'default' | 'compact' | 'featured';
  showVideoCount?: boolean;
  className?: string;
}

export function CategoryCard({
  category,
  variant = 'default',
  showVideoCount = true,
  className = '',
}: CategoryCardProps) {
  const baseClasses = 'group relative overflow-hidden rounded-xl transition-all duration-300';

  if (variant === 'compact') {
    return (
      <Link
        href={`/videos/categoria/${category.slug}`}
        className={`${baseClasses} hover:border-primary-500/50 flex items-center gap-3 border border-zinc-800 bg-zinc-900/50 p-4 ${className}`}
      >
        <div className="from-primary-600 rounded-lg bg-gradient-to-r to-purple-600 p-2">
          <Film className="h-5 w-5 text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="group-hover:text-primary-400 truncate text-sm font-semibold text-white transition-colors">
            {category.name}
          </h3>
          {showVideoCount && (
            <p className="text-xs text-zinc-500">{category.videoCount ?? 0} videos</p>
          )}
        </div>
        <ChevronRight className="group-hover:text-primary-400 h-4 w-4 text-zinc-500 transition-all group-hover:translate-x-1" />
      </Link>
    );
  }

  if (variant === 'featured') {
    return (
      <Link
        href={`/videos/categoria/${category.slug}`}
        className={`${baseClasses} hover:border-primary-500/50 hover:shadow-primary-500/10 border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 hover:scale-[1.02] hover:shadow-2xl ${className}`}
      >
        {/* Background Gradient Effect */}
        <div className="from-primary-600/5 absolute inset-0 bg-gradient-to-br to-purple-600/5 opacity-0 transition-opacity group-hover:opacity-100" />

        <div className="relative p-6 md:p-8">
          {/* Icon */}
          <div className="from-primary-600 mb-4 inline-block rounded-xl bg-gradient-to-r to-purple-600 p-4">
            <Film className="h-8 w-8 text-white" />
          </div>

          {/* Content */}
          <h3 className="group-hover:text-primary-400 mb-2 text-xl font-bold text-white transition-colors md:text-2xl">
            {category.name}
          </h3>

          {category.description && (
            <p className="mb-4 line-clamp-2 text-sm text-zinc-400">{category.description}</p>
          )}

          <div className="flex items-center justify-between">
            {showVideoCount && (
              <span className="text-primary-400 text-sm font-medium">
                {category.videoCount ?? 0} videos
              </span>
            )}
            <div className="bg-primary-600/20 group-hover:bg-primary-600 rounded-lg p-2 transition-colors">
              <Play className="text-primary-400 h-4 w-4 group-hover:text-white" />
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Default variant
  return (
    <Link
      href={`/videos/categoria/${category.slug}`}
      className={`${baseClasses} hover:border-primary-500/50 border border-zinc-800 bg-zinc-900/50 ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900">
        {category.thumbnailUrl ? (
          <img
            src={category.thumbnailUrl}
            alt={category.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Film className="h-16 w-16 text-zinc-700" />
          </div>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
          <div className="bg-primary-600 rounded-full p-4">
            <Play className="h-6 w-6 fill-current text-white" />
          </div>
        </div>
      </div>

      <div className="p-4">
        <h3 className="group-hover:text-primary-400 mb-1 font-bold text-white transition-colors">
          {category.name}
        </h3>
        {showVideoCount && (
          <p className="text-sm text-zinc-500">{category.videoCount ?? 0} videos</p>
        )}
      </div>
    </Link>
  );
}

export default CategoryCard;
