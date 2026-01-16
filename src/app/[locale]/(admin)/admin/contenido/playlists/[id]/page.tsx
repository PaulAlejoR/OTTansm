'use client';

import { use, useState, useCallback } from 'react';
import { 
  ArrowLeft, Edit, Play, GripVertical, Trash2, Loader2, 
  Eye, EyeOff, Clock, Plus, AlertCircle, RefreshCw 
} from 'lucide-react';
import Link from 'next/link';
import { 
  usePlaylist, 
  usePlaylistVideos, 
  useRemoveVideoFromPlaylist,
  useBulkReorderVideos,
  useDeletePlaylist,
  useUpdatePlaylistVisibility
} from '@/hooks/usePlaylist';
import { PlaylistVisibility, type IVideoInPlaylist } from '@/types/playlist.types';

const VISIBILITY_LABELS: Record<PlaylistVisibility, string> = {
  [PlaylistVisibility.PUBLIC]: 'Pública',
  [PlaylistVisibility.PRIVATE]: 'Privada',
  [PlaylistVisibility.UNLISTED]: 'No listada',
};

const VISIBILITY_COLORS: Record<PlaylistVisibility, { bg: string; text: string }> = {
  [PlaylistVisibility.PUBLIC]: { bg: 'bg-green-500/20', text: 'text-green-400' },
  [PlaylistVisibility.PRIVATE]: { bg: 'bg-zinc-700', text: 'text-zinc-400' },
  [PlaylistVisibility.UNLISTED]: { bg: 'bg-yellow-500/20', text: 'text-yellow-400' },
};

function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export default function PlaylistDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [videosPage, setVideosPage] = useState(1);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  
  const { data: playlist, isLoading, error, refetch } = usePlaylist(id);
  const { data: videosData, isLoading: isLoadingVideos } = usePlaylistVideos(id, { page: videosPage, limit: 20 });
  const removeVideoMutation = useRemoveVideoFromPlaylist();
  const reorderMutation = useBulkReorderVideos();
  const deleteMutation = useDeletePlaylist();
  const visibilityMutation = useUpdatePlaylistVisibility();

  const videos = videosData?.data || [];
  const videosMeta = videosData?.meta;

  // Calculate total duration from all videos
  const totalDuration = videos.reduce((sum, item) => {
    return sum + (item.video?.duration || 0);
  }, 0);

  const handleRemoveVideo = async (videoId: string, title: string) => {
    if (confirm(`¿Eliminar "${title}" de esta playlist?`)) {
      try {
        await removeVideoMutation.mutateAsync({ playlistId: id, videoId });
      } catch (error) {
        console.error('Error removing video:', error);
      }
    }
  };

  const handleDeletePlaylist = async () => {
    if (!playlist) return;
    if (confirm(`¿Estás seguro de eliminar la playlist "${playlist.name}"? Esta acción no se puede deshacer.`)) {
      try {
        await deleteMutation.mutateAsync(id);
        window.location.href = '/admin/contenido/playlists';
      } catch (error) {
        console.error('Error deleting playlist:', error);
      }
    }
  };

  const handleToggleVisibility = async () => {
    if (!playlist) return;
    const newVisibility = playlist.visibility === PlaylistVisibility.PUBLIC
      ? PlaylistVisibility.PRIVATE
      : PlaylistVisibility.PUBLIC;
    
    try {
      await visibilityMutation.mutateAsync({ id, data: { visibility: newVisibility } });
    } catch (error) {
      console.error('Error updating visibility:', error);
    }
  };

  // Drag and drop handlers
  const handleDragStart = useCallback((index: number) => {
    setDraggedIndex(index);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback(async (targetIndex: number) => {
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      return;
    }

    const reorderedVideos = [...videos];
    const [removed] = reorderedVideos.splice(draggedIndex, 1);
    reorderedVideos.splice(targetIndex, 0, removed);

    const videoOrders = reorderedVideos.map((video, index) => ({
      videoId: video.id,
      position: index + 1,
    }));

    try {
      await reorderMutation.mutateAsync({ playlistId: id, data: { videos: videoOrders } });
    } catch (error) {
      console.error('Error reordering videos:', error);
    }

    setDraggedIndex(null);
  }, [draggedIndex, videos, id, reorderMutation]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (error || !playlist) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/contenido/playlists"
            className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-3xl font-bold text-white">Playlist no encontrada</h1>
        </div>
        <div className="rounded-xl border border-red-500/50 bg-red-500/10 p-6 text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-red-400" />
          <p className="mt-4 text-lg text-red-400">No se pudo cargar la playlist</p>
          <Link
            href="/admin/contenido/playlists"
            className="mt-4 inline-block rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white hover:bg-purple-500"
          >
            Volver a Playlists
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/contenido/playlists"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl font-bold text-white truncate">{playlist.name}</h1>
          <p className="mt-1 text-zinc-400">
            {playlist.videosCount} videos • {playlist.viewsCount?.toLocaleString() || 0} vistas
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => refetch()}
            className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
            title="Refrescar"
          >
            <RefreshCw className="h-5 w-5" />
          </button>
          <button
            onClick={handleToggleVisibility}
            disabled={visibilityMutation.isPending}
            className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
            title={playlist.visibility === PlaylistVisibility.PUBLIC ? 'Hacer privada' : 'Hacer pública'}
          >
            {playlist.visibility === PlaylistVisibility.PUBLIC ? (
              <Eye className="h-5 w-5" />
            ) : (
              <EyeOff className="h-5 w-5" />
            )}
          </button>
          <Link
            href={`/admin/contenido/playlists/${id}/editar`}
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            <Edit className="h-5 w-5" />
            Editar
          </Link>
          <button
            onClick={handleDeletePlaylist}
            disabled={deleteMutation.isPending}
            className="rounded-lg border border-red-700 bg-red-600/20 px-4 py-2 font-medium text-red-400 transition-colors hover:bg-red-600/30"
          >
            {deleteMutation.isPending ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Trash2 className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Playlist Info */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Información</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm text-zinc-400">Nombre</p>
            <p className="mt-1 font-medium text-white">{playlist.name}</p>
          </div>
          <div>
            <p className="text-sm text-zinc-400">Visibilidad</p>
            <span className={`mt-1 inline-block rounded-full px-3 py-1 text-sm font-medium ${VISIBILITY_COLORS[playlist.visibility].bg} ${VISIBILITY_COLORS[playlist.visibility].text}`}>
              {VISIBILITY_LABELS[playlist.visibility]}
            </span>
          </div>
          <div>
            <p className="text-sm text-zinc-400">Likes</p>
            <p className="mt-1 font-medium text-white">{playlist.likesCount || 0}</p>
          </div>
          <div>
            <p className="text-sm text-zinc-400">Duración Total</p>
            <p className="mt-1 font-medium text-white flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {totalDuration > 0 ? formatDuration(totalDuration) : 'N/A'}
            </p>
          </div>
          {playlist.description && (
            <div className="md:col-span-2 lg:col-span-4">
              <p className="text-sm text-zinc-400">Descripción</p>
              <p className="mt-1 text-white">{playlist.description}</p>
            </div>
          )}
          {playlist.user && (
            <div className="md:col-span-2">
              <p className="text-sm text-zinc-400">Creada por</p>
              <div className="mt-1 flex items-center gap-2">
                {playlist.user.avatarUrl && (
                  <img src={playlist.user.avatarUrl} alt="" className="h-6 w-6 rounded-full" />
                )}
                <span className="font-medium text-white">{playlist.user.username}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Videos */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Videos ({playlist.videosCount})</h2>
          <button className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-500">
            <Plus className="h-4 w-4" />
            Agregar Videos
          </button>
        </div>

        {isLoadingVideos && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
          </div>
        )}

        {!isLoadingVideos && videos.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Play className="h-12 w-12 text-zinc-600" />
            <p className="mt-4 text-lg text-zinc-400">No hay videos en esta playlist</p>
            <p className="mt-1 text-sm text-zinc-500">Agrega videos para comenzar</p>
          </div>
        )}

        {!isLoadingVideos && videos.length > 0 && (
          <div className="space-y-2">
            {videos.map((video: IVideoInPlaylist, index: number) => (
              <div 
                key={video.id} 
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDrop={() => handleDrop(index)}
                className={`flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-all ${
                  draggedIndex === index ? 'opacity-50 border-purple-500' : ''
                } ${draggedIndex !== null && draggedIndex !== index ? 'hover:border-purple-500/50' : ''}`}
              >
                <span className="w-6 text-center text-sm font-medium text-zinc-500">{video.position}</span>
                <GripVertical className="h-5 w-5 text-zinc-500 cursor-move" />
                <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded bg-zinc-700">
                  {video.video?.thumbnailUrl ? (
                    <img 
                      src={video.video.thumbnailUrl} 
                      alt="" 
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Play className="h-5 w-5 text-zinc-500" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate">{video.video?.title || 'Video sin título'}</p>
                  <div className="flex items-center gap-3 text-sm text-zinc-400">
                    {video.video?.duration && (
                      <span>{formatDuration(video.video.duration)}</span>
                    )}
                    {video.video?.viewsCount !== undefined && (
                      <span>{video.video.viewsCount.toLocaleString()} vistas</span>
                    )}
                  </div>
                </div>
                <button 
                  onClick={() => handleRemoveVideo(video.id, video.video?.title || 'este video')}
                  disabled={removeVideoMutation.isPending}
                  className="rounded-lg border border-red-700 bg-red-600/20 p-2 text-red-400 transition-colors hover:bg-red-600/30 disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Videos Pagination */}
        {videosMeta && videosMeta.totalPages > 1 && (
          <div className="mt-4 flex items-center justify-center gap-2">
            <button
              onClick={() => setVideosPage(p => Math.max(1, p - 1))}
              disabled={!videosMeta.hasPrevious}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white disabled:opacity-50 hover:bg-zinc-700"
            >
              Anterior
            </button>
            <span className="px-4 text-sm text-zinc-400">
              {videosMeta.page} de {videosMeta.totalPages}
            </span>
            <button
              onClick={() => setVideosPage(p => p + 1)}
              disabled={!videosMeta.hasNext}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white disabled:opacity-50 hover:bg-zinc-700"
            >
              Siguiente
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
