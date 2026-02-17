'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  Search,
  Loader2,
  RefreshCw,
  Calendar,
  BarChart3,
  TrendingUp,
  Clock,
  MousePointerClick,
  Eye,
  FileQuestion,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';
import {
  useAdminSearchAnalytics,
  useAdminNoResultsQueries,
  useAdminSearchStats,
} from '@/hooks/useSearch';
import { useAuth } from '@/hooks/useAuth';
import { TrendingPeriod } from '@/types/search.types';

const PERIOD_OPTIONS = [
  { value: TrendingPeriod.HOUR, label: 'Última hora' },
  { value: TrendingPeriod.DAY, label: 'Hoy' },
  { value: TrendingPeriod.WEEK, label: 'Esta semana' },
  { value: TrendingPeriod.MONTH, label: 'Este mes' },
];

export default function SearchAnalyticsPage() {
  const { token } = useAuth();
  const [period, setPeriod] = useState<TrendingPeriod>(TrendingPeriod.DAY);

  const { data: stats, isLoading: statsLoading } = useAdminSearchStats(token ?? undefined);
  const {
    data: analytics,
    isLoading: analyticsLoading,
    refetch,
  } = useAdminSearchAnalytics({ period, limit: 20 }, token ?? undefined);
  const { data: noResults, isLoading: noResultsLoading } = useAdminNoResultsQueries(
    { period, limit: 20 },
    token ?? undefined
  );

  const isLoading = statsLoading || analyticsLoading || noResultsLoading;

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatPercentage = (num: number): string => {
    return `${(num * 100).toFixed(1)}%`;
  };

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
          <h1 className="text-2xl font-bold text-white">Analytics de Búsqueda</h1>
          <p className="text-zinc-400">Análisis detallado del comportamiento de búsqueda</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as TrendingPeriod)}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white focus:border-purple-500 focus:outline-none"
          >
            {PERIOD_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => refetch()}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
          >
            <RefreshCw className="h-4 w-4" />
            Actualizar
          </button>
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        </div>
      )}

      {!isLoading && (
        <>
          {/* Key Metrics */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="Total Búsquedas"
              value={formatNumber(stats?.totalSearches ?? 0)}
              icon={Search}
              color="from-blue-600 to-cyan-600"
            />
            <MetricCard
              title="Tiempo Promedio"
              value={`${analytics?.averageSearchTime ?? stats?.averageSearchTime ?? 0}ms`}
              icon={Clock}
              color="from-green-600 to-emerald-600"
            />
            <MetricCard
              title="Resultados Promedio"
              value={(
                analytics?.averageResultsPerQuery ??
                stats?.averageResultsPerQuery ??
                0
              ).toFixed(1)}
              icon={Eye}
              color="from-purple-600 to-pink-600"
            />
            <MetricCard
              title="Click-Through Rate"
              value={formatPercentage(analytics?.clickThroughRate ?? 0)}
              icon={MousePointerClick}
              color="from-orange-600 to-red-600"
            />
          </div>

          {/* Main Content */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Top Queries */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                <TrendingUp className="h-5 w-5 text-purple-500" />
                Top Queries
              </h2>
              <div className="space-y-3">
                {analytics?.topQueries?.map((item, index) => (
                  <div
                    key={item.query}
                    className="flex items-center gap-4 rounded-lg bg-zinc-800/50 p-4"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600 text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-white">{item.query}</p>
                      <div className="flex items-center gap-4 text-sm text-zinc-400">
                        <span>{formatNumber(item.count)} búsquedas</span>
                        <span>Pos. prom: {item.averagePosition.toFixed(1)}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-400">
                        {formatPercentage(item.clickThroughRate)}
                      </p>
                      <p className="text-xs text-zinc-500">CTR</p>
                    </div>
                  </div>
                ))}
                {(!analytics?.topQueries || analytics.topQueries.length === 0) && (
                  <p className="py-8 text-center text-zinc-500">No hay datos disponibles</p>
                )}
              </div>
            </div>

            {/* Searches by Type */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                <BarChart3 className="h-5 w-5 text-blue-500" />
                Búsquedas por Tipo
              </h2>
              <div className="space-y-4">
                {analytics?.searchesByType &&
                  Object.entries(analytics.searchesByType).map(([type, count]) => {
                    const total = Object.values(analytics.searchesByType).reduce(
                      (sum, c) => sum + (c as number),
                      0
                    );
                    const percentage = total > 0 ? ((count as number) / total) * 100 : 0;

                    return (
                      <div key={type}>
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-white capitalize">{type}</span>
                          <span className="text-sm text-zinc-400">
                            {formatNumber(count as number)} ({percentage.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* Searches by Hour */}
          {analytics?.searchesByHour && analytics.searchesByHour.length > 0 && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                <Calendar className="h-5 w-5 text-green-500" />
                Búsquedas por Hora
              </h2>
              <div className="flex h-48 items-end gap-1">
                {Array.from({ length: 24 }, (_, hour) => {
                  const data = analytics.searchesByHour.find((h) => h.hour === hour);
                  const count = data?.count ?? 0;
                  const maxCount = Math.max(...analytics.searchesByHour.map((h) => h.count));
                  const height = maxCount > 0 ? (count / maxCount) * 100 : 0;

                  return (
                    <div key={hour} className="flex flex-1 flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t bg-gradient-to-t from-purple-600 to-blue-600 transition-all hover:from-purple-500 hover:to-blue-500"
                        style={{ height: `${height}%`, minHeight: count > 0 ? '4px' : '0' }}
                        title={`${hour}:00 - ${formatNumber(count)} búsquedas`}
                      />
                      <span className="text-[10px] text-zinc-500">{hour}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* No Results Queries */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
                <FileQuestion className="h-5 w-5 text-red-500" />
                Búsquedas sin Resultados
              </h2>
              <Link
                href="/admin/search/no-results"
                className="flex items-center gap-1 text-sm text-purple-400 hover:text-purple-300"
              >
                Ver todo <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {noResults?.data?.slice(0, 9).map((item) => (
                <div
                  key={item.query}
                  className="flex items-center justify-between rounded-lg bg-zinc-800/50 p-3"
                >
                  <span className="truncate text-white">{item.query}</span>
                  <span className="ml-2 shrink-0 text-sm text-red-400">{item.count}x</span>
                </div>
              ))}
            </div>
            {(!noResults?.data || noResults.data.length === 0) && (
              <p className="py-8 text-center text-zinc-500">
                ¡Genial! No hay búsquedas sin resultados
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// Metric Card Component
function MetricCard({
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
