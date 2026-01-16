'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BarChart3,
  Loader2,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Activity,
  Zap,
  RefreshCw,
} from 'lucide-react';
import { useAdminWebhookStatistics } from '@/hooks/useWebhook';

export default function WebhookStatisticsPage() {
  const { data: stats, isLoading, refetch } = useAdminWebhookStatistics();

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/webhooks"
            className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">Estadísticas de Webhooks</h1>
            <p className="text-zinc-400">Métricas y análisis detallado del sistema</p>
          </div>
        </div>
        <button
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
        >
          <RefreshCw className="h-4 w-4" />
          Actualizar
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        </div>
      ) : stats ? (
        <>
          {/* Main Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="Total Webhooks"
              value={formatNumber(stats.total)}
              icon={Zap}
              color="from-purple-600 to-pink-600"
            />
            <MetricCard
              title="Tasa de Éxito"
              value={`${stats.successRate.toFixed(1)}%`}
              icon={TrendingUp}
              color="from-green-600 to-emerald-600"
            />
            <MetricCard
              title="Tiempo Promedio"
              value={`${stats.avgResponseTime.toFixed(0)}ms`}
              icon={Clock}
              color="from-blue-600 to-cyan-600"
            />
            <MetricCard
              title="Total Entregas"
              value={formatNumber(stats.totalDeliveries)}
              icon={Activity}
              color="from-orange-600 to-red-600"
            />
          </div>

          {/* Status Distribution */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                <BarChart3 className="h-5 w-5" />
                Distribución por Estado
              </h2>

              <div className="space-y-4">
                <StatusBar
                  label="Activos"
                  count={stats.active}
                  total={stats.total}
                  color="bg-green-500"
                />
                <StatusBar
                  label="Pausados"
                  count={stats.paused}
                  total={stats.total}
                  color="bg-yellow-500"
                />
                <StatusBar
                  label="Fallidos"
                  count={stats.failed}
                  total={stats.total}
                  color="bg-red-500"
                />
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="rounded-lg bg-zinc-800/50 p-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-400" />
                    <span className="text-2xl font-bold text-white">{stats.active}</span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">Activos</p>
                </div>
                <div className="rounded-lg bg-zinc-800/50 p-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Activity className="h-5 w-5 text-yellow-400" />
                    <span className="text-2xl font-bold text-white">{stats.paused}</span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">Pausados</p>
                </div>
                <div className="rounded-lg bg-zinc-800/50 p-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <XCircle className="h-5 w-5 text-red-400" />
                    <span className="text-2xl font-bold text-white">{stats.failed}</span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">Fallidos</p>
                </div>
              </div>
            </div>

            {/* Delivery Stats */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                <Activity className="h-5 w-5" />
                Estadísticas de Entregas
              </h2>

              <div className="space-y-6">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-zinc-400">Exitosas</span>
                    <span className="text-green-400">
                      {formatNumber(stats.successfulDeliveries)}
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className="h-full bg-gradient-to-r from-green-600 to-emerald-600"
                      style={{
                        width: `${
                          stats.totalDeliveries > 0
                            ? (stats.successfulDeliveries / stats.totalDeliveries) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-zinc-400">Fallidas</span>
                    <span className="text-red-400">{formatNumber(stats.failedDeliveries)}</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className="h-full bg-gradient-to-r from-red-600 to-orange-600"
                      style={{
                        width: `${
                          stats.totalDeliveries > 0
                            ? (stats.failedDeliveries / stats.totalDeliveries) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>

                <div className="rounded-lg bg-zinc-800/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Total</span>
                    <span className="text-xl font-bold text-white">
                      {formatNumber(stats.totalDeliveries)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Events by Type */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <Zap className="h-5 w-5" />
              Suscripciones por Tipo de Evento
            </h2>

            {stats.byEventType && Object.keys(stats.byEventType).length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {(Object.entries(stats.byEventType) as [string, number][])
                  .sort(([, a], [, b]) => b - a)
                  .map(([event, count]) => (
                    <div
                      key={event}
                      className="flex items-center justify-between rounded-lg bg-zinc-800/50 p-3"
                    >
                      <span className="truncate font-mono text-sm text-white">{event}</span>
                      <span className="ml-2 shrink-0 rounded-full bg-purple-500/20 px-2 py-0.5 text-xs font-medium text-purple-400">
                        {count}
                      </span>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="py-8 text-center text-zinc-500">No hay datos de eventos</p>
            )}
          </div>

          {/* Status Distribution Detail */}
          {stats.byStatus && Object.keys(stats.byStatus).length > 0 && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h2 className="mb-4 text-lg font-semibold text-white">
                Distribución Detallada por Estado
              </h2>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {(Object.entries(stats.byStatus) as [string, number][]).map(([status, count]) => {
                  const statusConfig: Record<
                    string,
                    { color: string; bg: string; label: string }
                  > = {
                    active: { color: 'text-green-400', bg: 'bg-green-500/20', label: 'Activo' },
                    paused: { color: 'text-yellow-400', bg: 'bg-yellow-500/20', label: 'Pausado' },
                    failed: { color: 'text-red-400', bg: 'bg-red-500/20', label: 'Fallido' },
                    disabled: {
                      color: 'text-zinc-400',
                      bg: 'bg-zinc-500/20',
                      label: 'Deshabilitado',
                    },
                  };
                  const config = statusConfig[status] || statusConfig.disabled;

                  return (
                    <div
                      key={status}
                      className={`rounded-lg ${config.bg} p-4 text-center`}
                    >
                      <p className={`text-3xl font-bold ${config.color}`}>{count}</p>
                      <p className="mt-1 text-sm text-zinc-400">{config.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-12 text-center">
          <BarChart3 className="mx-auto h-12 w-12 text-zinc-600" />
          <p className="mt-4 text-zinc-400">No hay estadísticas disponibles</p>
        </div>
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

// Status Bar Component
function StatusBar({
  label,
  count,
  total,
  color,
}: {
  label: string;
  count: number;
  total: number;
  color: string;
}) {
  const percentage = total > 0 ? (count / total) * 100 : 0;

  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="text-zinc-400">{label}</span>
        <span className="text-white">
          {count} ({percentage.toFixed(1)}%)
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
        <div className={`h-full ${color}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
