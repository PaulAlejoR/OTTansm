'use client';

import { ArrowLeft, Edit, Play, Eye, ThumbsUp, MessageSquare, TrendingUp, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { use } from 'react';
import { useVideo } from '@/hooks/useVideo';
import { VideoStatus } from '@/types/video.types';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import Image from 'next/image';

export default function VideoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: videoData, isLoading } = useVideo(id);
  const video = videoData;

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusColor = (status: VideoStatus) => {
    switch (status) {
      case VideoStatus.PUBLISHED:
        return 'bg-green-500/20 text-green-400';
      case VideoStatus.DRAFT:
        return 'bg-gray-500/20 text-gray-400';
      case VideoStatus.PROCESSING:
        return 'bg-yellow-500/20 text-yellow-400';
      case VideoStatus.ARCHIVED:
        return 'bg-orange-500/20 text-orange-400';
      default:
        return 'bg-zinc-500/20 text-zinc-400';
    }
  };

  const getStatusText = (status: VideoStatus) => {
    switch (status) {
      case VideoStatus.PUBLISHED:
        return 'Publicado';
      case VideoStatus.DRAFT:
        return 'Borrador';
      case VideoStatus.PROCESSING:
        return 'Procesando';
      case VideoStatus.ARCHIVED:
        return 'Archivado';
      default:
        return status;
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (!video) {
    return (
      <div className="flex h-96 flex-col items-center justify-center">
        <p className="text-lg text-zinc-400">Video no encontrado</p>
        <Link href="/admin/contenido/videos" className="mt-4 text-purple-400 hover:text-purple-300">
          Volver a videos
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/contenido/videos"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">{video.title}</h1>
          <p className="mt-1 text-zinc-400">
            {video.createdAt && !isNaN(new Date(video.createdAt).getTime()) 
              ? `Publicado ${formatDistanceToNow(new Date(video.createdAt), { addSuffix: true, locale: es })}`
              : 'Fecha no disponible'}
          </p>
        </div>
        <Link
          href={`/admin/contenido/videos/${id}/editar`}
          className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
        >
          <Edit className="h-5 w-5" />
          Editar
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="h-5 w-5 text-blue-400" />
            <p className="text-sm text-zinc-400">Vistas</p>
          </div>
          <p className="text-2xl font-bold text-white">{video.views.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <ThumbsUp className="h-5 w-5 text-green-400" />
            <p className="text-sm text-zinc-400">Me Gusta</p>
          </div>
          <p className="text-2xl font-bold text-white">{video.likes.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="h-5 w-5 text-purple-400" />
            <p className="text-sm text-zinc-400">Comentarios</p>
          </div>
          <p className="text-2xl font-bold text-white">{video.commentsCount.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-5 w-5 text-amber-400" />
            <p className="text-sm text-zinc-400">Engagement</p>
          </div>
          <p className="text-2xl font-bold text-white">
            {((video.likes + video.commentsCount) / Math.max(video.views, 1) * 100).toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Video Preview */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
        <div className="aspect-video bg-zinc-800 flex items-center justify-center relative">
          {video.thumbnailUrl ? (
            <Image src={video.thumbnailUrl} alt={video.title} fill className="object-cover" />
          ) : (
            <div className="text-center">
              <Play className="h-16 w-16 text-zinc-600 mx-auto mb-4" />
              <p className="text-zinc-400">Vista previa del video</p>
            </div>
          )}
        </div>
      </div>

      {/* Video Info */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Información del Video</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-zinc-400">Estado</span>
              <span className={`rounded-full px-3 py-0.5 text-sm font-medium ${getStatusColor(video.status)}`}>
                {getStatusText(video.status)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Categoría</span>
              <span className="text-white">{video.category?.name || 'Sin categoría'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Duración</span>
              <span className="text-white">{formatDuration(video.duration)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Idioma</span>
              <span className="text-white">{video.language === 'es' ? 'Español' : video.language === 'en' ? 'Inglés' : video.language}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Canal</span>
              <span className="text-white">{video.channel?.name || 'Sin canal'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Visibilidad</span>
              <span className="text-white capitalize">{video.visibility}</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Descripción</h2>
          <p className="text-zinc-300 leading-relaxed">
            {video.description || video.shortDescription || 'Sin descripción'}
          </p>
          {video.tags && video.tags.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-medium text-zinc-400 mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {video.tags.map((tag, index) => (
                  <span key={index} className="rounded-full bg-zinc-800 px-3 py-1 text-sm text-zinc-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link
          href={`/admin/contenido/videos/${id}/estadisticas`}
          className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700"
        >
          <TrendingUp className="h-8 w-8 text-purple-400" />
          <div>
            <h3 className="font-bold text-white">Ver Estadísticas</h3>
            <p className="text-sm text-zinc-400">Análisis completo</p>
          </div>
        </Link>
        <Link
          href={`/admin/contenido/videos/${id}/editar`}
          className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700"
        >
          <Edit className="h-8 w-8 text-blue-400" />
          <div>
            <h3 className="font-bold text-white">Editar Video</h3>
            <p className="text-sm text-zinc-400">Modificar detalles</p>
          </div>
        </Link>
        <button className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700">
          <MessageSquare className="h-8 w-8 text-green-400" />
          <div className="text-left">
            <h3 className="font-bold text-white">Comentarios</h3>
            <p className="text-sm text-zinc-400">Moderar ({video.commentsCount})</p>
          </div>
        </button>
      </div>
    </div>
  );
}
