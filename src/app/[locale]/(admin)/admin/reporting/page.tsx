'use client';

/**
 * Reporting Admin Page
 * Panel de administración de reportes y moderación
 */

import React, { useState, useMemo } from 'react';
import {
  useReports,
  useReportStatistics,
  useResolveReport,
  useEscalateReport,
  useDismissReport,
  useStartReview,
  useDeleteReport,
  reportingKeys,
} from '@/hooks/useReporting';
import {
  getResourceTypeName,
  getResourceTypeIcon,
  getReportReasonName,
  getReportReasonIcon,
  getSeverityName,
  getSeverityColor,
  getSeverityIcon,
  getReportStatusName,
  getReportStatusColor,
  getReportStatusIcon,
  getResolutionName,
  getResolutionIcon,
  formatRelativeTime,
  formatResolutionTime,
  calculateResolutionRate,
  getSystemHealth,
  canResolveReport,
  canEscalateReport,
  canDismissReport,
  isReportOpen,
  getReportReasonOptions,
  getResourceTypeOptions,
  getSeverityOptions,
  getResolutionOptions,
} from '@/services/reporting';
import {
  ResourceType,
  ReportReason,
  ModerationSeverity,
  ReportStatus,
  ModerationResolution,
  REPORT_STATUS_COLORS,
  SEVERITY_COLORS,
  type IReportWithDetails,
  type IReportStatistics,
  type ReportQueryDto,
} from '@/types/reporting.types';

// ============================================================================
// TIPOS LOCALES
// ============================================================================

type TabType = 'overview' | 'pending' | 'all' | 'escalated' | 'resolved';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: string;
  color?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

// ============================================================================
// COMPONENTES AUXILIARES
// ============================================================================

function StatCard({ title, value, subtitle, icon, color = 'blue', trend }: StatCardProps) {
  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    green: 'bg-green-50 border-green-200 text-green-700',
    yellow: 'bg-yellow-50 border-yellow-200 text-yellow-700',
    orange: 'bg-orange-50 border-orange-200 text-orange-700',
    red: 'bg-red-50 border-red-200 text-red-700',
    purple: 'bg-purple-50 border-purple-200 text-purple-700',
    gray: 'bg-gray-50 border-gray-200 text-gray-700',
  };

  return (
    <div className={`rounded-lg border p-4 ${colorClasses[color] || colorClasses.blue}`}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium opacity-80">{title}</span>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-bold">{value}</span>
        {trend && (
          <span
            className={`text-sm ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}
          >
            {trend.isPositive ? '↓' : '↑'} {Math.abs(trend.value)}%
          </span>
        )}
      </div>
      {subtitle && <p className="mt-1 text-xs opacity-70">{subtitle}</p>}
    </div>
  );
}

function TabNavigation({
  activeTab,
  onTabChange,
  tabs,
}: {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  tabs: Array<{ id: TabType; label: string; icon: string; count?: number }>;
}) {
  return (
    <div className="flex gap-1 border-b border-gray-200 pb-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex items-center gap-2 rounded-t-lg px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === tab.id
              ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-700'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <span>{tab.icon}</span>
          <span>{tab.label}</span>
          {tab.count !== undefined && tab.count > 0 && (
            <span
              className={`ml-1 rounded-full px-2 py-0.5 text-xs ${
                activeTab === tab.id
                  ? 'bg-blue-200 text-blue-800'
                  : 'bg-gray-200 text-gray-600'
              }`}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: ReportStatus }) {
  const colors: Record<string, string> = {
    green: 'bg-green-100 text-green-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    blue: 'bg-blue-100 text-blue-800',
    red: 'bg-red-100 text-red-800',
    gray: 'bg-gray-100 text-gray-800',
  };

  const color = getReportStatusColor(status);

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
        colors[color] || colors.gray
      }`}
    >
      <span>{getReportStatusIcon(status)}</span>
      <span>{getReportStatusName(status)}</span>
    </span>
  );
}

function SeverityBadge({ severity }: { severity: ModerationSeverity }) {
  const colors: Record<string, string> = {
    green: 'bg-green-100 text-green-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    orange: 'bg-orange-100 text-orange-800',
    red: 'bg-red-100 text-red-800',
  };

  const color = getSeverityColor(severity);

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
        colors[color] || colors.gray
      }`}
    >
      <span>{getSeverityIcon(severity)}</span>
      <span>{getSeverityName(severity)}</span>
    </span>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
    </div>
  );
}

function EmptyState({ message, icon = '📭' }: { message: string; icon?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-gray-500">
      <span className="text-4xl">{icon}</span>
      <p className="mt-2">{message}</p>
    </div>
  );
}

// ============================================================================
// MODAL DE RESOLUCIÓN
// ============================================================================

function ResolveModal({
  report,
  onClose,
  onResolve,
  isLoading,
}: {
  report: IReportWithDetails;
  onClose: () => void;
  onResolve: (resolution: ModerationResolution, notes: string) => void;
  isLoading: boolean;
}) {
  const [resolution, setResolution] = useState<ModerationResolution>(
    ModerationResolution.NO_ACTION
  );
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onResolve(resolution, notes);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <h3 className="text-lg font-semibold text-gray-900">Resolver Reporte</h3>
        <p className="mt-1 text-sm text-gray-500">
          {getResourceTypeIcon(report.resourceType)} {getReportReasonName(report.reason)}
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Resolución
            </label>
            <select
              value={resolution}
              onChange={(e) => setResolution(e.target.value as ModerationResolution)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
            >
              {getResolutionOptions().map((option) => (
                <option key={option.value} value={option.value}>
                  {option.icon} {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Notas de Resolución
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
              rows={3}
              placeholder="Explica la decisión tomada..."
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="rounded-lg bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700 disabled:opacity-50"
            >
              {isLoading ? 'Resolviendo...' : 'Resolver'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// SECCIÓN OVERVIEW
// ============================================================================

function OverviewSection() {
  const { data: statsData, isLoading } = useReportStatistics();
  const stats = statsData?.data;

  if (isLoading) return <LoadingSpinner />;
  if (!stats) return <EmptyState message="No hay datos disponibles" icon="📊" />;

  const health = getSystemHealth(stats);
  const resolutionRate = calculateResolutionRate(stats);

  return (
    <div className="space-y-6">
      {/* Estado del sistema */}
      <div
        className={`rounded-lg border p-4 ${
          health.status === 'healthy'
            ? 'bg-green-50 border-green-200'
            : health.status === 'warning'
            ? 'bg-yellow-50 border-yellow-200'
            : 'bg-red-50 border-red-200'
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="text-2xl">
            {health.status === 'healthy' ? '✅' : health.status === 'warning' ? '⚠️' : '🚨'}
          </span>
          <div>
            <h3 className="font-semibold">Estado del Sistema: {health.label}</h3>
            <p className="text-sm opacity-80">
              {stats.pending} pendientes | {stats.escalated} escalados | Tiempo promedio:{' '}
              {formatResolutionTime(stats.avgResolutionTimeHours)}
            </p>
          </div>
        </div>
      </div>

      {/* Estadísticas principales */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <StatCard
          title="Total"
          value={stats.total}
          icon="📋"
          color="blue"
        />
        <StatCard
          title="Pendientes"
          value={stats.pending}
          icon="⏳"
          color="yellow"
        />
        <StatCard
          title="En Revisión"
          value={stats.reviewing}
          icon="🔍"
          color="blue"
        />
        <StatCard
          title="Resueltos"
          value={stats.resolved}
          icon="✅"
          color="green"
        />
        <StatCard
          title="Escalados"
          value={stats.escalated}
          icon="🚨"
          color="red"
        />
        <StatCard
          title="Tasa Resolución"
          value={`${resolutionRate.toFixed(1)}%`}
          icon="📊"
          color={resolutionRate >= 80 ? 'green' : resolutionRate >= 50 ? 'yellow' : 'red'}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Por Razón */}
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h3 className="mb-4 font-semibold text-gray-800">📊 Reportes por Razón</h3>
          <div className="space-y-2">
            {stats.byReason &&
              Object.entries(stats.byReason)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 8)
                .map(([reason, count]) => (
                  <div key={reason} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm">
                      <span>{getReportReasonIcon(reason as ReportReason)}</span>
                      <span>{getReportReasonName(reason as ReportReason)}</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-gray-200">
                        <div
                          className="h-full bg-blue-500"
                          style={{ width: `${(count / stats.total) * 100}%` }}
                        />
                      </div>
                      <span className="w-12 text-right text-xs font-medium text-gray-600">
                        {count}
                      </span>
                    </div>
                  </div>
                ))}
          </div>
        </div>

        {/* Por Tipo de Recurso */}
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h3 className="mb-4 font-semibold text-gray-800">📁 Reportes por Recurso</h3>
          <div className="space-y-2">
            {stats.byResourceType &&
              Object.entries(stats.byResourceType)
                .sort(([, a], [, b]) => b - a)
                .map(([type, count]) => (
                  <div key={type} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm">
                      <span>{getResourceTypeIcon(type as ResourceType)}</span>
                      <span>{getResourceTypeName(type as ResourceType)}</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-gray-200">
                        <div
                          className="h-full bg-purple-500"
                          style={{ width: `${(count / stats.total) * 100}%` }}
                        />
                      </div>
                      <span className="w-12 text-right text-xs font-medium text-gray-600">
                        {count}
                      </span>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </div>

      {/* Por Severidad */}
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h3 className="mb-4 font-semibold text-gray-800">⚠️ Por Severidad</h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.bySeverity &&
            Object.entries(stats.bySeverity).map(([severity, count]) => (
              <div
                key={severity}
                className={`rounded-lg p-3 ${
                  severity === 'critical'
                    ? 'bg-red-50'
                    : severity === 'high'
                    ? 'bg-orange-50'
                    : severity === 'medium'
                    ? 'bg-yellow-50'
                    : 'bg-green-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span>{getSeverityIcon(severity as ModerationSeverity)}</span>
                  <span className="font-medium">
                    {getSeverityName(severity as ModerationSeverity)}
                  </span>
                </div>
                <p className="mt-1 text-2xl font-bold">{count}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SECCIÓN LISTA DE REPORTES
// ============================================================================

function ReportsListSection({
  defaultStatus,
}: {
  defaultStatus?: ReportStatus;
}) {
  const [query, setQuery] = useState<ReportQueryDto>({
    page: 1,
    limit: 20,
    status: defaultStatus,
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReport, setSelectedReport] = useState<IReportWithDetails | null>(null);

  const { data, isLoading, isError } = useReports(query);
  const resolveReport = useResolveReport();
  const escalateReport = useEscalateReport();
  const dismissReport = useDismissReport();
  const startReview = useStartReview();
  const deleteReport = useDeleteReport();

  const reports = data?.data || [];
  const meta = data?.meta;

  const handleResolve = async (resolution: ModerationResolution, notes: string) => {
    if (!selectedReport) return;
    await resolveReport.mutateAsync({
      reportId: selectedReport.id,
      data: { resolution, resolutionNotes: notes },
    });
    setSelectedReport(null);
  };

  const handleEscalate = async (report: IReportWithDetails) => {
    const reason = window.prompt('Razón de escalamiento:');
    if (reason) {
      await escalateReport.mutateAsync({
        reportId: report.id,
        data: { reason },
      });
    }
  };

  const handleDismiss = async (report: IReportWithDetails) => {
    const reason = window.prompt('Razón para desestimar:');
    if (reason) {
      await dismissReport.mutateAsync({
        reportId: report.id,
        data: { reason },
      });
    }
  };

  const handleStartReview = async (report: IReportWithDetails) => {
    await startReview.mutateAsync(report.id);
  };

  const handleDelete = async (report: IReportWithDetails) => {
    if (window.confirm(`¿Eliminar el reporte de ${getResourceTypeName(report.resourceType)}?`)) {
      await deleteReport.mutateAsync(report.id);
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <EmptyState message="Error al cargar los reportes" icon="⚠️" />;

  return (
    <div className="space-y-4">
      {/* Filtros */}
      <div className="flex flex-wrap items-center gap-4">
        <input
          type="text"
          placeholder="Buscar..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        <select
          value={query.status || ''}
          onChange={(e) =>
            setQuery({ ...query, status: e.target.value as ReportStatus || undefined })
          }
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
        >
          <option value="">Todos los estados</option>
          {Object.values(ReportStatus).map((status) => (
            <option key={status} value={status}>
              {getReportStatusName(status)}
            </option>
          ))}
        </select>
        <select
          value={query.reason || ''}
          onChange={(e) =>
            setQuery({ ...query, reason: e.target.value as ReportReason || undefined })
          }
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
        >
          <option value="">Todas las razones</option>
          {Object.values(ReportReason).map((reason) => (
            <option key={reason} value={reason}>
              {getReportReasonName(reason)}
            </option>
          ))}
        </select>
        <select
          value={query.severity || ''}
          onChange={(e) =>
            setQuery({
              ...query,
              severity: e.target.value as ModerationSeverity || undefined,
            })
          }
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
        >
          <option value="">Todas las severidades</option>
          {Object.values(ModerationSeverity).map((severity) => (
            <option key={severity} value={severity}>
              {getSeverityName(severity)}
            </option>
          ))}
        </select>
        <select
          value={query.resourceType || ''}
          onChange={(e) =>
            setQuery({
              ...query,
              resourceType: e.target.value as ResourceType || undefined,
            })
          }
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
        >
          <option value="">Todos los recursos</option>
          {Object.values(ResourceType).map((type) => (
            <option key={type} value={type}>
              {getResourceTypeName(type)}
            </option>
          ))}
        </select>
      </div>

      {/* Lista de reportes */}
      {reports.length === 0 ? (
        <EmptyState message="No se encontraron reportes" icon="📭" />
      ) : (
        <div className="space-y-3">
          {reports.map((report) => (
            <div
              key={report.id}
              className={`rounded-lg border bg-white p-4 transition-shadow hover:shadow-md ${
                report.severity === ModerationSeverity.CRITICAL
                  ? 'border-red-300'
                  : report.severity === ModerationSeverity.HIGH
                  ? 'border-orange-300'
                  : 'border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{getResourceTypeIcon(report.resourceType)}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-gray-900">
                        {getResourceTypeName(report.resourceType)}
                      </h4>
                      <StatusBadge status={report.status} />
                      <SeverityBadge severity={report.severity} />
                    </div>
                    <p className="mt-1 flex items-center gap-1 text-sm text-gray-600">
                      <span>{getReportReasonIcon(report.reason)}</span>
                      <span>{getReportReasonName(report.reason)}</span>
                    </p>
                    {report.description && (
                      <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                        {report.description}
                      </p>
                    )}
                    <div className="mt-2 flex items-center gap-4 text-xs text-gray-400">
                      {report.reporter && (
                        <span>Por: {report.reporter.username}</span>
                      )}
                      <span>{formatRelativeTime(report.createdAt)}</span>
                      {report.reviewer && (
                        <span>Reviewer: {report.reviewer.username}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex gap-2">
                  {report.status === ReportStatus.PENDING && (
                    <button
                      onClick={() => handleStartReview(report)}
                      className="rounded px-3 py-1 text-sm text-blue-600 hover:bg-blue-50"
                      title="Iniciar revisión"
                    >
                      🔍 Revisar
                    </button>
                  )}
                  {canResolveReport(report) && (
                    <button
                      onClick={() => setSelectedReport(report)}
                      className="rounded px-3 py-1 text-sm text-green-600 hover:bg-green-50"
                      title="Resolver"
                    >
                      ✅ Resolver
                    </button>
                  )}
                  {canEscalateReport(report) && (
                    <button
                      onClick={() => handleEscalate(report)}
                      className="rounded px-3 py-1 text-sm text-orange-600 hover:bg-orange-50"
                      title="Escalar"
                    >
                      🚨 Escalar
                    </button>
                  )}
                  {canDismissReport(report) && (
                    <button
                      onClick={() => handleDismiss(report)}
                      className="rounded px-3 py-1 text-sm text-gray-600 hover:bg-gray-50"
                      title="Desestimar"
                    >
                      ❌ Desestimar
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(report)}
                    className="rounded px-3 py-1 text-sm text-red-600 hover:bg-red-50"
                    title="Eliminar"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              {/* Resolución (si existe) */}
              {report.resolution && (
                <div className="mt-3 rounded-lg bg-gray-50 p-3">
                  <p className="text-sm">
                    <span className="font-medium">Resolución:</span>{' '}
                    {getResolutionIcon(report.resolution)} {getResolutionName(report.resolution)}
                  </p>
                  {report.resolutionNotes && (
                    <p className="mt-1 text-sm text-gray-600">{report.resolutionNotes}</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Paginación */}
      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Mostrando {(meta.page - 1) * meta.limit + 1} -{' '}
            {Math.min(meta.page * meta.limit, meta.total)} de {meta.total}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setQuery({ ...query, page: (query.page || 1) - 1 })}
              disabled={meta.page <= 1}
              className="rounded-lg border px-3 py-1 text-sm disabled:opacity-50"
            >
              Anterior
            </button>
            <button
              onClick={() => setQuery({ ...query, page: (query.page || 1) + 1 })}
              disabled={meta.page >= meta.totalPages}
              className="rounded-lg border px-3 py-1 text-sm disabled:opacity-50"
            >
              Siguiente
            </button>
          </div>
        </div>
      )}

      {/* Modal de resolución */}
      {selectedReport && (
        <ResolveModal
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
          onResolve={handleResolve}
          isLoading={resolveReport.isPending}
        />
      )}
    </div>
  );
}

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export default function ReportingAdminPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const { data: statsData } = useReportStatistics();
  const stats = statsData?.data;

  const tabs: Array<{ id: TabType; label: string; icon: string; count?: number }> = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'pending', label: 'Pendientes', icon: '⏳', count: stats?.pending },
    { id: 'escalated', label: 'Escalados', icon: '🚨', count: stats?.escalated },
    { id: 'all', label: 'Todos', icon: '📋', count: stats?.total },
    { id: 'resolved', label: 'Resueltos', icon: '✅', count: stats?.resolved },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewSection />;
      case 'pending':
        return <ReportsListSection defaultStatus={ReportStatus.PENDING} />;
      case 'escalated':
        return <ReportsListSection defaultStatus={ReportStatus.ESCALATED} />;
      case 'resolved':
        return <ReportsListSection defaultStatus={ReportStatus.RESOLVED} />;
      case 'all':
        return <ReportsListSection />;
      default:
        return <OverviewSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            🚩 Gestión de Reportes
          </h1>
          <p className="mt-1 text-gray-600">
            Administra y modera los reportes de usuarios
          </p>
        </div>

        {/* Tabs */}
        <TabNavigation
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={tabs}
        />

        {/* Content */}
        <div className="mt-6">{renderContent()}</div>
      </div>
    </div>
  );
}
