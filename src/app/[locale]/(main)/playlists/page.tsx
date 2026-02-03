'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ListVideo,
  Plus,
  Search,
  Play,
  Lock,
  Globe,
  MoreVertical,
  Eye,
  Video,
  Clock,
  Loader2,
} from 'lucide-react';
import { useState, useMemo } from 'react';
import Footer from '@/components/layout/Footer';
import { useMyPlaylists, useCreatePlaylist, useDeletePlaylist } from '@/hooks/usePlaylist';
import type { IPlaylistResponse } from '@/types/playlist.types';
import { PlaylistVisibility } from '@/types/playlist.types';

// Formatear duración
const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) {
    return `${hours}h ${minutes}min`;
  }
  return `${minutes}min`;
};

// Formatear vistas
const formatViews = (views: number): string => {
  if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
  if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
  return views.toString();
};

// Formatear fecha relativa
const formatRelativeDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Actualizada hoy';
  if (diffDays === 1) return 'Hace 1 día';
  if (diffDays < 7) return `Hace ${diffDays} días`;
  if (diffDays < 30) return `Hace ${Math.floor(diffDays / 7)} semanas`;
  return `Hace ${Math.floor(diffDays / 30)} meses`;
};

export default function PlaylistsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterVisibility, setFilterVisibility] = useState<'all' | 'public' | 'private'>('all');

  // Queries
  const { data: playlistsData, isLoading, error, refetch } = useMyPlaylists();
  const createPlaylist = useCreatePlaylist();
  const deletePlaylist = useDeletePlaylist();

  // Filtrar playlists
  const filteredPlaylists = useMemo(() => {
    const playlists = playlistsData?.data || [];
    return playlists.filter((playlist: IPlaylistResponse) => {
      const matchesSearch =
        playlist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (playlist.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
      const matchesVisibility =
        filterVisibility === 'all' ||
        (filterVisibility === 'public' && playlist.visibility === PlaylistVisibility.PUBLIC) ||
        (filterVisibility === 'private' && playlist.visibility === PlaylistVisibility.PRIVATE);
      return matchesSearch && matchesVisibility;
    });
  }, [playlistsData, searchQuery, filterVisibility]);

  const getVisibilityIcon = (visibility: PlaylistVisibility) => {
    switch (visibility) {
      case PlaylistVisibility.PUBLIC:
        return <Globe className="h-4 w-4" />;
      case PlaylistVisibility.PRIVATE:
        return <Lock className="h-4 w-4" />;
      case PlaylistVisibility.UNLISTED:
        return <Eye className="h-4 w-4" />;
      default:
        return <Lock className="h-4 w-4" />;
    }
  };

  const getVisibilityLabel = (visibility: PlaylistVisibility) => {
    switch (visibility) {
      case PlaylistVisibility.PUBLIC:
        return 'Pública';
      case PlaylistVisibility.PRIVATE:
        return 'Privada';
      case PlaylistVisibility.UNLISTED:
        return 'No listada';
      default:
        return 'Privada';
    }
  };

  const getVisibilityColor = (visibility: PlaylistVisibility) => {
    switch (visibility) {
      case PlaylistVisibility.PUBLIC:
        return 'bg-green-500/20 text-green-400';
      case PlaylistVisibility.PRIVATE:
        return 'bg-red-500/20 text-red-400';
      case PlaylistVisibility.UNLISTED:
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-red-500/20 text-red-400';
    }
  };

  // Estado de carga
  if (isLoading) {
    return (
      <div className="flex min-h-full w-full items-center justify-center bg-[#0a0a0a] text-white">
        <div className="text-center">
          <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-red-500" />
          <p className="text-gray-400">Cargando playlists...</p>
        </div>
      </div>
    );
  }

  // Estado de error
  if (error) {
    return (
      <div className="flex min-h-full w-full items-center justify-center bg-[#0a0a0a] text-white">
        <div className="text-center">
          <ListVideo className="mx-auto mb-4 h-16 w-16 text-gray-600" />
          <p className="mb-4 text-red-400">Error al cargar las playlists</p>
          <button
            onClick={() => refetch()}
            className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-500"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full w-full bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-[2000px] px-3 pt-20 pb-8 sm:px-4 sm:pt-24 sm:pb-12 md:px-6 md:pb-16 lg:px-8 lg:pb-20 xl:px-12">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">Mis Playlists</h1>
              <p className="mt-1 text-xs text-zinc-400 sm:mt-2 sm:text-sm">
                {filteredPlaylists.length} lista{filteredPlaylists.length !== 1 ? 's' : ''} de
                reproducción
              </p>
            </div>
            <button className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-500 sm:px-6 sm:py-3 sm:text-base">
              <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
              Nueva Playlist
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 space-y-4">
          {/* Search */}
          <div className="relative max-w-xl">
            <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Buscar playlists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900/50 py-3 pr-4 pl-10 text-white placeholder-zinc-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 focus:outline-none"
            />
          </div>

          {/* Visibility Filter */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilterVisibility('all')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filterVisibility === 'all'
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'
              }`}
            >
              Todas
            </button>
            <button
              onClick={() => setFilterVisibility('public')}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filterVisibility === 'public'
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'
              }`}
            >
              <Globe className="h-4 w-4" />
              Públicas
            </button>
            <button
              onClick={() => setFilterVisibility('private')}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filterVisibility === 'private'
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'
              }`}
            >
              <Lock className="h-4 w-4" />
              Privadas
            </button>
          </div>
        </div>

        {/* Playlists Grid */}
        {filteredPlaylists.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 md:gap-6 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {filteredPlaylists.map((playlist) => (
              <div
                key={playlist.id}
                className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-zinc-700 hover:shadow-lg"
              >
                <Link href={`/playlists/${playlist.id}`}>
                  {/* Thumbnail */}
                  <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex flex-col items-center">
                        <div className="mb-2 text-5xl font-bold text-white">
                          {playlist.videoCount}
                        </div>
                        <div className="flex items-center gap-1 text-sm font-semibold text-white/80">
                          <Video className="h-4 w-4" />
                          Videos
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:bg-black/40" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="rounded-full bg-red-600 p-4">
                        <Play className="h-6 w-6 fill-white text-white" />
                      </div>
                    </div>
                    {/* Visibility Badge */}
                    <div className="absolute top-2 right-2">
                      <div
                        className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium backdrop-blur-sm ${getVisibilityColor(
                          playlist.visibility
                        )}`}
                      >
                        {getVisibilityIcon(playlist.visibility)}
                        {getVisibilityLabel(playlist.visibility)}
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="line-clamp-1 font-semibold text-white group-hover:text-red-500">
                      {playlist.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
                      {playlist.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatDuration(playlist.totalDuration || 0)}
                      </div>
                      {playlist.visibility === PlaylistVisibility.PUBLIC && (
                        <>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {formatViews(playlist.viewCount || 0)} vistas
                          </div>
                        </>
                      )}
                      <span>•</span>
                      <span>{formatRelativeDate(String(playlist.updatedAt))}</span>
                    </div>
                  </div>
                </Link>

                {/* Actions Menu */}
                <div className="absolute top-2 right-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <button className="rounded-lg bg-black/60 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/80">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 py-16 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-zinc-800">
              <ListVideo className="h-10 w-10 text-zinc-600" />
            </div>
            <h3 className="text-lg font-semibold text-white">No se encontraron playlists</h3>
            <p className="mt-2 text-sm text-zinc-400">
              {searchQuery
                ? 'Intenta con otro término de búsqueda'
                : 'Crea tu primera playlist para organizar tus videos'}
            </p>
            {!searchQuery && (
              <button className="mt-6 inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-500">
                <Plus className="h-5 w-5" />
                Crear Playlist
              </button>
            )}
          </div>
        )}

        {/* Info Card */}
        <div className="mt-8 rounded-xl border border-blue-900/50 bg-blue-950/30 p-4">
          <div className="flex gap-3">
            <ListVideo className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-400" />
            <div>
              <h3 className="font-semibold text-blue-400">Organiza tus videos</h3>
              <p className="mt-1 text-sm text-blue-300/80">
                Las playlists te permiten agrupar videos por temas, guardar tus favoritos y
                compartir colecciones con otros usuarios. Puedes hacer tus playlists públicas,
                privadas o no listadas.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
