/**
 * SearchFilters - Filtros de búsqueda
 */

'use client';

import { cn } from '@/lib/utils';

export interface FilterItem {
  id: string;
  name: string;
  icon?: string;
  count?: number;
}

export interface SearchFiltersProps {
  filters: FilterItem[];
  activeFilter: string;
  onFilterChange: (filterId: string) => void;
  className?: string;
}

export function SearchFilters({
  filters,
  activeFilter,
  onFilterChange,
  className,
}: SearchFiltersProps) {
  if (!filters || filters.length === 0) return null;

  return (
    <div className={cn('', className)}>
      <div className="scrollbar-hide flex gap-2 overflow-x-auto pb-2 sm:gap-3">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={cn(
              'flex flex-shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-all duration-200 sm:gap-2 sm:px-4 sm:py-2 sm:text-base',
              activeFilter === filter.id
                ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                : 'border-zinc-700 bg-zinc-800/50 text-gray-400 hover:border-zinc-600 hover:bg-zinc-700 hover:text-white'
            )}
          >
            {filter.icon && <span>{filter.icon}</span>}
            <span>{filter.name}</span>
            {filter.count !== undefined && (
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-xs',
                  activeFilter === filter.id
                    ? 'bg-purple-500/30 text-purple-200'
                    : 'bg-zinc-700 text-gray-400'
                )}
              >
                {filter.count}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchFilters;
