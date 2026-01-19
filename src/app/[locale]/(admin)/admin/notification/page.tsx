'use client';

/**
 * Panel de Administración de Notificaciones
 * Gestión completa de notificaciones, configuraciones y push tokens
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  useNotificationAdmin,
  useNotificationPanel,
  useMyPushTokens,
  useUpdateNotificationSettings,
  useRegisterPushToken,
  useUnregisterPushToken,
  useMarkMultipleAsRead,
  useDeleteMultipleNotifications,
  useUserNotifications,
} from '@/hooks/useNotification';
import {
  NotificationType,
  NotificationPriority,
  NotificationChannel,
  NotificationStatus,
  PushPlatform,
  type INotification,
  type CreateNotificationDto,
  type BulkCreateNotificationDto,
} from '@/types/notification.types';

// Type aliases for compatibility
type ICreateNotificationDTO = CreateNotificationDto;
type IBulkCreateNotificationDTO = BulkCreateNotificationDto;
import {
  NOTIFICATION_TYPE_OPTIONS,
  PRIORITY_OPTIONS,
  CHANNEL_OPTIONS,
  PLATFORM_OPTIONS,
  getNotificationTypeName,
  getNotificationTypeIcon,
  getNotificationTypeColor,
  getPriorityName,
  getPriorityIcon,
  getPriorityColor,
  getChannelName,
  getChannelIcon,
  getStatusName,
  getStatusIcon,
  getStatusColor,
  getPlatformName,
  getPlatformIcon,
  formatRelativeTime,
  formatNotificationDate,
  getTypesByCategory,
} from '@/services/notification/notification.utils';

// ============================================================================
// TIPOS LOCALES
// ============================================================================

type TabType = 'overview' | 'notifications' | 'settings' | 'push-tokens' | 'create';

interface NotificationFiltersState {
  type: NotificationType | '';
  priority: NotificationPriority | '';
  status: NotificationStatus | '';
  isRead: boolean | null;
  search: string;
  dateFrom: string;
  dateTo: string;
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
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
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
    primary:
      'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 disabled:bg-blue-300',
    secondary:
      'bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-gray-500 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 disabled:bg-red-300',
    ghost:
      'text-gray-600 hover:bg-gray-100 focus:ring-gray-500 dark:text-gray-400 dark:hover:bg-gray-700',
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
  required?: boolean;
  className?: string;
}> = ({ label, type = 'text', value, onChange, placeholder, required, className = '' }) => (
  <div className={className}>
    {label && (
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    )}
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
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
  tabs: { id: string; label: string; icon?: string }[];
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
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
          }`}
        >
          {tab.icon && <span className="mr-2">{tab.icon}</span>}
          {tab.label}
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
          {change && (
            <p className={`text-sm mt-1 ${changeColors[changeType]}`}>{change}</p>
          )}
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
// COMPONENTE DE ITEM DE NOTIFICACIÓN
// ============================================================================

const NotificationItem: React.FC<{
  notification: INotification;
  selected: boolean;
  onSelect: (id: string) => void;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}> = ({ notification, selected, onSelect, onMarkAsRead, onDelete }) => {
  return (
    <div
      className={`p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
        !notification.isRead ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onSelect(notification.id)}
          className="mt-1 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <div className="flex-shrink-0 text-2xl">
          {getNotificationTypeIcon(notification.type)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4
              className={`text-sm font-medium ${!notification.isRead ? 'text-gray-900 dark:text-gray-100' : 'text-gray-600 dark:text-gray-400'}`}
            >
              {notification.title}
            </h4>
            <Badge color={getPriorityColor(notification.priority)} size="sm">
              {getPriorityIcon(notification.priority)} {getPriorityName(notification.priority)}
            </Badge>
            <Badge color={notification.isRead ? 'green' : 'yellow'} size="sm">
              {notification.isRead ? '✓ Leída' : '○ Pendiente'}
            </Badge>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
            {notification.message}
          </p>
          <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
            <span>{formatRelativeTime(notification.createdAt)}</span>
            <Badge color={getNotificationTypeColor(notification.type)} size="sm">
              {getNotificationTypeName(notification.type)}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!notification.isRead && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onMarkAsRead(notification.id)}
            >
              ✓
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(notification.id)}
          >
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
  const { stats, countByType, isLoading } = useNotificationAdmin();
  const typesByCategory = useMemo(() => getTypesByCategory(), []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Notificaciones"
          value={stats?.total?.toLocaleString() || '0'}
          icon="🔔"
          color="blue"
        />
        <StatCard
          title="No Leídas"
          value={stats?.unread?.toLocaleString() || '0'}
          icon="📩"
          color="orange"
        />
        <StatCard
          title="Últimas 24h"
          value={stats?.last24h?.toLocaleString() || '0'}
          icon="📊"
          change="+12% vs ayer"
          changeType="positive"
          color="green"
        />
        <StatCard
          title="Últimos 7 días"
          value={stats?.last7d?.toLocaleString() || '0'}
          icon="📈"
          color="purple"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Por Tipo */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Notificaciones por Tipo
          </h3>
          <div className="space-y-3">
            {Object.entries(countByType || {})
              .sort(([, a], [, b]) => b - a)
              .slice(0, 8)
              .map(([type, count]) => (
                <div key={type} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span>{getNotificationTypeIcon(type as NotificationType)}</span>
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {getNotificationTypeName(type as NotificationType)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{
                          width: `${Math.min(100, (count / (stats?.total || 1)) * 100)}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400 w-16 text-right">
                      {count.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </Card>

        {/* Por Prioridad */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Notificaciones por Prioridad
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(stats?.byPriority || {}).map(([priority, count]) => (
              <div
                key={priority}
                className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span>{getPriorityIcon(priority as NotificationPriority)}</span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {getPriorityName(priority as NotificationPriority)}
                  </span>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {(count as number).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Por Canal */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Notificaciones por Canal
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(stats?.byChannel || {}).map(([channel, count]) => (
            <div key={channel} className="text-center p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50">
              <span className="text-3xl">{getChannelIcon(channel as NotificationChannel)}</span>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-2">
                {getChannelName(channel as NotificationChannel)}
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
                {(count as number).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Tipos por Categoría */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Tipos de Notificación por Categoría
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(typesByCategory).map(([category, types]) => (
            <div key={category} className="p-4 rounded-lg border border-gray-200 dark:border-gray-700">
              <h4 className="font-medium text-gray-900 dark:text-gray-100 capitalize mb-3">
                {category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {types.map((type) => (
                  <Badge key={type.value} color={getNotificationTypeColor(type.value)} size="sm">
                    {type.icon} {type.label}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

// ============================================================================
// PANEL DE NOTIFICACIONES
// ============================================================================

const NotificationsPanel: React.FC = () => {
  const {
    notifications,
    unreadCount,
    isLoading,
    markAsRead,
    deleteNotification,
  } = useNotificationPanel();
  const markMultipleMutation = useMarkMultipleAsRead();
  const deleteMultipleMutation = useDeleteMultipleNotifications();

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<NotificationFiltersState>({
    type: '',
    priority: '',
    status: '',
    isRead: null,
    search: '',
    dateFrom: '',
    dateTo: '',
  });

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n: INotification) => {
      if (filters.type && n.type !== filters.type) return false;
      if (filters.priority && n.priority !== filters.priority) return false;
      if (filters.isRead !== null && n.isRead !== filters.isRead) return false;
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        if (
          !n.title.toLowerCase().includes(searchLower) &&
          !(n.message || '').toLowerCase().includes(searchLower)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [notifications, filters]);

  const handleSelectAll = useCallback(() => {
    if (selectedIds.size === filteredNotifications.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredNotifications.map((n) => n.id)));
    }
  }, [filteredNotifications, selectedIds]);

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

  const handleBulkMarkAsRead = async () => {
    if (selectedIds.size > 0) {
      await markMultipleMutation.mutateAsync(Array.from(selectedIds));
      setSelectedIds(new Set());
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size > 0 && confirm('¿Eliminar las notificaciones seleccionadas?')) {
      await deleteMultipleMutation.mutateAsync(Array.from(selectedIds));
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
      {/* Filtros */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <Input
            placeholder="Buscar..."
            value={filters.search}
            onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
          />
          <Select
            value={filters.type}
            onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value as NotificationType | '' }))}
            options={NOTIFICATION_TYPE_OPTIONS.map((t) => ({ value: t.value, label: `${t.icon} ${t.label}` }))}
            placeholder="Todos los tipos"
          />
          <Select
            value={filters.priority}
            onChange={(e) => setFilters((f) => ({ ...f, priority: e.target.value as NotificationPriority | '' }))}
            options={PRIORITY_OPTIONS.map((p) => ({ value: p.value, label: `${p.icon} ${p.label}` }))}
            placeholder="Todas las prioridades"
          />
          <Select
            value={filters.isRead === null ? '' : filters.isRead ? 'read' : 'unread'}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                isRead: e.target.value === '' ? null : e.target.value === 'read',
              }))
            }
            options={[
              { value: 'unread', label: '📩 No leídas' },
              { value: 'read', label: '✓ Leídas' },
            ]}
            placeholder="Todas"
          />
          <Button
            variant="secondary"
            onClick={() =>
              setFilters({
                type: '',
                priority: '',
                status: '',
                isRead: null,
                search: '',
                dateFrom: '',
                dateTo: '',
              })
            }
          >
            Limpiar filtros
          </Button>
        </div>
      </Card>

      {/* Acciones masivas */}
      {selectedIds.size > 0 && (
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {selectedIds.size} notificación(es) seleccionada(s)
            </span>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={handleBulkMarkAsRead}>
                ✓ Marcar como leídas
              </Button>
              <Button variant="danger" size="sm" onClick={handleBulkDelete}>
                🗑️ Eliminar
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Lista de notificaciones */}
      <Card>
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Checkbox
              label="Seleccionar todo"
              checked={selectedIds.size === filteredNotifications.length && filteredNotifications.length > 0}
              onChange={handleSelectAll}
            />
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {filteredNotifications.length} notificaciones ({unreadCount} no leídas)
            </span>
          </div>
        </div>

        {filteredNotifications.length === 0 ? (
          <EmptyState
            icon="🔔"
            title="No hay notificaciones"
            description="Las notificaciones aparecerán aquí"
          />
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {filteredNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                selected={selectedIds.has(notification.id)}
                onSelect={handleSelect}
                onMarkAsRead={markAsRead}
                onDelete={deleteNotification}
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

// ============================================================================
// PANEL DE CONFIGURACIÓN
// ============================================================================

const SettingsPanel: React.FC = () => {
  const { settings, isLoading } = useNotificationPanel();
  const updateSettingsMutation = useUpdateNotificationSettings();
  const [localSettings, setLocalSettings] = useState(settings);

  React.useEffect(() => {
    if (settings) {
      setLocalSettings(settings);
    }
  }, [settings]);

  const handleToggle = async (key: string, value: boolean) => {
    setLocalSettings((prev) => (prev ? { ...prev, [key]: value } : prev));
    await updateSettingsMutation.mutateAsync({ [key]: value });
  };

  if (isLoading || !localSettings) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Canales */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Canales de Notificación
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">📧</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSettings.emailEnabled}
                  onChange={(e) => handleToggle('emailEnabled', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <p className="font-medium text-gray-900 dark:text-gray-100">Email</p>
            <p className="text-sm text-gray-500">Notificaciones por correo</p>
          </div>

          <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">📱</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSettings.pushEnabled}
                  onChange={(e) => handleToggle('pushEnabled', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <p className="font-medium text-gray-900 dark:text-gray-100">Push</p>
            <p className="text-sm text-gray-500">Notificaciones push</p>
          </div>

          <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">💬</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSettings.smsEnabled}
                  onChange={(e) => handleToggle('smsEnabled', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <p className="font-medium text-gray-900 dark:text-gray-100">SMS</p>
            <p className="text-sm text-gray-500">Mensajes de texto</p>
          </div>

          <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">🔔</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSettings.inappEnabled}
                  onChange={(e) => handleToggle('inappEnabled', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <p className="font-medium text-gray-900 dark:text-gray-100">In-App</p>
            <p className="text-sm text-gray-500">Notificaciones en la app</p>
          </div>
        </div>
      </Card>

      {/* Email Settings */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Configuración de Email
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Checkbox
            label="Videos subidos"
            checked={localSettings.emailVideoUploads}
            onChange={(val) => handleToggle('emailVideoUploads', val)}
            disabled={!localSettings.emailEnabled}
          />
          <Checkbox
            label="Comentarios en mis videos"
            checked={localSettings.emailComments}
            onChange={(val) => handleToggle('emailComments', val)}
            disabled={!localSettings.emailEnabled}
          />
          <Checkbox
            label="Likes en mis videos"
            checked={localSettings.emailLikes}
            onChange={(val) => handleToggle('emailLikes', val)}
            disabled={!localSettings.emailEnabled}
          />
          <Checkbox
            label="Nuevas suscripciones"
            checked={localSettings.emailSubscriptions}
            onChange={(val) => handleToggle('emailSubscriptions', val)}
            disabled={!localSettings.emailEnabled}
          />
          <Checkbox
            label="Marketing"
            checked={localSettings.emailMarketing}
            onChange={(val) => handleToggle('emailMarketing', val)}
            disabled={!localSettings.emailEnabled}
          />
        </div>
      </Card>

      {/* Push Settings */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Configuración de Push
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Checkbox
            label="Videos subidos"
            checked={localSettings.pushVideoUploads}
            onChange={(val) => handleToggle('pushVideoUploads', val)}
            disabled={!localSettings.pushEnabled}
          />
          <Checkbox
            label="Comentarios"
            checked={localSettings.pushComments}
            onChange={(val) => handleToggle('pushComments', val)}
            disabled={!localSettings.pushEnabled}
          />
          <Checkbox
            label="Likes"
            checked={localSettings.pushLikes}
            onChange={(val) => handleToggle('pushLikes', val)}
            disabled={!localSettings.pushEnabled}
          />
          <Checkbox
            label="Streams en vivo"
            checked={localSettings.pushLiveStreams}
            onChange={(val) => handleToggle('pushLiveStreams', val)}
            disabled={!localSettings.pushEnabled}
          />
        </div>
      </Card>

      {/* SMS Settings */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Configuración de SMS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Checkbox
            label="Autenticación 2FA"
            checked={localSettings.sms2fa}
            onChange={(val) => handleToggle('sms2fa', val)}
            disabled={!localSettings.smsEnabled}
          />
          <Checkbox
            label="Alertas de seguridad"
            checked={localSettings.smsSecurityAlerts}
            onChange={(val) => handleToggle('smsSecurityAlerts', val)}
            disabled={!localSettings.smsEnabled}
          />
        </div>
      </Card>
    </div>
  );
};

// ============================================================================
// PANEL DE PUSH TOKENS
// ============================================================================

const PushTokensPanel: React.FC = () => {
  const { data: tokens, isLoading } = useMyPushTokens();
  const unregisterMutation = useUnregisterPushToken();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Dispositivos Registrados
        </h3>
        {!tokens || tokens.length === 0 ? (
          <EmptyState
            icon="📱"
            title="No hay dispositivos registrados"
            description="Los dispositivos aparecerán aquí cuando registres push tokens"
          />
        ) : (
          <div className="space-y-4">
            {tokens.map((token) => (
              <div
                key={token.id}
                className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{getPlatformIcon(token.platform)}</span>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      {(token.deviceInfo as Record<string, unknown>)?.name as string || 'Dispositivo desconocido'}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {getPlatformName(token.platform)} • Registrado: {formatNotificationDate(token.createdAt)}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 font-mono">
                      {token.token.substring(0, 20)}...
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge color={token.isActive ? 'green' : 'gray'}>
                    {token.isActive ? 'Activo' : 'Inactivo'}
                  </Badge>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => unregisterMutation.mutate(token.token)}
                  >
                    Eliminar
                  </Button>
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
// PANEL DE CREAR NOTIFICACIÓN
// ============================================================================

const CreateNotificationPanel: React.FC = () => {
  const { create, bulkCreate, isCreating, isBulkCreating } = useNotificationAdmin();
  const [mode, setMode] = useState<'single' | 'bulk'>('single');

  const [formData, setFormData] = useState<Partial<ICreateNotificationDTO>>({
    type: NotificationType.CUSTOM,
    priority: NotificationPriority.NORMAL,
    title: '',
    message: '',
  });

  const [bulkData, setBulkData] = useState<Partial<IBulkCreateNotificationDTO>>({
    userIds: [],
    type: NotificationType.CUSTOM,
    priority: NotificationPriority.NORMAL,
    title: '',
    message: '',
  });

  const [userIdsInput, setUserIdsInput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === 'single') {
      await create(formData as ICreateNotificationDTO);
      setFormData({
        type: NotificationType.CUSTOM,
        priority: NotificationPriority.NORMAL,
        title: '',
        message: '',
      });
    } else {
      const userIds = userIdsInput.split(',').map((id) => id.trim()).filter(Boolean);
      await bulkCreate({
        ...bulkData,
        userIds,
      } as IBulkCreateNotificationDTO);
      setBulkData({
        userIds: [],
        type: NotificationType.CUSTOM,
        priority: NotificationPriority.NORMAL,
        title: '',
        message: '',
      });
      setUserIdsInput('');
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant={mode === 'single' ? 'primary' : 'secondary'}
            onClick={() => setMode('single')}
          >
            Notificación Individual
          </Button>
          <Button
            variant={mode === 'bulk' ? 'primary' : 'secondary'}
            onClick={() => setMode('bulk')}
          >
            Notificación Masiva
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'bulk' && (
            <TextArea
              label="IDs de Usuarios (separados por coma)"
              value={userIdsInput}
              onChange={(e) => setUserIdsInput(e.target.value)}
              placeholder="user-1, user-2, user-3..."
              required
              rows={2}
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Tipo de Notificación"
              value={mode === 'single' ? formData.type || '' : bulkData.type || ''}
              onChange={(e) =>
                mode === 'single'
                  ? setFormData((f) => ({ ...f, type: e.target.value as NotificationType }))
                  : setBulkData((f) => ({ ...f, type: e.target.value as NotificationType }))
              }
              options={NOTIFICATION_TYPE_OPTIONS.map((t) => ({
                value: t.value,
                label: `${t.icon} ${t.label}`,
              }))}
            />

            <Select
              label="Prioridad"
              value={mode === 'single' ? formData.priority || '' : bulkData.priority || ''}
              onChange={(e) =>
                mode === 'single'
                  ? setFormData((f) => ({ ...f, priority: e.target.value as NotificationPriority }))
                  : setBulkData((f) => ({ ...f, priority: e.target.value as NotificationPriority }))
              }
              options={PRIORITY_OPTIONS.map((p) => ({
                value: p.value,
                label: `${p.icon} ${p.label}`,
              }))}
            />
          </div>

          <Input
            label="Título"
            value={mode === 'single' ? formData.title || '' : bulkData.title || ''}
            onChange={(e) =>
              mode === 'single'
                ? setFormData((f) => ({ ...f, title: e.target.value }))
                : setBulkData((f) => ({ ...f, title: e.target.value }))
            }
            placeholder="Título de la notificación"
            required
          />

          <TextArea
            label="Contenido"
            value={mode === 'single' ? formData.message || '' : bulkData.message || ''}
            onChange={(e) =>
              mode === 'single'
                ? setFormData((f) => ({ ...f, message: e.target.value }))
                : setBulkData((f) => ({ ...f, message: e.target.value }))
            }
            placeholder="Contenido de la notificación..."
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              URL de Acción (opcional)
            </label>
            <Input
              value={mode === 'single' ? formData.actionUrl || '' : bulkData.actionUrl || ''}
              onChange={(e) =>
                mode === 'single'
                  ? setFormData((f) => ({ ...f, actionUrl: e.target.value }))
                  : setBulkData((f) => ({ ...f, actionUrl: e.target.value }))
              }
              placeholder="https://..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Contenido Relacionado (opcional)
            </label>
            <div className="grid grid-cols-2 gap-4">
              <Input
                placeholder="Tipo (video, channel, etc.)"
                value={mode === 'single' ? formData.relatedType || '' : bulkData.relatedType || ''}
                onChange={(e) =>
                  mode === 'single'
                    ? setFormData((f) => ({ ...f, relatedType: e.target.value }))
                    : setBulkData((f) => ({ ...f, relatedType: e.target.value }))
                }
              />
              <Input
                placeholder="ID del contenido"
                value={mode === 'single' ? formData.relatedId || '' : bulkData.relatedId || ''}
                onChange={(e) =>
                  mode === 'single'
                    ? setFormData((f) => ({ ...f, relatedId: e.target.value }))
                    : setBulkData((f) => ({ ...f, relatedId: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              disabled={isCreating || isBulkCreating}
              size="lg"
            >
              {isCreating || isBulkCreating ? (
                <>
                  <LoadingSpinner size="sm" /> Enviando...
                </>
              ) : (
                `📤 Enviar ${mode === 'bulk' ? 'Notificaciones' : 'Notificación'}`
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export default function NotificationAdminPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const tabs = [
    { id: 'overview', label: 'Resumen', icon: '📊' },
    { id: 'notifications', label: 'Notificaciones', icon: '🔔' },
    { id: 'settings', label: 'Configuración', icon: '⚙️' },
    { id: 'push-tokens', label: 'Push Tokens', icon: '📱' },
    { id: 'create', label: 'Crear', icon: '➕' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                🔔 Gestión de Notificaciones
              </h1>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Administra notificaciones, configuraciones y dispositivos
              </p>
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
          {activeTab === 'notifications' && <NotificationsPanel />}
          {activeTab === 'settings' && <SettingsPanel />}
          {activeTab === 'push-tokens' && <PushTokensPanel />}
          {activeTab === 'create' && <CreateNotificationPanel />}
        </div>
      </main>
    </div>
  );
}
