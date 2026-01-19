'use client';

/**
 * Panel de Administración de SMS
 * Gestión de mensajes de texto, verificaciones y proveedores
 */

import { useState, useMemo } from 'react';
import {
  useSmsList,
  useSmsStatistics,
  useSmsProviders,
  useSmsCosts,
  useSendSms,
  useSendBulkSms,
  useResendSms,
  useCancelSms,
  useTestProvider,
  useToggleProvider,
  useSmsFormatters,
} from '@/hooks/useSMS';
import {
  SmsType,
  SmsStatus,
  SmsProvider,
  SMS_TYPE_NAMES,
  SMS_STATUS_NAMES,
} from '@/types/sms.types';
import type {
  ISmsWithUser,
  SmsQueryDto,
  SendSmsDto,
  BulkSmsDto,
} from '@/types/sms.types';

// =============================================================================
// UI COMPONENTS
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
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'cyan';
}) {
  const colorClasses = {
    blue: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    green: 'bg-green-500/10 border-green-500/20 text-green-400',
    yellow: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
    red: 'bg-red-500/10 border-red-500/20 text-red-400',
    purple: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
    cyan: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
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

function ProgressBar({ progress, className = '' }: { progress: number; className?: string }) {
  return (
    <div className={`h-2 bg-gray-700 rounded-full overflow-hidden ${className}`}>
      <div 
        className="h-full bg-blue-500 transition-all duration-300"
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  );
}

// =============================================================================
// MAIN COMPONENT
// =============================================================================

type Tab = 'overview' | 'messages' | 'compose' | 'providers';

export default function AdminSmsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  // Query for stats
  const { data: stats, isLoading: loadingStats } = useSmsStatistics();

  const tabs = [
    { id: 'overview' as Tab, label: 'Resumen', icon: '📊' },
    { id: 'messages' as Tab, label: 'Mensajes', icon: '📱' },
    { id: 'compose' as Tab, label: 'Componer', icon: '✏️' },
    { id: 'providers' as Tab, label: 'Proveedores', icon: '🔌' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="border-b border-gray-800 bg-gray-900/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Gestión de SMS</h1>
              <p className="text-gray-400 text-sm mt-1">
                Envío, verificación y gestión de mensajes de texto
              </p>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => setActiveTab('compose')}>
                ✏️ Nuevo SMS
              </Button>
            </div>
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
        {activeTab === 'messages' && (
          <MessagesTab />
        )}
        {activeTab === 'compose' && (
          <ComposeTab />
        )}
        {activeTab === 'providers' && (
          <ProvidersTab />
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
    total: number;
    queued: number;
    sending: number;
    sent: number;
    delivered: number;
    failed: number;
    deliveryRate: number;
    totalCost: number;
    byType: Array<{ type: string; count: number }>;
    byProvider: Array<{ provider: string; count: number }>;
  }; 
  loading: boolean;
}) {
  const { formatSmsType, formatProvider, getDeliveryRateColor, formatCost } = useSmsFormatters();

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
          title="Total SMS"
          value={stats?.total.toLocaleString() || 0}
          icon="📱"
          color="blue"
        />
        <StatsCard
          title="Entregados"
          value={stats?.delivered.toLocaleString() || 0}
          icon="✅"
          color="green"
        />
        <StatsCard
          title="Tasa de Entrega"
          value={`${stats?.deliveryRate.toFixed(1) || 0}%`}
          icon="📈"
          color="cyan"
        />
        <StatsCard
          title="Costo Total"
          value={formatCost(stats?.totalCost || 0)}
          icon="💰"
          color="yellow"
        />
      </div>

      {/* Status breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
          <p className="text-sm text-gray-400">En Cola</p>
          <p className="text-2xl font-bold text-gray-300">{stats?.queued || 0}</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
          <p className="text-sm text-gray-400">Enviando</p>
          <p className="text-2xl font-bold text-blue-400">{stats?.sending || 0}</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
          <p className="text-sm text-gray-400">Enviados</p>
          <p className="text-2xl font-bold text-cyan-400">{stats?.sent || 0}</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
          <p className="text-sm text-gray-400">Entregados</p>
          <p className="text-2xl font-bold text-green-400">{stats?.delivered || 0}</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
          <p className="text-sm text-gray-400">Fallidos</p>
          <p className="text-2xl font-bold text-red-400">{stats?.failed || 0}</p>
        </div>
      </div>

      {/* Distribution Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* By Type */}
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Por Tipo de SMS</h3>
          <div className="space-y-3">
            {stats?.byType.map(({ type, count }) => {
              const { label, icon, color } = formatSmsType(type as SmsType);
              const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;
              return (
                <div key={type}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="flex items-center gap-2">
                      <span>{icon}</span>
                      <span className={color}>{label}</span>
                    </span>
                    <span>{count} ({percentage.toFixed(1)}%)</span>
                  </div>
                  <ProgressBar progress={percentage} />
                </div>
              );
            })}
            {(!stats?.byType || stats.byType.length === 0) && (
              <p className="text-gray-500 text-center py-4">Sin datos disponibles</p>
            )}
          </div>
        </div>

        {/* By Provider */}
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Por Proveedor</h3>
          <div className="space-y-3">
            {stats?.byProvider.map(({ provider, count }) => {
              const { label, icon } = formatProvider(provider);
              const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;
              return (
                <div key={provider}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="flex items-center gap-2">
                      <span>{icon}</span>
                      <span>{label}</span>
                    </span>
                    <span>{count} ({percentage.toFixed(1)}%)</span>
                  </div>
                  <ProgressBar progress={percentage} />
                </div>
              );
            })}
            {(!stats?.byProvider || stats.byProvider.length === 0) && (
              <p className="text-gray-500 text-center py-4">Sin datos disponibles</p>
            )}
          </div>
        </div>
      </div>

      {/* Delivery Rate Visual */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Tasa de Entrega</h3>
          <span className={`text-3xl font-bold ${getDeliveryRateColor(stats?.deliveryRate || 0)}`}>
            {stats?.deliveryRate.toFixed(1) || 0}%
          </span>
        </div>
        <ProgressBar progress={stats?.deliveryRate || 0} className="h-4" />
        <div className="flex justify-between mt-2 text-sm text-gray-400">
          <span>0%</span>
          <span>Objetivo: 95%</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// MESSAGES TAB
// =============================================================================

function MessagesTab() {
  const [query, setQuery] = useState<SmsQueryDto>({
    page: 1,
    limit: 20,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const { data: smsData, isLoading } = useSmsList(query);
  const { formatSmsType, formatSmsStatus, formatPhoneNumber, formatRelativeTime, truncateMessage, getStatusBadgeVariant } = useSmsFormatters();
  const resendSms = useResendSms();
  const cancelSms = useCancelSms();

  if (isLoading) {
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
        <select
          value={query.status || ''}
          onChange={(e) => setQuery({ ...query, status: e.target.value as SmsStatus || undefined, page: 1 })}
          className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm text-white"
        >
          <option value="">Todos los estados</option>
          {Object.values(SmsStatus).map((status) => (
            <option key={status} value={status}>
              {SMS_STATUS_NAMES[status]}
            </option>
          ))}
        </select>

        <select
          value={query.smsType || ''}
          onChange={(e) => setQuery({ ...query, smsType: e.target.value as SmsType || undefined, page: 1 })}
          className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm text-white"
        >
          <option value="">Todos los tipos</option>
          {Object.values(SmsType).map((type) => (
            <option key={type} value={type}>
              {SMS_TYPE_NAMES[type]}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Buscar por número..."
          value={query.toNumber || ''}
          onChange={(e) => setQuery({ ...query, toNumber: e.target.value || undefined, page: 1 })}
          className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm text-white w-48"
        />

        <div className="ml-auto text-sm text-gray-400">
          {smsData?.total || 0} mensajes
        </div>
      </div>

      {/* Table */}
      <div className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-800/50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-gray-400">Destinatario</th>
              <th className="px-4 py-3 text-left font-medium text-gray-400">Tipo</th>
              <th className="px-4 py-3 text-left font-medium text-gray-400">Mensaje</th>
              <th className="px-4 py-3 text-left font-medium text-gray-400">Estado</th>
              <th className="px-4 py-3 text-left font-medium text-gray-400">Fecha</th>
              <th className="px-4 py-3 text-right font-medium text-gray-400">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700/50">
            {smsData?.data.map((sms) => {
              const { label: typeLabel, icon: typeIcon } = formatSmsType(sms.smsType);
              const { label: statusLabel, icon: statusIcon } = formatSmsStatus(sms.status);
              const badgeVariant = getStatusBadgeVariant(sms.status);

              return (
                <tr key={sms.id} className="hover:bg-gray-700/30">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-mono">{formatPhoneNumber(sms.toNumber)}</p>
                      {sms.user && (
                        <p className="text-xs text-gray-500">{sms.user.username}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1">
                      <span>{typeIcon}</span>
                      <span className="text-gray-300">{typeLabel}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 max-w-xs">
                    <p className="truncate text-gray-300" title={sms.message}>
                      {truncateMessage(sms.message, 40)}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={badgeVariant}>
                      {statusIcon} {statusLabel}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-gray-400">
                    {formatRelativeTime(sms.createdAt)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex gap-1 justify-end">
                      {sms.status === SmsStatus.FAILED && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => resendSms.mutate(sms.id)}
                          disabled={resendSms.isPending}
                        >
                          🔄
                        </Button>
                      )}
                      {sms.status === SmsStatus.QUEUED && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => cancelSms.mutate(sms.id)}
                          disabled={cancelSms.isPending}
                        >
                          ❌
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {smsData?.data.length === 0 && (
          <EmptyState
            icon="📭"
            title="Sin mensajes"
            description="No hay SMS que coincidan con los filtros"
          />
        )}
      </div>

      {/* Pagination */}
      {smsData && smsData.totalPages > 1 && (
        <div className="flex justify-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={!smsData.hasPrevPage}
            onClick={() => setQuery({ ...query, page: (query.page || 1) - 1 })}
          >
            ← Anterior
          </Button>
          <span className="px-4 py-2 text-sm text-gray-400">
            Página {query.page} de {smsData.totalPages}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={!smsData.hasNextPage}
            onClick={() => setQuery({ ...query, page: (query.page || 1) + 1 })}
          >
            Siguiente →
          </Button>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// COMPOSE TAB
// =============================================================================

function ComposeTab() {
  const [mode, setMode] = useState<'single' | 'bulk'>('single');
  const [formData, setFormData] = useState<SendSmsDto>({
    toNumber: '',
    message: '',
    smsType: SmsType.NOTIFICATION,
  });
  const [bulkNumbers, setBulkNumbers] = useState('');

  const { calculateMessageLength, isValidE164 } = useSmsFormatters();
  const sendSms = useSendSms();
  const sendBulkSms = useSendBulkSms();

  const messageInfo = calculateMessageLength(formData.message);
  const isValid = mode === 'single' 
    ? formData.toNumber && formData.message && isValidE164(formData.toNumber)
    : bulkNumbers.trim() && formData.message;

  const handleSend = async () => {
    if (mode === 'single') {
      await sendSms.mutateAsync(formData);
      setFormData({ toNumber: '', message: '', smsType: SmsType.NOTIFICATION });
    } else {
      const numbers = bulkNumbers.split('\n').map(n => n.trim()).filter(Boolean);
      const bulkData: BulkSmsDto = {
        numbers,
        message: formData.message,
        smsType: formData.smsType,
      };
      await sendBulkSms.mutateAsync(bulkData);
      setBulkNumbers('');
      setFormData({ ...formData, message: '' });
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Mode Toggle */}
      <div className="flex gap-2 p-1 bg-gray-800 rounded-lg w-fit">
        <button
          onClick={() => setMode('single')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            mode === 'single' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          📱 Individual
        </button>
        <button
          onClick={() => setMode('bulk')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            mode === 'bulk' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          📢 Masivo
        </button>
      </div>

      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 space-y-6">
        {/* Recipient(s) */}
        {mode === 'single' ? (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Número de Teléfono
            </label>
            <input
              type="tel"
              value={formData.toNumber}
              onChange={(e) => setFormData({ ...formData, toNumber: e.target.value })}
              placeholder="+1234567890"
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
            <p className="mt-1 text-xs text-gray-500">
              Formato E.164: +[código país][número]
            </p>
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Números de Teléfono (uno por línea)
            </label>
            <textarea
              value={bulkNumbers}
              onChange={(e) => setBulkNumbers(e.target.value)}
              placeholder={"+1234567890\n+0987654321\n+1122334455"}
              rows={5}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 font-mono text-sm"
            />
            <p className="mt-1 text-xs text-gray-500">
              {bulkNumbers.split('\n').filter(n => n.trim()).length} números ingresados
            </p>
          </div>
        )}

        {/* SMS Type */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Tipo de SMS
          </label>
          <select
            value={formData.smsType}
            onChange={(e) => setFormData({ ...formData, smsType: e.target.value as SmsType })}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
          >
            {Object.values(SmsType).map((type) => (
              <option key={type} value={type}>
                {SMS_TYPE_NAMES[type]}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Mensaje
          </label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Escribe tu mensaje aquí..."
            rows={4}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
          <div className="mt-2 flex justify-between text-xs">
            <span className={messageInfo.isUnicode ? 'text-yellow-400' : 'text-gray-500'}>
              {messageInfo.isUnicode && '⚠️ Caracteres Unicode'}
            </span>
            <span className="text-gray-500">
              {messageInfo.length}/{messageInfo.maxLength} caracteres • {messageInfo.segments} segmento(s)
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button
            onClick={handleSend}
            disabled={!isValid || sendSms.isPending || sendBulkSms.isPending}
            className="flex-1"
          >
            {(sendSms.isPending || sendBulkSms.isPending) ? (
              <>
                <LoadingSpinner size="sm" /> Enviando...
              </>
            ) : (
              `📤 Enviar ${mode === 'bulk' ? 'Masivo' : 'SMS'}`
            )}
          </Button>
        </div>

        {/* Success Message */}
        {(sendSms.isSuccess || sendBulkSms.isSuccess) && (
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400">
            ✅ {mode === 'single' ? 'SMS enviado correctamente' : `SMS masivo enviado: ${sendBulkSms.data?.successful} exitosos`}
          </div>
        )}

        {/* Error Message */}
        {(sendSms.error || sendBulkSms.error) && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
            ❌ Error al enviar: {sendSms.error?.message || sendBulkSms.error?.message}
          </div>
        )}
      </div>
    </div>
  );
}

// =============================================================================
// PROVIDERS TAB
// =============================================================================

function ProvidersTab() {
  const { data: providersData, isLoading } = useSmsProviders();
  const { formatProvider, getProviderHealthColor } = useSmsFormatters();
  const testProvider = useTestProvider();
  const toggleProvider = useToggleProvider();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const providers = providersData || [];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {providers.map((provider) => {
          const { label, icon } = formatProvider(provider.name);
          const healthColor = getProviderHealthColor(provider.healthStatus);

          return (
            <div 
              key={provider.name}
              className={`bg-gray-800/50 rounded-xl p-6 border ${
                provider.isActive ? 'border-green-500/30' : 'border-gray-700'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{icon}</span>
                  <div>
                    <h3 className="font-semibold text-lg">{label}</h3>
                    <p className="text-sm text-gray-400">{provider.displayName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${
                    provider.healthStatus === 'healthy' ? 'bg-green-500' :
                    provider.healthStatus === 'degraded' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} />
                  <span className={healthColor}>
                    {provider.healthStatus === 'healthy' ? 'Saludable' :
                     provider.healthStatus === 'degraded' ? 'Degradado' : 'Caído'}
                  </span>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Costo por SMS</span>
                  <span className="font-mono">${provider.costPerSms.toFixed(4)} {provider.currency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Estado</span>
                  <Badge variant={provider.isActive ? 'success' : 'default'}>
                    {provider.isActive ? 'Activo' : 'Inactivo'}
                  </Badge>
                </div>
                {provider.isDefault && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Rol</span>
                    <Badge variant="info">Por defecto</Badge>
                  </div>
                )}
                <div>
                  <span className="text-gray-400">Funcionalidades</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {provider.features.map((feature) => (
                      <span key={feature} className="px-2 py-0.5 bg-gray-700 rounded text-xs">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-700">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => testProvider.mutate(provider.name)}
                  disabled={testProvider.isPending}
                >
                  🔍 Probar
                </Button>
                <Button
                  variant={provider.isActive ? 'danger' : 'success'}
                  size="sm"
                  onClick={() => toggleProvider.mutate({ name: provider.name, isActive: !provider.isActive })}
                  disabled={toggleProvider.isPending || provider.isDefault}
                >
                  {provider.isActive ? '⏸️ Desactivar' : '▶️ Activar'}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {providers.length === 0 && (
        <EmptyState
          icon="🔌"
          title="Sin proveedores"
          description="No hay proveedores de SMS configurados"
        />
      )}

      {/* Test Result */}
      {testProvider.data && (
        <div className={`p-4 rounded-lg ${
          testProvider.data.success 
            ? 'bg-green-500/10 border border-green-500/20 text-green-400'
            : 'bg-red-500/10 border border-red-500/20 text-red-400'
        }`}>
          {testProvider.data.success ? '✅' : '❌'} Test de {testProvider.data.provider}: 
          {testProvider.data.success 
            ? ` OK (${testProvider.data.latencyMs}ms)`
            : ` Error: ${testProvider.data.error}`
          }
        </div>
      )}
    </div>
  );
}
