'use client';

/**
 * Panel de Administración de EPG (Electronic Program Guide)
 * Guía Electrónica de Programas - Vista avanzada de programación
 */

import { useState, useMemo } from 'react';
import {
  useEPGStats,
  useEPG,
  useNowPlaying,
  useChannelSchedules,
  useScheduleContent,
  useScheduleGaps,
  useScheduleAnalytics,
  useCreateScheduledContent,
  useRescheduleContent,
  useCancelScheduledContent,
  useStartBroadcast,
  useEndBroadcast,
  useBulkScheduleContent,
  useEPGFormatters,
} from '@/hooks/useEPG';
import {
  EPGContentType,
  EPGScheduleStatus,
  EPGSchedulePriority,
  EPGBroadcastStatus,
  EPG_DAY_NAMES,
  EPGDayOfWeek,
} from '@/types/epg.types';
import type {
  IEPGEntry,
  IEPGScheduledContent,
  IEPGContentSchedule,
  EPGQueryDto,
  EPGScheduledContentQueryDto,
  CreateEPGScheduledContentDto,
} from '@/types/epg.types';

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
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'live';
}) {
  const variants = {
    default: 'bg-gray-500/20 text-gray-300',
    success: 'bg-green-500/20 text-green-400',
    warning: 'bg-yellow-500/20 text-yellow-400',
    danger: 'bg-red-500/20 text-red-400',
    info: 'bg-blue-500/20 text-blue-400',
    live: 'bg-red-600 text-white animate-pulse',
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

type Tab = 'overview' | 'epg' | 'broadcast' | 'analytics';

export default function AdminEPGPage() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  // Queries
  const { data: stats, isLoading: loadingStats } = useEPGStats();
  const { data: nowPlaying, isLoading: loadingNowPlaying } = useNowPlaying();

  const tabs = [
    { id: 'overview' as Tab, label: 'Resumen', icon: '📊' },
    { id: 'epg' as Tab, label: 'Guía EPG', icon: '📺' },
    { id: 'broadcast' as Tab, label: 'Transmisión', icon: '📡', badge: stats?.liveNow },
    { id: 'analytics' as Tab, label: 'Analíticas', icon: '📈' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="border-b border-gray-800 bg-gray-900/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">EPG - Guía Electrónica de Programas</h1>
              <p className="text-gray-400 text-sm mt-1">
                Gestiona la guía de programación y transmisiones
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm"
              />
              <Button onClick={() => window.location.reload()}>
                🔄 Actualizar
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
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full animate-pulse">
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
          <OverviewTab stats={stats} loading={loadingStats} nowPlaying={nowPlaying || []} />
        )}
        {activeTab === 'epg' && (
          <EPGTab selectedDate={selectedDate} />
        )}
        {activeTab === 'broadcast' && (
          <BroadcastTab nowPlaying={nowPlaying || []} loading={loadingNowPlaying} />
        )}
        {activeTab === 'analytics' && (
          <AnalyticsTab />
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
  loading,
  nowPlaying 
}: { 
  stats?: {
    totalSchedules: number;
    activeSchedules: number;
    totalScheduledContent: number;
    liveNow: number;
    upcomingToday: number;
    upcomingWeek: number;
    byStatus: Record<string, number>;
    byContentType: Record<string, number>;
    fillRate: number;
    gapsCount: number;
  }; 
  loading: boolean;
  nowPlaying: Array<{ channelId: string; channelName: string; current?: IEPGEntry }>;
}) {
  const { formatContentType, formatScheduleStatus, getFillRateColor } = useEPGFormatters();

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
          title="En Vivo Ahora"
          value={stats?.liveNow || 0}
          icon="🔴"
          color="red"
        />
        <StatsCard
          title="Hoy Programados"
          value={stats?.upcomingToday || 0}
          icon="📅"
          color="blue"
        />
        <StatsCard
          title="Esta Semana"
          value={stats?.upcomingWeek || 0}
          icon="📆"
          color="cyan"
        />
        <StatsCard
          title="Calendarios Activos"
          value={stats?.activeSchedules || 0}
          icon="📋"
          color="green"
        />
      </div>

      {/* Fill Rate */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Tasa de Llenado de Programación</h3>
          <span className={`text-2xl font-bold ${getFillRateColor(stats?.fillRate || 0)}`}>
            {stats?.fillRate?.toFixed(1) || 0}%
          </span>
        </div>
        <ProgressBar progress={stats?.fillRate || 0} />
        <div className="flex justify-between mt-2 text-sm text-gray-400">
          <span>Total contenido programado: {stats?.totalScheduledContent || 0}</span>
          <span>Huecos detectados: {stats?.gapsCount || 0}</span>
        </div>
      </div>

      {/* Now Playing */}
      {nowPlaying.length > 0 && nowPlaying.some(np => np.current) && (
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            En Vivo Ahora
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {nowPlaying.filter(np => np.current).map((np) => (
              <div key={np.channelId} className="bg-gray-700/50 rounded-lg p-4">
                <p className="text-sm text-gray-400 mb-1">{np.channelName}</p>
                <p className="font-medium">{np.current?.title}</p>
                {np.current && (
                  <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                    <span>{np.current.category}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Distribution Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* By Content Type */}
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Por Tipo de Contenido</h3>
          <div className="space-y-3">
            {Object.entries(stats?.byContentType || {}).slice(0, 6).map(([type, count]) => {
              const { label, icon, color } = formatContentType(type as EPGContentType);
              return (
                <div key={type} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span>{icon}</span>
                    <span className={color}>{label}</span>
                  </div>
                  <span className="font-bold">{count}</span>
                </div>
              );
            })}
            {Object.keys(stats?.byContentType || {}).length === 0 && (
              <p className="text-gray-500 text-center py-4">Sin datos disponibles</p>
            )}
          </div>
        </div>

        {/* By Status */}
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Por Estado</h3>
          <div className="space-y-3">
            {Object.entries(stats?.byStatus || {}).map(([status, count]) => {
              const { label, icon, color } = formatScheduleStatus(status as EPGScheduleStatus);
              return (
                <div key={status} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span>{icon}</span>
                    <span className={color}>{label}</span>
                  </div>
                  <span className="font-bold">{count}</span>
                </div>
              );
            })}
            {Object.keys(stats?.byStatus || {}).length === 0 && (
              <p className="text-gray-500 text-center py-4">Sin datos disponibles</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// EPG TAB
// =============================================================================

function EPGTab({ selectedDate }: { selectedDate: string }) {
  const [query, setQuery] = useState<EPGQueryDto>({
    date: selectedDate,
    page: 1,
    limit: 50,
  });

  const { data: epgData, isLoading } = useEPG(query);
  const { formatContentType, formatTime, calculateProgress, isLiveNow } = useEPGFormatters();

  const groupedByChannel = useMemo(() => {
    if (!epgData?.data) return {};
    return epgData.data.reduce((acc, entry) => {
      if (!acc[entry.channelId]) {
        acc[entry.channelId] = {
          channelName: entry.channelName,
          channelLogo: entry.channelLogo,
          entries: [],
        };
      }
      acc[entry.channelId].entries.push(entry);
      return acc;
    }, {} as Record<string, { channelName: string; channelLogo?: string | null; entries: IEPGEntry[] }>);
  }, [epgData?.data]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!epgData?.data?.length) {
    return (
      <EmptyState
        icon="📺"
        title="Sin programación"
        description="No hay contenido programado para esta fecha"
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <select
          value={query.contentTypes?.[0] || ''}
          onChange={(e) => setQuery({ 
            ...query, 
            contentTypes: e.target.value ? [e.target.value as EPGContentType] : undefined,
            page: 1 
          })}
          className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm text-white"
        >
          <option value="">Todos los tipos</option>
          {Object.values(EPGContentType).map((type) => {
            const { label, icon } = formatContentType(type);
            return (
              <option key={type} value={type}>
                {icon} {label}
              </option>
            );
          })}
        </select>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={query.isLive || false}
            onChange={(e) => setQuery({ ...query, isLive: e.target.checked || undefined, page: 1 })}
            className="w-4 h-4 rounded border-gray-600 bg-gray-700"
          />
          Solo en vivo
        </label>

        <div className="ml-auto text-sm text-gray-400">
          {epgData.pagination.total} programas
        </div>
      </div>

      {/* EPG Grid */}
      <div className="space-y-6">
        {Object.entries(groupedByChannel).map(([channelId, channel]) => (
          <div key={channelId} className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
            {/* Channel Header */}
            <div className="p-4 border-b border-gray-700 bg-gray-800/50 flex items-center gap-3">
              {channel.channelLogo && (
                <img src={channel.channelLogo} alt="" className="w-10 h-10 rounded-lg object-cover" />
              )}
              <h3 className="font-semibold">{channel.channelName}</h3>
              <span className="text-sm text-gray-400 ml-auto">{channel.entries.length} programas</span>
            </div>

            {/* Programs */}
            <div className="divide-y divide-gray-700/50">
              {channel.entries.map((entry) => {
                const isLive = isLiveNow(entry.startTime, entry.endTime);
                const progress = calculateProgress(entry.startTime, entry.endTime);

                return (
                  <div key={entry.id} className={`p-4 ${isLive ? 'bg-red-500/10' : ''}`}>
                    <div className="flex items-start gap-4">
                      {/* Time */}
                      <div className="text-center w-16 flex-shrink-0">
                        <p className="font-mono text-lg">{formatTime(entry.startTime)}</p>
                        <p className="text-xs text-gray-500">{formatTime(entry.endTime)}</p>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {isLive && <Badge variant="live">EN VIVO</Badge>}
                          <h4 className="font-medium truncate">{entry.title}</h4>
                        </div>
                        {entry.subtitle && (
                          <p className="text-sm text-gray-400">{entry.subtitle}</p>
                        )}
                        {entry.description && (
                          <p className="text-sm text-gray-500 line-clamp-2 mt-1">
                            {entry.description}
                          </p>
                        )}
                        <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-400">
                          {entry.category && <span className="px-2 py-0.5 bg-gray-700 rounded">{entry.category}</span>}
                          {entry.genres.slice(0, 3).map((genre) => (
                            <span key={genre} className="px-2 py-0.5 bg-gray-700 rounded">{genre}</span>
                          ))}
                          {entry.ageRestriction && (
                            <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 rounded">
                              +{entry.ageRestriction}
                            </span>
                          )}
                        </div>
                        {isLive && <ProgressBar progress={progress} className="mt-2" />}
                      </div>

                      {/* Duration */}
                      <div className="text-right text-sm text-gray-400">
                        {Math.round(entry.duration / 60)}min
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {epgData.pagination.totalPages > 1 && (
        <div className="flex justify-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={!epgData.pagination.hasPreviousPage}
            onClick={() => setQuery({ ...query, page: (query.page || 1) - 1 })}
          >
            ← Anterior
          </Button>
          <span className="px-4 py-2 text-sm text-gray-400">
            Página {query.page} de {epgData.pagination.totalPages}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={!epgData.pagination.hasNextPage}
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
// BROADCAST TAB
// =============================================================================

function BroadcastTab({ 
  nowPlaying, 
  loading 
}: { 
  nowPlaying: Array<{ channelId: string; channelName: string; current?: IEPGEntry; next?: IEPGEntry }>;
  loading: boolean;
}) {
  const { formatTime, formatDuration, calculateProgress } = useEPGFormatters();
  const startBroadcast = useStartBroadcast();
  const endBroadcast = useEndBroadcast();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const liveChannels = nowPlaying.filter(np => np.current);

  return (
    <div className="space-y-8">
      {/* Live Now */}
      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          Transmitiendo Ahora ({liveChannels.length})
        </h2>

        {liveChannels.length === 0 ? (
          <EmptyState
            icon="📺"
            title="Sin transmisiones activas"
            description="No hay canales transmitiendo en este momento"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {liveChannels.map((channel) => (
              <div 
                key={channel.channelId} 
                className="bg-gray-800/50 rounded-xl border border-red-500/30 overflow-hidden"
              >
                {/* Header */}
                <div className="p-4 border-b border-gray-700 bg-red-500/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                    <h3 className="font-semibold">{channel.channelName}</h3>
                  </div>
                  <Badge variant="live">EN VIVO</Badge>
                </div>

                {/* Content */}
                <div className="p-4">
                  {channel.current && (
                    <>
                      <h4 className="font-medium text-lg mb-2">{channel.current.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                        <span>{formatTime(channel.current.startTime)} - {formatTime(channel.current.endTime)}</span>
                        <span>{formatDuration(channel.current.duration)}</span>
                      </div>
                      <ProgressBar 
                        progress={calculateProgress(channel.current.startTime, channel.current.endTime)} 
                        className="mb-3"
                      />
                    </>
                  )}

                  {/* Next Up */}
                  {channel.next && (
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <p className="text-xs text-gray-500 mb-1">SIGUIENTE</p>
                      <p className="text-sm font-medium">{channel.next.title}</p>
                      <p className="text-xs text-gray-400">
                        {formatTime(channel.next.startTime)}
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="p-4 border-t border-gray-700 flex gap-2">
                  <Button variant="secondary" size="sm" className="flex-1">
                    ⏸️ Pausar
                  </Button>
                  <Button 
                    variant="danger" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => channel.current && endBroadcast.mutate({ 
                      scheduledContentId: channel.current.programId 
                    })}
                    disabled={endBroadcast.isPending}
                  >
                    ⏹️ Terminar
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upcoming */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Próximas Transmisiones</h2>
        <div className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-800/50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-400">Canal</th>
                <th className="px-4 py-3 text-left font-medium text-gray-400">Programa</th>
                <th className="px-4 py-3 text-left font-medium text-gray-400">Inicio</th>
                <th className="px-4 py-3 text-left font-medium text-gray-400">Duración</th>
                <th className="px-4 py-3 text-right font-medium text-gray-400">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {nowPlaying.filter(np => np.next).map((channel) => (
                <tr key={channel.channelId} className="hover:bg-gray-700/30">
                  <td className="px-4 py-3 font-medium">{channel.channelName}</td>
                  <td className="px-4 py-3">{channel.next?.title}</td>
                  <td className="px-4 py-3 text-gray-400">
                    {channel.next && formatTime(channel.next.startTime)}
                  </td>
                  <td className="px-4 py-3 text-gray-400">
                    {channel.next && formatDuration(channel.next.duration)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button 
                      variant="success" 
                      size="sm"
                      onClick={() => channel.next && startBroadcast.mutate(channel.next.programId)}
                      disabled={startBroadcast.isPending}
                    >
                      ▶️ Iniciar
                    </Button>
                  </td>
                </tr>
              ))}
              {nowPlaying.filter(np => np.next).length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                    No hay transmisiones programadas próximamente
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Broadcast Controls */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold mb-4">Centro de Control de Transmisión</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="p-4 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors text-center">
            <span className="text-2xl mb-2 block">▶️</span>
            <span className="text-sm">Iniciar Manual</span>
          </button>
          <button className="p-4 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors text-center">
            <span className="text-2xl mb-2 block">⏸️</span>
            <span className="text-sm">Pausar Todo</span>
          </button>
          <button className="p-4 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors text-center">
            <span className="text-2xl mb-2 block">⏭️</span>
            <span className="text-sm">Saltar Actual</span>
          </button>
          <button className="p-4 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors text-center">
            <span className="text-2xl mb-2 block">🔄</span>
            <span className="text-sm">Sincronizar</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// ANALYTICS TAB
// =============================================================================

function AnalyticsTab() {
  const { getFillRateColor, formatContentType, formatDurationMinutes } = useEPGFormatters();

  return (
    <div className="space-y-8">
      {/* Period Selector */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Analíticas de Programación</h2>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">Hoy</Button>
          <Button variant="secondary" size="sm">Esta Semana</Button>
          <Button variant="primary" size="sm">Este Mes</Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
          <p className="text-sm text-gray-400">Slots Totales</p>
          <p className="text-2xl font-bold text-white">744</p>
          <p className="text-xs text-green-400">+12% vs mes anterior</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
          <p className="text-sm text-gray-400">Slots Llenos</p>
          <p className="text-2xl font-bold text-green-400">720</p>
          <p className="text-xs text-gray-400">96.8% tasa de llenado</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
          <p className="text-sm text-gray-400">Huecos</p>
          <p className="text-2xl font-bold text-yellow-400">24</p>
          <p className="text-xs text-gray-400">48 min promedio</p>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
          <p className="text-sm text-gray-400">Duración Promedio</p>
          <p className="text-2xl font-bold text-blue-400">60min</p>
          <p className="text-xs text-gray-400">Por programa</p>
        </div>
      </div>

      {/* Content Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Distribución por Tipo de Contenido</h3>
          <div className="space-y-4">
            {[
              { type: EPGContentType.MOVIE, count: 150, percentage: 20.8 },
              { type: EPGContentType.SERIES_EPISODE, count: 200, percentage: 27.8 },
              { type: EPGContentType.NEWS, count: 120, percentage: 16.7 },
              { type: EPGContentType.SPORTS, count: 80, percentage: 11.1 },
              { type: EPGContentType.DOCUMENTARY, count: 50, percentage: 6.9 },
              { type: EPGContentType.KIDS, count: 90, percentage: 12.5 },
            ].map(({ type, count, percentage }) => {
              const { label, icon, color } = formatContentType(type);
              return (
                <div key={type}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="flex items-center gap-2">
                      <span>{icon}</span>
                      <span className={color}>{label}</span>
                    </span>
                    <span>{count} ({percentage}%)</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Horarios Pico de Audiencia</h3>
          <div className="space-y-3">
            {[
              { day: 'Viernes', hour: 20, viewers: 50000 },
              { day: 'Sábado', hour: 21, viewers: 48000 },
              { day: 'Domingo', hour: 20, viewers: 45000 },
              { day: 'Jueves', hour: 21, viewers: 42000 },
              { day: 'Miércoles', hour: 20, viewers: 40000 },
            ].map(({ day, hour, viewers }, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                <div>
                  <span className="font-medium">{day}</span>
                  <span className="text-gray-400 ml-2">{hour}:00h</span>
                </div>
                <span className="text-green-400">{viewers.toLocaleString()} espectadores</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Schedule Quality */}
      <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-lg font-semibold mb-4">Calidad de Programación por Franja Horaria</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left">
                <th className="pb-3 font-medium text-gray-400">Franja</th>
                <th className="pb-3 font-medium text-gray-400">Horario</th>
                <th className="pb-3 font-medium text-gray-400">Audiencia</th>
                <th className="pb-3 font-medium text-gray-400">Fill Rate</th>
                <th className="pb-3 font-medium text-gray-400">Calidad</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {[
                { name: 'Mañana', hours: '06:00-12:00', audience: 'General', fillRate: 95, quality: 'Buena' },
                { name: 'Tarde', hours: '12:00-18:00', audience: 'Family', fillRate: 92, quality: 'Buena' },
                { name: 'Prime Time', hours: '18:00-23:00', audience: 'Adults', fillRate: 100, quality: 'Excelente' },
                { name: 'Late Night', hours: '23:00-02:00', audience: 'Adults', fillRate: 88, quality: 'Regular' },
                { name: 'Madrugada', hours: '02:00-06:00', audience: 'Insomniacs', fillRate: 75, quality: 'Mejorable' },
              ].map((slot) => (
                <tr key={slot.name} className="hover:bg-gray-700/30">
                  <td className="py-3 font-medium">{slot.name}</td>
                  <td className="py-3 text-gray-400">{slot.hours}</td>
                  <td className="py-3 text-gray-400">{slot.audience}</td>
                  <td className="py-3">
                    <span className={getFillRateColor(slot.fillRate)}>{slot.fillRate}%</span>
                  </td>
                  <td className="py-3">
                    <Badge variant={
                      slot.quality === 'Excelente' ? 'success' :
                      slot.quality === 'Buena' ? 'info' :
                      slot.quality === 'Regular' ? 'warning' : 'danger'
                    }>
                      {slot.quality}
                    </Badge>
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
