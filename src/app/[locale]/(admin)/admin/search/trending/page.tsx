'use client';

import { useState } from 'react';
import {
  TrendingUp,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Minus,
  Sparkles,
  Loader2,
  RefreshCw,
  Calendar,
  Globe,
  Filter,
} from 'lucide-react';
import Link from 'next/link';
import { useTrendingSearches } from '@/hooks/useSearch';
import { TrendingPeriod, TrendDirection } from '@/types/search.types';

const PERIOD_OPTIONS = [
  { value: TrendingPeriod.HOUR, label: 'Última hora' },
  { value: TrendingPeriod.DAY, label: 'Hoy' },
  { value: TrendingPeriod.WEEK, label: 'Esta semana' },
  { value: TrendingPeriod.MONTH, label: 'Este mes' },
];

const REGIONS = [
  { value: '', label: 'Global' },
  { value: 'US', label: 'Estados Unidos' },
  { value: 'ES', label: 'España' },
  { value: 'MX', label: 'México' },
  { value: 'AR', label: 'Argentina' },
  { value: 'CO', label: 'Colombia' },
];

export default function TrendingSearchesPage() {
  const [period, setPeriod] = useState<TrendingPeriod>(TrendingPeriod.DAY);
  const [region, setRegion] = useState('');
  const [limit, setLimit] = useState(50);

  const { data, isLoading, error, refetch } = useTrendingSearches({
    period,
    limit,
    region: region || undefined,
  });

  const trending = data?.trending || data?.data || [];

  const getTrendIcon = (trend: TrendDirection) => {
    switch (trend) {
      case TrendDirection.UP:
        return <ArrowUp className="h-5 w-5 text-green-500" />;
      case TrendDirection.DOWN:
        return <ArrowDown className="h-5 w-5 text-red-500" />;
      case TrendDirection.STABLE:
        return <Minus className="h-5 w-5 text-zinc-400" />;
      case TrendDirection.NEW:
        return <Sparkles className="h-5 w-5 text-yellow-500" />;
      default:
        return null;
    }
  };

  const getTrendColor = (trend: TrendDirection) => {
    switch (trend) {
      case TrendDirection.UP:
        return 'text-green-500';
      case TrendDirection.DOWN:
        return 'text-red-500';
      case TrendDirection.STABLE:
        return 'text-zinc-400';
      case TrendDirection.NEW:
        return 'text-yellow-500';
      default:
        return 'text-zinc-400';
    }
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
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
          <h1 className="text-2xl font-bold text-white">Búsquedas Trending</h1>
          <p className="text-zinc-400">Análisis detallado de las búsquedas más populares</p>
        </div>
        <button
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
        >
          <RefreshCw className="h-4 w-4" />
          Actualizar
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-zinc-400" />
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
        </div>

        <div className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-zinc-400" />
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white focus:border-purple-500 focus:outline-none"
          >
            {REGIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-zinc-400" />
          <select
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white focus:border-purple-500 focus:outline-none"
          >
            <option value={10}>Top 10</option>
            <option value={25}>Top 25</option>
            <option value={50}>Top 50</option>
          </select>
        </div>

        {data?.updatedAt && (
          <div className="ml-auto text-sm text-zinc-500">
            Actualizado: {new Date(data.updatedAt).toLocaleString()}
          </div>
        )}
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-500/50 bg-red-500/10 p-6 text-center">
          <p className="text-red-400">Error al cargar datos: {(error as Error).message}</p>
        </div>
      )}

      {/* Trending List */}
      {!isLoading && !error && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
          <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 border-b border-zinc-800 bg-zinc-800/50 px-6 py-3 text-sm font-medium text-zinc-400">
            <span>#</span>
            <span>Búsqueda</span>
            <span className="text-right">Búsquedas</span>
            <span className="text-center">Tendencia</span>
            <span className="text-right">Cambio</span>
          </div>

          <div className="divide-y divide-zinc-800">
            {trending.map((item, index) => (
              <div
                key={item.query}
                className="grid grid-cols-[auto_1fr_auto_auto_auto] items-center gap-4 px-6 py-4 hover:bg-zinc-800/30 transition-colors"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-sm font-bold text-white">
                  {item.rank ?? index + 1}
                </span>
                
                <div>
                  <p className="font-medium text-white">{item.query}</p>
                  {item.category && (
                    <p className="text-sm text-zinc-500">{item.category}</p>
                  )}
                </div>

                <span className="text-right font-medium text-white">
                  {formatNumber(item.count)}
                </span>

                <div className="flex items-center justify-center">
                  {getTrendIcon(item.trend)}
                </div>

                <span className={`text-right font-medium ${getTrendColor(item.trend)}`}>
                  {item.changePercent !== undefined ? (
                    <>
                      {item.changePercent > 0 ? '+' : ''}
                      {item.changePercent}%
                    </>
                  ) : item.trend === TrendDirection.NEW ? (
                    'NUEVO'
                  ) : (
                    '-'
                  )}
                </span>
              </div>
            ))}
          </div>

          {trending.length === 0 && (
            <div className="px-6 py-12 text-center text-zinc-500">
              No hay búsquedas trending para el período seleccionado
            </div>
          )}
        </div>
      )}

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-400">
        <div className="flex items-center gap-2">
          <ArrowUp className="h-4 w-4 text-green-500" />
          <span>Subiendo</span>
        </div>
        <div className="flex items-center gap-2">
          <ArrowDown className="h-4 w-4 text-red-500" />
          <span>Bajando</span>
        </div>
        <div className="flex items-center gap-2">
          <Minus className="h-4 w-4 text-zinc-400" />
          <span>Estable</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-yellow-500" />
          <span>Nuevo</span>
        </div>
      </div>
    </div>
  );
}
