'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Play, Clock, Eye, ThumbsUp, Share2, Plus, ChevronLeft, Loader2 } from 'lucide-react';
import { useVideo, useVideoBySlug } from '@/hooks/useVideo';

// Función para detectar si es UUID
const isUUID = (str: string): boolean => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(str);
};

export default function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  
  // Validar que el slug no sea 'null', 'undefined' o vacío
  const isInvalidSlug = !slug || slug === 'null' || slug === 'undefined' || slug.trim() === '';
  
  // Determinar si es UUID o slug
  const isId = !isInvalidSlug && isUUID(slug);
  
  // Usar el hook apropiado según sea ID o slug (solo si el slug es válido)
  const videoByIdQuery = useVideo(isInvalidSlug ? '' : slug);
  const videoBySlugQuery = useVideoBySlug(isInvalidSlug ? '' : slug);
  
  // Seleccionar la query apropiada
  const { data: video, isLoading, error } = isId ? videoByIdQuery : videoBySlugQuery;

  // Si el slug es inválido, mostrar error directamente
  if (isInvalidSlug) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
        <div className="text-center space-y-6">
          <div className="text-8xl font-bold text-gray-700">404</div>
          <h1 className="text-3xl font-bold">Video no encontrado</h1>
          <p className="text-gray-400 max-w-md">
            El enlace al video no es válido.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/videos/categoria"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-black transition-colors hover:bg-gray-200"
            >
              Ver categorías
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-gray-600 px-6 py-3 font-semibold transition-colors hover:bg-gray-800"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="text-center">
          <Loader2 className="text-primary-500 mx-auto mb-4 h-12 w-12 animate-spin" />
          <p className="text-gray-400">Cargando video...</p>
        </div>
      </div>
    );
  }

  if (error || !video) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
        <div className="text-center space-y-6">
          <div className="text-8xl font-bold text-gray-700">404</div>
          <h1 className="text-3xl font-bold">Video no encontrado</h1>
          <p className="text-gray-400 max-w-md">
            El video que buscas no existe o ha sido eliminado.
            {isId && <span className="block mt-2 text-sm text-gray-500">ID: {slug}</span>}
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/videos/categoria"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-black transition-colors hover:bg-gray-200"
            >
              Ver categorías
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-gray-600 px-6 py-3 font-semibold transition-colors hover:bg-gray-800"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Formatear duración
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${minutes}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Breadcrumb */}
      <div className="border-b border-gray-800 bg-gray-900/50 px-4 py-3 md:px-12 lg:px-16">
        <Link
          href="/videos/categoria"
          className="group inline-flex items-center gap-2 text-sm text-gray-300 transition-colors hover:text-white"
        >
          <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Volver a categorías
        </Link>
      </div>

      {/* Video Player Section */}
      <div className="relative aspect-video w-full bg-black">
        {video.thumbnailUrl || video.posterUrl ? (
          <Image
            src={video.thumbnailUrl || video.posterUrl || '/image/thelastofuspart2.avif'}
            alt={video.title}
            fill
            priority
            className="object-contain"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
            <Play className="h-24 w-24 text-gray-600" />
          </div>
        )}

        {/* Play Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <button className="group rounded-full bg-white/90 p-6 transition-all hover:scale-110 hover:bg-white">
            <Play className="h-12 w-12 fill-black text-black transition-transform group-hover:scale-110" />
          </button>
        </div>
      </div>

      {/* Video Info */}
      <div className="px-4 py-8 md:px-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          {/* Title and Actions */}
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <h1 className="mb-2 text-3xl font-bold md:text-4xl lg:text-5xl">{video.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                {video.views > 0 && (
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {video.views > 1000 ? `${(video.views / 1000).toFixed(1)}K` : video.views} vistas
                  </span>
                )}
                {video.duration > 0 && (
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {formatDuration(video.duration)}
                  </span>
                )}
                {video.publishedAt && (
                  <span>{new Date(video.publishedAt).toLocaleDateString()}</span>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <button className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-black transition-colors hover:bg-gray-200">
                <Play className="h-5 w-5 fill-black" />
                Reproducir
              </button>
              <button className="flex items-center gap-2 rounded-lg border border-gray-600 px-6 py-3 font-semibold transition-colors hover:bg-gray-800">
                <Plus className="h-5 w-5" />
                Mi Lista
              </button>
              <button className="flex items-center gap-2 rounded-lg border border-gray-600 px-4 py-3 transition-colors hover:bg-gray-800">
                <ThumbsUp className="h-5 w-5" />
                {video.likes > 0 && <span>{video.likes}</span>}
              </button>
              <button className="flex items-center gap-2 rounded-lg border border-gray-600 px-4 py-3 transition-colors hover:bg-gray-800">
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Description and Details */}
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {/* Description */}
              {video.description && (
                <div className="mb-6">
                  <h2 className="mb-3 text-xl font-semibold">Descripción</h2>
                  <p className="text-gray-300 leading-relaxed">{video.description}</p>
                </div>
              )}

              {/* Tags */}
              {video.tags && video.tags.length > 0 && (
                <div className="mb-6">
                  <h3 className="mb-3 text-lg font-semibold">Etiquetas</h3>
                  <div className="flex flex-wrap gap-2">
                    {video.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="rounded-full bg-gray-800 px-3 py-1 text-sm text-gray-300 transition-colors hover:bg-gray-700"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Info */}
            <div className="space-y-6">
              {/* Stats */}
              <div className="rounded-lg bg-gray-900/50 p-6">
                <h3 className="mb-4 text-lg font-semibold">Estadísticas</h3>
                <div className="space-y-3 text-sm">
                  {video.views > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-400">Vistas</span>
                      <span className="font-medium">{video.views.toLocaleString()}</span>
                    </div>
                  )}
                  {video.likes > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-400">Me gusta</span>
                      <span className="font-medium">{video.likes.toLocaleString()}</span>
                    </div>
                  )}
                  {video.commentsCount > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-400">Comentarios</span>
                      <span className="font-medium">{video.commentsCount.toLocaleString()}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Details */}
              <div className="rounded-lg bg-gray-900/50 p-6">
                <h3 className="mb-4 text-lg font-semibold">Detalles</h3>
                <div className="space-y-3 text-sm">
                  {video.language && (
                    <div>
                      <span className="text-gray-400">Idioma:</span>
                      <span className="ml-2 font-medium">{video.language.toUpperCase()}</span>
                    </div>
                  )}
                  {video.ageRestriction > 0 && (
                    <div>
                      <span className="text-gray-400">Clasificación:</span>
                      <span className="ml-2 font-medium">{video.ageRestriction}+</span>
                    </div>
                  )}
                  {video.duration > 0 && (
                    <div>
                      <span className="text-gray-400">Duración:</span>
                      <span className="ml-2 font-medium">{formatDuration(video.duration)}</span>
                    </div>
                  )}
                  {video.category && (
                    <div>
                      <span className="text-gray-400">Categoría:</span>
                      <Link
                        href={`/videos/categoria/${video.category.slug}`}
                        className="ml-2 font-medium text-purple-400 hover:text-purple-300"
                      >
                        {video.category.name}
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
