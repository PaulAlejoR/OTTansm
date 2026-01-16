/**
 * RecentSearches - Búsquedas recientes
 */

'use client';

import { Clock, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface RecentSearchesProps {
  items: string[];
  onSearch: (query: string) => void;
  onRemove?: (query: string) => void;
  onClearAll?: () => void;
  title?: string;
  className?: string;
}

export function RecentSearches({
  items,
  onSearch,
  onRemove,
  onClearAll,
  title = 'Búsquedas recientes',
  className,
}: RecentSearchesProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className={cn('', className)}>
      <div className="mb-3 flex items-center justify-between sm:mb-4">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-400 sm:text-base">
          <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
          {title}
        </h3>
        {onClearAll && (
          <button
            onClick={onClearAll}
            className="text-xs text-gray-500 transition-colors hover:text-gray-300 sm:text-sm"
          >
            Borrar todo
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2 sm:gap-3">
        {items.map((query, index) => (
          <div
            key={index}
            className="group flex items-center gap-1 rounded-full border border-zinc-700 bg-zinc-800/50 px-3 py-1.5 text-sm text-gray-300 transition-all duration-200 hover:bg-zinc-700 sm:px-4 sm:py-2 sm:text-base"
          >
            <button
              onClick={() => onSearch(query)}
              className="transition-colors hover:text-white"
            >
              {query}
            </button>
            {onRemove && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(query);
                }}
                className="ml-1 text-gray-500 opacity-0 transition-all hover:text-red-400 group-hover:opacity-100"
                aria-label={`Eliminar "${query}"`}
              >
                <X className="h-3 w-3 sm:h-4 sm:w-4" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentSearches;
