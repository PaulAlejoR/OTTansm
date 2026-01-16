/**
 * SearchResultsGrid - Grid de resultados de búsqueda
 */

'use client';

import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import { SearchResultCard, SearchResultCardProps } from './SearchResultCard';
import { cn } from '@/lib/utils';

export interface SearchResultsGridProps {
  results: SearchResultCardProps[];
  isLoading?: boolean;
  query?: string;
  emptyMessage?: string;
  emptyDescription?: string;
  className?: string;
}

export function SearchResultsGrid({
  results,
  isLoading = false,
  query,
  emptyMessage = 'No se encontraron resultados',
  emptyDescription = 'Intenta con otros términos de búsqueda o explora nuestras categorías',
  className,
}: SearchResultsGridProps) {
  // Loading State
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12 sm:py-20">
        <div className="space-y-3 text-center sm:space-y-4">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-purple-500 sm:h-16 sm:w-16" />
          <p className="text-sm text-gray-400 sm:text-base">Buscando...</p>
        </div>
      </div>
    );
  }

  // Empty State
  if (results.length === 0) {
    return (
      <div className="py-12 text-center sm:py-20">
        <div className="mb-4 text-5xl sm:mb-6 sm:text-6xl">🔍</div>
        <h3 className="mb-3 text-xl font-bold sm:mb-4 sm:text-2xl">{emptyMessage}</h3>
        <p className="mx-auto mb-6 max-w-md px-4 text-sm text-gray-400 sm:mb-8 sm:text-base">
          {emptyDescription}
        </p>
        <Link
          href="/explorar"
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/50 transition-all duration-300 hover:scale-105 hover:from-purple-500 hover:to-blue-500 sm:rounded-xl sm:px-8 sm:py-4 sm:text-base"
        >
          <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          Explorar Contenido
        </Link>
      </div>
    );
  }

  return (
    <div className={cn('w-full', className)}>
      {/* Results Header */}
      {query && (
        <div className="mb-6 sm:mb-8">
          <h2 className="mb-2 text-2xl font-bold sm:text-3xl">
            Resultados para{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              &quot;{query}&quot;
            </span>
          </h2>
          <p className="text-sm text-gray-400 sm:text-base">
            Se encontraron <span className="font-semibold text-white">{results.length}</span>{' '}
            resultados
          </p>
        </div>
      )}

      {/* Results Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:gap-6 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {results.map((result) => (
          <SearchResultCard key={result.id} {...result} />
        ))}
      </div>
    </div>
  );
}

export default SearchResultsGrid;
