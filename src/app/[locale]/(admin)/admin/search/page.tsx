'use client';

import { useState } from 'react';
import {
  Search,
  TrendingUp,
  Clock,
  BarChart3,
  RefreshCw,
  Loader2,
  AlertCircle,
  Activity,
  Database,
  Zap,
  ArrowUp,
  ArrowDown,
  Minus,
  Sparkles,
  XCircle,
  CheckCircle,
  ChevronRight,
  History,
  FileQuestion,
  PieChart,
} from 'lucide-react';
import Link from 'next/link';
import {
  useAdminSearchStats,
  useAdminSearchAnalytics,
  useAdminNoResultsQueries,
  useTrendingSearches,
  useAdminReindex,
} from '@/hooks/useSearch';
import { useAuth } from '@/hooks/useAuth';
import { TrendingPeriod, TrendDirection } from '@/types/search.types';

export default function AdminSearchPage() {
  const { token } = useAuth();
  const [period, setPeriod] = useState<TrendingPeriod>(TrendingPeriod.DAY);

  // Queries
  const {
    data: stats,
    isLoading: statsLoading,
    error: statsError,
    refetch: refetchStats,
  } = useAdminSearchStats(token ?? undefined);
  const { data: analytics, isLoading: analyticsLoading } = useAdminSearchAnalytics(
    { period, limit: 100 },
    token ?? undefined
  );
  const { data: noResults, isLoading: noResultsLoading } = useAdminNoResultsQueries(
    { period, limit: 100 },
    token ?? undefined
  );
  const { data: trending, isLoading: trendingLoading } = useTrendingSearches({
    period,
    limit: 100,
  });

  // Mutations
  const reindexMutation = useAdminReindex();

  const handleReindex = async () => {
    if (
      confirm(
        '¿Estás seguro de que deseas reindexar todo el contenido? Este proceso puede tardar varios minutos.'
      )
    ) {
      try {
        await reindexMutation.mutateAsync(token!);
        alert('Reindexación iniciada correctamente');
      } catch (_error) {
        alert('Error al iniciar reindexación');
      }
    }
  };

  const _isLoading = statsLoading || analyticsLoading || noResultsLoading || trendingLoading;

  if (statsLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        <span className="ml-3 text-zinc-400">Cargando estadísticas de búsqueda...</span>
      </div>
    );
  }

  if (statsError) {
    return (
      <div className="py-12 text-center">
        <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
        <h3 className="mt-4 text-lg font-medium text-white">Error al cargar estadísticas</h3>
        <p className="mt-2 text-sm text-zinc-400">{(statsError as Error).message}</p>
        <button
          onClick={() => refetchStats()}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-500"
        >
          <RefreshCw className="h-4 w-4" />
          Reintentar
        </button>
      </div>
    );
  }

  const getIndexHealthColor = (status?: string) => {
    switch (status) {
      case 'green':
        return 'text-green-500';
      case 'yellow':
        return 'text-yellow-500';
      case 'red':
        return 'text-red-500';
      default:
        return 'text-zinc-400';
    }
  };

  const getTrendIcon = (trend: TrendDirection) => {
    switch (trend) {
      case TrendDirection.UP:
        return <ArrowUp className="h-4 w-4 text-green-500" />;
      case TrendDirection.DOWN:
        return <ArrowDown className="h-4 w-4 text-red-500" />;
      case TrendDirection.STABLE:
        return <Minus className="h-4 w-4 text-zinc-400" />;
      case TrendDirection.NEW:
        return <Sparkles className="h-4 w-4 text-yellow-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Administración de Búsqueda</h1>
          <p className="text-zinc-400">Gestión del índice de búsqueda y análisis de queries</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Period selector */}
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as TrendingPeriod)}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white focus:border-purple-500 focus:outline-none"
          >
            <option value={TrendingPeriod.HOUR}>Última hora</option>
            <option value={TrendingPeriod.DAY}>Hoy</option>
            <option value={TrendingPeriod.WEEK}>Esta semana</option>
            <option value={TrendingPeriod.MONTH}>Este mes</option>
          </select>

          {/* Reindex button */}
          <button
            onClick={handleReindex}
            disabled={reindexMutation.isPending}
            className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-500 disabled:opacity-50"
          >
            {reindexMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            Reindexar
          </button>
        </div>
      </div>

      {/* Quick Navigation */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/admin/search/trending"
          className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-purple-500/50 hover:bg-zinc-800/50"
        >
          <div className="rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 p-3">
            <TrendingUp className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-white">Trending</p>
            <p className="text-sm text-zinc-400">Búsquedas populares</p>
          </div>
          <ChevronRight className="h-5 w-5 text-zinc-500 transition-colors group-hover:text-purple-400" />
        </Link>

        <Link
          href="/admin/search/analytics"
          className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-purple-500/50 hover:bg-zinc-800/50"
        >
          <div className="rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 p-3">
            <PieChart className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-white">Analytics</p>
            <p className="text-sm text-zinc-400">Análisis detallado</p>
          </div>
          <ChevronRight className="h-5 w-5 text-zinc-500 transition-colors group-hover:text-purple-400" />
        </Link>

        <Link
          href="/admin/search/no-results"
          className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-purple-500/50 hover:bg-zinc-800/50"
        >
          <div className="rounded-lg bg-gradient-to-br from-red-600 to-orange-600 p-3">
            <FileQuestion className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-white">Sin Resultados</p>
            <p className="text-sm text-zinc-400">Queries fallidos</p>
          </div>
          <ChevronRight className="h-5 w-5 text-zinc-500 transition-colors group-hover:text-purple-400" />
        </Link>

        <Link
          href="/admin/search/history"
          className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-purple-500/50 hover:bg-zinc-800/50"
        >
          <div className="rounded-lg bg-gradient-to-br from-green-600 to-emerald-600 p-3">
            <History className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-white">Historial</p>
            <p className="text-sm text-zinc-400">Gestión de historial</p>
          </div>
          <ChevronRight className="h-5 w-5 text-zinc-500 transition-colors group-hover:text-purple-400" />
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Búsquedas"
          value={formatNumber(stats?.totalSearches ?? 0)}
          icon={Search}
          color="from-blue-600 to-cyan-600"
        />
        <StatsCard
          title="Queries Únicos"
          value={formatNumber(stats?.uniqueQueries ?? 0)}
          icon={BarChart3}
          color="from-purple-600 to-pink-600"
        />
        <StatsCard
          title="Promedio Resultados"
          value={(stats?.averageResultsPerQuery ?? 0).toFixed(1)}
          icon={Activity}
          color="from-green-600 to-emerald-600"
        />
        <StatsCard
          title="Tiempo Promedio"
          value={`${stats?.averageSearchTime ?? 0}ms`}
          icon={Clock}
          color="from-orange-600 to-red-600"
        />
      </div>

      {/* Index Health */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
          <Database className="h-5 w-5" />
          Estado del Índice
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg bg-zinc-800/50 p-4">
            <p className="text-sm text-zinc-400">Estado</p>
            <div className="mt-1 flex items-center gap-2">
              {stats?.indexHealth?.status === 'green' ? (
                <CheckCircle className="h-5 w-5 text-green-500" />
              ) : stats?.indexHealth?.status === 'red' ? (
                <XCircle className="h-5 w-5 text-red-500" />
              ) : (
                <AlertCircle className="h-5 w-5 text-yellow-500" />
              )}
              <span
                className={`font-medium capitalize ${getIndexHealthColor(stats?.indexHealth?.status)}`}
              >
                {stats?.indexHealth?.status ?? 'Desconocido'}
              </span>
            </div>
          </div>
          <div className="rounded-lg bg-zinc-800/50 p-4">
            <p className="text-sm text-zinc-400">Documentos</p>
            <p className="mt-1 text-xl font-semibold text-white">
              {formatNumber(stats?.indexHealth?.documentsCount ?? 0)}
            </p>
          </div>
          <div className="rounded-lg bg-zinc-800/50 p-4">
            <p className="text-sm text-zinc-400">Tamaño del Índice</p>
            <p className="mt-1 text-xl font-semibold text-white">
              {stats?.indexHealth?.indexSize ?? 'N/A'}
            </p>
          </div>
          <div className="rounded-lg bg-zinc-800/50 p-4">
            <p className="text-sm text-zinc-400">Última Reindexación</p>
            <p className="mt-1 text-xl font-semibold text-white">
              {stats?.indexHealth?.lastReindexAt
                ? new Date(stats.indexHealth.lastReindexAt).toLocaleDateString()
                : 'Nunca'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Trending Searches */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <TrendingUp className="h-5 w-5" />
            Búsquedas Trending
          </h2>
          {trendingLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
            </div>
          ) : (
            <div className="space-y-2">
              {trending?.data?.slice(0, 10).map((item, index) => (
                <div
                  key={item.query}
                  className="flex items-center justify-between rounded-lg bg-zinc-800/50 p-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-700 text-xs font-medium text-zinc-300">
                      {item.rank ?? index + 1}
                    </span>
                    <span className="text-white">{item.query}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-zinc-400">{formatNumber(item.count)}</span>
                    {getTrendIcon(item.trend)}
                    {item.changePercent !== undefined && (
                      <span
                        className={`text-xs ${item.changePercent > 0 ? 'text-green-500' : item.changePercent < 0 ? 'text-red-500' : 'text-zinc-400'}`}
                      >
                        {item.changePercent > 0 ? '+' : ''}
                        {item.changePercent}%
                      </span>
                    )}
                  </div>
                </div>
              ))}
              {(!trending?.data || trending.data.length === 0) && (
                <p className="py-4 text-center text-zinc-500">No hay datos disponibles</p>
              )}
            </div>
          )}
        </div>

        {/* No Results Queries */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <XCircle className="h-5 w-5 text-red-500" />
            Búsquedas sin Resultados
          </h2>
          {noResultsLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
            </div>
          ) : (
            <div className="space-y-2">
              {noResults?.data?.slice(0, 10).map((item) => (
                <div
                  key={item.query}
                  className="flex items-center justify-between rounded-lg bg-zinc-800/50 p-3"
                >
                  <span className="text-white">{item.query}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-zinc-400">{item.count}x</span>
                    <span className="text-xs text-zinc-500">
                      {new Date(item.lastSearchedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
              {(!noResults?.data || noResults.data.length === 0) && (
                <p className="py-4 text-center text-zinc-500">No hay búsquedas sin resultados</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Analytics */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
          <BarChart3 className="h-5 w-5" />
          Análisis de Búsquedas
        </h2>
        {analyticsLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Top Queries */}
            <div>
              <h3 className="mb-3 text-sm font-medium text-zinc-400">Top Queries</h3>
              <div className="space-y-2">
                {analytics?.topQueries?.slice(0, 5).map((item, index) => (
                  <div
                    key={item.query}
                    className="flex items-center justify-between rounded-lg bg-zinc-800/50 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-600 text-xs font-medium text-white">
                        {index + 1}
                      </span>
                      <span className="text-white">{item.query}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-white">{formatNumber(item.count)}</p>
                      <p className="text-xs text-zinc-500">
                        CTR: {(item.clickThroughRate * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Searches by Type */}
            <div>
              <h3 className="mb-3 text-sm font-medium text-zinc-400">Búsquedas por Tipo</h3>
              <div className="space-y-2">
                {analytics?.searchesByType &&
                  Object.entries(analytics.searchesByType).map(([type, count]) => (
                    <div
                      key={type}
                      className="flex items-center justify-between rounded-lg bg-zinc-800/50 p-3"
                    >
                      <span className="text-white capitalize">{type}</span>
                      <span className="text-sm text-zinc-400">{formatNumber(count as number)}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* Performance Metrics */}
        <div className="mt-6 grid gap-4 border-t border-zinc-800 pt-6 sm:grid-cols-3">
          <div className="rounded-lg bg-zinc-800/50 p-4 text-center">
            <Zap className="mx-auto h-8 w-8 text-yellow-500" />
            <p className="mt-2 text-2xl font-bold text-white">
              {analytics?.averageSearchTime ?? 0}ms
            </p>
            <p className="text-sm text-zinc-400">Tiempo Promedio</p>
          </div>
          <div className="rounded-lg bg-zinc-800/50 p-4 text-center">
            <Activity className="mx-auto h-8 w-8 text-green-500" />
            <p className="mt-2 text-2xl font-bold text-white">
              {(analytics?.averageResultsPerQuery ?? 0).toFixed(1)}
            </p>
            <p className="text-sm text-zinc-400">Resultados Promedio</p>
          </div>
          <div className="rounded-lg bg-zinc-800/50 p-4 text-center">
            <TrendingUp className="mx-auto h-8 w-8 text-purple-500" />
            <p className="mt-2 text-2xl font-bold text-white">
              {((analytics?.clickThroughRate ?? 0) * 100).toFixed(1)}%
            </p>
            <p className="text-sm text-zinc-400">Click-Through Rate</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Stats Card Component
function StatsCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-zinc-400">{title}</p>
          <p className="mt-1 text-2xl font-bold text-white">{value}</p>
        </div>
        <div className={`rounded-lg bg-gradient-to-br ${color} p-3`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
}

// Format number helper
function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}
