'use client';

/**
 * Recommendation Admin Page
 * Panel de administración del sistema de recomendaciones
 */

import React, { useState } from 'react';
import {
  useRecommendationAnalytics,
  useTrending,
  useUserRecommendations,
  useGenerateForUser,
  useDeleteUserRecommendations,
  useCleanupExpired,
  useABTests,
} from '@/hooks/useRecommendation';
import {
  getAlgorithmName,
  getAlgorithmIcon,
  getAlgorithmColor,
  getAlgorithmDescription,
  getContextName,
  getContextIcon,
  getContextColor,
  getTimeframeName,
  getTimeframeIcon,
  formatScoreAsPercentage,
  getScoreColor,
  getScoreIcon,
  calculateCTR,
  calculateViewRate,
  getRecommendationHealth,
  getBestAlgorithm,
  getBestContext,
  formatDuration,
  formatViews,
  formatRelativeTime,
  getRankChangeIcon,
  getRankChangeColor,
  getABTestStatusName,
  getABTestStatusIcon,
  getABTestStatusColor,
  ALGORITHM_OPTIONS,
  CONTEXT_OPTIONS,
  TIMEFRAME_OPTIONS,
} from '@/services/recommendation';
import type { TrendingItem, ABTest } from '@/types/recommendation.types';
import type { IRecommendationEntity, IRecommendationAnalytics } from '@/services/recommendation';

// ============================================================================
// TIPOS LOCALES
// ============================================================================

type TabType = 'overview' | 'trending' | 'users' | 'analytics' | 'ab-tests';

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
    cyan: 'bg-cyan-50 border-cyan-200 text-cyan-700',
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
            {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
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
  tabs: Array<{ id: TabType; label: string; icon: string }>;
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
        </button>
      ))}
    </div>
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

function ScoreBadge({ score }: { score: number }) {
  const color = getScoreColor(score);
  const colorClasses: Record<string, string> = {
    green: 'bg-green-100 text-green-800',
    blue: 'bg-blue-100 text-blue-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    red: 'bg-red-100 text-red-800',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
        colorClasses[color] || colorClasses.blue
      }`}
    >
      <span>{getScoreIcon(score)}</span>
      <span>{formatScoreAsPercentage(score)}</span>
    </span>
  );
}

// ============================================================================
// SECCIÓN OVERVIEW
// ============================================================================

function OverviewSection() {
  const { data: analytics, isLoading } = useRecommendationAnalytics();
  const { data: trendingData } = useTrending({ limit: 5, timeframe: 'day' });

  if (isLoading) return <LoadingSpinner />;
  if (!analytics) return <EmptyState message="No hay datos disponibles" icon="📊" />;

  const health = getRecommendationHealth(analytics);
  const bestAlgorithm = getBestAlgorithm(analytics.byAlgorithm);
  const bestContext = getBestContext(analytics.byContext);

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
            <h3 className="font-semibold">Sistema de Recomendaciones: {health.label}</h3>
            <p className="text-sm opacity-80">{health.message}</p>
          </div>
        </div>
      </div>

      {/* Estadísticas principales */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <StatCard
          title="Total"
          value={analytics.totalRecommendations.toLocaleString()}
          icon="📋"
          color="blue"
        />
        <StatCard
          title="Vistas"
          value={analytics.viewedCount.toLocaleString()}
          icon="👁️"
          color="purple"
        />
        <StatCard
          title="Clicks"
          value={analytics.clickedCount.toLocaleString()}
          icon="👆"
          color="green"
        />
        <StatCard
          title="View Rate"
          value={`${analytics.viewRate.toFixed(1)}%`}
          icon="📊"
          color={analytics.viewRate >= 50 ? 'green' : 'yellow'}
        />
        <StatCard
          title="CTR"
          value={`${analytics.clickThroughRate.toFixed(2)}%`}
          icon="🎯"
          color={analytics.clickThroughRate >= 5 ? 'green' : analytics.clickThroughRate >= 2 ? 'yellow' : 'red'}
        />
        <StatCard
          title="Algoritmos"
          value={Object.keys(analytics.byAlgorithm).length}
          icon="🤖"
          color="cyan"
        />
      </div>

      {/* Mejores performers */}
      <div className="grid gap-6 lg:grid-cols-2">
        {bestAlgorithm && (
          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <h3 className="mb-3 font-semibold text-gray-800">🏆 Mejor Algoritmo</h3>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{getAlgorithmIcon(bestAlgorithm.algorithm)}</span>
              <div>
                <p className="font-medium">{getAlgorithmName(bestAlgorithm.algorithm)}</p>
                <p className="text-sm text-gray-600">
                  CTR: {bestAlgorithm.metrics.clickRate.toFixed(2)}% |{' '}
                  {bestAlgorithm.metrics.count.toLocaleString()} recomendaciones
                </p>
              </div>
            </div>
          </div>
        )}

        {bestContext && (
          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <h3 className="mb-3 font-semibold text-gray-800">📍 Mejor Contexto</h3>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{getContextIcon(bestContext.context)}</span>
              <div>
                <p className="font-medium">{getContextName(bestContext.context)}</p>
                <p className="text-sm text-gray-600">
                  CTR: {bestContext.metrics.clickRate.toFixed(2)}% |{' '}
                  {bestContext.metrics.count.toLocaleString()} recomendaciones
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Por Algoritmo */}
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h3 className="mb-4 font-semibold text-gray-800">🤖 Rendimiento por Algoritmo</h3>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(analytics.byAlgorithm).map(([algorithm, metrics]) => (
            <div
              key={algorithm}
              className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-3"
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{getAlgorithmIcon(algorithm)}</span>
                <div>
                  <p className="text-sm font-medium">{getAlgorithmName(algorithm)}</p>
                  <p className="text-xs text-gray-500">{metrics.count.toLocaleString()} recs</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-green-600">
                  {metrics.clickRate.toFixed(2)}% CTR
                </p>
                <p className="text-xs text-gray-500">{metrics.viewRate.toFixed(1)}% vistas</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Videos */}
      {analytics.topPerformingVideos.length > 0 && (
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h3 className="mb-4 font-semibold text-gray-800">⭐ Videos con Mejor Rendimiento</h3>
          <div className="space-y-2">
            {analytics.topPerformingVideos.slice(0, 5).map((video, index) => (
              <div
                key={video.videoId}
                className="flex items-center justify-between rounded-lg bg-gray-50 p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                    {index + 1}
                  </span>
                  <span className="font-medium">{video.title}</span>
                </div>
                <span className="text-sm font-medium text-green-600">
                  {video.clickRate.toFixed(2)}% CTR
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// SECCIÓN TRENDING
// ============================================================================

function TrendingSection() {
  const [timeframe, setTimeframe] = useState<'day' | 'week' | 'month'>('day');
  const { data, isLoading } = useTrending({ limit: 20, timeframe });

  if (isLoading) return <LoadingSpinner />;

  const trending = data?.data || [];

  return (
    <div className="space-y-4">
      {/* Filtro de timeframe */}
      <div className="flex gap-2">
        {TIMEFRAME_OPTIONS.map((option) => (
          <button
            key={option.value}
            onClick={() => setTimeframe(option.value as 'day' | 'week' | 'month')}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              timeframe === option.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span>{option.icon}</span>
            <span>{option.label}</span>
          </button>
        ))}
      </div>

      {/* Lista de trending */}
      {trending.length === 0 ? (
        <EmptyState message="No hay videos en tendencia" icon="📈" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {trending.map((video, index) => (
            <TrendingVideoCard key={video.id} video={video} rank={index + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

function TrendingVideoCard({ video, rank }: { video: TrendingItem; rank: number }) {
  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gray-200">
        {video.thumbnailUrl ? (
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl text-gray-400">
            🎬
          </div>
        )}
        {/* Rank badge */}
        <div className="absolute left-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-sm font-bold text-white">
          #{rank}
        </div>
        {/* Duration */}
        {video.duration && (
          <div className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-0.5 text-xs text-white">
            {formatDuration(video.duration)}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <h4 className="line-clamp-2 text-sm font-medium text-gray-900">{video.title}</h4>
        <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
          <span>{formatViews(video.views ?? 0)} vistas</span>
          {video.changeDirection && (
            <span className={`text-${getRankChangeColor(video.changeDirection)}-600`}>
              {getRankChangeIcon(video.changeDirection)}
            </span>
          )}
        </div>
        {video.channelName && (
          <p className="mt-1 text-xs text-gray-500">{video.channelName}</p>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// SECCIÓN USUARIOS
// ============================================================================

function UsersSection() {
  const [userId, setUserId] = useState('');
  const [searchUserId, setSearchUserId] = useState('');

  const { data, isLoading, isError } = useUserRecommendations(searchUserId, {
    limit: 20,
  });
  const generateMutation = useGenerateForUser();
  const deleteMutation = useDeleteUserRecommendations();

  const handleSearch = () => {
    if (userId.trim()) {
      setSearchUserId(userId.trim());
    }
  };

  const handleGenerate = async (algorithm: string) => {
    if (!searchUserId) return;
    await generateMutation.mutateAsync({
      userId: searchUserId,
      data: {
        algorithm: algorithm as any,
        context: 'homepage',
        limit: 20,
      },
    });
  };

  const handleDeleteAll = async () => {
    if (!searchUserId) return;
    if (window.confirm('¿Eliminar todas las recomendaciones de este usuario?')) {
      await deleteMutation.mutateAsync(searchUserId);
    }
  };

  const recommendations = data?.data || [];

  return (
    <div className="space-y-6">
      {/* Búsqueda */}
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Ingresa el ID del usuario..."
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
        />
        <button
          onClick={handleSearch}
          className="rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
        >
          🔍 Buscar
        </button>
      </div>

      {searchUserId && (
        <>
          {/* Acciones */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-medium text-gray-700">Generar:</span>
            {ALGORITHM_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => handleGenerate(option.value)}
                disabled={generateMutation.isPending}
                className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1 text-sm hover:bg-gray-50 disabled:opacity-50"
              >
                <span>{option.icon}</span>
                <span>{option.label}</span>
              </button>
            ))}
            <button
              onClick={handleDeleteAll}
              disabled={deleteMutation.isPending}
              className="ml-auto rounded-lg bg-red-100 px-3 py-1 text-sm text-red-700 hover:bg-red-200 disabled:opacity-50"
            >
              🗑️ Eliminar Todas
            </button>
          </div>

          {/* Lista de recomendaciones */}
          {isLoading ? (
            <LoadingSpinner />
          ) : isError ? (
            <EmptyState message="Error al cargar recomendaciones" icon="⚠️" />
          ) : recommendations.length === 0 ? (
            <EmptyState message="No hay recomendaciones para este usuario" icon="📭" />
          ) : (
            <div className="space-y-3">
              {recommendations.map((rec) => (
                <RecommendationCard key={rec.id} recommendation={rec} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function RecommendationCard({ recommendation }: { recommendation: IRecommendationEntity }) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-4">
      {/* Video thumbnail */}
      <div className="h-16 w-28 flex-shrink-0 overflow-hidden rounded-lg bg-gray-200">
        {recommendation.video?.thumbnailUrl ? (
          <img
            src={recommendation.video.thumbnailUrl}
            alt={recommendation.video.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-2xl text-gray-400">
            🎬
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1">
        <h4 className="font-medium text-gray-900">
          {recommendation.video?.title || recommendation.videoId}
        </h4>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-500">
          {recommendation.algorithm && (
            <span className="flex items-center gap-1 rounded bg-gray-100 px-2 py-0.5">
              {getAlgorithmIcon(recommendation.algorithm)}
              {getAlgorithmName(recommendation.algorithm)}
            </span>
          )}
          {recommendation.context && (
            <span className="flex items-center gap-1 rounded bg-gray-100 px-2 py-0.5">
              {getContextIcon(recommendation.context)}
              {getContextName(recommendation.context)}
            </span>
          )}
          {recommendation.rank && (
            <span className="rounded bg-blue-100 px-2 py-0.5 text-blue-700">
              #{recommendation.rank}
            </span>
          )}
        </div>
      </div>

      {/* Score */}
      <div className="text-right">
        <ScoreBadge score={recommendation.score} />
        <div className="mt-1 flex gap-2 text-xs">
          {recommendation.isViewed && (
            <span className="text-purple-600" title="Vista">
              👁️
            </span>
          )}
          {recommendation.isClicked && (
            <span className="text-green-600" title="Clickeada">
              👆
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SECCIÓN ANALYTICS
// ============================================================================

function AnalyticsSection() {
  const { data: analytics, isLoading } = useRecommendationAnalytics();
  const cleanupMutation = useCleanupExpired();

  const handleCleanup = async () => {
    if (window.confirm('¿Limpiar todas las recomendaciones expiradas?')) {
      await cleanupMutation.mutateAsync();
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (!analytics) return <EmptyState message="No hay analytics disponibles" icon="📊" />;

  return (
    <div className="space-y-6">
      {/* Acciones */}
      <div className="flex justify-end">
        <button
          onClick={handleCleanup}
          disabled={cleanupMutation.isPending}
          className="rounded-lg bg-yellow-100 px-4 py-2 text-sm text-yellow-800 hover:bg-yellow-200 disabled:opacity-50"
        >
          🧹 Limpiar Expiradas
        </button>
      </div>

      {/* Por Contexto */}
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h3 className="mb-4 font-semibold text-gray-800">📍 Rendimiento por Contexto</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left text-sm text-gray-500">
                <th className="pb-2">Contexto</th>
                <th className="pb-2 text-right">Recomendaciones</th>
                <th className="pb-2 text-right">View Rate</th>
                <th className="pb-2 text-right">CTR</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(analytics.byContext).map(([context, metrics]) => (
                <tr key={context} className="border-b last:border-0">
                  <td className="py-3">
                    <span className="flex items-center gap-2">
                      <span>{getContextIcon(context)}</span>
                      <span>{getContextName(context)}</span>
                    </span>
                  </td>
                  <td className="py-3 text-right">{metrics.count.toLocaleString()}</td>
                  <td className="py-3 text-right">{metrics.viewRate.toFixed(1)}%</td>
                  <td className="py-3 text-right font-medium text-green-600">
                    {metrics.clickRate.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Gráfico de barras simple por algoritmo */}
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h3 className="mb-4 font-semibold text-gray-800">📊 Distribución por Algoritmo</h3>
        <div className="space-y-3">
          {Object.entries(analytics.byAlgorithm)
            .sort(([, a], [, b]) => b.count - a.count)
            .map(([algorithm, metrics]) => {
              const percentage = (metrics.count / analytics.totalRecommendations) * 100;
              const color = getAlgorithmColor(algorithm);
              return (
                <div key={algorithm}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <span>{getAlgorithmIcon(algorithm)}</span>
                      <span>{getAlgorithmName(algorithm)}</span>
                    </span>
                    <span className="text-gray-600">{metrics.count.toLocaleString()}</span>
                  </div>
                  <div className="h-4 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className={`h-full bg-${color}-500`}
                      style={{
                        width: `${percentage}%`,
                        backgroundColor:
                          color === 'blue'
                            ? '#3B82F6'
                            : color === 'purple'
                            ? '#8B5CF6'
                            : color === 'green'
                            ? '#10B981'
                            : color === 'orange'
                            ? '#F97316'
                            : color === 'cyan'
                            ? '#06B6D4'
                            : '#6B7280',
                      }}
                    />
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SECCIÓN A/B TESTS
// ============================================================================

function ABTestsSection() {
  const { data, isLoading } = useABTests();

  if (isLoading) return <LoadingSpinner />;

  const tests = data?.data || [];

  return (
    <div className="space-y-4">
      {tests.length === 0 ? (
        <EmptyState message="No hay tests A/B configurados" icon="🧪" />
      ) : (
        <div className="space-y-4">
          {tests.map((test) => (
            <ABTestCard key={test.id} test={test} />
          ))}
        </div>
      )}
    </div>
  );
}

function ABTestCard({ test }: { test: ABTest }) {
  const statusColor = getABTestStatusColor(test.status);
  const colorClasses: Record<string, string> = {
    green: 'bg-green-100 text-green-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    blue: 'bg-blue-100 text-blue-800',
    red: 'bg-red-100 text-red-800',
    gray: 'bg-gray-100 text-gray-800',
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-medium text-gray-900">{test.name}</h4>
          <p className="mt-1 text-sm text-gray-500">Métrica: {test.metric}</p>
        </div>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
            colorClasses[statusColor] || colorClasses.gray
          }`}
        >
          <span>{getABTestStatusIcon(test.status)}</span>
          <span>{getABTestStatusName(test.status)}</span>
        </span>
      </div>

      {/* Variantes */}
      <div className="mt-4">
        <p className="mb-2 text-sm font-medium text-gray-700">Variantes:</p>
        <div className="grid gap-2 md:grid-cols-2">
          {test.variants.map((variant) => (
            <div
              key={variant.id}
              className="rounded-lg bg-gray-50 p-2 text-sm"
            >
              <p className="font-medium">{variant.name}</p>
              <p className="text-xs text-gray-500">
                Algoritmo: {getAlgorithmName(variant.algorithm)} |{' '}
                Tráfico: {variant.trafficAllocation}%
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Resultados */}
      {test.results && test.results.winner && (
        <div className="mt-4 rounded-lg bg-green-50 p-3">
          <p className="text-sm font-medium text-green-800">
            🏆 Ganador: {test.results.winner} (Confianza: {test.results.confidence}%)
          </p>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export default function RecommendationAdminPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const tabs: Array<{ id: TabType; label: string; icon: string }> = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'trending', label: 'Trending', icon: '📈' },
    { id: 'users', label: 'Usuarios', icon: '👤' },
    { id: 'analytics', label: 'Analytics', icon: '📉' },
    { id: 'ab-tests', label: 'A/B Tests', icon: '🧪' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewSection />;
      case 'trending':
        return <TrendingSection />;
      case 'users':
        return <UsersSection />;
      case 'analytics':
        return <AnalyticsSection />;
      case 'ab-tests':
        return <ABTestsSection />;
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
            🎯 Sistema de Recomendaciones
          </h1>
          <p className="mt-1 text-gray-600">
            Gestiona y optimiza las recomendaciones de contenido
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
