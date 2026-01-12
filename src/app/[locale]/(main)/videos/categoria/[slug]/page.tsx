'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { use } from 'react';
import { ChevronLeft, Play, Clock, Eye, Star, Grid3x3, List, Film, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useCategoryBySlug } from '@/hooks/useCategory';

export default function CategoriaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const { data: category, isLoading, error } = useCategoryBySlug(slug);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] text-white">
        <div className="text-center">
          <Loader2 className="text-primary-500 mx-auto mb-4 h-12 w-12 animate-spin" />
          <p className="text-gray-400">Cargando categoria...</p>
        </div>
      </div>
    );
  }

  if (error || !category) {
    notFound();
  }

  // Placeholder para videos (cuando no hay datos de videos aun)
  const mockVideos = [
    {
      id: 1,
      title: 'Video de muestra 1',
      duration: '2:15:34',
      views: '1.2M',
      rating: 4.8,
      year: 2024,
    },
    {
      id: 2,
      title: 'Video de muestra 2',
      duration: '1:48:45',
      views: '856K',
      rating: 4.9,
      year: 2024,
    },
    {
      id: 3,
      title: 'Video de muestra 3',
      duration: '2:05:20',
      views: '632K',
      rating: 4.7,
      year: 2024,
    },
    {
      id: 4,
      title: 'Video de muestra 4',
      duration: '1:56:12',
      views: '524K',
      rating: 4.6,
      year: 2023,
    },
  ];

  const videos = mockVideos; // Reemplazar con datos reales cuando esten disponibles

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <main className="container mx-auto max-w-7xl px-4 pt-20 pb-12">
        {/* Breadcrumb y Header */}
        <div className="mb-8">
          <Link
            href="/videos/categoria"
            className="group mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Volver a categorias
          </Link>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div className="flex-1">
              <div className="mb-4 flex items-center gap-4">
                {category.iconUrl ? (
                  <div className="from-primary-600 rounded-xl bg-gradient-to-r to-purple-600 p-3">
                    <img src={category.iconUrl} alt="" className="h-10 w-10 object-contain" />
                  </div>
                ) : (
                  <div className="from-primary-600 rounded-xl bg-gradient-to-r to-purple-600 p-4">
                    <Film className="h-8 w-8 text-white" />
                  </div>
                )}
                <div>
                  <h1 className="mb-2 text-4xl font-bold md:text-5xl">{category.name}</h1>
                  {category.description && (
                    <p className="text-lg text-zinc-400">{category.description}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-zinc-500">
                <span>{category.videoCount || 0} videos disponibles</span>
                {category.isActive && (
                  <span className="rounded bg-green-500/10 px-2 py-1 text-xs text-green-400">
                    Activa
                  </span>
                )}
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 rounded-lg bg-zinc-900 p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`rounded p-2 ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'text-zinc-400 hover:text-white'}`}
              >
                <Grid3x3 className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`rounded p-2 ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'text-zinc-400 hover:text-white'}`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Subcategorias */}
        {category.children && category.children.length > 0 && (
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-semibold">Subcategorias</h2>
            <div className="flex flex-wrap gap-3">
              {category.children.map((child) => (
                <Link
                  key={child.id}
                  href={`/videos/categoria/${child.slug}`}
                  className="rounded-lg bg-zinc-800 px-4 py-2 text-sm transition-colors hover:bg-zinc-700"
                >
                  {child.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Videos Grid/List */}
        {videos.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-5">
              {videos.map((video) => (
                <Link key={video.id} href={`/video/${video.id}`} className="group relative">
                  <div className="hover:border-primary-500/50 relative aspect-[2/3] overflow-hidden rounded-xl border border-zinc-800 bg-gradient-to-br from-zinc-800 to-zinc-900 transition-all duration-300">
                    {/* Rating Badge */}
                    <div className="absolute top-2 right-2 z-20 flex items-center gap-1 rounded-lg bg-black/80 px-2 py-1 text-xs text-white backdrop-blur-sm">
                      <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                      <span>{video.rating}</span>
                    </div>

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="bg-primary-600 scale-90 transform rounded-full p-4 transition-transform group-hover:scale-100">
                        <Play className="h-6 w-6 fill-current text-white" />
                      </div>
                    </div>

                    {/* Duration */}
                    <div className="absolute right-2 bottom-2 z-20 flex items-center gap-1 rounded bg-black/80 px-2 py-1 text-xs text-white backdrop-blur-sm">
                      <Clock className="h-3 w-3" />
                      <span>{video.duration}</span>
                    </div>

                    {/* Placeholder Icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-10">
                      <Film className="h-16 w-16" />
                    </div>
                  </div>

                  <div className="mt-3">
                    <h3 className="group-hover:text-primary-400 mb-1 line-clamp-2 text-sm font-bold transition-colors">
                      {video.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {video.views}
                      </span>
                      <span>-</span>
                      <span>{video.year}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {videos.map((video) => (
                <Link
                  key={video.id}
                  href={`/video/${video.id}`}
                  className="group hover:border-primary-500/50 flex gap-4 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-all duration-300"
                >
                  <div className="relative aspect-video w-48 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-zinc-800 to-zinc-900 md:w-64">
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="bg-primary-600 rounded-full p-3">
                        <Play className="h-5 w-5 fill-current text-white" />
                      </div>
                    </div>
                    <div className="absolute right-2 bottom-2 flex items-center gap-1 rounded bg-black/80 px-2 py-1 text-xs text-white backdrop-blur-sm">
                      <Clock className="h-3 w-3" />
                      {video.duration}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-10">
                      <Film className="h-12 w-12" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div>
                      <h3 className="group-hover:text-primary-400 mb-2 text-lg font-bold transition-colors md:text-xl">
                        {video.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-400">
                        <span className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                          {video.rating}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          {video.views} vistas
                        </span>
                        <span>{video.year}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )
        ) : (
          <div className="py-16 text-center">
            <Film className="mx-auto mb-4 h-16 w-16 text-zinc-600" />
            <p className="mb-2 text-xl text-zinc-400">No hay videos en esta categoria</p>
            <p className="text-sm text-zinc-500">Pronto agregaremos contenido nuevo</p>
          </div>
        )}
      </main>
    </div>
  );
}
