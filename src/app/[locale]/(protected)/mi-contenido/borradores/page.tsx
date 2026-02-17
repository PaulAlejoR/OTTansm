'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import {
  FileVideo,
  Clock,
  ChevronLeft,
  Loader2,
  Trash2,
  Edit,
  Send,
  MoreVertical,
  Plus,
  AlertCircle,
} from 'lucide-react';
import { useMyVideos, useDeleteVideo, usePublishVideo } from '@/hooks/useVideo';
import { VideoStatus } from '@/types/video.types';

// Helper functions
function formatRelativeTime(date: string | Date): string {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `Hace ${diffMins} min`;
  if (diffHours < 24) return `Hace ${diffHours}h`;
  if (diffDays < 7) return `Hace ${diffDays} días`;
  return then.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
}

export default function BorradoresPage() {
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);
  const [showPublishModal, setShowPublishModal] = useState<string | null>(null);

  // Fetch draft videos
  const {
    data: draftsData,
    isLoading,
    refetch,
  } = useMyVideos({
    status: VideoStatus.DRAFT,
    limit: 50,
  });

  const deleteVideoMutation = useDeleteVideo();
  const publishVideoMutation = usePublishVideo();

  const draftVideos = draftsData?.data || [];

  // Handle delete
  const handleDelete = async (videoId: string) => {
    try {
      await deleteVideoMutation.mutateAsync({ id: videoId });
      setShowDeleteModal(null);
      refetch();
    } catch (error) {
      console.error('Error deleting video:', error);
    }
  };

  // Handle publish
  const handlePublish = async (videoId: string) => {
    try {
      await publishVideoMutation.mutateAsync({ id: videoId });
      setShowPublishModal(null);
      refetch();
    } catch (error) {
      console.error('Error publishing video:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] pt-20 pb-12 text-white">
        <div className="text-center">
          <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-yellow-500" />
          <p className="text-gray-400">Cargando borradores...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20 pb-12 text-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/mi-contenido"
            className="mb-4 inline-flex items-center gap-2 text-gray-400 transition-colors hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
            Volver a Mi Contenido
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="flex items-center gap-3 text-2xl font-bold">
                <Clock className="h-6 w-6 text-yellow-400" />
                Borradores
              </h1>
              <p className="mt-1 text-gray-400">
                {draftVideos.length} videos pendientes de publicar
              </p>
            </div>
            <Link
              href="/mi-contenido/subir"
              className="inline-flex items-center gap-2 rounded-lg bg-yellow-600 px-4 py-2 transition-colors hover:bg-yellow-700"
            >
              <Plus className="h-4 w-4" />
              Nuevo Video
            </Link>
          </div>
        </div>

        {/* Info Banner */}
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-4">
          <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-yellow-400" />
          <div>
            <p className="text-sm text-yellow-200">
              Los borradores son videos que aún no has publicado. Puedes editarlos, completar su
              información y publicarlos cuando estén listos.
            </p>
          </div>
        </div>

        {/* Drafts List */}
        {draftVideos.length > 0 ? (
          <div className="space-y-4">
            {draftVideos.map((video) => (
              <div
                key={video.id}
                className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition-colors hover:border-yellow-500/30"
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Thumbnail */}
                  <div className="relative aspect-video w-full flex-shrink-0 sm:w-48">
                    {video.thumbnailUrl ? (
                      <Image
                        src={video.thumbnailUrl}
                        alt={video.title || 'Borrador'}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-yellow-800 to-orange-900">
                        <FileVideo className="h-10 w-10 text-white/50" />
                      </div>
                    )}
                    <div className="absolute top-2 left-2">
                      <span className="rounded bg-yellow-500/90 px-2 py-1 text-xs font-bold text-black">
                        BORRADOR
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-1 text-lg font-medium">
                          {video.title || 'Sin título'}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-sm text-gray-400">
                          {video.description ||
                            'Sin descripción - Añade una descripción antes de publicar'}
                        </p>
                        <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            Creado {formatRelativeTime(video.createdAt)}
                          </span>
                          {video.updatedAt !== video.createdAt && (
                            <span>Editado {formatRelativeTime(video.updatedAt)}</span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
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
                          <button
                            onClick={() => setShowPublishModal(video.id)}
                            className="flex w-full items-center gap-3 px-4 py-2 text-left text-green-400 transition-colors hover:bg-zinc-700"
                          >
                            <Send className="h-4 w-4" />
                            Publicar
                          </button>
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

                    {/* Quick Actions */}
                    <div className="mt-4 flex gap-2">
                      <Link
                        href={`/mi-contenido/editar/${video.id}`}
                        className="flex items-center gap-2 rounded-lg bg-zinc-800 px-4 py-2 text-sm transition-colors hover:bg-zinc-700"
                      >
                        <Edit className="h-4 w-4" />
                        Editar
                      </Link>
                      <button
                        onClick={() => setShowPublishModal(video.id)}
                        className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm transition-colors hover:bg-green-700"
                      >
                        <Send className="h-4 w-4" />
                        Publicar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-12 text-center">
            <FileVideo className="mx-auto mb-4 h-16 w-16 text-gray-600" />
            <h3 className="mb-2 text-xl font-medium">No hay borradores</h3>
            <p className="mb-6 text-gray-400">
              No tienes videos en borrador. Los borradores se crean automáticamente cuando empiezas
              a subir un nuevo video.
            </p>
            <Link
              href="/mi-contenido/subir"
              className="inline-flex items-center gap-2 rounded-lg bg-yellow-600 px-6 py-3 transition-colors hover:bg-yellow-700"
            >
              <Plus className="h-5 w-5" />
              Crear Nuevo Video
            </Link>
          </div>
        )}

        {/* Delete Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
            <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <h3 className="mb-2 text-xl font-bold">¿Eliminar borrador?</h3>
              <p className="mb-6 text-gray-400">
                Esta acción no se puede deshacer. El borrador será eliminado permanentemente.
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

        {/* Publish Modal */}
        {showPublishModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
            <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <h3 className="mb-2 text-xl font-bold">¿Publicar video?</h3>
              <p className="mb-6 text-gray-400">
                El video será visible para todos los usuarios. Asegúrate de que toda la información
                esté completa.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowPublishModal(null)}
                  className="flex-1 rounded-lg bg-zinc-800 px-4 py-2 transition-colors hover:bg-zinc-700"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handlePublish(showPublishModal)}
                  disabled={publishVideoMutation.isPending}
                  className="flex-1 rounded-lg bg-green-600 px-4 py-2 transition-colors hover:bg-green-700 disabled:opacity-50"
                >
                  {publishVideoMutation.isPending ? (
                    <Loader2 className="mx-auto h-4 w-4 animate-spin" />
                  ) : (
                    'Publicar'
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
