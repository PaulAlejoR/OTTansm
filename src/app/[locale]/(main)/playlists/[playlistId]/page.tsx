'use client';

import Link from 'next/link';
import { Play, Plus, Share2, Edit, Trash2, Lock, Globe, Eye, Clock, MoreVertical, Shuffle, ChevronDown, ChevronUp, Loader2, AlertCircle } from 'lucide-react';
import { useState, use, useMemo } from 'react';
import { usePlaylist, usePlaylistVideos } from '@/hooks/usePlaylist';
import { PlaylistVisibility } from '@/types/playlist.types';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

export default function PlaylistDetailPage({ params }: { params: Promise<{ playlistId: string }> }) {
  const { playlistId } = use(params);
  const [isExpanded, setIsExpanded] = useState(false);

  // Obtener datos de la playlist desde el backend
  const { data: playlist, isLoading: playlistLoading, error: playlistError } = usePlaylist(playlistId);
  const { data: videosData, isLoading: videosLoading } = usePlaylistVideos(playlistId, { limit: 50 });

  // Formatear vistas
  const formatViews = (views: number): string => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
  };

  // Formatear duración
  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${minutes}:${String(secs).padStart(2, '0')}`;
  };

  // Calcular duración total de la playlist
  const totalDuration = useMemo(() => {
    if (!videosData?.data) return '0min';
    const totalSeconds = videosData.data.reduce((acc, item) => acc + (item.video?.duration || 0), 0);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}min`;
    }
    return `${minutes}min`;
  }, [videosData]);

  // Preparar datos de la playlist
  const playlistData = useMemo(() => {
    if (!playlist) return null;
    return {
      id: playlist.id,
      name: playlist.name,
      description: playlist.description || '',
      author: playlist.user?.username || 'Usuario',
      authorAvatar: playlist.user?.avatarUrl || playlist.user?.username?.substring(0, 2).toUpperCase() || 'US',
      videoCount: playlist.videosCount || 0,
      totalViews: formatViews(playlist.viewsCount || 0),
      totalDuration,
      visibility: playlist.visibility,
      updatedAt: playlist.updatedAt
        ? `Actualizada hace ${formatDistanceToNow(new Date(playlist.updatedAt), { locale: es })}`
        : '',
      createdAt: playlist.createdAt
        ? `Creada el ${new Date(playlist.createdAt).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })}`
        : '',
      thumbnailUrl: playlist.thumbnailUrl,
    };
  }, [playlist, totalDuration]);

  // Preparar videos
  const videos = useMemo(() => {
    if (!videosData?.data) return [];
    return videosData.data.map((item) => ({
      id: item.video?.id || item.videoId,
      title: item.video?.title || 'Video sin título',
      channel: item.video?.channel?.name || 'Canal',
      channelAvatar: item.video?.channel?.avatarUrl || item.video?.channel?.name?.substring(0, 2).toUpperCase() || 'CH',
      duration: formatDuration(item.video?.duration || 0),
      views: formatViews(item.video?.views || 0),
      uploadedAt: item.video?.createdAt
        ? `Hace ${formatDistanceToNow(new Date(item.video.createdAt), { locale: es })}`
        : '',
      thumbnail: item.video?.thumbnailUrl || item.video?.posterUrl || '',
      position: item.position,
    }));
  }, [videosData]);

  const getVisibilityIcon = () => {
    if (!playlistData) return null;
    switch (playlistData.visibility) {
      case PlaylistVisibility.PUBLIC:
        return <Globe className="h-4 w-4" />;
      case PlaylistVisibility.PRIVATE:
        return <Lock className="h-4 w-4" />;
      case PlaylistVisibility.UNLISTED:
        return <Eye className="h-4 w-4" />;
    }
  };

  const getVisibilityLabel = () => {
    if (!playlistData) return '';
    switch (playlistData.visibility) {
      case PlaylistVisibility.PUBLIC:
        return 'Pública';
      case PlaylistVisibility.PRIVATE:
        return 'Privada';
      case PlaylistVisibility.UNLISTED:
        return 'No listada';
    }
  };

  // Loading state
  if (playlistLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        <span className="ml-3 text-zinc-400">Cargando playlist...</span>
      </div>
    );
  }

  // Error state
  if (playlistError || !playlist || !playlistData) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] text-white">
        <AlertCircle className="h-16 w-16 text-purple-500" />
        <h2 className="mt-4 text-xl font-semibold">Playlist no encontrada</h2>
        <p className="mt-2 text-zinc-400">La playlist que buscas no existe o fue eliminada.</p>
        <Link href="/playlists" className="mt-4 rounded-lg bg-purple-600 px-6 py-2 font-medium hover:bg-purple-500">
          Ver mis playlists
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
          {/* Main Content */}
          <div>
            {/* Header */}
            <div className="mb-6">
              <Link
                href="/playlists"
                className="inline-flex items-center text-sm text-zinc-400 hover:text-white"
              >
                ← Volver a mis playlists
              </Link>
            </div>

            {/* Playlist Hero */}
            <div className="mb-8 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
              <div className="relative aspect-video bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900">
                {playlistData.thumbnailUrl ? (
                  <img
                    src={playlistData.thumbnailUrl}
                    alt={playlistData.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="rounded-full bg-purple-600 p-6 transition-transform hover:scale-110">
                      <Play className="h-12 w-12 fill-white text-white" />
                    </button>
                  </div>
                )}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="rounded-lg bg-black/60 p-4 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-3xl font-bold text-white">
                          {playlistData.videoCount}
                        </div>
                        <div className="text-sm text-white/80">Videos en esta playlist</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-white">
                          {playlistData.totalDuration}
                        </div>
                        <div className="text-sm text-white/80">Duración total</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold">{playlistData.name}</h1>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
                      <div className="flex items-center gap-2">
                        {playlistData.authorAvatar.startsWith('http') ? (
                          <img
                            src={playlistData.authorAvatar}
                            alt={playlistData.author}
                            className="h-6 w-6 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-xs font-bold text-white">
                            {playlistData.authorAvatar}
                          </div>
                        )}
                        {playlistData.author}
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        {getVisibilityIcon()}
                        {getVisibilityLabel()}
                      </div>
                      <span>•</span>
                      <span>{playlistData.totalViews} vistas</span>
                      <span>•</span>
                      <span>{playlistData.updatedAt}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="rounded-lg bg-zinc-800 p-2 transition-colors hover:bg-zinc-700">
                      <Shuffle className="h-5 w-5" />
                    </button>
                    <button className="rounded-lg bg-zinc-800 p-2 transition-colors hover:bg-zinc-700">
                      <Share2 className="h-5 w-5" />
                    </button>
                    <button className="rounded-lg bg-zinc-800 p-2 transition-colors hover:bg-zinc-700">
                      <Edit className="h-5 w-5" />
                    </button>
                    <button className="rounded-lg bg-zinc-800 p-2 text-red-400 transition-colors hover:bg-red-900/50">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Description */}
                {playlistData.description && (
                  <div className="mt-4">
                    <div className={`overflow-hidden transition-all ${isExpanded ? 'max-h-none' : 'max-h-12'}`}>
                      <p className="text-sm text-zinc-300">{playlistData.description}</p>
                    </div>
                    <button
                      onClick={() => setIsExpanded(!isExpanded)}
                      className="mt-2 flex items-center gap-1 text-sm font-semibold text-zinc-400 hover:text-white"
                    >
                      {isExpanded ? (
                        <>
                          Mostrar menos <ChevronUp className="h-4 w-4" />
                        </>
                      ) : (
                        <>
                          Mostrar más <ChevronDown className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Video List */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Videos ({videos.length})</h2>
                {videos.length > 0 && (
                  <Link
                    href={`/video/${videos[0].id}`}
                    className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-500"
                  >
                    <Play className="h-4 w-4" />
                    Reproducir todo
                  </Link>
                )}
              </div>

              {videosLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
                  <span className="ml-2 text-zinc-400">Cargando videos...</span>
                </div>
              ) : videos.length === 0 ? (
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
                  <p className="text-zinc-400">Esta playlist no tiene videos todavía.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {videos.map((video, index) => (
                    <Link
                      key={video.id}
                      href={`/video/${video.id}`}
                      className="group flex gap-4 rounded-xl p-3 transition-colors hover:bg-zinc-900"
                    >
                      {/* Index */}
                      <div className="flex w-8 flex-shrink-0 items-start justify-center pt-2">
                        <span className="text-sm font-medium text-zinc-500">{index + 1}</span>
                      </div>

                      {/* Thumbnail */}
                      <div className="relative aspect-video w-40 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-zinc-800 to-zinc-900">
                        {video.thumbnail ? (
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-2xl text-zinc-600">
                            🎬
                          </div>
                        )}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                          <div className="rounded-full bg-purple-600 p-2">
                            <Play className="h-4 w-4 fill-white text-white" />
                          </div>
                        </div>
                        <div className="absolute bottom-1 right-1 rounded bg-black/80 px-1.5 py-0.5 text-xs font-semibold">
                          {video.duration}
                        </div>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="line-clamp-2 font-semibold text-white group-hover:text-purple-500">
                          {video.title}
                        </h3>
                        <div className="mt-1 flex items-center gap-2">
                          {video.channelAvatar.startsWith('http') ? (
                            <img
                              src={video.channelAvatar}
                              alt={video.channel}
                              className="h-5 w-5 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-xs font-bold text-white">
                              {video.channelAvatar}
                            </div>
                          )}
                          <span className="text-sm text-zinc-400">{video.channel}</span>
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
                          <span>{video.views} vistas</span>
                          <span>•</span>
                          <span>{video.uploadedAt}</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-start">
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                          className="rounded-lg p-2 text-zinc-400 opacity-0 transition-all hover:bg-zinc-800 hover:text-white group-hover:opacity-100"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-4 font-semibold">Acciones Rápidas</h3>
              <div className="space-y-2">
                <button className="flex w-full items-center gap-3 rounded-lg bg-zinc-800 px-4 py-3 text-sm font-medium transition-colors hover:bg-zinc-700">
                  <Play className="h-4 w-4" />
                  Reproducir todo
                </button>
                <button className="flex w-full items-center gap-3 rounded-lg bg-zinc-800 px-4 py-3 text-sm font-medium transition-colors hover:bg-zinc-700">
                  <Shuffle className="h-4 w-4" />
                  Modo aleatorio
                </button>
                <button className="flex w-full items-center gap-3 rounded-lg bg-zinc-800 px-4 py-3 text-sm font-medium transition-colors hover:bg-zinc-700">
                  <Plus className="h-4 w-4" />
                  Agregar videos
                </button>
                <button className="flex w-full items-center gap-3 rounded-lg bg-zinc-800 px-4 py-3 text-sm font-medium transition-colors hover:bg-zinc-700">
                  <Share2 className="h-4 w-4" />
                  Compartir playlist
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-4 font-semibold">Estadísticas</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Total de videos</span>
                  <span className="font-semibold">{playlistData.videoCount}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Duración total</span>
                  <span className="font-semibold">{playlistData.totalDuration}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Vistas totales</span>
                  <span className="font-semibold">{playlistData.totalViews}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Visibilidad</span>
                  <span className="flex items-center gap-1 font-semibold">
                    {getVisibilityIcon()}
                    {getVisibilityLabel()}
                  </span>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-4 font-semibold">Información</h3>
              <div className="space-y-2 text-sm text-zinc-400">
                <p>{playlistData.createdAt}</p>
                <p>{playlistData.updatedAt}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
