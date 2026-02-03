'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Clock,
  Film,
  CheckCircle2,
  Calendar,
  Search,
  Trash2,
  Play,
  Loader2,
} from 'lucide-react';
import {
  useWatchHistory,
  useDeleteFromWatchHistory,
  useClearWatchHistory,
} from '@/hooks/api/useAnalytics';
import { useAuth } from '@/hooks/useAuth';
import type { IWatchHistory } from '@/types/analytics.types';

const FILTERS = ['Todos', 'Hoy', 'Esta Semana', 'Este Mes'];

// Formatear duración
const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${minutes}:${String(secs).padStart(2, '0')}`;
};

// Formatear fecha relativa
const formatRelativeDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Hoy';
  if (diffDays === 1) return 'Ayer';
  if (diffDays < 7) return `Hace ${diffDays} días`;
  if (diffDays < 30) return `Hace ${Math.floor(diffDays / 7)} semanas`;
  return date.toLocaleDateString('es', { day: 'numeric', month: 'short' });
};

// Filtrar por período
const filterByPeriod = (items: IWatchHistory[], filter: string): IWatchHistory[] => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

  return items.filter((item) => {
    const dateValue = item.lastWatchedAt || item.updatedAt || new Date().toISOString();
    const itemDate = new Date(dateValue);
    switch (filter) {
      case 'Hoy':
        return itemDate >= today;
      case 'Esta Semana':
        return itemDate >= weekAgo;
      case 'Este Mes':
        return itemDate >= monthAgo;
      default:
        return true;
    }
  });
};

export default function HistoryPage() {
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  // Auth
  const { token, isAuthenticated } = useAuth();

  // Queries
  const {
    data: historyData,
    isLoading,
    error,
    refetch,
  } = useWatchHistory({ limit: 50 }, token || '', isAuthenticated);

  // Mutations
  const deleteFromHistory = useDeleteFromWatchHistory(token || '');
  const clearHistory = useClearWatchHistory(token || '');

  // Procesar datos
  const historyItems = useMemo(() => {
    const items = historyData?.history || [];
    let filtered = filterByPeriod(items, activeFilter);

    if (searchQuery) {
      filtered = filtered.filter((item) =>
        item.video?.title?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [historyData, activeFilter, searchQuery]);

  // Calcular estadísticas
  const stats = useMemo(() => {
    const items = historyData?.history || [];
    const totalVideos = items.length;
    const completedVideos = items.filter((item) => item.completed).length;
    const totalSeconds = items.reduce((acc, item) => acc + (item.watchTimeSeconds || 0), 0);
    const totalHours = Math.floor(totalSeconds / 3600);

    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisWeek = items.filter((item) => {
      const dateValue = item.lastWatchedAt || item.updatedAt || new Date().toISOString();
      return new Date(dateValue) >= weekAgo;
    }).length;

    return [
      { label: 'Videos Vistos', value: String(totalVideos), icon: Film, color: 'text-gray-200' },
      {
        label: 'Completados',
        value: String(completedVideos),
        icon: CheckCircle2,
        color: 'text-white',
      },
      { label: 'Horas Totales', value: String(totalHours), icon: Clock, color: 'text-white' },
      { label: 'Esta Semana', value: String(thisWeek), icon: Calendar, color: 'text-red-500' },
    ];
  }, [historyData]);

  // Handlers
  const handleDeleteItem = async (videoId: string) => {
    await deleteFromHistory.mutateAsync(videoId);
  };

  const handleClearAll = async () => {
    if (confirm('¿Estás seguro de que deseas borrar todo el historial?')) {
      await clearHistory.mutateAsync();
    }
  };

  // Estado de carga
  if (isLoading) {
    return (
      <div className="flex min-h-full w-full items-center justify-center bg-[#0a0a0a]">
        <div className="text-center">
          <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-violet-500" />
          <p className="text-gray-400">Cargando historial...</p>
        </div>
      </div>
    );
  }

  // Estado de error
  if (error) {
    return (
      <div className="flex min-h-full w-full items-center justify-center bg-[#0a0a0a]">
        <div className="text-center">
          <p className="mb-4 text-red-400">Error al cargar el historial</p>
          <button
            onClick={() => refetch()}
            className="rounded-lg bg-violet-600 px-4 py-2 text-white hover:bg-violet-500"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full w-full bg-[#0a0a0a] px-3 pt-20 pb-8 text-white sm:px-4 sm:pt-24 sm:pb-12 md:px-6 md:pb-16 lg:px-8 xl:px-12">
      <div className="mx-auto max-w-[2000px] space-y-6 sm:space-y-8">
        {/* 1. Header y Botón Volver */}
        <div>
          <Link
            href="/perfil"
            className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/5 bg-[#16181c] px-4 py-2 text-sm text-gray-400 transition-all hover:border-white/20 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver al Perfil</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="rounded-full bg-white p-1.5 text-black sm:p-2">
              <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <h1 className="text-2xl font-bold sm:text-3xl">Historial de Visualización</h1>
          </div>
          <p className="mt-2 ml-0 text-sm text-gray-400 sm:ml-14 sm:text-base">
            Todo el contenido que has visto
          </p>
        </div>

        {/* 2. Tarjetas de Estadísticas */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex h-32 flex-col justify-between rounded-2xl border border-white/5 bg-[#111317] p-6"
            >
              <div className="flex items-start gap-3">
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
                <span className="text-sm font-medium text-white">{stat.label}</span>
              </div>
              <span className="text-4xl font-bold text-white">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* 3. Barra de Búsqueda y Filtros */}
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/5 bg-[#111317] p-4 md:flex-row">
          <div className="flex w-full flex-col items-center gap-4 md:w-auto md:flex-row">
            {/* Input Buscador */}
            <div className="relative w-full md:w-64">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Buscar en el historial..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#0a0a0a] py-2 pr-4 pl-10 text-sm text-white placeholder-gray-500 transition-colors focus:border-violet-500 focus:outline-none"
              />
            </div>

            {/* Filtros */}
            <div className="no-scrollbar flex w-full items-center gap-2 overflow-x-auto pb-2 md:w-auto md:pb-0">
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-all ${
                    activeFilter === filter
                      ? 'bg-violet-600 text-white'
                      : 'border border-white/10 bg-[#0a0a0a] text-gray-400 hover:border-white/30 hover:text-white'
                  } `}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleClearAll}
            disabled={clearHistory.isPending || historyItems.length === 0}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-500/20 bg-red-900/20 px-4 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-900/40 disabled:cursor-not-allowed disabled:opacity-50 md:w-auto"
          >
            {clearHistory.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
            Borrar Todo
          </button>
        </div>

        {/* 4. Lista de Videos */}
        {historyItems.length === 0 ? (
          <div className="py-16 text-center">
            <Clock className="mx-auto mb-4 h-16 w-16 text-gray-600" />
            <h3 className="mb-2 text-xl font-bold text-white">No hay historial</h3>
            <p className="mb-6 text-gray-400">
              {searchQuery
                ? 'No se encontraron videos con ese término'
                : 'Los videos que veas aparecerán aquí'}
            </p>
            <Link
              href="/explorar"
              className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-violet-500"
            >
              <Play className="h-5 w-5" />
              Explorar contenido
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {historyItems.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col gap-6 rounded-2xl border border-white/5 bg-[#111317] p-4 transition-all hover:border-white/10 md:flex-row"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl md:w-64">
                  {item.video?.thumbnailUrl ? (
                    <Image
                      src={item.video.thumbnailUrl}
                      alt={item.video?.title || 'Video'}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-900 to-violet-600">
                      <Play className="h-12 w-12 text-white/50" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/20" />

                  <span className="absolute right-2 bottom-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-bold text-white">
                    {formatDuration((item.durationSeconds ?? 0) - item.progressSeconds)}
                  </span>

                  <div className="absolute bottom-0 left-0 h-1 w-full bg-gray-700">
                    <div
                      className="h-full rounded-r-full bg-red-600"
                      style={{
                        width: `${Math.round((item.progressSeconds / (item.durationSeconds ?? 1)) * 100)}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Información */}
                <div className="flex flex-1 flex-col justify-between py-1">
                  <div>
                    <h3 className="mb-1 text-lg font-bold text-white transition-colors group-hover:text-violet-400">
                      {item.video?.title || 'Video sin título'}
                    </h3>
                    <p className="mb-3 text-sm text-gray-400">
                      {item.video?.channel?.name || 'Canal desconocido'}
                    </p>

                    <div className="flex items-center gap-3 text-xs font-medium">
                      {item.video?.category && (
                        <span className="rounded border border-violet-500/30 bg-violet-500/20 px-2 py-1 text-violet-300">
                          {item.video.category.name}
                        </span>
                      )}
                      <span className="text-gray-500">
                        {formatRelativeDate(
                          item.lastWatchedAt || item.updatedAt || new Date().toISOString()
                        )}
                      </span>
                      <span className="text-gray-500">
                        {Math.round((item.progressSeconds / (item.durationSeconds ?? 1)) * 100)}%
                        visto
                      </span>
                      {item.completed && (
                        <span className="flex items-center gap-1 text-green-400">
                          <CheckCircle2 className="h-3 w-3" />
                          Completado
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="mt-4 flex items-center gap-3 md:mt-0">
                    <Link
                      href={`/videos/${item.video?.slug || item.videoId}`}
                      className="flex items-center gap-2 rounded-lg bg-[#006fee] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition-colors hover:bg-[#005bc4]"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      {item.completed ? 'Ver de nuevo' : 'Continuar viendo'}
                    </Link>
                    <button
                      onClick={() => handleDeleteItem(item.videoId)}
                      disabled={deleteFromHistory.isPending}
                      className="flex items-center gap-2 rounded-lg border border-red-500/10 bg-red-900/10 px-4 py-2 text-sm font-medium text-red-500 transition-colors hover:border-red-500/30 hover:bg-red-900/30 disabled:opacity-50"
                    >
                      {deleteFromHistory.isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
