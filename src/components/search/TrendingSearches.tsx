/**
 * TrendingSearches - Búsquedas populares/tendencias
 */

'use client';

import { TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TrendingItem {
  query: string;
  icon?: string;
  trending?: boolean;
}

export interface TrendingSearchesProps {
  items: TrendingItem[];
  onSearch: (query: string) => void;
  title?: string;
  className?: string;
}

export function TrendingSearches({
  items,
  onSearch,
  title = 'Tendencias',
  className,
}: TrendingSearchesProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className={cn('', className)}>
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-400 sm:mb-4 sm:text-base">
        <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
        {title}
      </h3>
      <div className="flex flex-wrap gap-2 sm:gap-3">
        {items.map((item, index) => (
          <button
            key={index}
            onClick={() => onSearch(item.query)}
            className={cn(
              'flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-all duration-200 hover:scale-105 sm:gap-2 sm:px-4 sm:py-2 sm:text-base',
              item.trending
                ? 'border-purple-500/50 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20'
                : 'border-zinc-700 bg-zinc-800/50 text-gray-300 hover:bg-zinc-700'
            )}
          >
            {item.icon && <span>{item.icon}</span>}
            <span>{item.query}</span>
            {item.trending && (
              <TrendingUp className="h-3 w-3 text-purple-400 sm:h-4 sm:w-4" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TrendingSearches;
