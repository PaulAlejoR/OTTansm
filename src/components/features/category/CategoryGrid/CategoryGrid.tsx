/**
 * CategoryGrid Component
 * Grid de categorías con diferentes layouts
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { CategoryCard, type CategoryCardProps } from '../CategoryCard';
import type { CategorySummary, PopularCategory } from '@/types/category.types';

// ============================================================================
// TIPOS
// ============================================================================

export interface CategoryGridProps {
  categories: (CategorySummary | PopularCategory)[];
  variant?: CategoryCardProps['variant'];
  columns?: 2 | 3 | 4 | 5 | 6;
  gap?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
  showIcon?: boolean;
  className?: string;
  cardClassName?: string;
  emptyMessage?: string;
  onCategoryClick?: (category: CategorySummary | PopularCategory) => void;
}

// ============================================================================
// CONSTANTES
// ============================================================================

const columnClasses = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
  6: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6',
};

const gapClasses = {
  sm: 'gap-3',
  md: 'gap-4',
  lg: 'gap-6',
};

// ============================================================================
// COMPONENTE
// ============================================================================

export function CategoryGrid({
  categories,
  variant = 'default',
  columns = 4,
  gap = 'md',
  showCount = true,
  showIcon = true,
  className,
  cardClassName,
  emptyMessage = 'No hay categorías disponibles',
  onCategoryClick,
}: CategoryGridProps) {
  // Estado vacío
  if (!categories || categories.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-400">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={cn('grid', columnClasses[columns], gapClasses[gap], className)}>
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          variant={variant}
          showCount={showCount}
          showIcon={showIcon}
          className={cardClassName}
          onClick={() => onCategoryClick?.(category)}
        />
      ))}
    </div>
  );
}

// ============================================================================
// SKELETON
// ============================================================================

export interface CategoryGridSkeletonProps {
  count?: number;
  columns?: 2 | 3 | 4 | 5 | 6;
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function CategoryGridSkeleton({
  count = 8,
  columns = 4,
  gap = 'md',
  className,
}: CategoryGridSkeletonProps) {
  return (
    <div className={cn('grid', columnClasses[columns], gapClasses[gap], className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-xl bg-gray-800">
          <div className="aspect-video bg-gray-700" />
          <div className="space-y-2 p-4">
            <div className="h-5 w-3/4 rounded bg-gray-700" />
            <div className="h-4 w-1/2 rounded bg-gray-700" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default CategoryGrid;
