'use client';

import { use } from 'react';
import Link from 'next/link';
import {
  ListMusic,
  ChevronLeft,
  RefreshCw,
  Globe,
  Lock,
  Link2,
  Video,
  Eye,
  Heart,
  Calendar,
  User,
  Trash2,
  Edit,
  GripVertical,
  Play,
} from 'lucide-react';
import { usePlaylist, usePlaylistVideos, useAdminDeletePlaylist } from '@/hooks/usePlaylist';
import { PlaylistVisibility } from '@/types/playlist.types';
import { useRouter } from 'next/navigation';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function AdminPlaylistDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  
  const { data: playlist, isLoading, error, refetch } = usePlaylist(id);
  const { data: videosData, isLoading: videosLoading } = usePlaylistVideos(id, { limit: 50 });
  const deletePlaylist = useAdminDeletePlaylist();

  const handleDelete = async () => {
    if (confirm(`¿Eliminar la playlist "${playlist?.name}"? Esta acción no se puede deshacer.`)) {
      await deletePlaylist.mutateAsync(id);
      router.push('/admin/playlists');
    }
  };

  const getVisibilityIcon = (vis: PlaylistVisibility) => {
    switch (vis) {
      case PlaylistVisibility.PUBLIC:
        return <Globe className="w-5 h-5 text-green-400" />;
      case PlaylistVisibility.PRIVATE:
        return <Lock className="w-5 h-5 text-red-400" />;
      case PlaylistVisibility.UNLISTED:
        return <Link2 className="w-5 h-5 text-yellow-400" />;
      default:
        return <Eye className="w-5 h-5 text-zinc-400" />;
    }
  };

  const getVisibilityLabel = (vis: PlaylistVisibility) => {
    switch (vis) {
      case PlaylistVisibility.PUBLIC:
        return 'Pública - Visible para todos';
      case PlaylistVisibility.PRIVATE:
        return 'Privada - Solo el propietario puede ver';
      case PlaylistVisibility.UNLISTED:
        return 'No listada - Accesible solo con enlace';
      default:
        return vis;
    }
  };

  const getVisibilityColor = (vis: PlaylistVisibility) => {
    switch (vis) {
      case PlaylistVisibility.PUBLIC:
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case PlaylistVisibility.PRIVATE:
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case PlaylistVisibility.UNLISTED:
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default:
        return 'bg-zinc-500/20 text-zinc-400 border-zinc-500/30';
    }
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '--:--';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <RefreshCw className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (error || !playlist) {
    return (
      <div className="text-center py-12">
        <ListMusic className="w-12 h-12 mx-auto mb-3 text-red-500" />
        <h2 className="text-xl font-bold text-white mb-2">Playlist no encontrada</h2>
        <Link href="/admin/playlists" className="text-purple-400 hover:underline">
          Volver a Playlists
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-zinc-400 mb-2">
            <Link href="/admin/playlists" className="hover:text-white">
              Playlists
            </Link>
            <span>/</span>
            <span className="text-white">{playlist.name}</span>
          </div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <ListMusic className="w-7 h-7 text-purple-500" />
            {playlist.name}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Actualizar
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Eliminar
          </button>
        </div>
      </div>

      {/* Playlist Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Visibility Banner */}
          <div className={`rounded-xl border p-4 ${getVisibilityColor(playlist.visibility)}`}>
            <div className="flex items-center gap-3">
              {getVisibilityIcon(playlist.visibility)}
              <div>
                <h3 className="font-bold capitalize">{playlist.visibility}</h3>
                <p className="text-sm opacity-80">{getVisibilityLabel(playlist.visibility)}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
            <h2 className="text-lg font-bold text-white mb-4">Descripción</h2>
            <p className="text-zinc-400">
              {playlist.description || 'Sin descripción'}
            </p>
          </div>

          {/* Videos List */}
          <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Video className="w-5 h-5 text-purple-500" />
              Videos ({playlist.videosCount})
            </h2>
            
            {videosLoading ? (
              <div className="flex items-center justify-center py-8">
                <RefreshCw className="w-6 h-6 animate-spin text-purple-500" />
              </div>
            ) : videosData?.data && videosData.data.length > 0 ? (
              <div className="space-y-2">
                {videosData.data.map((item, index) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-3 bg-zinc-800/50 rounded-lg hover:bg-zinc-800 transition-colors"
                  >
                    <span className="text-sm text-zinc-500 w-6 text-center">
                      {index + 1}
                    </span>
                    
                    <div className="relative group">
                      {item.video?.thumbnailUrl ? (
                        <img
                          src={item.video.thumbnailUrl}
                          alt={item.video.title}
                          className="w-24 h-14 object-cover rounded"
                        />
                      ) : (
                        <div className="w-24 h-14 bg-zinc-700 rounded flex items-center justify-center">
                          <Video className="w-6 h-6 text-zinc-500" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded flex items-center justify-center">
                        <Play className="w-6 h-6 text-white" />
                      </div>
                      {item.video?.duration && (
                        <span className="absolute bottom-1 right-1 text-xs bg-black/80 text-white px-1 rounded">
                          {formatDuration(item.video.duration)}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-medium truncate">
                        {item.video?.title || 'Video no disponible'}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-zinc-500">
                        {item.video?.channel && (
                          <span>{item.video.channel.name}</span>
                        )}
                        <span>{item.video?.viewsCount?.toLocaleString() || 0} vistas</span>
                      </div>
                    </div>
                    
                    <span className={`text-xs px-2 py-1 rounded ${
                      item.video?.status === 'published' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-zinc-500/20 text-zinc-400'
                    }`}>
                      {item.video?.status || 'unknown'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-zinc-400">
                <Video className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>Esta playlist no tiene videos</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Thumbnail */}
          <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 overflow-hidden">
            {playlist.thumbnailUrl ? (
              <img
                src={playlist.thumbnailUrl}
                alt={playlist.name}
                className="w-full aspect-video object-cover"
              />
            ) : (
              <div className="w-full aspect-video bg-zinc-800 flex items-center justify-center">
                <ListMusic className="w-12 h-12 text-zinc-600" />
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
            <h2 className="text-lg font-bold text-white mb-4">Estadísticas</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-zinc-400">
                  <Video className="w-4 h-4" />
                  Videos
                </span>
                <span className="text-white font-bold">{playlist.videosCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-zinc-400">
                  <Eye className="w-4 h-4" />
                  Vistas
                </span>
                <span className="text-white font-bold">{playlist.viewsCount.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-zinc-400">
                  <Heart className="w-4 h-4" />
                  Likes
                </span>
                <span className="text-white font-bold">{playlist.likesCount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Owner */}
          <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
            <h2 className="text-lg font-bold text-white mb-4">Propietario</h2>
            <div className="flex items-center gap-3">
              {playlist.user?.avatarUrl ? (
                <img
                  src={playlist.user.avatarUrl}
                  alt={playlist.user.username}
                  className="w-10 h-10 rounded-full"
                />
              ) : (
                <div className="w-10 h-10 bg-zinc-700 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-zinc-500" />
                </div>
              )}
              <div>
                <p className="text-white font-medium">{playlist.user?.username || 'Usuario'}</p>
                <p className="text-xs text-zinc-500">ID: {playlist.userId}</p>
              </div>
            </div>
          </div>

          {/* Dates */}
          <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
            <h2 className="text-lg font-bold text-white mb-4">Fechas</h2>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-zinc-500">Creada</p>
                <p className="text-white flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-zinc-400" />
                  {new Date(playlist.createdAt).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">Actualizada</p>
                <p className="text-white flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-zinc-400" />
                  {new Date(playlist.updatedAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* ID */}
          <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
            <h2 className="text-lg font-bold text-white mb-2">ID de Playlist</h2>
            <p className="text-sm text-zinc-400 font-mono break-all">{playlist.id}</p>
          </div>
        </div>
      </div>

      {/* Back Link */}
      <Link
        href="/admin/playlists"
        className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Volver a Playlists
      </Link>
    </div>
  );
}
