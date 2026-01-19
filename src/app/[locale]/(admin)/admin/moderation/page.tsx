'use client';

/**
 * Panel de Administración de Moderación
 * Gestión completa de reportes, comentarios y contenido bloqueado
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  useModerationStats,
  useReports,
  useReport,
  useUpdateReport,
  useResolveReport,
  useDismissReport,
  useEscalateReport,
  useAssignReport,
  usePendingComments,
  useApproveComment,
  useRejectComment,
  useDeleteModerationComment,
  useBulkModerateComments,
  useBlockedContent,
  useUnblockContent,
  useProcessAppeal,
  useModerationLogs,
  useBulkModerationAction,
} from '@/hooks/useModeration';
import {
  ReportType,
  ReportReason,
  ReportStatus,
  ReportPriority,
  ModerationAction,
  ContentStatus,
  type Report,
  type PendingComment,
  type BlockedContent,
  type ModerationLog,
  type ReportQueryDto,
} from '@/types/moderation.types';
import {
  REPORT_TYPE_OPTIONS,
  REPORT_REASON_OPTIONS,
  REPORT_STATUS_OPTIONS,
  REPORT_PRIORITY_OPTIONS,
  MODERATION_ACTION_OPTIONS,
  getReportTypeName,
  getReportTypeIcon,
  getReportReasonName,
  getReportReasonIcon,
  getReportReasonColor,
  getReportStatusName,
  getReportStatusIcon,
  getReportStatusColor,
  getReportPriorityName,
  getReportPriorityIcon,
  getReportPriorityColor,
  getModerationActionName,
  getModerationActionIcon,
  getModerationActionColor,
  getContentStatusName,
  getContentStatusIcon,
  getContentStatusColor,
  formatRelativeTime,
  formatModerationDate,
  formatResolutionTime,
  getQueueHealthStatus,
  calculateResolutionRate,
} from '@/services/moderation/moderation.utils';

// ============================================================================
// TIPOS LOCALES
// ============================================================================

type TabType = 'overview' | 'reports' | 'comments' | 'blocked' | 'logs' | 'users';

interface ReportFiltersState {
  type: ReportType | '';
  reason: ReportReason | '';
  status: ReportStatus | '';
  priority: ReportPriority | '';
  search: string;
  assignedTo: string;
}

// ============================================================================
// COMPONENTES DE UI
// ============================================================================

const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}> = ({ children, className = '', onClick }) => (
  <div
    className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 ${className} ${onClick ? 'cursor-pointer hover:shadow-md transition-shadow' : ''}`}
    onClick={onClick}
  >
    {children}
  </div>
);

const Badge: React.FC<{
  color: string;
  children: React.ReactNode;
  size?: 'sm' | 'md';
}> = ({ color, children, size = 'md' }) => {
  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    green: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    yellow: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    red: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    orange: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    purple: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    pink: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400',
    gray: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    cyan: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${colorClasses[color] || colorClasses.gray} ${sizeClasses[size]}`}
    >
      {children}
    </span>
  );
};

const Button: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'success';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  type?: 'button' | 'submit';
  className?: string;
}> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  type = 'button',
  className = '',
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 disabled:bg-blue-300',
    secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-gray-500 dark:bg-gray-700 dark:text-gray-200',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 disabled:bg-red-300',
    success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500 disabled:bg-green-300',
    ghost: 'text-gray-600 hover:bg-gray-100 focus:ring-gray-500 dark:text-gray-400 dark:hover:bg-gray-700',
  };
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabled ? 'cursor-not-allowed opacity-50' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

const Input: React.FC<{
  label?: string;
  type?: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
}> = ({ label, type = 'text', value, onChange, placeholder, className = '' }) => (
  <div className={className}>
    {label && (
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
      </label>
    )}
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
  </div>
);

const Select: React.FC<{
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  className?: string;
}> = ({ label, value, onChange, options, placeholder, className = '' }) => (
  <div className={className}>
    {label && (
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
      </label>
    )}
    <select
      value={value}
      onChange={onChange}
      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

const TextArea: React.FC<{
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  className?: string;
}> = ({ label, value, onChange, placeholder, rows = 4, required, className = '' }) => (
  <div className={className}>
    {label && (
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    )}
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      required={required}
      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
    />
  </div>
);

const Checkbox: React.FC<{
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}> = ({ label, checked, onChange, disabled }) => (
  <label className="flex items-center space-x-2 cursor-pointer">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      disabled={disabled}
      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
    />
    <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
  </label>
);

const Tabs: React.FC<{
  tabs: { id: string; label: string; icon?: string; count?: number }[];
  activeTab: string;
  onChange: (id: string) => void;
}> = ({ tabs, activeTab, onChange }) => (
  <div className="border-b border-gray-200 dark:border-gray-700">
    <nav className="flex space-x-4 overflow-x-auto" aria-label="Tabs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
            activeTab === tab.id
              ? 'border-blue-500 text-blue-600 dark:text-blue-400'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400'
          }`}
        >
          {tab.icon && <span className="mr-2">{tab.icon}</span>}
          {tab.label}
          {tab.count !== undefined && (
            <span className="ml-2 px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full text-xs">
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </nav>
  </div>
);

const LoadingSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizeClasses = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' };
  return (
    <div
      className={`${sizeClasses[size]} border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin`}
    />
  );
};

const EmptyState: React.FC<{
  icon: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}> = ({ icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-12 text-center">
    <span className="text-6xl mb-4">{icon}</span>
    <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">{title}</h3>
    {description && <p className="text-gray-500 dark:text-gray-400 mb-4">{description}</p>}
    {action}
  </div>
);

const Modal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/50" onClick={onClose} />
        <div className="relative bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              ✕
            </button>
          </div>
          <div className="p-4">{children}</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// COMPONENTES DE TARJETAS ESTADÍSTICAS
// ============================================================================

const StatCard: React.FC<{
  title: string;
  value: string | number;
  icon: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  color?: string;
}> = ({ title, value, icon, change, changeType = 'neutral', color = 'blue' }) => {
  const colorClasses: Record<string, string> = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    yellow: 'from-yellow-500 to-yellow-600',
    red: 'from-red-500 to-red-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
  };

  const changeColors = {
    positive: 'text-green-600 dark:text-green-400',
    negative: 'text-red-600 dark:text-red-400',
    neutral: 'text-gray-600 dark:text-gray-400',
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">{value}</p>
          {change && <p className={`text-sm mt-1 ${changeColors[changeType]}`}>{change}</p>}
        </div>
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center text-white text-xl`}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
};

// ============================================================================
// COMPONENTE DE ITEM DE REPORTE
// ============================================================================

const ReportItem: React.FC<{
  report: Report;
  selected: boolean;
  onSelect: (id: string) => void;
  onView: (report: Report) => void;
}> = ({ report, selected, onSelect, onView }) => {
  return (
    <div
      className={`p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
        report.priority === ReportPriority.CRITICAL ? 'border-l-4 border-l-red-500' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onSelect(report.id)}
          className="mt-1 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <div className="flex-shrink-0 text-2xl">{getReportTypeIcon(report.type)}</div>
        <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onView(report)}>
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {report.targetTitle || `${getReportTypeName(report.type)} #${report.targetId.slice(0, 8)}`}
            </h4>
            <Badge color={getReportPriorityColor(report.priority)} size="sm">
              {getReportPriorityIcon(report.priority)} {getReportPriorityName(report.priority)}
            </Badge>
            <Badge color={getReportStatusColor(report.status)} size="sm">
              {getReportStatusIcon(report.status)} {getReportStatusName(report.status)}
            </Badge>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
            <span className="font-medium">{getReportReasonIcon(report.reason)} {getReportReasonName(report.reason)}</span>
            {report.description && ` - ${report.description}`}
          </p>
          <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
            <span>Reportado por: {report.reporterUsername}</span>
            <span>{formatRelativeTime(report.createdAt)}</span>
            {report.assignedToName && (
              <span className="text-blue-500">Asignado a: {report.assignedToName}</span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => onView(report)}>
            👁️
          </Button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// COMPONENTE DE ITEM DE COMENTARIO
// ============================================================================

const CommentItem: React.FC<{
  comment: PendingComment;
  selected: boolean;
  onSelect: (id: string) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onDelete: (id: string) => void;
}> = ({ comment, selected, onSelect, onApprove, onReject, onDelete }) => {
  return (
    <div className="p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onSelect(comment.id)}
          className="mt-1 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <div className="flex-shrink-0">
          {comment.authorAvatar ? (
            <img
              src={comment.authorAvatar}
              alt={comment.authorUsername}
              className="w-10 h-10 rounded-full"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
              👤
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-gray-900 dark:text-gray-100">
              {comment.authorUsername}
            </span>
            <span className="text-xs text-gray-400">en</span>
            <span className="text-sm text-blue-500">{comment.videoTitle}</span>
            <Badge color={getContentStatusColor(comment.status)} size="sm">
              {getContentStatusIcon(comment.status)} {getContentStatusName(comment.status)}
            </Badge>
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">{comment.content}</p>
          {comment.flagReason && (
            <p className="text-xs text-red-500 mb-2">
              🚩 Marcado: {comment.flagReason}
            </p>
          )}
          <span className="text-xs text-gray-400">{formatRelativeTime(comment.createdAt)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="success" size="sm" onClick={() => onApprove(comment.id)}>
            ✓
          </Button>
          <Button variant="secondary" size="sm" onClick={() => onReject(comment.id)}>
            ✕
          </Button>
          <Button variant="danger" size="sm" onClick={() => onDelete(comment.id)}>
            🗑️
          </Button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// PANEL DE OVERVIEW
// ============================================================================

const OverviewPanel: React.FC = () => {
  const { data: stats, isLoading } = useModerationStats();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const queueHealth = getQueueHealthStatus(
    stats?.pendingReports || 0,
    stats?.byPriority?.critical || 0
  );
  const resolutionRate = calculateResolutionRate(
    stats?.resolvedToday || 0,
    stats?.totalReports || 0
  );

  return (
    <div className="space-y-6">
      {/* Estado de la cola */}
      <Card
        className={`p-4 ${
          queueHealth.status === 'critical'
            ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
            : queueHealth.status === 'warning'
              ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
              : 'border-green-500 bg-green-50 dark:bg-green-900/20'
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">
            {queueHealth.status === 'critical' ? '🔴' : queueHealth.status === 'warning' ? '🟡' : '🟢'}
          </span>
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100">Estado de la Cola</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{queueHealth.message}</p>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Reportes"
          value={stats?.totalReports?.toLocaleString() || '0'}
          icon="📊"
          color="blue"
        />
        <StatCard
          title="Pendientes"
          value={stats?.pendingReports?.toLocaleString() || '0'}
          icon="⏳"
          color="yellow"
        />
        <StatCard
          title="Resueltos Hoy"
          value={stats?.resolvedToday?.toLocaleString() || '0'}
          icon="✅"
          change={`${resolutionRate}% tasa de resolución`}
          changeType="positive"
          color="green"
        />
        <StatCard
          title="Tiempo Promedio"
          value={formatResolutionTime(stats?.averageResolutionTime || 0)}
          icon="⏱️"
          color="purple"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Por Prioridad */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Reportes por Prioridad
          </h3>
          <div className="space-y-3">
            {Object.entries(stats?.byPriority || {}).map(([priority, count]) => (
              <div key={priority} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span>{getReportPriorityIcon(priority as ReportPriority)}</span>
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {getReportPriorityName(priority as ReportPriority)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        priority === 'critical'
                          ? 'bg-red-500'
                          : priority === 'high'
                            ? 'bg-orange-500'
                            : priority === 'medium'
                              ? 'bg-blue-500'
                              : 'bg-gray-400'
                      }`}
                      style={{
                        width: `${Math.min(100, ((count as number) / (stats?.totalReports || 1)) * 100)}%`,
                      }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400 w-12 text-right">
                    {(count as number).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Por Tipo */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Reportes por Tipo
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(stats?.byType || {}).map(([type, count]) => (
              <div key={type} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{getReportTypeIcon(type as ReportType)}</span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {getReportTypeName(type as ReportType)}
                  </span>
                </div>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  {(count as number).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Por Razón */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Reportes por Razón
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {Object.entries(stats?.byReason || {}).map(([reason, count]) => (
            <div key={reason} className="text-center p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
              <span className="text-2xl">{getReportReasonIcon(reason as ReportReason)}</span>
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mt-1">
                {getReportReasonName(reason as ReportReason)}
              </p>
              <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                {(count as number).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Tendencias */}
      {stats?.trends && stats.trends.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Tendencia de Reportes (Últimos 7 días)
          </h3>
          <div className="flex items-end justify-between gap-2 h-40">
            {stats.trends.slice(-7).map((day, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex flex-col gap-1">
                  <div
                    className="w-full bg-blue-500 rounded-t"
                    style={{ height: `${Math.max(4, (day.reports / 50) * 100)}px` }}
                    title={`${day.reports} reportes`}
                  />
                  <div
                    className="w-full bg-green-500 rounded-b"
                    style={{ height: `${Math.max(4, (day.resolved / 50) * 100)}px` }}
                    title={`${day.resolved} resueltos`}
                  />
                </div>
                <span className="text-xs text-gray-500">
                  {new Date(day.date).toLocaleDateString('es-ES', { weekday: 'short' })}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-4 text-xs">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-blue-500 rounded" /> Reportes
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-green-500 rounded" /> Resueltos
            </span>
          </div>
        </Card>
      )}
    </div>
  );
};

// ============================================================================
// PANEL DE REPORTES
// ============================================================================

const ReportsPanel: React.FC = () => {
  const [filters, setFilters] = useState<ReportFiltersState>({
    type: '',
    reason: '',
    status: '',
    priority: '',
    search: '',
    assignedTo: '',
  });
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [showResolveModal, setShowResolveModal] = useState(false);
  const [resolution, setResolution] = useState('');
  const [actionTaken, setActionTaken] = useState<ModerationAction | ''>('');

  const queryParams: ReportQueryDto = {
    type: filters.type || undefined,
    reason: filters.reason || undefined,
    status: filters.status || undefined,
    priority: filters.priority || undefined,
    search: filters.search || undefined,
    assignedTo: filters.assignedTo || undefined,
  };

  const { data: reportsData, isLoading } = useReports(queryParams);
  const resolveMutation = useResolveReport();
  const dismissMutation = useDismissReport();
  const escalateMutation = useEscalateReport();

  const reports = reportsData?.data || [];

  const handleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    if (selectedIds.size === reports.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(reports.map((r) => r.id)));
    }
  }, [reports, selectedIds]);

  const handleResolve = async () => {
    if (!selectedReport || !resolution) return;
    await resolveMutation.mutateAsync({
      id: selectedReport.id,
      resolution,
      actionTaken: actionTaken || undefined,
    });
    setShowResolveModal(false);
    setSelectedReport(null);
    setResolution('');
    setActionTaken('');
  };

  const handleDismiss = async (id: string) => {
    if (confirm('¿Rechazar este reporte?')) {
      await dismissMutation.mutateAsync({ id, reason: 'No viola las políticas' });
    }
  };

  const handleEscalate = async (id: string) => {
    const reason = prompt('Razón para escalar:');
    if (reason) {
      await escalateMutation.mutateAsync({ id, reason });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filtros */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Input
            placeholder="Buscar..."
            value={filters.search}
            onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
          />
          <Select
            value={filters.type}
            onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value as ReportType | '' }))}
            options={REPORT_TYPE_OPTIONS.map((t) => ({ value: t.value, label: `${t.icon} ${t.label}` }))}
            placeholder="Todos los tipos"
          />
          <Select
            value={filters.reason}
            onChange={(e) => setFilters((f) => ({ ...f, reason: e.target.value as ReportReason | '' }))}
            options={REPORT_REASON_OPTIONS.map((r) => ({ value: r.value, label: `${r.icon} ${r.label}` }))}
            placeholder="Todas las razones"
          />
          <Select
            value={filters.status}
            onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value as ReportStatus | '' }))}
            options={REPORT_STATUS_OPTIONS.map((s) => ({ value: s.value, label: `${s.icon} ${s.label}` }))}
            placeholder="Todos los estados"
          />
          <Select
            value={filters.priority}
            onChange={(e) => setFilters((f) => ({ ...f, priority: e.target.value as ReportPriority | '' }))}
            options={REPORT_PRIORITY_OPTIONS.map((p) => ({ value: p.value, label: `${p.icon} ${p.label}` }))}
            placeholder="Todas las prioridades"
          />
          <Button
            variant="secondary"
            onClick={() =>
              setFilters({ type: '', reason: '', status: '', priority: '', search: '', assignedTo: '' })
            }
          >
            Limpiar
          </Button>
        </div>
      </Card>

      {/* Acciones masivas */}
      {selectedIds.size > 0 && (
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {selectedIds.size} reporte(s) seleccionado(s)
            </span>
            <div className="flex items-center gap-2">
              <Button variant="success" size="sm">
                ✓ Resolver todos
              </Button>
              <Button variant="secondary" size="sm">
                ❌ Rechazar todos
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Lista de reportes */}
      <Card>
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Checkbox
              label="Seleccionar todo"
              checked={selectedIds.size === reports.length && reports.length > 0}
              onChange={handleSelectAll}
            />
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {reports.length} reportes
            </span>
          </div>
        </div>

        {reports.length === 0 ? (
          <EmptyState
            icon="📋"
            title="No hay reportes"
            description="Los reportes aparecerán aquí"
          />
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {reports.map((report) => (
              <ReportItem
                key={report.id}
                report={report}
                selected={selectedIds.has(report.id)}
                onSelect={handleSelect}
                onView={(r) => {
                  setSelectedReport(r);
                  setShowResolveModal(true);
                }}
              />
            ))}
          </div>
        )}
      </Card>

      {/* Modal de resolución */}
      <Modal
        isOpen={showResolveModal}
        onClose={() => {
          setShowResolveModal(false);
          setSelectedReport(null);
        }}
        title="Resolver Reporte"
      >
        {selectedReport && (
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{getReportTypeIcon(selectedReport.type)}</span>
                <span className="font-medium">{selectedReport.targetTitle || selectedReport.targetId}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                <strong>Razón:</strong> {getReportReasonName(selectedReport.reason)}
              </p>
              {selectedReport.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Descripción:</strong> {selectedReport.description}
                </p>
              )}
            </div>

            <Select
              label="Acción a tomar"
              value={actionTaken}
              onChange={(e) => setActionTaken(e.target.value as ModerationAction | '')}
              options={MODERATION_ACTION_OPTIONS.map((a) => ({
                value: a.value,
                label: `${a.icon} ${a.label}`,
              }))}
              placeholder="Seleccionar acción..."
            />

            <TextArea
              label="Resolución"
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              placeholder="Describe la resolución del caso..."
              required
            />

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="secondary" onClick={() => handleDismiss(selectedReport.id)}>
                ❌ Rechazar
              </Button>
              <Button variant="ghost" onClick={() => handleEscalate(selectedReport.id)}>
                ⬆️ Escalar
              </Button>
              <Button
                variant="success"
                onClick={handleResolve}
                disabled={!resolution || resolveMutation.isPending}
              >
                {resolveMutation.isPending ? <LoadingSpinner size="sm" /> : '✓ Resolver'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

// ============================================================================
// PANEL DE COMENTARIOS
// ============================================================================

const CommentsPanel: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const { data: commentsData, isLoading } = usePendingComments();
  const approveMutation = useApproveComment();
  const rejectMutation = useRejectComment();
  const deleteMutation = useDeleteModerationComment();
  const bulkMutation = useBulkModerateComments();

  const comments = commentsData?.data || [];

  const handleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    if (selectedIds.size === comments.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(comments.map((c) => c.id)));
    }
  }, [comments, selectedIds]);

  const handleBulkAction = async (action: 'approve' | 'reject' | 'delete') => {
    if (selectedIds.size > 0) {
      await bulkMutation.mutateAsync({ ids: Array.from(selectedIds), action });
      setSelectedIds(new Set());
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Acciones masivas */}
      {selectedIds.size > 0 && (
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {selectedIds.size} comentario(s) seleccionado(s)
            </span>
            <div className="flex items-center gap-2">
              <Button variant="success" size="sm" onClick={() => handleBulkAction('approve')}>
                ✓ Aprobar todos
              </Button>
              <Button variant="secondary" size="sm" onClick={() => handleBulkAction('reject')}>
                ✕ Rechazar todos
              </Button>
              <Button variant="danger" size="sm" onClick={() => handleBulkAction('delete')}>
                🗑️ Eliminar todos
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Lista de comentarios */}
      <Card>
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Checkbox
              label="Seleccionar todo"
              checked={selectedIds.size === comments.length && comments.length > 0}
              onChange={handleSelectAll}
            />
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {comments.length} comentarios pendientes
            </span>
          </div>
        </div>

        {comments.length === 0 ? (
          <EmptyState
            icon="💬"
            title="No hay comentarios pendientes"
            description="Los comentarios para moderar aparecerán aquí"
          />
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {comments.map((comment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                selected={selectedIds.has(comment.id)}
                onSelect={handleSelect}
                onApprove={(id) => approveMutation.mutate(id)}
                onReject={(id) => rejectMutation.mutate({ id })}
                onDelete={(id) => deleteMutation.mutate({ id, reason: 'Violación de políticas' })}
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

// ============================================================================
// PANEL DE CONTENIDO BLOQUEADO
// ============================================================================

const BlockedContentPanel: React.FC = () => {
  const { data: blockedData, isLoading } = useBlockedContent();
  const unblockMutation = useUnblockContent();
  const processAppealMutation = useProcessAppeal();

  const blockedItems = blockedData?.data || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        {blockedItems.length === 0 ? (
          <EmptyState
            icon="🚫"
            title="No hay contenido bloqueado"
            description="El contenido bloqueado aparecerá aquí"
          />
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {blockedItems.map((item) => (
              <div key={item.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge color="gray">{item.type}</Badge>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {item.title}
                      </span>
                      {item.appealStatus && (
                        <Badge
                          color={
                            item.appealStatus === 'approved'
                              ? 'green'
                              : item.appealStatus === 'rejected'
                                ? 'red'
                                : 'yellow'
                          }
                        >
                          Apelación: {item.appealStatus}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                      Razón: {item.reason}
                    </p>
                    <p className="text-xs text-gray-400">
                      Bloqueado por {item.blockedByName} • {formatModerationDate(item.blockedAt)}
                      {item.expiresAt && ` • Expira: ${formatModerationDate(item.expiresAt)}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.appealStatus === 'pending' && (
                      <>
                        <Button
                          variant="success"
                          size="sm"
                          onClick={() =>
                            processAppealMutation.mutate({
                              id: item.id,
                              approved: true,
                              response: 'Apelación aceptada',
                            })
                          }
                        >
                          Aceptar
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() =>
                            processAppealMutation.mutate({
                              id: item.id,
                              approved: false,
                              response: 'Apelación rechazada',
                            })
                          }
                        >
                          Rechazar
                        </Button>
                      </>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => unblockMutation.mutate({ id: item.id })}
                    >
                      ♻️ Desbloquear
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

// ============================================================================
// PANEL DE LOGS
// ============================================================================

const LogsPanel: React.FC = () => {
  const { data: logsData, isLoading } = useModerationLogs();

  const logs = logsData?.data || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <Card>
      {logs.length === 0 ? (
        <EmptyState
          icon="📜"
          title="No hay registros"
          description="El historial de acciones aparecerá aquí"
        />
      ) : (
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {logs.map((log: ModerationLog) => (
            <div key={log.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50">
              <div className="flex items-start gap-4">
                <span className="text-2xl">{getModerationActionIcon(log.action)}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge color={getModerationActionColor(log.action)}>
                      {getModerationActionName(log.action)}
                    </Badge>
                    <span className="text-sm text-gray-500">sobre</span>
                    <span className="text-sm font-medium">{log.targetTitle || log.targetId}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{log.reason}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Por {log.moderatorName} • {formatModerationDate(log.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export default function ModerationAdminPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const { data: stats } = useModerationStats();

  const tabs = [
    { id: 'overview', label: 'Resumen', icon: '📊' },
    { id: 'reports', label: 'Reportes', icon: '🚨', count: stats?.pendingReports },
    { id: 'comments', label: 'Comentarios', icon: '💬', count: stats?.pendingComments },
    { id: 'blocked', label: 'Bloqueados', icon: '🚫', count: stats?.blockedContent },
    { id: 'logs', label: 'Historial', icon: '📜' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                🛡️ Centro de Moderación
              </h1>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Gestiona reportes, comentarios y contenido bloqueado
              </p>
            </div>
            <div className="flex items-center gap-4">
              {stats?.byPriority?.critical && stats.byPriority.critical > 0 && (
                <Badge color="red">
                  🔴 {stats.byPriority.critical} críticos
                </Badge>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <Tabs tabs={tabs} activeTab={activeTab} onChange={(id) => setActiveTab(id as TabType)} />

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === 'overview' && <OverviewPanel />}
          {activeTab === 'reports' && <ReportsPanel />}
          {activeTab === 'comments' && <CommentsPanel />}
          {activeTab === 'blocked' && <BlockedContentPanel />}
          {activeTab === 'logs' && <LogsPanel />}
        </div>
      </main>
    </div>
  );
}
