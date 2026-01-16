'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  TrendingUp,
  TrendingDown,
  Users,
  Eye,
  Clock,
  Heart,
  MessageSquare,
  Share2,
  RefreshCw,
  Download,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { TimeGranularity } from '@/types/analytics.types';

// Datos mock para demostración
const mockKPIs = [
  {
    name: 'Usuarios Activos Diarios (DAU)',
    value: 45200,
    previousValue: 41500,
    change: 8.9,
    trend: 'up' as const,
    format: 'number',
  },
  {
    name: 'Usuarios Activos Semanales (WAU)',
    value: 125600,
    previousValue: 118900,
    change: 5.6,
    trend: 'up' as const,
    format: 'number',
  },
  {
    name: 'Usuarios Activos Mensuales (MAU)',
    value: 342000,
    previousValue: 328500,
    change: 4.1,
    trend: 'up' as const,
    format: 'number',
  },
  {
    name: 'Tiempo Promedio de Sesión',
    value: 28.5,
    previousValue: 25.2,
    change: 13.1,
    trend: 'up' as const,
    format: 'minutes',
  },
  {
    name: 'Tasa de Retención D7',
    value: 45.2,
    previousValue: 42.8,
    change: 5.6,
    trend: 'up' as const,
    format: 'percent',
  },
  {
    name: 'Tasa de Rebote',
    value: 23.4,
    previousValue: 26.1,
    change: -10.3,
    trend: 'down' as const,
    format: 'percent',
  },
  {
    name: 'Vistas Totales',
    value: 2340000,
    previousValue: 2100000,
    change: 11.4,
    trend: 'up' as const,
    format: 'number',
  },
  {
    name: 'Tiempo Total de Reproducción',
    value: 15600000,
    previousValue: 13200000,
    change: 18.2,
    trend: 'up' as const,
    format: 'hours',
  },
];

const mockEngagementKPIs = [
  { name: 'Likes', value: 89500, change: 12.3, trend: 'up' as const, icon: Heart },
  { name: 'Comentarios', value: 23400, change: 8.7, trend: 'up' as const, icon: MessageSquare },
  { name: 'Compartidos', value: 12300, change: -2.1, trend: 'down' as const, icon: Share2 },
  { name: 'Completados', value: 156000, change: 15.4, trend: 'up' as const, icon: Eye },
];

const mockRetentionData = [
  { day: 'D1', percentage: 68 },
  { day: 'D3', percentage: 52 },
  { day: 'D7', percentage: 45 },
  { day: 'D14', percentage: 38 },
  { day: 'D30', percentage: 28 },
];

function formatValue(value: number, format: string): string {
  switch (format) {
    case 'number':
      return value >= 1000000
        ? `${(value / 1000000).toFixed(1)}M`
        : value >= 1000
        ? `${(value / 1000).toFixed(1)}K`
        : value.toString();
    case 'minutes':
      return `${value.toFixed(1)} min`;
    case 'percent':
      return `${value.toFixed(1)}%`;
    case 'hours':
      const hours = value / 3600;
      return hours >= 1000 ? `${(hours / 1000).toFixed(1)}K h` : `${hours.toFixed(0)} h`;
    default:
      return value.toString();
  }
}

export default function KPIsPage() {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleRefresh = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/analytics/overview"
            className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard de KPIs</h1>
            <p className="text-sm text-zinc-400">Indicadores clave de rendimiento</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2">
            <Calendar className="h-4 w-4 text-zinc-400" />
            <input
              type="date"
              value={dateRange.startDate}
              onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
              className="bg-transparent text-sm text-white outline-none"
            />
            <span className="text-zinc-500">-</span>
            <input
              type="date"
              value={dateRange.endDate}
              onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
              className="bg-transparent text-sm text-white outline-none"
            />
          </div>
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="rounded-lg bg-zinc-800 p-2 text-zinc-400 hover:bg-zinc-700 hover:text-white disabled:opacity-50"
          >
            <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700">
            <Download className="h-4 w-4" />
            Exportar
          </button>
        </div>
      </div>

      {/* Main KPIs Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {mockKPIs.map((kpi) => (
          <div
            key={kpi.name}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5"
          >
            <div className="flex items-start justify-between">
              <p className="text-sm text-zinc-400">{kpi.name}</p>
              <span
                className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                  kpi.trend === 'up'
                    ? kpi.change > 0
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-red-500/20 text-red-400'
                    : kpi.change < 0
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-red-500/20 text-red-400'
                }`}
              >
                {kpi.change > 0 ? (
                  <ArrowUp className="h-3 w-3" />
                ) : (
                  <ArrowDown className="h-3 w-3" />
                )}
                {Math.abs(kpi.change).toFixed(1)}%
              </span>
            </div>
            <p className="mt-2 text-2xl font-bold text-white">
              {formatValue(kpi.value, kpi.format)}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              vs. {formatValue(kpi.previousValue, kpi.format)} período anterior
            </p>
          </div>
        ))}
      </div>

      {/* Engagement KPIs */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-lg font-semibold text-white">Métricas de Engagement</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {mockEngagementKPIs.map((kpi) => (
            <div
              key={kpi.name}
              className="flex items-center gap-4 rounded-lg border border-zinc-800 bg-zinc-800/50 p-4"
            >
              <div
                className={`rounded-lg p-3 ${
                  kpi.trend === 'up' ? 'bg-green-500/20' : 'bg-red-500/20'
                }`}
              >
                <kpi.icon
                  className={`h-6 w-6 ${
                    kpi.trend === 'up' ? 'text-green-400' : 'text-red-400'
                  }`}
                />
              </div>
              <div>
                <p className="text-xl font-bold text-white">
                  {kpi.value >= 1000 ? `${(kpi.value / 1000).toFixed(1)}K` : kpi.value}
                </p>
                <p className="text-sm text-zinc-400">{kpi.name}</p>
                <p
                  className={`text-xs ${
                    kpi.trend === 'up' ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {kpi.change > 0 ? '+' : ''}
                  {kpi.change}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Retention Curve */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-lg font-semibold text-white">Curva de Retención</h2>
        <div className="flex items-end justify-between gap-4 h-64">
          {mockRetentionData.map((data) => (
            <div key={data.day} className="flex flex-1 flex-col items-center gap-2">
              <div className="relative w-full flex-1">
                <div
                  className="absolute bottom-0 w-full rounded-t-lg bg-gradient-to-t from-purple-600 to-purple-400 transition-all"
                  style={{ height: `${data.percentage}%` }}
                />
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-white">{data.percentage}%</p>
                <p className="text-xs text-zinc-400">{data.day}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-4 text-sm text-zinc-400">
          <span>D1 = Día 1</span>
          <span>•</span>
          <span>D7 = Semana 1</span>
          <span>•</span>
          <span>D30 = Mes 1</span>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-lg font-semibold text-white">
          Comparación con Período Anterior
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="pb-3 text-left text-sm font-medium text-zinc-400">Métrica</th>
                <th className="pb-3 text-right text-sm font-medium text-zinc-400">
                  Período Actual
                </th>
                <th className="pb-3 text-right text-sm font-medium text-zinc-400">
                  Período Anterior
                </th>
                <th className="pb-3 text-right text-sm font-medium text-zinc-400">Cambio</th>
                <th className="pb-3 text-right text-sm font-medium text-zinc-400">Tendencia</th>
              </tr>
            </thead>
            <tbody>
              {mockKPIs.map((kpi) => (
                <tr key={kpi.name} className="border-b border-zinc-800/50">
                  <td className="py-4 text-sm text-white">{kpi.name}</td>
                  <td className="py-4 text-right text-sm font-medium text-white">
                    {formatValue(kpi.value, kpi.format)}
                  </td>
                  <td className="py-4 text-right text-sm text-zinc-400">
                    {formatValue(kpi.previousValue, kpi.format)}
                  </td>
                  <td
                    className={`py-4 text-right text-sm font-medium ${
                      kpi.change > 0 ? 'text-green-400' : 'text-red-400'
                    }`}
                  >
                    {kpi.change > 0 ? '+' : ''}
                    {kpi.change.toFixed(1)}%
                  </td>
                  <td className="py-4 text-right">
                    {kpi.trend === 'up' ? (
                      <TrendingUp className="ml-auto h-5 w-5 text-green-400" />
                    ) : (
                      <TrendingDown className="ml-auto h-5 w-5 text-red-400" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
