'use client';

import Link from 'next/link';
import {
  Plus,
  Search,
  Video,
  Eye,
  Clock,
  Edit,
  Trash2,
  BarChart3,
  AlertCircle,
  Loader2,
  Upload,
} from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import { useVideos } from '@/hooks/useVideo';
import { useDeleteVideo } from '@/hooks/useVideo';
import { VideoStatus, VideoVisibility } from '@/types/video.types';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

export default function VideosPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'todos' | VideoStatus>('todos');

  // Obtener videos del backend
  const {
    data: videosResponse,
    isLoading,
    error,
    refetch,
  } = useVideos({
    limit: 100,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const deleteVideoMutation = useDeleteVideo();

  const videos = videosResponse?.data || [];

  // Filtrar videos
  const filteredVideos = videos.filter((video) => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'todos' || video.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  // Manejar eliminación
  const handleDelete = async (id: string, title: string) => {
    if (window.confirm(`¿Estás seguro de eliminar "${title}"?`)) {
      try {
        await deleteVideoMutation.mutateAsync({ id });
        refetch();
      } catch (error) {
        console.error('Error al eliminar video:', error);
        alert('Error al eliminar el video');
      }
    }
  };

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

  // Estado de error
  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Videos</h1>
            <p className="mt-1 text-zinc-400">Gestiona todo tu contenido de video</p>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center rounded-xl border border-red-900 bg-red-950/20 py-12 text-center">
          <AlertCircle className="h-16 w-16 text-red-500" />
          <h3 className="mt-4 text-lg font-semibold text-white">Error al cargar videos</h3>
          <p className="mt-1 text-sm text-zinc-400">Por favor, intenta de nuevo más tarde</p>
          <button
            onClick={() => refetch()}
            className="mt-4 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white hover:bg-purple-500"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Videos</h1>
          <p className="mt-1 text-zinc-400">Gestiona todo tu contenido de video</p>
        </div>
        <Link
          href="/admin/contenido/videos/nuevo"
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition-colors hover:bg-purple-500"
        >
          <Upload className="h-5 w-5" />
          Subir Video
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Buscar videos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 py-2 pr-4 pl-10 text-white placeholder-zinc-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:outline-none"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilterStatus('todos')}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              filterStatus === 'todos'
                ? 'bg-purple-600 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            Todos ({videos.length})
          </button>
          <button
            onClick={() => setFilterStatus(VideoStatus.PUBLISHED)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              filterStatus === VideoStatus.PUBLISHED
                ? 'bg-purple-600 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            Publicados ({videos.filter((v) => v.status === VideoStatus.PUBLISHED).length})
          </button>
          <button
            onClick={() => setFilterStatus(VideoStatus.DRAFT)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              filterStatus === VideoStatus.DRAFT
                ? 'bg-purple-600 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            Borradores ({videos.filter((v) => v.status === VideoStatus.DRAFT).length})
          </button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        </div>
      )}

      {/* Videos Grid */}
      {!isLoading && (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-5">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-zinc-700"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video bg-zinc-800">
                {video.thumbnailUrl || video.posterUrl ? (
                  <Image
                    src={video.thumbnailUrl || video.posterUrl || ''}
                    alt={video.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Video className="h-12 w-12 text-zinc-600" />
                  </div>
                )}
                {video.duration > 0 && (
                  <div className="absolute right-2 bottom-2 rounded bg-black/80 px-2 py-1 text-xs font-medium text-white">
                    {formatDuration(video.duration)}
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="line-clamp-2 font-semibold text-white transition-colors group-hover:text-purple-400">
                  {video.title}
                </h3>
                <div className="mt-2 flex items-center gap-2 text-sm text-zinc-400">
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {video.views.toLocaleString()}
                  </span>
                  <span>•</span>
                  <span>
                    {video.createdAt && !isNaN(new Date(video.createdAt).getTime())
                      ? formatDistanceToNow(new Date(video.createdAt), {
                          addSuffix: true,
                          locale: es,
                        })
                      : 'Fecha no disponible'}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      video.status === VideoStatus.PUBLISHED
                        ? 'bg-green-500/20 text-green-400'
                        : video.status === VideoStatus.DRAFT
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : video.status === VideoStatus.SCHEDULED
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-gray-500/20 text-gray-400'
                    }`}
                  >
                    {video.status === VideoStatus.PUBLISHED && 'Publicado'}
                    {video.status === VideoStatus.DRAFT && 'Borrador'}
                    {video.status === VideoStatus.SCHEDULED && 'Programado'}
                    {video.status === VideoStatus.PROCESSING && 'Procesando'}
                    {video.status === VideoStatus.ARCHIVED && 'Archivado'}
                  </span>
                  <div className="flex gap-1">
                    <Link
                      href={`/admin/contenido/videos/${video.id}/editar`}
                      className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                      title="Editar"
                    >
                      <Edit className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/admin/contenido/videos/${video.id}/estadisticas`}
                      className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                      title="Estadísticas"
                    >
                      <BarChart3 className="h-4 w-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(video.id, video.title)}
                      disabled={deleteVideoMutation.isPending}
                      className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-red-400 disabled:opacity-50"
                      title="Eliminar"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && filteredVideos.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Video className="h-16 w-16 text-zinc-700" />
          <h3 className="mt-4 text-lg font-semibold text-white">
            {searchQuery ? 'No se encontraron videos' : 'No hay videos'}
          </h3>
          <p className="mt-1 text-sm text-zinc-400">
            {searchQuery
              ? 'Intenta con otro término de búsqueda'
              : 'Comienza subiendo tu primer video'}
          </p>
          {!searchQuery && (
            <Link
              href="/admin/contenido/videos/nuevo"
              className="mt-4 flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white hover:bg-purple-500"
            >
              <Plus className="h-5 w-5" />
              Subir Video
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
