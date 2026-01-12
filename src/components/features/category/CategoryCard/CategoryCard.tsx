/**
 * CategoryCard Component
 * Tarjeta para mostrar una categoría individual
 */

'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { CategorySummary, PopularCategory } from '@/types/category.types';

// ============================================================================
// TIPOS
// ============================================================================

export interface CategoryCardProps {
  category: CategorySummary | PopularCategory;
  variant?: 'default' | 'compact' | 'featured';
  showCount?: boolean;
  showIcon?: boolean;
  className?: string;
  onClick?: () => void;
}

// ============================================================================
// COMPONENTE
// ============================================================================

export function CategoryCard({
  category,
  variant = 'default',
  showCount = true,
  showIcon = true,
  className,
  onClick,
}: CategoryCardProps) {
  const href = `/categories/${category.slug}`;
  const videoCount = 'videoCount' in category ? category.videoCount : null;

  // Variante compacta
  if (variant === 'compact') {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={cn(
          'flex items-center gap-3 rounded-lg p-3',
          'bg-gray-800/50 hover:bg-gray-700/70',
          'group transition-all duration-200',
          className
        )}
      >
        {showIcon && category.iconUrl && (
          <div className="relative h-8 w-8 flex-shrink-0">
            <Image src={category.iconUrl} alt="" fill className="object-contain" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="group-hover:text-primary-400 truncate text-sm font-medium text-white">
            {category.name}
          </p>
          {showCount && videoCount !== null && (
            <p className="text-xs text-gray-400">
              {videoCount} {videoCount === 1 ? 'video' : 'videos'}
            </p>
          )}
        </div>
      </Link>
    );
  }

  // Variante featured (destacada)
  if (variant === 'featured') {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={cn(
          'group relative block overflow-hidden rounded-xl',
          'aspect-video min-h-[200px]',
          className
        )}
      >
        {/* Imagen de fondo */}
        {category.thumbnailUrl ? (
          <Image
            src={category.thumbnailUrl}
            alt={category.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="from-primary-600 to-primary-900 absolute inset-0 bg-gradient-to-br" />
        )}

        {/* Overlay gradiente */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Contenido */}
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          {showIcon && category.iconUrl && (
            <div className="relative mb-3 h-12 w-12">
              <Image src={category.iconUrl} alt="" fill className="object-contain" />
            </div>
          )}
          <h3 className="group-hover:text-primary-400 text-xl font-bold text-white transition-colors">
            {category.name}
          </h3>
          {'description' in category && category.description && (
            <p className="mt-1 line-clamp-2 text-sm text-gray-300">{category.description}</p>
          )}
          {showCount && videoCount !== null && (
            <p className="text-primary-400 mt-2 text-sm">
              {videoCount} {videoCount === 1 ? 'video' : 'videos'}
            </p>
          )}
        </div>
      </Link>
    );
  }

  // Variante default
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        'group block overflow-hidden rounded-xl',
        'hover:bg-gray-750 bg-gray-800 transition-all duration-300',
        'hover:ring-primary-500/50 hover:shadow-primary-500/10 hover:ring-2 hover:shadow-lg',
        className
      )}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        {category.thumbnailUrl ? (
          <Image
            src={category.thumbnailUrl}
            alt={category.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-800">
            {category.iconUrl ? (
              <Image src={category.iconUrl} alt="" width={48} height={48} className="opacity-50" />
            ) : (
              <span className="text-4xl">📁</span>
            )}
          </div>
        )}

        {/* Badge con count */}
        {showCount && videoCount !== null && (
          <div className="absolute top-3 right-3">
            <span className="rounded-full bg-black/70 px-2 py-1 text-xs font-medium text-white">
              {videoCount}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-center gap-2">
          {showIcon && category.iconUrl && (
            <div className="relative h-6 w-6 flex-shrink-0">
              <Image src={category.iconUrl} alt="" fill className="object-contain" />
            </div>
          )}
          <h3 className="group-hover:text-primary-400 truncate font-semibold text-white transition-colors">
            {category.name}
          </h3>
        </div>

        {'description' in category && category.description && (
          <p className="mt-2 line-clamp-2 text-sm text-gray-400">{category.description}</p>
        )}
      </div>
    </Link>
  );
}

export default CategoryCard;
