/**
 * CategoryGrid Component
 * Grid de tarjetas de categorías
 */

import { CategoryCard } from './CategoryCard';
import type { Category, CategorySummary } from '@/types/category.types';

interface CategoryGridProps {
  categories: (Category | CategorySummary)[];
  variant?: 'default' | 'compact' | 'featured';
  columns?: 2 | 3 | 4 | 5 | 6;
  showVideoCount?: boolean;
  className?: string;
}

const gridColumns = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
  6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6',
};

export function CategoryGrid({
  categories,
  variant = 'default',
  columns = 4,
  showVideoCount = true,
  className = '',
}: CategoryGridProps) {
  if (!categories || categories.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-zinc-400">No hay categorías disponibles</p>
      </div>
    );
  }

  return (
    <div className={`grid ${gridColumns[columns]} gap-4 md:gap-6 ${className}`}>
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          variant={variant}
          showVideoCount={showVideoCount}
        />
      ))}
    </div>
  );
}

export default CategoryGrid;
