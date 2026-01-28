'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ListMusic,
  RefreshCw,
  Eye,
  Lock,
  Globe,
  Link2,
  Trash2,
  Search,
  Users,
  Video,
  ChevronLeft,
  ChevronRight,
  PlaySquare,
  Edit,
  LucideIcon,
  Settings,
} from 'lucide-react';
import { useAdminPlaylists, useAdminDeletePlaylist } from '@/hooks/usePlaylist';
import { PlaylistVisibility, PlaylistSortBy, SortOrder } from '@/types/playlist.types';

// --- INTERFACES ---
interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  colorClass: string;
  bgClass: string;
}

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
}

export default function AdminPlaylistsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [visibility, setVisibility] = useState<PlaylistVisibility | ''>('');
  const [sortBy, setSortBy] = useState<PlaylistSortBy>(PlaylistSortBy.CREATED_AT);
  const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.DESC);

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { data, isLoading, refetch } = useAdminPlaylists({
    page,
    limit: 20,
    search: search || undefined,
    visibility: visibility || undefined,
    sortBy,
    sortOrder,
  });

  const deletePlaylist = useAdminDeletePlaylist();

  const activePlaylist = useMemo(() => {
    if (!data?.data) return null;
    if (selectedId) return data.data.find((p) => p.id === selectedId) || null;
    return data.data[0] || null;
  }, [data, selectedId]);

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`¿Eliminar la playlist "${name}"? Esta acción no se puede deshacer.`)) {
      await deletePlaylist.mutateAsync(id);
      if (selectedId === id) setSelectedId(null);
    }
  };

  const getVisibilityConfig = (vis: PlaylistVisibility) => {
    switch (vis) {
      case PlaylistVisibility.PUBLIC:
        return {
          icon: Globe,
          color: 'text-green-400',
          bg: 'bg-green-500/20',
          border: 'border-green-500/20',
          label: 'Pública',
        };
      case PlaylistVisibility.PRIVATE:
        return {
          icon: Lock,
          color: 'text-red-400',
          bg: 'bg-red-500/20',
          border: 'border-red-500/20',
          label: 'Privada',
        };
      case PlaylistVisibility.UNLISTED:
        return {
          icon: Link2,
          color: 'text-yellow-400',
          bg: 'bg-yellow-500/20',
          border: 'border-yellow-500/20',
          label: 'No listada',
        };
      default:
        return {
          icon: Eye,
          color: 'text-zinc-400',
          bg: 'bg-zinc-500/20',
          border: 'border-zinc-500/20',
          label: 'Desconocido',
        };
    }
  };

  const totalPlaylists = data?.meta?.total || 0;

  return (
    // FIX SCROLL 1: Forzamos h-screen para que la pagina no crezca infinitamente
    <div className="flex h-screen w-full flex-col gap-6 overflow-hidden p-4 text-zinc-100 sm:p-6 lg:p-8">
      {/* FONDO */}
      <div className="pointer-events-none fixed inset-0 z-[-1]">
        <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-900/20 blur-[100px]" />
        <div className="absolute right-[-10%] bottom-[-10%] h-[500px] w-[500px] rounded-full bg-purple-900/10 blur-[100px]" />
      </div>

      {/* HEADER */}
      <div className="flex shrink-0 flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="flex items-center gap-3 text-3xl font-bold text-white">
            <span className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-2.5 text-indigo-400">
              <ListMusic className="h-6 w-6" />
            </span>
            Gestión de Playlists
          </h1>
          <p className="mt-1 ml-1 text-sm text-zinc-400 md:ml-16">
            Administra el contenido y visibilidad de la plataforma.
          </p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-900/20 transition-all hover:bg-indigo-500 active:scale-95 md:w-auto"
        >
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Actualizar Datos
        </button>
      </div>

      {/* KPIS */}
      <div className="grid shrink-0 grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Total Playlists"
          value={totalPlaylists}
          icon={ListMusic}
          colorClass="text-indigo-400"
          bgClass="bg-indigo-500/10"
        />
        <StatCard
          label="Públicas (Pág)"
          value={
            data?.data?.filter((p) => p.visibility === PlaylistVisibility.PUBLIC).length || '-'
          }
          icon={Globe}
          colorClass="text-green-400"
          bgClass="bg-green-500/10"
        />
        <StatCard
          label="Privadas (Pág)"
          value={
            data?.data?.filter((p) => p.visibility === PlaylistVisibility.PRIVATE).length || '-'
          }
          icon={Lock}
          colorClass="text-red-400"
          bgClass="bg-red-500/10"
        />
        <StatCard
          label="No Listadas (Pág)"
          value={
            data?.data?.filter((p) => p.visibility === PlaylistVisibility.UNLISTED).length || '-'
          }
          icon={Link2}
          colorClass="text-yellow-400"
          bgClass="bg-yellow-500/10"
        />
      </div>

      {/* CONSOLA PRINCIPAL - FIX SCROLL 2: flex-1 y min-h-0 es CLAVE para scroll anidado */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-white/5 bg-zinc-900/40 shadow-2xl backdrop-blur-xl lg:flex-row">
        {/* IZQUIERDA: LISTA */}
        {/* FIX SCROLL 3: flex flex-col h-full asegura que ocupe toda la altura disponible */}
        <div className="flex h-full w-full flex-col border-b border-white/5 bg-black/20 lg:w-[35%] lg:border-r lg:border-b-0 xl:w-[30%]">
          {/* HEADER LISTA (FIJO) - shrink-0 para que no se aplaste */}
          <div className="shrink-0 space-y-3 border-b border-white/5 p-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar playlist..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pr-4 pl-10 text-sm text-zinc-200 placeholder-zinc-600 transition-all outline-none focus:border-indigo-500/50 focus:bg-white/10"
              />
              <Search className="absolute top-2.5 left-3 h-4 w-4 text-zinc-500" />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <select
                value={visibility}
                onChange={(e) => setVisibility(e.target.value as PlaylistVisibility)}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-2 py-2 text-xs text-zinc-400 outline-none focus:border-indigo-500/50"
              >
                <option value="">Todas</option>
                <option value={PlaylistVisibility.PUBLIC}>Públicas</option>
                <option value={PlaylistVisibility.PRIVATE}>Privadas</option>
                <option value={PlaylistVisibility.UNLISTED}>Ocultas</option>
              </select>

              <div className="flex gap-1">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as PlaylistSortBy)}
                  className="flex-1 rounded-lg border border-white/10 bg-white/5 px-2 py-2 text-xs text-zinc-400 outline-none focus:border-indigo-500/50"
                >
                  <option value={PlaylistSortBy.CREATED_AT}>Fecha</option>
                  <option value={PlaylistSortBy.NAME}>Nombre</option>
                  <option value={PlaylistSortBy.VIEWS_COUNT}>Vistas</option>
                </select>
                <button
                  onClick={() =>
                    setSortOrder((prev) =>
                      prev === SortOrder.ASC ? SortOrder.DESC : SortOrder.ASC
                    )
                  }
                  className="rounded-lg border border-white/10 bg-white/5 px-2 text-zinc-400 hover:text-white"
                >
                  {sortOrder === SortOrder.ASC ? '↑' : '↓'}
                </button>
              </div>
            </div>
          </div>

          {/* LISTA ITEMS (SCROLLABLE) */}
          {/* FIX SCROLL 4: flex-1 y overflow-y-auto hace que ESTO sea lo único que scrollea a la izquierda */}
          <div className="custom-scrollbar flex-1 space-y-2 overflow-y-auto p-3">
            {isLoading ? (
              <div className="py-10 text-center text-sm text-zinc-500">Cargando...</div>
            ) : (
              data?.data?.map((playlist) => {
                const isActive = activePlaylist?.id === playlist.id;
                const visConfig = getVisibilityConfig(playlist.visibility);

                return (
                  <div
                    key={playlist.id}
                    onClick={() => setSelectedId(playlist.id)}
                    className={`group relative cursor-pointer overflow-hidden rounded-xl border p-3 transition-all ${
                      isActive
                        ? 'border-indigo-500/30 bg-indigo-500/10'
                        : 'border-transparent hover:border-white/10 hover:bg-white/5'
                    }`}
                  >
                    {isActive && (
                      <div className="absolute top-0 bottom-0 left-0 w-1 bg-indigo-500" />
                    )}
                    <div className="mb-1 flex items-start justify-between pl-2">
                      <h4
                        className={`truncate pr-2 text-sm font-bold ${isActive ? 'text-white' : 'text-zinc-300 group-hover:text-white'}`}
                      >
                        {playlist.name}
                      </h4>
                      <span
                        className={`flex-shrink-0 rounded-full border px-1.5 py-0.5 text-[10px] ${visConfig.bg} ${visConfig.color} ${visConfig.border}`}
                      >
                        {visConfig.label}
                      </span>
                    </div>
                    <p className="mb-2 truncate pl-2 text-xs text-zinc-500">
                      @{playlist.user?.username || 'Sin usuario'}
                    </p>
                    <div className="flex items-center gap-4 pl-2 text-[10px] text-zinc-600 group-hover:text-zinc-500">
                      <span className="flex items-center gap-1">
                        <Video className="h-3 w-3" /> {playlist.videosCount}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" /> {playlist.viewsCount}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* PAGINACIÓN (FIJO ABAJO) - shrink-0 */}
          {data && data.meta.totalPages > 1 && (
            <div className="flex shrink-0 items-center justify-between border-t border-white/5 bg-black/20 p-3 text-xs text-zinc-400">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={!data.meta.hasPrevious}
                className="rounded p-1.5 hover:bg-zinc-700 disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span>
                Pág {page} de {data.meta.totalPages}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={!data.meta.hasNext}
                className="rounded p-1.5 hover:bg-zinc-700 disabled:opacity-30"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* DERECHA: DETALLE (SCROLLABLE INDEPENDIENTE) */}
        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-gradient-to-br from-white/[0.02] to-black/40">
          <div className="pointer-events-none absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-indigo-500/5 blur-3xl" />

          {activePlaylist ? (
            <div className="custom-scrollbar relative z-10 flex-1 overflow-y-auto p-6 lg:p-10">
              {/* Header Info */}
              <div className="mb-10 flex flex-col items-start gap-6 sm:flex-row">
                <div className="flex h-40 w-full flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-zinc-800 shadow-2xl sm:h-32 sm:w-32">
                  {activePlaylist.thumbnailUrl ? (
                    <img
                      src={activePlaylist.thumbnailUrl}
                      alt="Cover"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <PlaySquare className="h-12 w-12 text-zinc-600" />
                  )}
                </div>
                <div className="w-full flex-1 pt-1">
                  <div className="flex items-start justify-between">
                    <h2 className="mb-2 text-3xl font-bold text-white">{activePlaylist.name}</h2>
                    <div className="hidden sm:block">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-bold tracking-wider uppercase ${getVisibilityConfig(activePlaylist.visibility).bg} ${getVisibilityConfig(activePlaylist.visibility).color} ${getVisibilityConfig(activePlaylist.visibility).border}`}
                      >
                        {getVisibilityConfig(activePlaylist.visibility).label}
                      </span>
                    </div>
                  </div>
                  <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
                    <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-xs font-medium text-zinc-300">
                      @{activePlaylist.user?.username}
                    </span>
                    <span>•</span>
                    <span>Creado el {new Date(activePlaylist.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="max-w-2xl text-sm leading-relaxed text-zinc-500">
                    {activePlaylist.description || 'Sin descripción disponible.'}
                  </p>
                </div>
              </div>

              {/* Métricas */}
              <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <MetricCard
                  label="Videos"
                  value={activePlaylist.videosCount}
                  icon={Video}
                  color="text-indigo-400"
                />
                <MetricCard
                  label="Vistas"
                  value={activePlaylist.viewsCount}
                  icon={Eye}
                  color="text-purple-400"
                />
                <MetricCard
                  label="Likes"
                  value={activePlaylist.likesCount}
                  icon={Users}
                  color="text-pink-400"
                />
              </div>

              {/* GESTIÓN (EDITAR) - ARRIBA */}
              <h3 className="mb-4 text-sm font-bold tracking-wider text-white uppercase opacity-80">
                Gestión
              </h3>
              <div className="mb-8 w-full rounded-xl border border-indigo-500/20 bg-indigo-950/10 p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
                      <Settings className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-indigo-100">Editar Playlist</h4>
                      <p className="text-sm text-indigo-300/60">
                        Modifica el contenido y los detalles de esta lista.
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/admin/playlists/${activePlaylist.id}`}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-900/20 transition-all hover:bg-indigo-500 active:scale-95 sm:w-auto"
                  >
                    <Edit className="h-4 w-4" />
                    Editar Detalles
                  </Link>
                </div>
              </div>

              {/* ZONA DE RIESGO (ELIMINAR) - ABAJO */}
              <h3 className="mb-4 text-sm font-bold tracking-wider text-white uppercase opacity-80">
                Zona de Riesgo
              </h3>
              <div className="w-full rounded-xl border border-red-900/20 bg-red-950/10 p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
                      <Trash2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-red-100">Eliminar esta Playlist</h4>
                      <p className="text-sm text-red-400/60">
                        Esta acción eliminará la lista y todo su contenido permanentemente.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(activePlaylist.id, activePlaylist.name)}
                    className="w-full rounded-lg bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/20 transition-all hover:bg-red-700 active:scale-95 sm:w-auto"
                  >
                    Eliminar Playlist
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center text-zinc-500">
              <ListMusic className="mb-4 h-16 w-16 opacity-20" />
              <p>Selecciona una playlist para ver los detalles</p>
            </div>
          )}
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #3f3f46;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #52525b;
        }
      `}</style>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, colorClass, bgClass }: StatCardProps) {
  return (
    <div
      className={`group flex items-center justify-between rounded-2xl border border-white/5 bg-zinc-900/40 p-5 backdrop-blur-md hover:border-${colorClass.split('-')[1]}/30 transition-colors`}
    >
      <div>
        <p className="text-xs font-bold tracking-wider text-zinc-500 uppercase">{label}</p>
        <p
          className={`mt-1 text-2xl font-bold text-white group-hover:${colorClass} transition-colors`}
        >
          {value}
        </p>
      </div>
      <div
        className={`h-10 w-10 rounded-lg ${bgClass} flex items-center justify-center ${colorClass}`}
      >
        <Icon className="h-5 w-5" />
      </div>
    </div>
  );
}

function MetricCard({ label, value, icon: Icon, color }: MetricCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/40 p-5">
      <div className={`absolute top-0 right-0 p-3 opacity-20 ${color}`}>
        <Icon className="h-6 w-6" />
      </div>
      <p className="mb-1 text-xs font-bold tracking-wider text-zinc-500 uppercase">{label}</p>
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
  );
}
