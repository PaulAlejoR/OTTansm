'use client';

/**
 * Ads Admin Page - Panel de administración de publicidad
 * Anuncios, campañas, analytics y revenue
 */

import React, { useState, useMemo } from 'react';
import {
  useAds,
  useCampaigns,
  useAdsOverview,
  useRealTimeMetrics,
  useAdRevenue,
  useDeleteAd,
  useUpdateAdStatus,
  useDeleteCampaign,
  usePauseCampaign,
  useResumeCampaign,
} from '@/hooks/useAds';
import {
  formatCurrency,
  formatNumber,
  formatCTR,
  formatRelativeTime,
  formatDateRange,
  getAdTypeIcon,
  getAdTypeName,
  getAdStatusName,
  getAdStatusColor,
  getAdStatusIcon,
  getCampaignStatusName,
  getCampaignStatusColor,
  getBudgetUsagePercentage,
  getAdPerformance,
  getPerformanceColor,
  getPerformanceName,
  formatTargetingRules,
} from '@/services/ads';
import {
  AdType,
  AdStatus,
  CampaignStatus,
  type IAd,
  type ICampaign,
} from '@/types/ads.types';

// =============================================================================
// TYPES
// =============================================================================

type TabType = 'overview' | 'ads' | 'campaigns' | 'analytics' | 'revenue';

interface TabItem {
  id: TabType;
  label: string;
  icon: string;
}

// =============================================================================
// CONSTANTS
// =============================================================================

const TABS: TabItem[] = [
  { id: 'overview', label: 'Resumen', icon: '📊' },
  { id: 'ads', label: 'Anuncios', icon: '📢' },
  { id: 'campaigns', label: 'Campañas', icon: '🎯' },
  { id: 'analytics', label: 'Analytics', icon: '📈' },
  { id: 'revenue', label: 'Ingresos', icon: '💰' },
];

// =============================================================================
// COMPONENTS
// =============================================================================

/**
 * Card de estadísticas
 */
function StatCard({
  title,
  value,
  icon,
  subtitle,
  trend,
  color = 'indigo',
}: {
  title: string;
  value: number | string;
  icon: string;
  subtitle?: string;
  trend?: { value: number; isPositive: boolean };
  color?: 'indigo' | 'green' | 'blue' | 'yellow' | 'red';
}) {
  const colorClasses = {
    indigo: 'from-indigo-500 to-purple-500',
    green: 'from-green-500 to-emerald-500',
    blue: 'from-blue-500 to-cyan-500',
    yellow: 'from-yellow-500 to-orange-500',
    red: 'from-red-500 to-pink-500',
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center text-2xl`}>
          {icon}
        </div>
        {trend && (
          <span className={`text-sm font-medium ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
          </span>
        )}
      </div>
      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
        {typeof value === 'number' ? formatNumber(value) : value}
      </p>
      <p className="text-gray-500 dark:text-gray-400 text-sm">{title}</p>
      {subtitle && (
        <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">{subtitle}</p>
      )}
    </div>
  );
}

/**
 * Componente de tabs
 */
function TabNavigation({
  activeTab,
  onTabChange,
  tabs,
}: {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  tabs: TabItem[];
}) {
  return (
    <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl overflow-x-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
            activeTab === tab.id
              ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
              : 'text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-700/50'
          }`}
        >
          <span>{tab.icon}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}

/**
 * Sección de resumen
 */
function OverviewSection() {
  const { data: overviewData, isLoading: loadingOverview } = useAdsOverview();
  const { data: realtimeData, isLoading: loadingRealtime } = useRealTimeMetrics();

  const overview = overviewData?.data;
  const realtime = realtimeData?.data;

  if (loadingOverview || loadingRealtime) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Estadísticas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Impresiones Totales"
          value={overview?.totalImpressions || 0}
          icon="👁️"
          color="indigo"
        />
        <StatCard
          title="Clicks Totales"
          value={overview?.totalClicks || 0}
          icon="👆"
          color="blue"
        />
        <StatCard
          title="Conversiones"
          value={overview?.totalConversions || 0}
          icon="✅"
          color="green"
        />
        <StatCard
          title="Ingresos Totales"
          value={formatCurrency(overview?.totalRevenue || 0)}
          icon="💰"
          color="yellow"
        />
      </div>

      {/* Métricas secundarias */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="CTR Promedio"
          value={`${(overview?.avgCtr || 0).toFixed(2)}%`}
          icon="📊"
        />
        <StatCard
          title="CVR Promedio"
          value={`${(overview?.avgCvr || 0).toFixed(2)}%`}
          icon="📈"
        />
        <StatCard
          title="Anuncios Activos"
          value={overview?.activeAds || 0}
          icon="📢"
        />
        <StatCard
          title="Campañas Activas"
          value={overview?.activeCampaigns || 0}
          icon="🎯"
        />
      </div>

      {/* Métricas en tiempo real */}
      {realtime && (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Tiempo Real
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-3xl font-bold">{formatNumber(realtime.currentImpressions)}</p>
              <p className="text-indigo-200 text-sm">Impresiones/hora</p>
            </div>
            <div>
              <p className="text-3xl font-bold">{formatNumber(realtime.currentClicks)}</p>
              <p className="text-indigo-200 text-sm">Clicks/hora</p>
            </div>
            <div>
              <p className="text-3xl font-bold">{formatCurrency(realtime.currentSpend)}</p>
              <p className="text-indigo-200 text-sm">Gasto/hora</p>
            </div>
            <div>
              <p className="text-3xl font-bold">{formatNumber(realtime.activeUsers)}</p>
              <p className="text-indigo-200 text-sm">Usuarios activos</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Lista de anuncios
 */
function AdsList() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<AdStatus | ''>('');
  const [typeFilter, setTypeFilter] = useState<AdType | ''>('');
  const limit = 10;

  const { data: adsData, isLoading } = useAds({
    page,
    limit,
    status: statusFilter || undefined,
    adType: typeFilter || undefined,
  });
  const deleteAdMutation = useDeleteAd();
  const updateStatusMutation = useUpdateAdStatus();

  // Extraer datos de la respuesta API
  const adsResponse = adsData?.data;
  const ads = adsResponse?.data || [];
  const total = adsResponse?.total || 0;
  const totalPages = Math.ceil(total / limit);

  const handleDelete = async (adId: string) => {
    if (confirm('¿Estás seguro de eliminar este anuncio?')) {
      await deleteAdMutation.mutateAsync(adId);
    }
  };

  const handleToggleStatus = async (ad: IAd) => {
    const newStatus = ad.status === AdStatus.ACTIVE ? AdStatus.PAUSED : AdStatus.ACTIVE;
    await updateStatusMutation.mutateAsync({
      adId: ad.id,
      data: { status: newStatus },
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <div className="flex flex-wrap gap-4">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as AdStatus | '')}
          className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
        >
          <option value="">Todos los estados</option>
          {Object.values(AdStatus).map((status) => (
            <option key={status} value={status}>
              {getAdStatusName(status)}
            </option>
          ))}
        </select>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as AdType | '')}
          className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
        >
          <option value="">Todos los tipos</option>
          {Object.values(AdType).map((type) => (
            <option key={type} value={type}>
              {getAdTypeName(type)}
            </option>
          ))}
        </select>
      </div>

      {/* Lista */}
      {ads.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <span className="text-4xl mb-4 block">📢</span>
          <p>No hay anuncios</p>
        </div>
      ) : (
        <div className="space-y-4">
          {ads.map((ad: IAd) => {
            const performance = getAdPerformance(ad);
            return (
              <div
                key={ad.id}
                className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    {ad.imageUrl ? (
                      <img
                        src={ad.imageUrl}
                        alt={ad.title}
                        className="w-24 h-16 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-24 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-2xl text-white">
                        {getAdTypeIcon(ad.adType)}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                          {ad.title}
                        </h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAdStatusColor(ad.status)}`}>
                          {getAdStatusIcon(ad.status)} {getAdStatusName(ad.status)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                        {getAdTypeIcon(ad.adType)} {getAdTypeName(ad.adType)}
                        {ad.durationSeconds && ` · ${ad.durationSeconds}s`}
                      </p>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <span className="text-gray-600 dark:text-gray-400">
                          👁️ {formatNumber(ad.impressions)}
                        </span>
                        <span className="text-gray-600 dark:text-gray-400">
                          👆 {formatNumber(ad.clicks)}
                        </span>
                        <span className="text-gray-600 dark:text-gray-400">
                          📊 {formatCTR(ad.clicks, ad.impressions)}
                        </span>
                        <span className="text-gray-600 dark:text-gray-400">
                          💰 {formatCurrency(ad.spend)}
                        </span>
                        <span className={getPerformanceColor(performance)}>
                          {getPerformanceName(performance)}
                        </span>
                      </div>
                      {ad.targetingRules && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {formatTargetingRules(ad.targetingRules).map((rule, i) => (
                            <span
                              key={i}
                              className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs"
                            >
                              {rule}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleStatus(ad)}
                      disabled={updateStatusMutation.isPending}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                        ad.status === AdStatus.ACTIVE
                          ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      {ad.status === AdStatus.ACTIVE ? '⏸️ Pausar' : '▶️ Activar'}
                    </button>
                    <button
                      onClick={() => handleDelete(ad.id)}
                      disabled={deleteAdMutation.isPending}
                      className="px-3 py-1 rounded-lg text-sm font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 disabled:opacity-50"
          >
            Anterior
          </button>
          <span className="text-gray-600 dark:text-gray-400">
            Página {page} de {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Lista de campañas
 */
function CampaignsList() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | ''>('');
  const limit = 10;

  const { data: campaignsData, isLoading } = useCampaigns({
    page,
    limit,
    status: statusFilter || undefined,
  });
  const deleteMutation = useDeleteCampaign();
  const pauseMutation = usePauseCampaign();
  const resumeMutation = useResumeCampaign();

  // Extraer datos de la respuesta API
  const campaignsResponse = campaignsData?.data;
  const campaigns = campaignsResponse?.data || [];
  const total = campaignsResponse?.total || 0;
  const totalPages = Math.ceil(total / limit);

  const handleDelete = async (campaignId: string) => {
    if (confirm('¿Estás seguro de eliminar esta campaña?')) {
      await deleteMutation.mutateAsync(campaignId);
    }
  };

  const handleTogglePause = async (campaign: ICampaign) => {
    if (campaign.status === CampaignStatus.ACTIVE) {
      await pauseMutation.mutateAsync(campaign.id);
    } else {
      await resumeMutation.mutateAsync(campaign.id);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <div className="flex flex-wrap gap-4">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as CampaignStatus | '')}
          className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
        >
          <option value="">Todos los estados</option>
          {Object.values(CampaignStatus).map((status) => (
            <option key={status} value={status}>
              {getCampaignStatusName(status)}
            </option>
          ))}
        </select>
      </div>

      {/* Lista */}
      {campaigns.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <span className="text-4xl mb-4 block">🎯</span>
          <p>No hay campañas</p>
        </div>
      ) : (
        <div className="space-y-4">
          {campaigns.map((campaign: ICampaign) => {
            const budgetPercentage = campaign.budget > 0 
              ? (campaign.spent / campaign.budget) * 100 
              : 0;
            
            return (
              <div
                key={campaign.id}
                className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {campaign.name}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCampaignStatusColor(campaign.status)}`}>
                        {getCampaignStatusName(campaign.status)}
                      </span>
                    </div>
                    {campaign.description && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                        {campaign.description}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-4 text-sm mb-4">
                      <span className="text-gray-600 dark:text-gray-400">
                        📅 {formatDateRange(campaign.startsAt, campaign.endsAt)}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">
                        📢 {campaign.adIds.length} anuncios
                      </span>
                    </div>
                    
                    {/* Barra de presupuesto */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Presupuesto</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {formatCurrency(campaign.spent)} / {formatCurrency(campaign.budget)}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            budgetPercentage >= 90
                              ? 'bg-red-500'
                              : budgetPercentage >= 70
                              ? 'bg-yellow-500'
                              : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min(100, budgetPercentage)}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-400">
                        {budgetPercentage.toFixed(1)}% utilizado
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleTogglePause(campaign)}
                      disabled={pauseMutation.isPending || resumeMutation.isPending}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                        campaign.status === CampaignStatus.ACTIVE
                          ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      {campaign.status === CampaignStatus.ACTIVE ? '⏸️ Pausar' : '▶️ Reanudar'}
                    </button>
                    <button
                      onClick={() => handleDelete(campaign.id)}
                      disabled={deleteMutation.isPending}
                      className="px-3 py-1 rounded-lg text-sm font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 disabled:opacity-50"
          >
            Anterior
          </button>
          <span className="text-gray-600 dark:text-gray-400">
            Página {page} de {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Sección de analytics
 */
function AnalyticsSection() {
  const { data: overviewData, isLoading } = useAdsOverview();
  const { data: realtimeData } = useRealTimeMetrics();

  const overview = overviewData?.data;
  const realtime = realtimeData?.data;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* KPIs principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">CTR Promedio</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {(overview?.avgCtr || 0).toFixed(2)}%
          </p>
          <p className="text-xs text-gray-400 mt-2">Click-Through Rate</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">CVR Promedio</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {(overview?.avgCvr || 0).toFixed(2)}%
          </p>
          <p className="text-xs text-gray-400 mt-2">Conversion Rate</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Gasto Total</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(overview?.totalSpend || 0)}
          </p>
          <p className="text-xs text-gray-400 mt-2">Inversión publicitaria</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">ROAS</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {overview?.totalSpend && overview.totalSpend > 0
              ? ((overview.totalRevenue / overview.totalSpend) * 100).toFixed(0)
              : 0}%
          </p>
          <p className="text-xs text-gray-400 mt-2">Return on Ad Spend</p>
        </div>
      </div>

      {/* Top anuncios en tiempo real */}
      {realtime?.topAds && realtime.topAds.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            🔥 Top Anuncios en Tiempo Real
          </h3>
          <div className="space-y-4">
            {realtime.topAds.slice(0, 5).map((adStats, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 flex items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-bold">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {formatNumber(adStats.impressions)} impresiones
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      CTR: {adStats.ctr.toFixed(2)}%
                    </p>
                  </div>
                </div>
                <span className="text-green-600 dark:text-green-400 font-medium">
                  {formatCurrency(adStats.spend)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Sección de ingresos
 */
function RevenueSection() {
  const { data: revenueData, isLoading } = useAdRevenue();
  const { data: overviewData } = useAdsOverview();

  const revenue = revenueData?.data;
  const overview = overviewData?.data;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Resumen de ingresos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Ingresos Totales"
          value={formatCurrency(revenue?.totalRevenue || overview?.totalRevenue || 0)}
          icon="💰"
          color="green"
        />
        <StatCard
          title="Plataforma"
          value={formatCurrency(revenue?.platformShare || 0)}
          icon="🏢"
          color="blue"
        />
        <StatCard
          title="Creadores"
          value={formatCurrency(revenue?.creatorShare || 0)}
          icon="👤"
          color="yellow"
        />
      </div>

      {/* Desglose por período */}
      {revenue?.breakdown && revenue.breakdown.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            📊 Desglose de Ingresos
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                  <th className="pb-3 font-medium">Fecha</th>
                  <th className="pb-3 font-medium text-right">Impresiones</th>
                  <th className="pb-3 font-medium text-right">Clicks</th>
                  <th className="pb-3 font-medium text-right">Ingresos</th>
                </tr>
              </thead>
              <tbody>
                {revenue.breakdown.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-100 dark:border-gray-700/50"
                  >
                    <td className="py-3 text-gray-900 dark:text-white">
                      {new Date(item.date).toLocaleDateString('es-ES', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                    <td className="py-3 text-right text-gray-600 dark:text-gray-400">
                      {formatNumber(item.impressions)}
                    </td>
                    <td className="py-3 text-right text-gray-600 dark:text-gray-400">
                      {formatNumber(item.clicks)}
                    </td>
                    <td className="py-3 text-right font-medium text-green-600 dark:text-green-400">
                      {formatCurrency(item.revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Métricas de monetización */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">eCPM</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {overview?.totalImpressions && overview.totalImpressions > 0
              ? formatCurrency((overview.totalRevenue / overview.totalImpressions) * 1000)
              : '$0.00'}
          </p>
          <p className="text-xs text-gray-400 mt-1">Efectivo por 1000 impresiones</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">CPM Promedio</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {overview?.totalImpressions && overview.totalImpressions > 0
              ? formatCurrency((overview.totalSpend / overview.totalImpressions) * 1000)
              : '$0.00'}
          </p>
          <p className="text-xs text-gray-400 mt-1">Costo por 1000 impresiones</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">CPC Promedio</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {overview?.totalClicks && overview.totalClicks > 0
              ? formatCurrency(overview.totalSpend / overview.totalClicks)
              : '$0.00'}
          </p>
          <p className="text-xs text-gray-400 mt-1">Costo por click</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Fill Rate</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            85%
          </p>
          <p className="text-xs text-gray-400 mt-1">Tasa de llenado</p>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// MAIN COMPONENT
// =============================================================================

export default function AdsAdminPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewSection />;
      case 'ads':
        return <AdsList />;
      case 'campaigns':
        return <CampaignsList />;
      case 'analytics':
        return <AnalyticsSection />;
      case 'revenue':
        return <RevenueSection />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            📢 Publicidad
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gestiona anuncios, campañas, analytics y monetización
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <TabNavigation
            activeTab={activeTab}
            onTabChange={setActiveTab}
            tabs={TABS}
          />
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}
