'use client';

import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { use, useState } from 'react';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { useCategoryBySlug } from '@/hooks/useCategory';
import { useVideos } from '@/hooks/useVideo';
import { VideoStatus, VideoVisibility, VideoSortBy, SortOrder } from '@/types/video.types';

type SortOption = 'recent' | 'views' | 'likes';

export default function CategoriaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [sortBy, setSortBy] = useState<SortOption>('recent');

  const { data: category, isLoading: categoryLoading, error: categoryError } = useCategoryBySlug(slug);

  // Map sort option to API params
  const getSortParams = () => {
    switch (sortBy) {
      case 'views':
        return { sortBy: VideoSortBy.VIEWS, sortOrder: SortOrder.DESC };
      case 'likes':
        return { sortBy: VideoSortBy.LIKES, sortOrder: SortOrder.DESC };
      default:
        return { sortBy: VideoSortBy.PUBLISHED_AT, sortOrder: SortOrder.DESC };
    }
  };

  const sortParams = getSortParams();

  const { data: videosData, isLoading: videosLoading, error: videosError } = useVideos({
    categoryId: category?.id,
    status: VideoStatus.PUBLISHED,
    visibility: VideoVisibility.PUBLIC,
    sortBy: sortParams.sortBy,
    sortOrder: sortParams.sortOrder,
    limit: 24,
  });

  const isLoading = categoryLoading || videosLoading;
  const error = categoryError || videosError;

  // Format views
  const formatViews = (views: number): string => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
  };

  // Format duration
  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${minutes}:${String(secs).padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-black text-white px-4 py-8 pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        </div>
      </main>
    );
  }

  if (error || !category) {
    notFound();
  }

  const videos = videosData?.data || [];

  return (
    <main className="min-h-screen bg-black text-white px-4 py-8 pt-24">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/videos/categoria"
            className="mb-4 inline-flex items-center gap-2 text-blue-500 hover:text-blue-400"
          >
            <ChevronLeft className="h-4 w-4" />
            Volver a categorías
          </Link>
          <h1 className="mb-2 text-4xl font-bold text-white">{category.name}</h1>
          <p className="text-lg text-gray-400">
            {category.description || `Explora videos de ${category.name}`}
          </p>
        </div>

        {/* Filtros */}
        <div className="mb-6 flex flex-wrap gap-3">
          <button
            onClick={() => setSortBy('recent')}
            className={`rounded-full px-6 py-2 text-sm font-medium transition ${
              sortBy === 'recent'
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
            }`}
          >
            Más recientes
          </button>
          <button
            onClick={() => setSortBy('views')}
            className={`rounded-full px-6 py-2 text-sm font-medium transition ${
              sortBy === 'views'
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
            }`}
          >
            Más vistos
          </button>
          <button
            onClick={() => setSortBy('likes')}
            className={`rounded-full px-6 py-2 text-sm font-medium transition ${
              sortBy === 'likes'
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
            }`}
          >
            Mejor valorados
          </button>
        </div>

        {/* Grid de videos */}
        {videos.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {videos.map((video) => (
              <Link
                key={video.id}
                href={`/videos/${video.slug || video.id}`}
                className="group overflow-hidden rounded-lg bg-zinc-900 transition-transform hover:scale-105"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
                  {video.thumbnailUrl ? (
                    <Image
                      src={video.thumbnailUrl}
                      alt={video.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <span className="text-6xl">🎬</span>
                    </div>
                  )}
                  {video.duration && (
                    <div className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs font-medium text-white">
                      {formatDuration(video.duration)}
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="mb-2 font-semibold text-white group-hover:text-blue-400 line-clamp-2">
                    {video.title}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {formatViews(video.viewsCount || 0)} visualizaciones
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-zinc-400">No hay videos en esta categoría</p>
          </div>
        )}
      </div>
    </main>
  );
}
