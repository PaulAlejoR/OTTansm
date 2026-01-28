'use client';

import { useState } from 'react';
import {
  List,
  Plus,
  Edit,
  Trash2,
  Play,
  Eye,
  EyeOff,
  Loader2,
  Search,
  RefreshCw,
  ListVideo,
  Globe,
  Video,
} from 'lucide-react';
import Link from 'next/link';
import {
  usePlaylists,
  usePlaylistsStats,
  useDeletePlaylist,
  useUpdatePlaylistVisibility,
} from '@/hooks/usePlaylist';
import {
  PlaylistVisibility,
  PlaylistSortBy,
  SortOrder,
  type IPlaylistQueryDto,
} from '@/types/playlist.types';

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

export default function PlaylistsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [visibilityFilter, setVisibilityFilter] = useState<PlaylistVisibility | ''>('');
  const [sortBy, setSortBy] = useState<PlaylistSortBy>(PlaylistSortBy.UPDATED_AT);
  const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.DESC);
  const [page, setPage] = useState(1);

  const queryParams: IPlaylistQueryDto = {
    page,
    limit: 12,
    search: searchQuery || undefined,
    visibility: visibilityFilter || undefined,
    sortBy,
    sortOrder,
  };

  const { data: playlistsData, isLoading, refetch } = usePlaylists(queryParams);
  const { data: stats } = usePlaylistsStats();
  const deleteMutation = useDeletePlaylist();
  const visibilityMutation = useUpdatePlaylistVisibility();

  const playlists = playlistsData?.data || [];
  const meta = playlistsData?.meta;

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`¿Estás seguro de eliminar la playlist "${name}"?`)) {
      try {
        await deleteMutation.mutateAsync(id);
      } catch (error) {
        console.error('Error deleting playlist:', error);
      }
    }
  };

  const handleToggleVisibility = async (id: string, currentVisibility: PlaylistVisibility) => {
    const newVisibility =
      currentVisibility === PlaylistVisibility.PUBLIC
        ? PlaylistVisibility.PRIVATE
        : PlaylistVisibility.PUBLIC;

    try {
      await visibilityMutation.mutateAsync({ id, data: { visibility: newVisibility } });
    } catch (error) {
      console.error('Error updating visibility:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Playlists</h1>
          <p className="mt-1 text-zinc-400">Organiza tu contenido en listas de reproducción</p>
        </div>
        <Link
          href="/admin/contenido/playlists/crear"
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-purple-500"
        >
          <Plus className="h-5 w-5" />
          Nueva Playlist
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="grid grid-cols-2 items-center rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div>
            <p className="text-sm text-zinc-400">Total Playlists</p>
            <p className="mt-2 text-2xl font-bold text-white">{stats?.totalPlaylists || 0}</p>
          </div>
          <div className="flex justify-end">
            <ListVideo className="h-10 w-10" />
          </div>
        </div>

        <div className="grid grid-cols-2 items-center rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div>
            <p className="text-sm text-zinc-400">Videos en Playlists</p>
            <p className="mt-2 text-2xl font-bold text-white">
              {stats?.totalVideosInPlaylists || 0}
            </p>
          </div>
          <div className="flex justify-end">
            <Video className="h-10 w-10 text-red-700" />
          </div>
        </div>

        <div className="grid grid-cols-2 items-center rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div>
            <p className="text-sm text-zinc-400">Públicas</p>
            <p className="mt-2 text-2xl font-bold text-green-400">{stats?.publicPlaylists || 0}</p>
          </div>
          <div className="flex justify-end">
            <Globe className="h-10 w-10 text-green-600" />
          </div>
        </div>

        <div className="grid grid-cols-2 items-center rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div>
            <p className="text-sm text-zinc-400">Total Vistas</p>
            <p className="mt-2 text-2xl font-bold text-purple-400">
              {stats?.totalViews?.toLocaleString() || 0}
            </p>
          </div>
          <div className="flex justify-end">
            <Eye className="h-10 w-10 text-purple-400" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <div className="flex flex-wrap gap-4">
          <div className="min-w-[200px] flex-1">
            <div className="relative">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Buscar playlists..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 py-2 pr-4 pl-10 text-white placeholder-zinc-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:outline-none"
              />
            </div>
          </div>
          <select
            value={visibilityFilter}
            onChange={(e) => {
              setVisibilityFilter(e.target.value as PlaylistVisibility | '');
              setPage(1);
            }}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
          >
            <option value="">Todas las visibilidades</option>
            <option value={PlaylistVisibility.PUBLIC}>Públicas</option>
            <option value={PlaylistVisibility.PRIVATE}>Privadas</option>
            <option value={PlaylistVisibility.UNLISTED}>No listadas</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as PlaylistSortBy)}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
          >
            <option value={PlaylistSortBy.UPDATED_AT}>Última actualización</option>
            <option value={PlaylistSortBy.CREATED_AT}>Fecha de creación</option>
            <option value={PlaylistSortBy.NAME}>Nombre</option>
            <option value={PlaylistSortBy.VIDEOS_COUNT}>Cantidad de videos</option>
            <option value={PlaylistSortBy.VIEWS_COUNT}>Vistas</option>
          </select>
          <button
            onClick={() =>
              setSortOrder(sortOrder === SortOrder.DESC ? SortOrder.ASC : SortOrder.DESC)
            }
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
          >
            {sortOrder === SortOrder.DESC ? '↓ Desc' : '↑ Asc'}
          </button>
          <button
            onClick={() => refetch()}
            className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white hover:bg-zinc-700"
          >
            <RefreshCw className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        </div>
      )}

      {/* Empty State */}
      {!isLoading && playlists.length === 0 && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-12 text-center">
          <List className="mx-auto h-12 w-12 text-zinc-600" />
          <p className="mt-4 text-lg font-medium text-white">No hay playlists</p>
          <p className="mt-2 text-zinc-400">
            {searchQuery
              ? 'No se encontraron playlists con esos criterios'
              : 'Crea tu primera playlist para organizar tu contenido'}
          </p>
          {!searchQuery && (
            <Link
              href="/admin/contenido/playlists/crear"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-semibold text-white hover:bg-purple-500"
            >
              <Plus className="h-5 w-5" />
              Crear Playlist
            </Link>
          )}
        </div>
      )}

      {/* Playlists Grid */}
      {!isLoading && playlists.length > 0 && (
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
          {playlists.map((playlist) => (
            <div
              key={playlist.id}
              className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-zinc-700"
            >
              <div className="relative flex aspect-video items-center justify-center bg-zinc-800">
                {playlist.thumbnailUrl ? (
                  <img
                    src={playlist.thumbnailUrl}
                    alt={playlist.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <List className="h-12 w-12 text-zinc-600" />
                )}
                <div className="absolute right-2 bottom-2 flex items-center gap-1 rounded bg-black/70 px-2 py-1 text-xs text-white">
                  <Play className="h-3 w-3" />
                  {playlist.videosCount} videos
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-bold text-white">{playlist.name}</h3>
                    {playlist.description && (
                      <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
                        {playlist.description}
                      </p>
                    )}
                    <div className="mt-2 flex items-center gap-3 text-sm text-zinc-400">
                      <span>{playlist.viewsCount?.toLocaleString() || 0} vistas</span>
                      <span>{playlist.likesCount || 0} likes</span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${VISIBILITY_COLORS[playlist.visibility].bg} ${VISIBILITY_COLORS[playlist.visibility].text}`}
                  >
                    {VISIBILITY_LABELS[playlist.visibility]}
                  </span>
                </div>
                {playlist.user && (
                  <div className="mt-3 flex items-center gap-2 text-sm text-zinc-500">
                    {playlist.user.avatarUrl && (
                      <img src={playlist.user.avatarUrl} alt="" className="h-5 w-5 rounded-full" />
                    )}
                    <span>{playlist.user.username}</span>
                  </div>
                )}
                <div className="mt-4 flex gap-2">
                  <Link
                    href={`/admin/contenido/playlists/${playlist.id}`}
                    className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-center text-sm text-white transition-colors hover:bg-zinc-700"
                  >
                    Ver
                  </Link>
                  <Link
                    href={`/admin/contenido/playlists/${playlist.id}/editar`}
                    className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
                    title="Editar"
                  >
                    <Edit className="h-4 w-4" />
                  </Link>
                  <button
                    onClick={() => handleToggleVisibility(playlist.id, playlist.visibility)}
                    className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
                    title={
                      playlist.visibility === PlaylistVisibility.PUBLIC
                        ? 'Hacer privada'
                        : 'Hacer pública'
                    }
                    disabled={visibilityMutation.isPending}
                  >
                    {playlist.visibility === PlaylistVisibility.PUBLIC ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(playlist.id, playlist.name)}
                    className="rounded-lg border border-red-700 bg-red-600/20 p-2 text-red-400 transition-colors hover:bg-red-600/30"
                    title="Eliminar"
                    disabled={deleteMutation.isPending}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={!meta.hasPrevious}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700 disabled:opacity-50 disabled:hover:bg-zinc-800"
          >
            Anterior
          </button>
          <span className="px-4 text-zinc-400">
            Página {meta.page} de {meta.totalPages}
          </span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={!meta.hasNext}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700 disabled:opacity-50 disabled:hover:bg-zinc-800"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
