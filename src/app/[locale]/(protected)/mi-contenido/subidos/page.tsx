'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import {
  Video,
  Eye,
  Heart,
  MessageCircle,
  Clock,
  MoreVertical,
  Search,
  Filter,
  ChevronLeft,
  Loader2,
  Trash2,
  Edit,
  BarChart2,
  Globe,
  Lock,
  Upload,
  Plus,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useMyVideos, useDeleteVideo } from '@/hooks/useVideo';
import { VideoStatus, VideoVisibility } from '@/types/video.types';

// Helper functions
function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getStatusBadge(status: VideoStatus) {
  const badges: Record<string, { label: string; className: string }> = {
    [VideoStatus.PUBLISHED]: { label: 'Publicado', className: 'bg-green-500/20 text-green-400' },
    [VideoStatus.DRAFT]: { label: 'Borrador', className: 'bg-yellow-500/20 text-yellow-400' },
    [VideoStatus.PROCESSING]: { label: 'Procesando', className: 'bg-blue-500/20 text-blue-400' },
    [VideoStatus.PRIVATE]: { label: 'Privado', className: 'bg-gray-500/20 text-gray-400' },
    [VideoStatus.UNLISTED]: { label: 'No listado', className: 'bg-purple-500/20 text-purple-400' },
    [VideoStatus.SCHEDULED]: { label: 'Programado', className: 'bg-orange-500/20 text-orange-400' },
  };
  return badges[status] || { label: status, className: 'bg-gray-500/20 text-gray-400' };
}

function getVisibilityIcon(visibility: VideoVisibility) {
  if (visibility === VideoVisibility.PUBLIC) return Globe;
  if (visibility === VideoVisibility.PRIVATE) return Lock;
  return Globe;
}

type FilterStatus = 'all' | VideoStatus;

export default function SubidosPage() {
  const { isLoading: authLoading } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);

  // Fetch user videos
  const {
    data: videosData,
    isLoading: videosLoading,
    refetch,
  } = useMyVideos({
    limit: 50,
    status: statusFilter === 'all' ? undefined : statusFilter,
  });

  const deleteVideoMutation = useDeleteVideo();

  const isLoading = authLoading || videosLoading;

  // Filter videos by search
  const filteredVideos = useMemo(() => {
    const videos = videosData?.data || [];
    if (!searchQuery) return videos;
    return videos.filter(
      (video) =>
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [videosData, searchQuery]);

  // Handle delete
  const handleDelete = async (videoId: string) => {
    try {
      await deleteVideoMutation.mutateAsync(videoId);
      setShowDeleteModal(null);
      refetch();
    } catch (error) {
      console.error('Error deleting video:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] pt-20 pb-12 text-white">
        <div className="text-center">
          <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-purple-500" />
          <p className="text-gray-400">Cargando tus videos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20 pb-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/mi-contenido"
            className="mb-4 inline-flex items-center gap-2 text-gray-400 transition-colors hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
            Volver a Mi Contenido
          </Link>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold">Mis Videos Subidos</h1>
              <p className="text-gray-400">{filteredVideos.length} videos</p>
            </div>
            <Link
              href="/mi-contenido/subir"
              className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 transition-colors hover:bg-purple-700"
            >
              <Upload className="h-4 w-4" />
              Subir Video
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar videos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 py-2 pr-4 pl-10 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <Filter className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as FilterStatus)}
              className="cursor-pointer appearance-none rounded-lg border border-zinc-800 bg-zinc-900 py-2 pr-8 pl-10 text-white focus:border-purple-500 focus:outline-none"
            >
              <option value="all">Todos los estados</option>
              <option value={VideoStatus.PUBLISHED}>Publicados</option>
              <option value={VideoStatus.DRAFT}>Borradores</option>
              <option value={VideoStatus.PROCESSING}>Procesando</option>
              <option value={VideoStatus.PRIVATE}>Privados</option>
              <option value={VideoStatus.UNLISTED}>No listados</option>
              <option value={VideoStatus.SCHEDULED}>Programados</option>
            </select>
          </div>
        </div>

        {/* Videos List */}
        {filteredVideos.length > 0 ? (
          <div className="space-y-4">
            {filteredVideos.map((video) => {
              const statusBadge = getStatusBadge(video.status);
              const VisibilityIcon = getVisibilityIcon(video.visibility);

              return (
                <div
                  key={video.id}
                  className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition-colors hover:border-zinc-700"
                >
                  <div className="flex flex-col sm:flex-row">
                    {/* Thumbnail */}
                    <Link
                      href={`/videos/${video.slug || video.id}`}
                      className="relative aspect-video w-full flex-shrink-0 sm:w-48 md:w-64"
                    >
                      {video.thumbnailUrl ? (
                        <Image
                          src={video.thumbnailUrl}
                          alt={video.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-800 to-blue-900">
                          <Video className="h-10 w-10 text-white/50" />
                        </div>
                      )}
                      {video.durationSeconds && (
                        <span className="absolute right-2 bottom-2 rounded bg-black/80 px-1.5 py-0.5 text-xs">
                          {formatDuration(video.durationSeconds)}
                        </span>
                      )}
                    </Link>

                    {/* Info */}
                    <div className="flex-1 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/videos/${video.slug || video.id}`}
                            className="line-clamp-1 text-lg font-medium transition-colors hover:text-purple-400"
                          >
                            {video.title}
                          </Link>
                          <p className="mt-1 line-clamp-2 text-sm text-gray-400">
                            {video.description || 'Sin descripción'}
                          </p>
                        </div>

                        {/* Actions Dropdown */}
                        <div className="group relative">
                          <button className="rounded-lg p-2 transition-colors hover:bg-zinc-800">
                            <MoreVertical className="h-5 w-5 text-gray-400" />
                          </button>
                          <div className="invisible absolute top-full right-0 z-10 mt-1 w-48 rounded-lg border border-zinc-700 bg-zinc-800 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
                            <Link
                              href={`/mi-contenido/editar/${video.id}`}
                              className="flex items-center gap-3 px-4 py-2 transition-colors hover:bg-zinc-700"
                            >
                              <Edit className="h-4 w-4" />
                              Editar
                            </Link>
                            <Link
                              href={`/mi-contenido/analytics/${video.id}`}
                              className="flex items-center gap-3 px-4 py-2 transition-colors hover:bg-zinc-700"
                            >
                              <BarChart2 className="h-4 w-4" />
                              Analíticas
                            </Link>
                            <button
                              onClick={() => setShowDeleteModal(video.id)}
                              className="flex w-full items-center gap-3 px-4 py-2 text-left text-red-400 transition-colors hover:bg-zinc-700"
                            >
                              <Trash2 className="h-4 w-4" />
                              Eliminar
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Meta */}
                      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-400">
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusBadge.className}`}
                        >
                          {statusBadge.label}
                        </span>
                        <span className="flex items-center gap-1">
                          <VisibilityIcon className="h-3.5 w-3.5" />
                          {video.visibility}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="h-3.5 w-3.5" />
                          {formatNumber(video.viewsCount || video.views || 0)} vistas
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="h-3.5 w-3.5" />
                          {formatNumber(video.likeCount || video.likesCount || 0)}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="h-3.5 w-3.5" />
                          {formatNumber(video.commentsCount || 0)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {formatDate(video.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-12 text-center">
            <Video className="mx-auto mb-4 h-16 w-16 text-gray-600" />
            <h3 className="mb-2 text-xl font-medium">No hay videos</h3>
            <p className="mb-6 text-gray-400">
              {searchQuery
                ? 'No se encontraron videos con ese criterio de búsqueda'
                : 'Comienza subiendo tu primer video'}
            </p>
            <Link
              href="/mi-contenido/subir"
              className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 transition-colors hover:bg-purple-700"
            >
              <Plus className="h-5 w-5" />
              Subir Video
            </Link>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
            <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <h3 className="mb-2 text-xl font-bold">¿Eliminar video?</h3>
              <p className="mb-6 text-gray-400">
                Esta acción no se puede deshacer. El video será eliminado permanentemente.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(null)}
                  className="flex-1 rounded-lg bg-zinc-800 px-4 py-2 transition-colors hover:bg-zinc-700"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handleDelete(showDeleteModal)}
                  disabled={deleteVideoMutation.isPending}
                  className="flex-1 rounded-lg bg-red-600 px-4 py-2 transition-colors hover:bg-red-700 disabled:opacity-50"
                >
                  {deleteVideoMutation.isPending ? (
                    <Loader2 className="mx-auto h-4 w-4 animate-spin" />
                  ) : (
                    'Eliminar'
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
