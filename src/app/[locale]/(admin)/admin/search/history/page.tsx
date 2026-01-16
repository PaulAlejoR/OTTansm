'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  Search,
  Loader2,
  RefreshCw,
  Clock,
  User,
  Trash2,
  Calendar,
  Filter,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';
import { useSearchHistory, useClearSearchHistory } from '@/hooks/useSearch';
import { ISearchHistoryItem } from '@/types/search.types';

// Mock user token - replace with actual auth
const USER_TOKEN = 'user-token';

export default function SearchHistoryPage() {
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [searchFilter, setSearchFilter] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const {
    data: history,
    isLoading,
    refetch,
  } = useSearchHistory({ page, limit }, USER_TOKEN);

  const clearHistoryMutation = useClearSearchHistory();

  const filteredData = history?.history?.filter((item: ISearchHistoryItem) =>
    item.query.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getRelativeTime = (dateString: string | undefined): string => {
    if (!dateString) return '-';
    const now = new Date();
    const then = new Date(dateString);
    const diff = now.getTime() - then.getTime();
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Ahora mismo';
    if (minutes < 60) return `Hace ${minutes} min`;
    if (hours < 24) return `Hace ${hours}h`;
    if (days < 7) return `Hace ${days} días`;
    return formatDate(dateString);
  };

  const handleClearHistory = async () => {
    try {
      await clearHistoryMutation.mutateAsync(USER_TOKEN);
      refetch();
      setShowDeleteModal(false);
    } catch (error) {
      console.error('Error clearing history:', error);
    }
  };

  const totalPages = history
    ? Math.ceil(history.total / history.limit)
    : 1;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/search"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white">Historial de Búsquedas</h1>
          <p className="text-zinc-400">Gestión del historial de búsquedas de usuarios</p>
        </div>
        <button
          onClick={() => setShowDeleteModal(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-red-400 hover:bg-red-500/20"
        >
          <Trash2 className="h-4 w-4" />
          Limpiar historial
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-purple-500/20 p-2">
              <Search className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {history?.total ?? 0}
              </p>
              <p className="text-sm text-zinc-400">Total búsquedas</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-500/20 p-2">
              <User className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {history?.history?.length ?? 0}
              </p>
              <p className="text-sm text-zinc-400">En esta página</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-500/20 p-2">
              <Clock className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {history?.history?.[0] ? getRelativeTime(history.history[0].searchedAt) : '-'}
              </p>
              <p className="text-sm text-zinc-400">Última búsqueda</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Filtrar por query..."
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 py-2 pl-10 pr-4 text-white placeholder-zinc-400 focus:border-purple-500 focus:outline-none"
          />
        </div>

        <button className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700">
          <Filter className="h-4 w-4" />
          Filtros
        </button>

        <button
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
        >
          <RefreshCw className="h-4 w-4" />
          Actualizar
        </button>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        </div>
      )}

      {/* History List */}
      {!isLoading && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
          <div className="divide-y divide-zinc-800">
            {filteredData?.map((item: ISearchHistoryItem) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 transition-colors hover:bg-zinc-800/30"
              >
                <div className="rounded-lg bg-zinc-800 p-2">
                  <Search className="h-5 w-5 text-zinc-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate">{item.query}</p>
                  <div className="flex items-center gap-3 text-sm text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {item.timestamp ? new Date(item.timestamp).toLocaleTimeString() : '-'}
                    </span>
                    {item.filters && Object.keys(item.filters).length > 0 && (
                      <span className="flex items-center gap-1">
                        <Filter className="h-3 w-3" />
                        {Object.keys(item.filters).length} filtros
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-white">
                    {item.resultsCount ?? 0} resultados
                  </p>
                  <p className="flex items-center justify-end gap-1 text-xs text-zinc-500">
                    <Calendar className="h-3 w-3" />
                    {getRelativeTime(item.searchedAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredData?.length === 0 && (
            <div className="py-12 text-center text-zinc-500">
              {searchFilter
                ? 'No se encontraron búsquedas que coincidan'
                : 'No hay historial de búsquedas'}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-3">
              <p className="text-sm text-zinc-400">
                Página {page} de {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="mx-4 w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-red-500/20 p-2">
                <Trash2 className="h-6 w-6 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Limpiar Historial</h3>
            </div>
            <p className="mb-6 text-zinc-400">
              ¿Estás seguro de que quieres eliminar todo el historial de búsquedas? Esta
              acción no se puede deshacer.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
              >
                Cancelar
              </button>
              <button
                onClick={handleClearHistory}
                disabled={clearHistoryMutation.isPending}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50"
              >
                {clearHistoryMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
                Eliminar todo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
