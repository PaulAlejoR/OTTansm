'use client';

/**
 * Panel de Administración de Comentarios
 * Gestión de comentarios, reportes y moderación
 */

import { useState, useMemo } from 'react';
import {
  useCommentStats,
  useReports,
  usePendingReportsCount,
  useResolveReport,
  useModerateComment,
  useBulkModerate,
  usePinComment,
  useUnpinComment,
  useHighlightComment,
  useAdminDeleteComment,
  useCommentFormatters,
} from '@/hooks/useComments';
import { commentService } from '@/services/comment';
import {
  CommentStatus,
  ReportReason,
  ReportStatus,
  CommentSortBy,
} from '@/types/comment.types';
import type {
  ICommentReport,
  ICommentWithRelations,
  ReportQueryDto,
  ModerationActionDto,
  BulkModerationDto,
} from '@/types/comment.types';

// =============================================================================
// COMPONENTES DE UI
// =============================================================================

function StatsCard({ 
  title, 
  value, 
  icon, 
  trend,
  color = 'blue' 
}: { 
  title: string; 
  value: string | number; 
  icon: string;
  trend?: { value: number; label: string };
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
}) {
  const colorClasses = {
    blue: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    green: 'bg-green-500/10 border-green-500/20 text-green-400',
    yellow: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
    red: 'bg-red-500/10 border-red-500/20 text-red-400',
    purple: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
  };

  return (
    <div className={`rounded-xl border p-6 ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-80">{title}</p>
          <p className="text-3xl font-bold mt-1">{value}</p>
          {trend && (
            <p className={`text-xs mt-2 ${trend.value >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}% {trend.label}
            </p>
          )}
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
    </div>
  );
}

function Badge({ 
  children, 
  variant = 'default' 
}: { 
  children: React.ReactNode; 
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
}) {
  const variants = {
    default: 'bg-gray-500/20 text-gray-300',
    success: 'bg-green-500/20 text-green-400',
    warning: 'bg-yellow-500/20 text-yellow-400',
    danger: 'bg-red-500/20 text-red-400',
    info: 'bg-blue-500/20 text-blue-400',
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
}

function Button({ 
  children, 
  onClick, 
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
}: { 
  children: React.ReactNode; 
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'success';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}) {
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-gray-700 hover:bg-gray-600 text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    ghost: 'bg-transparent hover:bg-gray-700 text-gray-300',
    success: 'bg-green-600 hover:bg-green-700 text-white',
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}

function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className={`${sizes[size]} border-2 border-blue-500 border-t-transparent rounded-full animate-spin`} />
  );
}

function EmptyState({ 
  icon, 
  title, 
  description 
}: { 
  icon: string; 
  title: string; 
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <span className="text-6xl mb-4">{icon}</span>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

// =============================================================================
// COMPONENTE PRINCIPAL
// =============================================================================

type Tab = 'overview' | 'reports' | 'moderation';

export default function AdminCommentsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [selectedReports, setSelectedReports] = useState<string[]>([]);
  
  // Filtros para reportes
  const [reportFilters, setReportFilters] = useState<ReportQueryDto>({
    page: 1,
    limit: 20,
    status: ReportStatus.PENDING,
  });

  // Queries
  const { data: stats, isLoading: loadingStats } = useCommentStats();
  const { data: pendingCount } = usePendingReportsCount();
  const { data: reportsData, isLoading: loadingReports, refetch: refetchReports } = useReports(reportFilters);

  const tabs = [
    { id: 'overview' as Tab, label: 'Resumen', icon: '📊' },
    { id: 'reports' as Tab, label: 'Reportes', icon: '⚠️', badge: pendingCount?.count },
    { id: 'moderation' as Tab, label: 'Moderación', icon: '🛡️' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="border-b border-gray-800 bg-gray-900/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Administración de Comentarios</h1>
              <p className="text-gray-400 text-sm mt-1">
                Gestiona comentarios, reportes y moderación
              </p>
            </div>
            <Button onClick={() => refetchReports()}>
              🔄 Actualizar
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-sm font-medium transition-colors relative ${
                  activeTab === tab.id
                    ? 'text-blue-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                    {tab.badge}
                  </span>
                )}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'overview' && (
          <OverviewTab stats={stats} loading={loadingStats} />
        )}
        {activeTab === 'reports' && (
          <ReportsTab
            reports={reportsData?.reports || []}
            total={reportsData?.total || 0}
            loading={loadingReports}
            filters={reportFilters}
            onFiltersChange={setReportFilters}
            selectedReports={selectedReports}
            onSelectReports={setSelectedReports}
          />
        )}
        {activeTab === 'moderation' && (
          <ModerationTab />
        )}
      </div>
    </div>
  );
}

// =============================================================================
// OVERVIEW TAB
// =============================================================================

function OverviewTab({ 
  stats, 
  loading 
}: { 
  stats?: { 
    totalComments: number;
    totalReplies: number;
    averageLikes: number;
    averageRepliesPerComment: number;
    reportsCount: number;
    pendingReports: number;
    commentsByStatus: Record<string, number>;
  }; 
  loading: boolean;
}) {
  const { formatCommentStatus } = useCommentFormatters();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Comentarios"
          value={stats?.totalComments?.toLocaleString() || 0}
          icon="💬"
          color="blue"
        />
        <StatsCard
          title="Total Respuestas"
          value={stats?.totalReplies?.toLocaleString() || 0}
          icon="↩️"
          color="green"
        />
        <StatsCard
          title="Reportes Pendientes"
          value={stats?.pendingReports || 0}
          icon="⚠️"
          color="yellow"
        />
        <StatsCard
          title="Total Reportes"
          value={stats?.reportsCount || 0}
          icon="📋"
          color="red"
        />
      </div>

      {/* Comments by Status */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold mb-4">Comentarios por Estado</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.values(CommentStatus).map((status) => {
            const { label, icon, color } = formatCommentStatus(status);
            const count = stats?.commentsByStatus?.[status] || 0;
            return (
              <div key={status} className="bg-gray-700/50 rounded-lg p-4 text-center">
                <span className="text-3xl">{icon}</span>
                <p className="text-2xl font-bold mt-2">{count}</p>
                <p className={`text-sm ${color}`}>{label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Engagement Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Engagement Promedio</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Likes por comentario</span>
              <span className="text-2xl font-bold text-green-400">
                {stats?.averageLikes?.toFixed(1) || 0}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Respuestas por comentario</span>
              <span className="text-2xl font-bold text-blue-400">
                {stats?.averageRepliesPerComment?.toFixed(1) || 0}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Acciones Rápidas</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors text-left">
              <span className="text-xl">🔍</span>
              <div>
                <p className="font-medium">Buscar comentarios</p>
                <p className="text-sm text-gray-400">Buscar por contenido o usuario</p>
              </div>
            </button>
            <button className="w-full flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors text-left">
              <span className="text-xl">📊</span>
              <div>
                <p className="font-medium">Ver tendencias</p>
                <p className="text-sm text-gray-400">Análisis de comentarios</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// REPORTS TAB
// =============================================================================

function ReportsTab({
  reports,
  total,
  loading,
  filters,
  onFiltersChange,
  selectedReports,
  onSelectReports,
}: {
  reports: ICommentReport[];
  total: number;
  loading: boolean;
  filters: ReportQueryDto;
  onFiltersChange: (filters: ReportQueryDto) => void;
  selectedReports: string[];
  onSelectReports: (ids: string[]) => void;
}) {
  const { formatReportReason, formatReportStatus, formatRelativeTime } = useCommentFormatters();
  const resolveReport = useResolveReport();

  const handleStatusFilter = (status: ReportStatus | undefined) => {
    onFiltersChange({ ...filters, status, page: 1 });
  };

  const handleResolve = async (reportId: string, resolution: 'resolved' | 'dismissed', actionOnComment?: CommentStatus) => {
    try {
      await resolveReport.mutateAsync({
        reportId,
        data: {
          status: resolution,
          actionOnComment,
        },
      });
    } catch (error) {
      console.error('Error al resolver reporte:', error);
    }
  };

  const toggleSelectReport = (reportId: string) => {
    if (selectedReports.includes(reportId)) {
      onSelectReports(selectedReports.filter((id) => id !== reportId));
    } else {
      onSelectReports([...selectedReports, reportId]);
    }
  };

  const selectAllReports = () => {
    if (selectedReports.length === reports.length) {
      onSelectReports([]);
    } else {
      onSelectReports(reports.map((r) => r.id));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex gap-2">
          <Button
            variant={!filters.status ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => handleStatusFilter(undefined)}
          >
            Todos
          </Button>
          {Object.values(ReportStatus).map((status) => {
            const { label, color } = formatReportStatus(status);
            return (
              <Button
                key={status}
                variant={filters.status === status ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => handleStatusFilter(status)}
              >
                {label}
              </Button>
            );
          })}
        </div>

        {/* Reason filter */}
        <select
          value={filters.reason || ''}
          onChange={(e) => onFiltersChange({ ...filters, reason: e.target.value as ReportReason || undefined, page: 1 })}
          className="px-3 py-1.5 bg-gray-700 border border-gray-600 rounded-lg text-sm text-white"
        >
          <option value="">Todas las razones</option>
          {Object.values(ReportReason).map((reason) => {
            const { label } = formatReportReason(reason);
            return (
              <option key={reason} value={reason}>
                {label}
              </option>
            );
          })}
        </select>

        <div className="ml-auto text-sm text-gray-400">
          {total} reporte{total !== 1 ? 's' : ''} encontrado{total !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedReports.length > 0 && (
        <div className="flex items-center gap-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
          <span className="text-blue-400">
            {selectedReports.length} reporte{selectedReports.length !== 1 ? 's' : ''} seleccionado{selectedReports.length !== 1 ? 's' : ''}
          </span>
          <div className="flex gap-2 ml-auto">
            <Button
              variant="success"
              size="sm"
              onClick={() => {
                selectedReports.forEach((id) => handleResolve(id, 'resolved'));
                onSelectReports([]);
              }}
            >
              ✓ Resolver todos
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                selectedReports.forEach((id) => handleResolve(id, 'dismissed'));
                onSelectReports([]);
              }}
            >
              ✕ Descartar todos
            </Button>
          </div>
        </div>
      )}

      {/* Reports List */}
      {reports.length === 0 ? (
        <EmptyState
          icon="✅"
          title="No hay reportes"
          description="No se encontraron reportes con los filtros aplicados"
        />
      ) : (
        <div className="space-y-4">
          {/* Select All */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={selectedReports.length === reports.length && reports.length > 0}
              onChange={selectAllReports}
              className="w-4 h-4 rounded border-gray-600 bg-gray-700"
            />
            <span className="text-sm text-gray-400">Seleccionar todos</span>
          </div>

          {reports.map((report) => (
            <ReportCard
              key={report.id}
              report={report}
              isSelected={selectedReports.includes(report.id)}
              onSelect={() => toggleSelectReport(report.id)}
              onResolve={(resolution, action) => handleResolve(report.id, resolution, action)}
              isResolving={resolveReport.isPending}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {total > (filters.limit || 20) && (
        <div className="flex justify-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={(filters.page || 1) <= 1}
            onClick={() => onFiltersChange({ ...filters, page: (filters.page || 1) - 1 })}
          >
            ← Anterior
          </Button>
          <span className="px-4 py-2 text-sm text-gray-400">
            Página {filters.page || 1} de {Math.ceil(total / (filters.limit || 20))}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={(filters.page || 1) >= Math.ceil(total / (filters.limit || 20))}
            onClick={() => onFiltersChange({ ...filters, page: (filters.page || 1) + 1 })}
          >
            Siguiente →
          </Button>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// REPORT CARD
// =============================================================================

function ReportCard({
  report,
  isSelected,
  onSelect,
  onResolve,
  isResolving,
}: {
  report: ICommentReport;
  isSelected: boolean;
  onSelect: () => void;
  onResolve: (resolution: 'resolved' | 'dismissed', actionOnComment?: CommentStatus) => void;
  isResolving: boolean;
}) {
  const { formatReportReason, formatReportStatus, formatRelativeTime } = useCommentFormatters();
  const [showActions, setShowActions] = useState(false);

  const { label: reasonLabel, icon: reasonIcon } = formatReportReason(report.reason);
  const { label: statusLabel, color: statusColor } = formatReportStatus(report.status);

  return (
    <div className={`bg-gray-800/50 rounded-xl border ${isSelected ? 'border-blue-500' : 'border-gray-700'} overflow-hidden`}>
      <div className="p-4">
        <div className="flex items-start gap-4">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onSelect}
            className="w-4 h-4 mt-1 rounded border-gray-600 bg-gray-700"
          />
          
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xl">{reasonIcon}</span>
              <span className="font-medium">{reasonLabel}</span>
              <Badge variant={report.status === ReportStatus.PENDING ? 'warning' : 'default'}>
                {statusLabel}
              </Badge>
              <span className="text-sm text-gray-500 ml-auto">
                {formatRelativeTime(report.createdAt)}
              </span>
            </div>

            {/* Comment Content */}
            {report.comment && (
              <div className="bg-gray-700/50 rounded-lg p-3 mb-3">
                <p className="text-gray-300 text-sm line-clamp-3">{report.comment.content}</p>
                <p className="text-xs text-gray-500 mt-2">
                  Por: {report.comment.userId} • Video: {report.comment.videoId}
                </p>
              </div>
            )}

            {/* Description */}
            {report.description && (
              <p className="text-sm text-gray-400 mb-3">
                <span className="text-gray-500">Descripción:</span> {report.description}
              </p>
            )}

            {/* Reporter */}
            <p className="text-xs text-gray-500">
              Reportado por: {report.reporter?.username || report.reportedBy}
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      {report.status === ReportStatus.PENDING && (
        <div className="border-t border-gray-700 p-4 bg-gray-800/30">
          {!showActions ? (
            <div className="flex gap-2">
              <Button
                variant="success"
                size="sm"
                onClick={() => setShowActions(true)}
                disabled={isResolving}
              >
                ✓ Tomar acción
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onResolve('dismissed')}
                disabled={isResolving}
              >
                ✕ Descartar
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-gray-400">Selecciona una acción:</p>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    onResolve('resolved');
                    setShowActions(false);
                  }}
                  disabled={isResolving}
                >
                  Solo resolver
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    onResolve('resolved', CommentStatus.HIDDEN);
                    setShowActions(false);
                  }}
                  disabled={isResolving}
                >
                  🙈 Ocultar comentario
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    onResolve('resolved', CommentStatus.DELETED);
                    setShowActions(false);
                  }}
                  disabled={isResolving}
                >
                  🗑️ Eliminar comentario
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowActions(false)}
                >
                  Cancelar
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Resolution Info */}
      {report.status !== ReportStatus.PENDING && report.reviewedAt && (
        <div className="border-t border-gray-700 p-4 bg-gray-800/30">
          <p className="text-xs text-gray-500">
            Resuelto el {new Date(report.reviewedAt).toLocaleString('es-ES')}
            {report.reviewer && ` por ${report.reviewer.username}`}
          </p>
          {report.resolutionNotes && (
            <p className="text-sm text-gray-400 mt-1">{report.resolutionNotes}</p>
          )}
        </div>
      )}
    </div>
  );
}

// =============================================================================
// MODERATION TAB
// =============================================================================

function ModerationTab() {
  const [selectedComments, setSelectedComments] = useState<string[]>([]);
  const [bulkAction, setBulkAction] = useState<CommentStatus | ''>('');
  
  const moderateComment = useModerateComment();
  const bulkModerate = useBulkModerate();
  const pinComment = usePinComment();
  const unpinComment = useUnpinComment();
  const highlightComment = useHighlightComment();
  const deleteComment = useAdminDeleteComment();
  const { formatCommentStatus } = useCommentFormatters();

  const handleBulkModerate = async () => {
    if (!bulkAction || selectedComments.length === 0) return;
    
    try {
      await bulkModerate.mutateAsync({
        commentIds: selectedComments,
        action: bulkAction as CommentStatus,
      });
      setSelectedComments([]);
      setBulkAction('');
    } catch (error) {
      console.error('Error en moderación masiva:', error);
    }
  };

  return (
    <div className="space-y-8">
      {/* Bulk Moderation */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold mb-4">Moderación Masiva</h3>
        <p className="text-gray-400 text-sm mb-4">
          Ingresa IDs de comentarios separados por coma para aplicar acciones masivas
        </p>
        
        <div className="space-y-4">
          <textarea
            value={selectedComments.join(', ')}
            onChange={(e) => setSelectedComments(e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
            placeholder="comment-id-1, comment-id-2, comment-id-3..."
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
          
          <div className="flex gap-4">
            <select
              value={bulkAction}
              onChange={(e) => setBulkAction(e.target.value as CommentStatus)}
              className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
            >
              <option value="">Seleccionar acción</option>
              {Object.values(CommentStatus).map((status) => {
                const { label, icon } = formatCommentStatus(status);
                return (
                  <option key={status} value={status}>
                    {icon} {label}
                  </option>
                );
              })}
            </select>
            
            <Button
              variant="primary"
              onClick={handleBulkModerate}
              disabled={!bulkAction || selectedComments.length === 0 || bulkModerate.isPending}
            >
              {bulkModerate.isPending ? 'Procesando...' : `Aplicar a ${selectedComments.length} comentarios`}
            </Button>
          </div>
        </div>
      </div>

      {/* Moderation Actions Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Acciones de Moderación</h3>
          <div className="space-y-3">
            {Object.values(CommentStatus).map((status) => {
              const { label, icon, color } = formatCommentStatus(status);
              return (
                <div key={status} className="flex items-center gap-3 p-2">
                  <span className="text-xl">{icon}</span>
                  <span className={color}>{label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Guía de Moderación</h3>
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-medium text-green-400 mb-1">✅ Aprobar</h4>
              <p className="text-gray-400">Hacer visible un comentario pendiente</p>
            </div>
            <div>
              <h4 className="font-medium text-yellow-400 mb-1">⚠️ Marcar</h4>
              <p className="text-gray-400">Marcar para revisión posterior</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-400 mb-1">🙈 Ocultar</h4>
              <p className="text-gray-400">Ocultar sin eliminar permanentemente</p>
            </div>
            <div>
              <h4 className="font-medium text-red-400 mb-1">🗑️ Eliminar</h4>
              <p className="text-gray-400">Soft delete, permite auditoría</p>
            </div>
          </div>
        </div>
      </div>

      {/* Special Actions */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold mb-4">Acciones Especiales</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-700/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">📌</span>
              <span className="font-medium">Fijar Comentario</span>
            </div>
            <p className="text-sm text-gray-400">
              Fija un comentario al inicio de la lista de comentarios del video
            </p>
          </div>
          <div className="p-4 bg-gray-700/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">⭐</span>
              <span className="font-medium">Destacar Comentario</span>
            </div>
            <p className="text-sm text-gray-400">
              Resalta visualmente un comentario como destacado por el canal
            </p>
          </div>
          <div className="p-4 bg-gray-700/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🔍</span>
              <span className="font-medium">Detección de Spam</span>
            </div>
            <p className="text-sm text-gray-400">
              Sistema automático que detecta y oculta comentarios spam
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
