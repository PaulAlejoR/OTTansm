'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Webhook,
  Plus,
  Search,
  RefreshCw,
  Loader2,
  AlertCircle,
  CheckCircle,
  XCircle,
  PauseCircle,
  Activity,
  Clock,
  TrendingUp,
  ChevronRight,
  Settings,
  History,
  Zap,
  BarChart3,
  Send,
  Trash2,
} from 'lucide-react';
import {
  useAdminWebhooks,
  useAdminWebhookStatistics,
  useAdminCleanupDeliveries,
} from '@/hooks/useWebhook';
import { WebhookStatus, type IWebhookWithUserEntity } from '@/types/webhook.types';

const STATUS_CONFIG = {
  [WebhookStatus.ACTIVE]: {
    label: 'Activo',
    icon: CheckCircle,
    color: 'text-green-400',
    bg: 'bg-green-500/20',
  },
  [WebhookStatus.PAUSED]: {
    label: 'Pausado',
    icon: PauseCircle,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/20',
  },
  [WebhookStatus.FAILED]: {
    label: 'Fallido',
    icon: XCircle,
    color: 'text-red-400',
    bg: 'bg-red-500/20',
  },
  [WebhookStatus.DISABLED]: {
    label: 'Deshabilitado',
    icon: AlertCircle,
    color: 'text-zinc-400',
    bg: 'bg-zinc-500/20',
  },
};

export default function AdminWebhooksPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<WebhookStatus | ''>('');
  const [page, setPage] = useState(1);

  const { data: webhooks, isLoading, refetch } = useAdminWebhooks({
      page,
      limit: 100,
      search: searchQuery || undefined,
      status: statusFilter || undefined,
    });

  const { data: stats, isLoading: statsLoading } = useAdminWebhookStatistics();
  const cleanupMutation = useAdminCleanupDeliveries();

  const handleCleanup = async () => {
    if (confirm('¿Estás seguro de que deseas limpiar las entregas antiguas?')) {
      try {
        const result = await cleanupMutation.mutateAsync();
        alert(`Limpieza completada: ${result.deletedCount} entregas eliminadas`);
      } catch {
        alert('Error al limpiar entregas');
      }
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Administración de Webhooks</h1>
          <p className="text-zinc-400">Gestión y monitoreo de webhooks del sistema</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleCleanup}
            disabled={cleanupMutation.isPending}
            className="inline-flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-red-400 hover:bg-red-500/20"
          >
            {cleanupMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
            Limpiar antiguas
          </button>
          <Link
            href="/admin/webhooks/new"
            className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-500"
          >
            <Plus className="h-4 w-4" />
            Crear Webhook
          </Link>
        </div>
      </div>

      {/* Quick Navigation */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/admin/webhooks/events"
          className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-purple-500/50 hover:bg-zinc-800/50"
        >
          <div className="rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 p-3">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-white">Eventos</p>
            <p className="text-sm text-zinc-400">Tipos disponibles</p>
          </div>
          <ChevronRight className="h-5 w-5 text-zinc-500 transition-colors group-hover:text-purple-400" />
        </Link>

        <Link
          href="/admin/webhooks/deliveries"
          className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-purple-500/50 hover:bg-zinc-800/50"
        >
          <div className="rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 p-3">
            <History className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-white">Entregas</p>
            <p className="text-sm text-zinc-400">Historial global</p>
          </div>
          <ChevronRight className="h-5 w-5 text-zinc-500 transition-colors group-hover:text-purple-400" />
        </Link>

        <Link
          href="/admin/webhooks/send"
          className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-purple-500/50 hover:bg-zinc-800/50"
        >
          <div className="rounded-lg bg-gradient-to-br from-green-600 to-emerald-600 p-3">
            <Send className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-white">Enviar Evento</p>
            <p className="text-sm text-zinc-400">Disparar manualmente</p>
          </div>
          <ChevronRight className="h-5 w-5 text-zinc-500 transition-colors group-hover:text-purple-400" />
        </Link>

        <Link
          href="/admin/webhooks/statistics"
          className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-purple-500/50 hover:bg-zinc-800/50"
        >
          <div className="rounded-lg bg-gradient-to-br from-orange-600 to-red-600 p-3">
            <BarChart3 className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-white">Estadísticas</p>
            <p className="text-sm text-zinc-400">Métricas detalladas</p>
          </div>
          <ChevronRight className="h-5 w-5 text-zinc-500 transition-colors group-hover:text-purple-400" />
        </Link>
      </div>

      {/* Stats Cards */}
      {statsLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="animate-pulse rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <div className="h-16 bg-zinc-800 rounded" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Webhooks"
            value={formatNumber(stats?.total ?? 0)}
            icon={Webhook}
            color="from-blue-600 to-cyan-600"
          />
          <StatsCard
            title="Activos"
            value={formatNumber(stats?.active ?? 0)}
            icon={CheckCircle}
            color="from-green-600 to-emerald-600"
          />
          <StatsCard
            title="Tasa de Éxito"
            value={`${(stats?.successRate ?? 0).toFixed(1)}%`}
            icon={TrendingUp}
            color="from-purple-600 to-pink-600"
          />
          <StatsCard
            title="Tiempo Promedio"
            value={`${stats?.avgResponseTime ?? 0}ms`}
            icon={Clock}
            color="from-orange-600 to-red-600"
          />
        </div>
      )}

      {/* Delivery Stats */}
      {stats && (
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/20 p-2">
                <Activity className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {formatNumber(stats.totalDeliveries)}
                </p>
                <p className="text-sm text-zinc-400">Entregas totales</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-500/20 p-2">
                <CheckCircle className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {formatNumber(stats.successfulDeliveries)}
                </p>
                <p className="text-sm text-zinc-400">Exitosas</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-red-500/20 p-2">
                <XCircle className="h-5 w-5 text-red-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {formatNumber(stats.failedDeliveries)}
                </p>
                <p className="text-sm text-zinc-400">Fallidas</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar webhooks..."
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 py-2 pl-10 pr-4 text-white placeholder-zinc-400 focus:border-purple-500 focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as WebhookStatus | '')}
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white focus:border-purple-500 focus:outline-none"
        >
          <option value="">Todos los estados</option>
          {Object.entries(STATUS_CONFIG).map(([value, config]) => (
            <option key={value} value={value}>
              {config.label}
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

      {/* Webhooks List */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        </div>
      ) : (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-800/50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Webhook</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Estado</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Eventos</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Entregas</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Tasa Éxito</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {webhooks?.data?.map((webhook: IWebhookWithUserEntity) => {
                const statusConfig = STATUS_CONFIG[webhook.status as WebhookStatus];
                const StatusIcon = statusConfig.icon;
                const successRate =
                  webhook.totalDeliveries > 0
                    ? (webhook.successfulDeliveries / webhook.totalDeliveries) * 100
                    : 0;

                return (
                  <tr
                    key={webhook.id}
                    className="border-b border-zinc-800/50 transition-colors hover:bg-zinc-800/30"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-white">{webhook.name}</p>
                        <p className="text-sm text-zinc-400 truncate max-w-xs">{webhook.url}</p>
                        {webhook.user && (
                          <p className="text-xs text-zinc-500">
                            Por: {webhook.user.username}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${statusConfig.bg} ${statusConfig.color}`}
                      >
                        <StatusIcon className="h-3 w-3" />
                        {statusConfig.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-white">{webhook.events.length}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-white">{formatNumber(webhook.totalDeliveries)}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={
                          successRate >= 90
                            ? 'text-green-400'
                            : successRate >= 70
                              ? 'text-yellow-400'
                              : 'text-red-400'
                        }
                      >
                        {successRate.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <Link
                          href={`/admin/webhooks/${webhook.id}`}
                          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-white"
                          title="Ver detalles"
                        >
                          <Settings className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/admin/webhooks/${webhook.id}/deliveries`}
                          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-white"
                          title="Ver entregas"
                        >
                          <History className="h-4 w-4" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {webhooks?.data?.length === 0 && (
            <div className="py-12 text-center text-zinc-500">No se encontraron webhooks</div>
          )}

          {/* Pagination */}
          {webhooks && webhooks.meta.totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-3">
              <p className="text-sm text-zinc-400">
                Página {webhooks.meta.page} de {webhooks.meta.totalPages}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1 text-white hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Anterior
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(webhooks.meta.totalPages, p + 1))}
                  disabled={page === webhooks.meta.totalPages}
                  className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1 text-white hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Siguiente
                </button>
              </div>
            </div>
          )}
        </div>
      )}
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
