'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ListMusic,
  Plus,
  RefreshCw,
  Eye,
  EyeOff,
  Link2,
  Globe,
  Lock,
  Users,
  Video,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Trash2,
  MoreVertical,
} from 'lucide-react';
import { useAdminPlaylists, useAdminDeletePlaylist } from '@/hooks/usePlaylist';
import { PlaylistVisibility, PlaylistSortBy, SortOrder } from '@/types/playlist.types';

export default function AdminPlaylistsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [visibility, setVisibility] = useState<PlaylistVisibility | ''>('');
  const [sortBy, setSortBy] = useState<PlaylistSortBy>(PlaylistSortBy.CREATED_AT);
  const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.DESC);

  const { data, isLoading, error, refetch } = useAdminPlaylists({
    page,
    limit: 20,
    search: search || undefined,
    visibility: visibility || undefined,
    sortBy,
    sortOrder,
  });

  const deletePlaylist = useAdminDeletePlaylist();

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`¿Eliminar la playlist "${name}"? Esta acción no se puede deshacer.`)) {
      await deletePlaylist.mutateAsync(id);
    }
  };

  const getVisibilityIcon = (vis: PlaylistVisibility) => {
    switch (vis) {
      case PlaylistVisibility.PUBLIC:
        return <Globe className="w-4 h-4 text-green-400" />;
      case PlaylistVisibility.PRIVATE:
        return <Lock className="w-4 h-4 text-red-400" />;
      case PlaylistVisibility.UNLISTED:
        return <Link2 className="w-4 h-4 text-yellow-400" />;
      default:
        return <Eye className="w-4 h-4 text-zinc-400" />;
    }
  };

  const getVisibilityLabel = (vis: PlaylistVisibility) => {
    switch (vis) {
      case PlaylistVisibility.PUBLIC:
        return 'Pública';
      case PlaylistVisibility.PRIVATE:
        return 'Privada';
      case PlaylistVisibility.UNLISTED:
        return 'No listada';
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

  // Cálculo de estadísticas
  const totalPlaylists = data?.meta?.total || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <ListMusic className="w-7 h-7 text-purple-500" />
            Gestión de Playlists
          </h1>
          <p className="text-zinc-400 mt-1">
            Administra todas las playlists de la plataforma
          </p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Actualizar
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <ListMusic className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-400">Total Playlists</p>
              <p className="text-2xl font-bold text-white">{totalPlaylists}</p>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <Globe className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-400">Públicas</p>
              <p className="text-2xl font-bold text-white">
                {data?.data?.filter(p => p.visibility === PlaylistVisibility.PUBLIC).length || '-'}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-500/20 rounded-lg">
              <Lock className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-400">Privadas</p>
              <p className="text-2xl font-bold text-white">
                {data?.data?.filter(p => p.visibility === PlaylistVisibility.PRIVATE).length || '-'}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-500/20 rounded-lg">
              <Link2 className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-400">No Listadas</p>
              <p className="text-2xl font-bold text-white">
                {data?.data?.filter(p => p.visibility === PlaylistVisibility.UNLISTED).length || '-'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-zinc-400" />
            <span className="text-sm text-zinc-400">Filtros:</span>
          </div>

          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Buscar por nombre..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-800 text-white rounded-lg pl-10 pr-4 py-2 text-sm border border-zinc-700 focus:border-purple-500 focus:outline-none"
            />
          </div>

          <select
            value={visibility}
            onChange={(e) => setVisibility(e.target.value as PlaylistVisibility | '')}
            className="bg-zinc-800 text-white rounded-lg px-3 py-2 text-sm border border-zinc-700 focus:border-purple-500 focus:outline-none"
          >
            <option value="">Todas las visibilidades</option>
            <option value={PlaylistVisibility.PUBLIC}>Públicas</option>
            <option value={PlaylistVisibility.PRIVATE}>Privadas</option>
            <option value={PlaylistVisibility.UNLISTED}>No listadas</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as PlaylistSortBy)}
            className="bg-zinc-800 text-white rounded-lg px-3 py-2 text-sm border border-zinc-700 focus:border-purple-500 focus:outline-none"
          >
            <option value={PlaylistSortBy.CREATED_AT}>Fecha creación</option>
            <option value={PlaylistSortBy.UPDATED_AT}>Última actualización</option>
            <option value={PlaylistSortBy.NAME}>Nombre</option>
            <option value={PlaylistSortBy.VIDEOS_COUNT}>Nº de videos</option>
            <option value={PlaylistSortBy.VIEWS_COUNT}>Nº de vistas</option>
            <option value={PlaylistSortBy.LIKES_COUNT}>Nº de likes</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as SortOrder)}
            className="bg-zinc-800 text-white rounded-lg px-3 py-2 text-sm border border-zinc-700 focus:border-purple-500 focus:outline-none"
          >
            <option value={SortOrder.DESC}>Descendente</option>
            <option value={SortOrder.ASC}>Ascendente</option>
          </select>
        </div>
      </div>

      {/* Playlists Table */}
      <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-8 h-8 animate-spin text-purple-500" />
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-400">
            Error al cargar playlists
          </div>
        ) : data?.data && data.data.length > 0 ? (
          <table className="w-full">
            <thead className="bg-zinc-800/50">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Playlist</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Usuario</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Visibilidad</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Videos</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Vistas</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Likes</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Creada</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {data.data.map((playlist) => (
                <tr key={playlist.id} className="hover:bg-zinc-800/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {playlist.thumbnailUrl ? (
                        <img
                          src={playlist.thumbnailUrl}
                          alt={playlist.name}
                          className="w-12 h-8 object-cover rounded"
                        />
                      ) : (
                        <div className="w-12 h-8 bg-zinc-700 rounded flex items-center justify-center">
                          <ListMusic className="w-4 h-4 text-zinc-500" />
                        </div>
                      )}
                      <div>
                        <Link
                          href={`/admin/playlists/${playlist.id}`}
                          className="text-white hover:text-purple-400 font-medium"
                        >
                          {playlist.name}
                        </Link>
                        {playlist.description && (
                          <p className="text-xs text-zinc-500 line-clamp-1 max-w-xs">
                            {playlist.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {playlist.user?.avatarUrl ? (
                        <img
                          src={playlist.user.avatarUrl}
                          alt={playlist.user.username}
                          className="w-6 h-6 rounded-full"
                        />
                      ) : (
                        <div className="w-6 h-6 bg-zinc-700 rounded-full flex items-center justify-center">
                          <Users className="w-3 h-3 text-zinc-500" />
                        </div>
                      )}
                      <span className="text-sm text-zinc-300">
                        {playlist.user?.username || 'Usuario'}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getVisibilityColor(playlist.visibility)}`}>
                      {getVisibilityIcon(playlist.visibility)}
                      {getVisibilityLabel(playlist.visibility)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-sm text-zinc-300">
                      <Video className="w-4 h-4 text-zinc-500" />
                      {playlist.videosCount}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-zinc-400">
                    {playlist.viewsCount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-sm text-zinc-400">
                    {playlist.likesCount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-sm text-zinc-400">
                    {new Date(playlist.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/admin/playlists/${playlist.id}`}
                        className="p-1.5 hover:bg-zinc-700 rounded-lg transition-colors"
                        title="Ver detalles"
                      >
                        <Eye className="w-4 h-4 text-zinc-400" />
                      </Link>
                      <button
                        onClick={() => handleDelete(playlist.id, playlist.name)}
                        className="p-1.5 hover:bg-zinc-700 rounded-lg transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-12 text-zinc-400">
            <ListMusic className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No hay playlists que coincidan con los filtros</p>
          </div>
        )}

        {/* Pagination */}
        {data && data.meta.totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-800">
            <div className="text-sm text-zinc-400">
              Página {page} de {data.meta.totalPages} ({data.meta.total} playlists)
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={!data.meta.hasPrevious}
                className="p-2 hover:bg-zinc-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPage(p => p + 1)}
                disabled={!data.meta.hasNext}
                className="p-2 hover:bg-zinc-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
