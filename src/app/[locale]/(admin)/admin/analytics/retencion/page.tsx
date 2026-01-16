'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  RefreshCw,
  Download,
  Users,
  UserPlus,
  UserCheck,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import { TimeGranularity } from '@/types/analytics.types';

// Mock data for retention cohorts
const mockCohorts = [
  {
    cohortDate: '2025-12-01',
    cohortSize: 1250,
    retention: [100, 68, 52, 45, 38, 32, 28],
  },
  {
    cohortDate: '2025-12-08',
    cohortSize: 1180,
    retention: [100, 72, 55, 48, 41, 35, 0],
  },
  {
    cohortDate: '2025-12-15',
    cohortSize: 1320,
    retention: [100, 70, 58, 51, 43, 0, 0],
  },
  {
    cohortDate: '2025-12-22',
    cohortSize: 1150,
    retention: [100, 65, 50, 44, 0, 0, 0],
  },
  {
    cohortDate: '2025-12-29',
    cohortSize: 980,
    retention: [100, 67, 53, 0, 0, 0, 0],
  },
  {
    cohortDate: '2026-01-05',
    cohortSize: 1420,
    retention: [100, 71, 0, 0, 0, 0, 0],
  },
  {
    cohortDate: '2026-01-12',
    cohortSize: 1380,
    retention: [100, 0, 0, 0, 0, 0, 0],
  },
];

const retentionPeriods = ['Semana 0', 'Semana 1', 'Semana 2', 'Semana 3', 'Semana 4', 'Semana 5', 'Semana 6'];

// Summary stats
const mockSummaryStats = {
  avgRetentionD1: 68.7,
  avgRetentionD7: 52.3,
  avgRetentionD30: 28.5,
  churnRate: 71.5,
  newUsersThisMonth: 8680,
  returningUsersThisMonth: 24350,
};

function getRetentionColor(value: number): string {
  if (value === 0) return 'bg-zinc-800 text-zinc-600';
  if (value >= 70) return 'bg-green-600/80 text-white';
  if (value >= 50) return 'bg-green-500/60 text-white';
  if (value >= 40) return 'bg-yellow-500/60 text-white';
  if (value >= 30) return 'bg-orange-500/60 text-white';
  return 'bg-red-500/60 text-white';
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
}

export default function RetentionPage() {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  });
  const [granularity, setGranularity] = useState<TimeGranularity>(TimeGranularity.WEEK);
  const [isLoading, setIsLoading] = useState(false);

  const handleRefresh = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);
  };

  // Calculate average retention for each period
  const avgRetention = retentionPeriods.map((_, periodIndex) => {
    const validValues = mockCohorts
      .map((cohort) => cohort.retention[periodIndex])
      .filter((v) => v > 0);
    return validValues.length > 0
      ? Math.round(validValues.reduce((a, b) => a + b, 0) / validValues.length)
      : 0;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/analytics/overview"
            className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">Análisis de Retención</h1>
            <p className="text-sm text-zinc-400">Cohortes y tasas de retención de usuarios</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={granularity}
            onChange={(e) => setGranularity(e.target.value as TimeGranularity)}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white"
          >
            <option value={TimeGranularity.DAY}>Diario</option>
            <option value={TimeGranularity.WEEK}>Semanal</option>
            <option value={TimeGranularity.MONTH}>Mensual</option>
          </select>
          <div className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2">
            <Calendar className="h-4 w-4 text-zinc-400" />
            <input
              type="date"
              value={dateRange.startDate}
              onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
              className="bg-transparent text-sm text-white outline-none"
            />
            <span className="text-zinc-500">-</span>
            <input
              type="date"
              value={dateRange.endDate}
              onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
              className="bg-transparent text-sm text-white outline-none"
            />
          </div>
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="rounded-lg bg-zinc-800 p-2 text-zinc-400 hover:bg-zinc-700 hover:text-white disabled:opacity-50"
          >
            <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700">
            <Download className="h-4 w-4" />
            Exportar
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-500/20 p-2">
              <UserCheck className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{mockSummaryStats.avgRetentionD1}%</p>
              <p className="text-sm text-zinc-400">Retención D1</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-500/20 p-2">
              <TrendingUp className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{mockSummaryStats.avgRetentionD7}%</p>
              <p className="text-sm text-zinc-400">Retención D7</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-purple-500/20 p-2">
              <Users className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{mockSummaryStats.avgRetentionD30}%</p>
              <p className="text-sm text-zinc-400">Retención D30</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-red-500/20 p-2">
              <TrendingDown className="h-5 w-5 text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{mockSummaryStats.churnRate}%</p>
              <p className="text-sm text-zinc-400">Tasa de Abandono</p>
            </div>
          </div>
        </div>
      </div>

      {/* Cohort Table */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-lg font-semibold text-white">Tabla de Cohortes</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="pb-3 text-left text-sm font-medium text-zinc-400">Cohorte</th>
                <th className="pb-3 text-right text-sm font-medium text-zinc-400">Usuarios</th>
                {retentionPeriods.map((period) => (
                  <th key={period} className="pb-3 text-center text-sm font-medium text-zinc-400">
                    {period}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockCohorts.map((cohort) => (
                <tr key={cohort.cohortDate} className="border-b border-zinc-800/50">
                  <td className="py-3 text-sm font-medium text-white">
                    {formatDate(cohort.cohortDate)}
                  </td>
                  <td className="py-3 text-right text-sm text-zinc-400">
                    {cohort.cohortSize.toLocaleString()}
                  </td>
                  {cohort.retention.map((value, index) => (
                    <td key={index} className="py-3 text-center">
                      <span
                        className={`inline-block w-14 rounded px-2 py-1 text-xs font-medium ${getRetentionColor(
                          value
                        )}`}
                      >
                        {value > 0 ? `${value}%` : '-'}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
              {/* Average Row */}
              <tr className="bg-zinc-800/30">
                <td className="py-3 text-sm font-bold text-white">Promedio</td>
                <td className="py-3 text-right text-sm font-medium text-white">
                  {Math.round(
                    mockCohorts.reduce((a, b) => a + b.cohortSize, 0) / mockCohorts.length
                  ).toLocaleString()}
                </td>
                {avgRetention.map((value, index) => (
                  <td key={index} className="py-3 text-center">
                    <span
                      className={`inline-block w-14 rounded px-2 py-1 text-xs font-bold ${getRetentionColor(
                        value
                      )}`}
                    >
                      {value > 0 ? `${value}%` : '-'}
                    </span>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        
        {/* Legend */}
        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs">
          <span className="text-zinc-400">Leyenda:</span>
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 rounded bg-green-600/80"></span> ≥70%
          </span>
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 rounded bg-green-500/60"></span> 50-69%
          </span>
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 rounded bg-yellow-500/60"></span> 40-49%
          </span>
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 rounded bg-orange-500/60"></span> 30-39%
          </span>
          <span className="flex items-center gap-1">
            <span className="h-3 w-3 rounded bg-red-500/60"></span> &lt;30%
          </span>
        </div>
      </div>

      {/* Retention Curve Chart */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-lg font-semibold text-white">Curva de Retención Promedio</h2>
        <div className="h-64">
          <div className="flex h-full items-end justify-between gap-4">
            {avgRetention.map((value, index) => (
              <div key={index} className="flex flex-1 flex-col items-center gap-2">
                <div className="relative w-full flex-1">
                  {value > 0 && (
                    <div
                      className="absolute bottom-0 w-full rounded-t-lg bg-gradient-to-t from-purple-600 to-purple-400 transition-all"
                      style={{ height: `${value}%` }}
                    />
                  )}
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-white">
                    {value > 0 ? `${value}%` : '-'}
                  </p>
                  <p className="text-xs text-zinc-400">{retentionPeriods[index]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User Breakdown */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Usuarios Nuevos vs Recurrentes</h2>
          <div className="space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-white">
                  <UserPlus className="h-4 w-4 text-green-400" />
                  Nuevos
                </span>
                <span className="text-zinc-400">
                  {mockSummaryStats.newUsersThisMonth.toLocaleString()}
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-green-500"
                  style={{
                    width: `${
                      (mockSummaryStats.newUsersThisMonth /
                        (mockSummaryStats.newUsersThisMonth +
                          mockSummaryStats.returningUsersThisMonth)) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-white">
                  <UserCheck className="h-4 w-4 text-blue-400" />
                  Recurrentes
                </span>
                <span className="text-zinc-400">
                  {mockSummaryStats.returningUsersThisMonth.toLocaleString()}
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-blue-500"
                  style={{
                    width: `${
                      (mockSummaryStats.returningUsersThisMonth /
                        (mockSummaryStats.newUsersThisMonth +
                          mockSummaryStats.returningUsersThisMonth)) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Insights</h2>
          <div className="space-y-3">
            <div className="rounded-lg border border-green-800/50 bg-green-900/20 p-4">
              <p className="text-sm text-green-400">
                ✓ La retención D1 promedio del 68.7% está por encima del benchmark de la industria (60%)
              </p>
            </div>
            <div className="rounded-lg border border-yellow-800/50 bg-yellow-900/20 p-4">
              <p className="text-sm text-yellow-400">
                ⚠ La retención D30 (28.5%) tiene margen de mejora. Considera estrategias de re-engagement.
              </p>
            </div>
            <div className="rounded-lg border border-blue-800/50 bg-blue-900/20 p-4">
              <p className="text-sm text-blue-400">
                ℹ La cohorte del 15 Dic muestra la mejor retención en semana 2 (58%)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
