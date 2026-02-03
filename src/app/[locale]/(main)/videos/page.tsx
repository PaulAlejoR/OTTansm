/**
 * Videos Page
 * Lista de todos los videos con filtros y paginación
 */

'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Filter, Grid, List, SlidersHorizontal, TrendingUp, Loader2 } from 'lucide-react';
import { VideoGrid } from '@/components/features/video';
import { useVideos, useInfiniteVideos } from '@/hooks/useVideo';
import { useCategories } from '@/hooks/useCategory';
import { VideoStatus, VideoVisibility, VideoSortBy, SortOrder } from '@/types/video.types';
import { cn } from '@/lib/utils';

export default function VideosPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Estado de filtros
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<VideoSortBy>(VideoSortBy.CREATED_AT);
  const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.DESC);
  const [category, setCategory] = useState<string | undefined>(undefined);

  // Query de videos
  const { data, isLoading, error, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteVideos({
      status: VideoStatus.PUBLISHED,
      visibility: VideoVisibility.PUBLIC,
      sortBy,
      sortOrder,
      categoryId: category,
      limit: 20,
    });

  // Aplanar páginas de videos
  const videos = data?.pages.flatMap((page) => page.data) ?? [];

  // Manejar scroll infinito
  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Manejar cambio de ordenamiento
  const handleSortChange = (newSortBy: VideoSortBy) => {
    setSortBy(newSortBy);
    if (newSortBy === sortBy) {
      setSortOrder(sortOrder === SortOrder.DESC ? SortOrder.ASC : SortOrder.DESC);
    }
  };

  // Cargar categorías del backend
  const { data: categoriesData, isLoading: categoriesLoading } = useCategories({
    limit: 20,
    isActive: true
  });

  // Preparar categorías con opción "Todos" al inicio
  const categories = useMemo(() => {
    const baseCategories = [{ id: 'all', name: 'Todos' }];
    if (categoriesData?.data) {
      return [
        ...baseCategories,
        ...categoriesData.data.map(cat => ({ id: cat.id, name: cat.name }))
      ];
    }
    return baseCategories;
  }, [categoriesData]);

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="py-16 text-center">
          <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
            Error al cargar los videos
          </h2>
          <p className="text-gray-500 dark:text-gray-400">Por favor, intenta de nuevo más tarde.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Videos</h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400">
            Explora nuestra biblioteca de contenido
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex items-center rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                'rounded-md p-2 transition-colors',
                viewMode === 'grid'
                  ? 'bg-white shadow-sm dark:bg-gray-700'
                  : 'hover:bg-gray-200 dark:hover:bg-gray-700'
              )}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                'rounded-md p-2 transition-colors',
                viewMode === 'list'
                  ? 'bg-white shadow-sm dark:bg-gray-700'
                  : 'hover:bg-gray-200 dark:hover:bg-gray-700'
              )}
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              'flex items-center gap-2 rounded-lg px-4 py-2 transition-colors',
              showFilters
                ? 'bg-primary text-white'
                : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700'
            )}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden sm:inline">Filtros</span>
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="scrollbar-hide flex gap-2 overflow-x-auto pb-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id === 'all' ? undefined : cat.id)}
            className={cn(
              'rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors',
              (cat.id === 'all' && !category) || category === cat.id
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            )}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="mb-6 rounded-xl bg-gray-50 p-4 dark:bg-gray-800/50">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Sort By */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Ordenar por
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as VideoSortBy)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              >
                <option value={VideoSortBy.CREATED_AT}>Fecha de publicación</option>
                <option value={VideoSortBy.VIEWS}>Más vistos</option>
                <option value={VideoSortBy.LIKES}>Más gustados</option>
                <option value={VideoSortBy.DURATION}>Duración</option>
                <option value={VideoSortBy.TITLE}>Título</option>
              </select>
            </div>

            {/* Sort Order */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Orden
              </label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              >
                <option value={SortOrder.DESC}>Descendente</option>
                <option value={SortOrder.ASC}>Ascendente</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="mb-6 flex gap-4">
        <button
          onClick={() => handleSortChange(VideoSortBy.VIEWS)}
          className="hover:text-primary flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
        >
          <TrendingUp className="h-4 w-4" />
          Más vistos
        </button>
      </div>

      {/* Video Grid */}
      <VideoGrid
        videos={videos}
        isLoading={isLoading}
        columns={viewMode === 'list' ? 1 : 4}
        variant={viewMode === 'list' ? 'compact' : 'default'}
        emptyMessage="No se encontraron videos"
      />

      {/* Load More */}
      {hasNextPage && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={handleLoadMore}
            disabled={isFetchingNextPage}
            className="bg-primary hover:bg-primary/90 rounded-lg px-6 py-3 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isFetchingNextPage ? 'Cargando...' : 'Cargar más'}
          </button>
        </div>
      )}
    </div>
  );
}
