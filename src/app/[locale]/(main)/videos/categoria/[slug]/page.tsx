'use client';

import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { use, useState } from 'react';
import { ChevronLeft, Play, Clock, Eye, Star, Grid3x3, LayoutList, Film, Loader2, ChevronRight } from 'lucide-react';
import { useCategoryBySlug } from '@/hooks/useCategory';
import { useVideos } from '@/hooks/useVideo';

// Helper para obtener el año de forma segura
function getYearSafe(dateValue: string | Date | null | undefined): string | null {
  if (!dateValue) return null;
  const date = new Date(dateValue);
  const year = date.getFullYear();
  return isNaN(year) ? null : String(year);
}

export default function CategoriaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const { data: category, isLoading: categoryLoading, error: categoryError } = useCategoryBySlug(slug);

  // Obtener videos de esta categoría
  const { data: videosResponse, isLoading: videosLoading, error: videosError } = useVideos({
    categoryId: category?.id,
    limit: 100,
    sortBy: 'publishedAt',
    sortOrder: 'desc',
    status: 'published' as any,
    visibility: 'public' as any,
  });

  const isLoading = categoryLoading || videosLoading;
  const error = categoryError || videosError;

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="text-center">
          <Loader2 className="text-primary-500 mx-auto mb-4 h-12 w-12 animate-spin" />
          <p className="text-gray-400">Cargando categoría...</p>
        </div>
      </div>
    );
  }

  if (error || !category) {
    notFound();
  }

  // Obtener videos reales del backend
  const videos = videosResponse?.data || [];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Banner */}
      <div className="relative h-[40vh] min-h-[300px] w-full md:h-[50vh]">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-blue-900/30 to-black" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end px-4 pb-8 md:px-12 lg:px-16">
          {/* Breadcrumb */}
          <Link
            href="/videos/categoria"
            className="group mb-4 inline-flex w-fit items-center gap-2 text-sm text-gray-300 transition-colors hover:text-white"
          >
            <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Todas las categorías
          </Link>

          {/* Category Info */}
          <div className="flex items-end gap-6">
            {/* Icon */}
            <div className="hidden h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 shadow-2xl md:flex lg:h-32 lg:w-32">
              <Film className="h-12 w-12 text-white lg:h-16 lg:w-16" />
            </div>

            <div className="flex-1">
              <h1 className="mb-2 text-3xl font-bold md:text-5xl lg:text-6xl">{category.name}</h1>
              {category.description && (
                <p className="mb-3 max-w-2xl text-base text-gray-300 md:text-lg">{category.description}</p>
              )}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                <span className="font-medium">{category.videoCount || videos.length} videos</span>
                {category.isActive && (
                  <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400">
                    Activa
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-4 py-8 md:px-12 lg:px-16">
        {/* Subcategories */}
        {category.children && category.children.length > 0 && (
          <div className="mb-8">
            <h2 className="mb-4 text-lg font-semibold md:text-xl">Subcategorías</h2>
            <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-2">
              {category.children.map((child) => (
                <Link
                  key={child.id}
                  href={`/videos/categoria/${child.slug}`}
                  className="flex-shrink-0 rounded-full bg-gray-800 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-gray-700"
                >
                  {child.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Filters Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">Mostrando {videos.length} resultados</span>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 rounded-lg bg-gray-900 p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Grid3x3 className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                viewMode === 'list'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <LayoutList className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Videos Grid */}
        {videos.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8">
              {videos.map((video) => (
                <Link
                  key={video.id}
                  href={`/videos/${video.slug}`}
                  className="group relative"
                >
                  <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-gray-800 transition-transform duration-300 group-hover:scale-105 group-hover:z-10">
                    {video.thumbnailUrl || video.posterUrl ? (
                      <Image
                        src={video.thumbnailUrl || video.posterUrl || '/image/thelastofuspart2.avif'}
                        alt={video.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900">
                        <Film className="h-10 w-10 text-gray-600" />
                      </div>
                    )}

                    {/* Views */}
                    {video.views > 0 && (
                      <div className="absolute right-1.5 top-1.5 flex items-center gap-1 rounded bg-black/70 px-1.5 py-0.5 text-xs backdrop-blur-sm">
                        <Eye className="h-3 w-3" />
                        <span>{video.views > 1000 ? `${(video.views / 1000).toFixed(1)}K` : video.views}</span>
                      </div>
                    )}

                    {/* Duration */}
                    {video.duration > 0 && (
                      <div className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-0.5 text-xs backdrop-blur-sm">
                        {Math.floor(video.duration / 3600)}:{String(Math.floor((video.duration % 3600) / 60)).padStart(2, '0')}:{String(video.duration % 60).padStart(2, '0')}
                      </div>
                    )}

                    {/* Hover Play */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="rounded-full bg-white/90 p-3">
                        <Play className="h-6 w-6 fill-black text-black" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-2">
                    <h3 className="line-clamp-2 text-sm font-medium group-hover:text-purple-400">
                      {video.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                      <span>{video.views} vistas</span>
                      {getYearSafe(video.publishedAt) && (
                        <>
                          <span>•</span>
                          <span>{getYearSafe(video.publishedAt)}</span>
                        </>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            /* List View */
            <div className="space-y-3">
              {videos.map((video) => (
                <Link
                  key={video.id}
                  href={`/videos/${video.slug}`}
                  className="group flex gap-4 rounded-xl bg-gray-900/50 p-3 transition-colors hover:bg-gray-800/70 md:p-4"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video w-32 flex-shrink-0 overflow-hidden rounded-lg bg-gray-800 sm:w-40 md:w-56 lg:w-64">
                    {video.thumbnailUrl || video.posterUrl ? (
                      <Image
                        src={video.thumbnailUrl || video.posterUrl || '/image/thelastofuspart2.avif'}
                        alt={video.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900">
                        <Film className="h-8 w-8 text-gray-600" />
                      </div>
                    )}

                    {/* Duration */}
                    {video.duration > 0 && (
                      <div className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-0.5 text-xs backdrop-blur-sm">
                        {Math.floor(video.duration / 3600)}:{String(Math.floor((video.duration % 3600) / 60)).padStart(2, '0')}:{String(video.duration % 60).padStart(2, '0')}
                      </div>
                    )}

                    {/* Hover Play */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="rounded-full bg-white/90 p-2">
                        <Play className="h-5 w-5 fill-black text-black" />
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex flex-1 flex-col justify-center">
                    <h3 className="mb-1 line-clamp-2 text-base font-semibold group-hover:text-purple-400 md:text-lg">
                      {video.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 md:text-sm">
                      {video.views > 0 && (
                        <span className="flex items-center gap-1">
                          <Eye className="h-3.5 w-3.5" />
                          {video.views > 1000 ? `${(video.views / 1000).toFixed(1)}K` : video.views} vistas
                        </span>
                      )}
                      {video.likes > 0 && (
                        <span className="flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" />
                          {video.likes}
                        </span>
                      )}
                      {getYearSafe(video.publishedAt) && (
                        <span>{getYearSafe(video.publishedAt)}</span>
                      )}
                    </div>
                    {video.description && (
                      <p className="mt-2 line-clamp-2 text-xs text-gray-500 md:text-sm">
                        {video.description}
                      </p>
                    )}
                  </div>

                  {/* Arrow */}
                  <div className="hidden items-center text-gray-500 group-hover:text-white md:flex">
                    <ChevronRight className="h-5 w-5" />
                  </div>
                </Link>
              ))}
            </div>
          )
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20">
            <Film className="mb-4 h-20 w-20 text-gray-700" />
            <p className="mb-2 text-xl font-medium text-gray-400">No hay videos en esta categoría</p>
            <p className="mb-6 text-sm text-gray-500">Pronto agregaremos contenido nuevo</p>
            <Link
              href="/videos/categoria"
              className="rounded-lg bg-purple-600 px-6 py-2.5 font-medium transition-colors hover:bg-purple-500"
            >
              Explorar otras categorías
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
