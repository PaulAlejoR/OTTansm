'use client';

/**
 * Scheduler Admin Page
 * Panel de administración de tareas programadas
 */

import React, { useState, useMemo } from 'react';
import {
  useSchedulerJobs,
  useSchedulerStatistics,
  useUpcomingJobs,
  useRunningJobs,
  useFailedJobs,
  useCreateCronJob,
  useCreateRecurringJob,
  useCreateOneTimeJob,
  usePauseJob,
  useResumeJob,
  useRunJobNow,
  useRetryJob,
  useDeleteJob,
  schedulerKeys,
} from '@/hooks/useScheduler';
import {
  getJobTypeName,
  getJobTypeIcon,
  getJobStatusName,
  getJobStatusColor,
  getJobStatusIcon,
  getScheduleTypeName,
  getScheduleTypeIcon,
  formatScheduleExpression,
  formatRelativeTime,
  formatDuration,
  formatSuccessRate,
  getSuccessRateColor,
  getStatisticsSummary,
  canPauseJob,
  canResumeJob,
  canRunJob,
  canRetryJob,
  getJobTypeOptions,
  getScheduleTypeOptions,
  getCronDescription,
  formatInterval,
} from '@/services/scheduler';
import {
  JobType,
  JobStatus,
  ScheduleType,
  JOB_STATUS_COLORS,
  COMMON_CRON_EXPRESSIONS,
  COMMON_INTERVALS,
  COMMON_TIMEZONES,
  SCHEDULER_DEFAULTS,
  type ISchedulerJob,
  type ISchedulerStatistics,
  type SchedulerJobQueryDto,
} from '@/types/scheduler.types';

// ============================================================================
// TIPOS LOCALES
// ============================================================================

type TabType = 'overview' | 'jobs' | 'running' | 'failed' | 'create';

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
          {tab.count !== undefined && (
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

function StatusBadge({ status }: { status: JobStatus }) {
  const colors: Record<string, string> = {
    green: 'bg-green-100 text-green-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    blue: 'bg-blue-100 text-blue-800',
    red: 'bg-red-100 text-red-800',
    gray: 'bg-gray-100 text-gray-800',
  };

  const color = getJobStatusColor(status);

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
        colors[color] || colors.gray
      }`}
    >
      <span>{getJobStatusIcon(status)}</span>
      <span>{getJobStatusName(status)}</span>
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
// SECCIÓN OVERVIEW
// ============================================================================

function OverviewSection() {
  const { data: statsData, isLoading: loadingStats } = useSchedulerStatistics();
  const { data: upcomingData, isLoading: loadingUpcoming } = useUpcomingJobs(5);
  const { data: runningData, isLoading: loadingRunning } = useRunningJobs();

  const stats = statsData?.data;
  const upcomingJobs = upcomingData?.data || [];
  const runningJobs = runningData?.data || [];

  if (loadingStats) return <LoadingSpinner />;

  const summary = stats ? getStatisticsSummary(stats) : null;

  return (
    <div className="space-y-6">
      {/* Estadísticas principales */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
        <StatCard
          title="Total Jobs"
          value={stats?.totalJobs || 0}
          icon="📋"
          color="blue"
        />
        <StatCard
          title="Activos"
          value={stats?.activeJobs || 0}
          icon="✅"
          color="green"
        />
        <StatCard
          title="Pausados"
          value={stats?.pausedJobs || 0}
          icon="⏸️"
          color="yellow"
        />
        <StatCard
          title="Ejecutando"
          value={stats?.runningJobs || 0}
          icon="🔄"
          color="blue"
        />
        <StatCard
          title="Fallidos"
          value={stats?.failedJobs || 0}
          icon="❌"
          color="red"
        />
        <StatCard
          title="Tasa de Éxito"
          value={stats ? formatSuccessRate(stats.successRate) : '0%'}
          icon="📊"
          color={stats ? getSuccessRateColor(stats.successRate) : 'gray'}
        />
      </div>

      {/* Estado de salud */}
      {summary && (
        <div
          className={`rounded-lg border p-4 ${
            summary.health === 'good'
              ? 'bg-green-50 border-green-200'
              : summary.health === 'warning'
              ? 'bg-yellow-50 border-yellow-200'
              : 'bg-red-50 border-red-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="text-2xl">
              {summary.health === 'good' ? '✅' : summary.health === 'warning' ? '⚠️' : '🚨'}
            </span>
            <div>
              <h3 className="font-semibold">Estado del Sistema: {summary.healthLabel}</h3>
              <p className="text-sm opacity-80">
                {stats?.totalExecutions || 0} ejecuciones totales | Promedio:{' '}
                {stats ? formatDuration(stats.avgExecutionTime) : '0s'}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Jobs por tipo */}
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h3 className="mb-4 font-semibold text-gray-800">📊 Jobs por Tipo</h3>
          <div className="space-y-2">
            {stats?.byType &&
              Object.entries(stats.byType).map(([type, count]) => (
                <div key={type} className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm">
                    <span>{getJobTypeIcon(type as JobType)}</span>
                    <span>{getJobTypeName(type as JobType)}</span>
                  </span>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium">
                    {count}
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* Jobs próximos */}
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h3 className="mb-4 font-semibold text-gray-800">⏰ Próximas Ejecuciones</h3>
          {loadingUpcoming ? (
            <LoadingSpinner />
          ) : upcomingJobs.length === 0 ? (
            <EmptyState message="No hay jobs programados" icon="📅" />
          ) : (
            <div className="space-y-2">
              {upcomingJobs.slice(0, 5).map((job) => (
                <div
                  key={job.id}
                  className="flex items-center justify-between rounded-lg bg-gray-50 p-2"
                >
                  <span className="flex items-center gap-2 text-sm">
                    <span>{getJobTypeIcon(job.jobType)}</span>
                    <span className="truncate">{job.name}</span>
                  </span>
                  <span className="text-xs text-gray-500">
                    {job.nextRunAt ? formatRelativeTime(job.nextRunAt) : 'N/A'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Jobs en ejecución */}
      {runningJobs.length > 0 && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
          <h3 className="mb-4 font-semibold text-blue-800">
            🔄 Jobs en Ejecución ({runningJobs.length})
          </h3>
          <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
            {runningJobs.map((job) => (
              <div
                key={job.id}
                className="flex items-center gap-2 rounded-lg bg-white p-3 shadow-sm"
              >
                <div className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{job.name}</p>
                  <p className="text-xs text-gray-500">{getJobTypeName(job.jobType)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// SECCIÓN JOBS LIST
// ============================================================================

function JobsListSection() {
  const [query, setQuery] = useState<SchedulerJobQueryDto>({
    page: 1,
    limit: 20,
  });
  const [searchTerm, setSearchTerm] = useState('');

  const { data, isLoading, isError } = useSchedulerJobs(query);
  const pauseJob = usePauseJob();
  const resumeJob = useResumeJob();
  const runJobNow = useRunJobNow();
  const deleteJob = useDeleteJob();

  const jobs = data?.data || [];
  const meta = data?.meta;

  const filteredJobs = useMemo(() => {
    if (!searchTerm) return jobs;
    const term = searchTerm.toLowerCase();
    return jobs.filter(
      (job) =>
        job.name.toLowerCase().includes(term) ||
        getJobTypeName(job.jobType).toLowerCase().includes(term)
    );
  }, [jobs, searchTerm]);

  const handlePause = async (job: ISchedulerJob) => {
    if (canPauseJob(job)) {
      await pauseJob.mutateAsync({ jobId: job.id });
    }
  };

  const handleResume = async (job: ISchedulerJob) => {
    if (canResumeJob(job)) {
      await resumeJob.mutateAsync(job.id);
    }
  };

  const handleRunNow = async (job: ISchedulerJob) => {
    if (canRunJob(job)) {
      await runJobNow.mutateAsync({ jobId: job.id });
    }
  };

  const handleDelete = async (job: ISchedulerJob) => {
    if (window.confirm(`¿Eliminar el job "${job.name}"?`)) {
      await deleteJob.mutateAsync(job.id);
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <EmptyState message="Error al cargar los jobs" icon="⚠️" />;

  return (
    <div className="space-y-4">
      {/* Filtros */}
      <div className="flex flex-wrap items-center gap-4">
        <input
          type="text"
          placeholder="Buscar jobs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        <select
          value={query.status || ''}
          onChange={(e) =>
            setQuery({ ...query, status: e.target.value as JobStatus || undefined })
          }
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
        >
          <option value="">Todos los estados</option>
          {Object.values(JobStatus).map((status) => (
            <option key={status} value={status}>
              {getJobStatusName(status)}
            </option>
          ))}
        </select>
        <select
          value={query.jobType || ''}
          onChange={(e) =>
            setQuery({ ...query, jobType: e.target.value as JobType || undefined })
          }
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
        >
          <option value="">Todos los tipos</option>
          {Object.values(JobType).map((type) => (
            <option key={type} value={type}>
              {getJobTypeName(type)}
            </option>
          ))}
        </select>
        <select
          value={query.scheduleType || ''}
          onChange={(e) =>
            setQuery({
              ...query,
              scheduleType: e.target.value as ScheduleType || undefined,
            })
          }
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none"
        >
          <option value="">Todas las programaciones</option>
          {Object.values(ScheduleType).map((type) => (
            <option key={type} value={type}>
              {getScheduleTypeName(type)}
            </option>
          ))}
        </select>
      </div>

      {/* Tabla de jobs */}
      {filteredJobs.length === 0 ? (
        <EmptyState message="No se encontraron jobs" icon="📭" />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Job</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Tipo</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Programación</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Estado</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Última</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Próxima</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Éxito</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredJobs.map((job) => (
                <tr key={job.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-gray-900">{job.name}</p>
                      {job.description && (
                        <p className="text-xs text-gray-500 truncate max-w-xs">
                          {job.description}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1">
                      <span>{getJobTypeIcon(job.jobType)}</span>
                      <span className="text-gray-600">{getJobTypeName(job.jobType)}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-gray-600">
                      <span>{getScheduleTypeIcon(job.scheduleType)}</span>
                      <span className="text-xs">{formatScheduleExpression(job)}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={job.status} />
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {job.lastRunAt ? (
                      <div className="flex items-center gap-1">
                        <span>{job.lastRunStatus === 'success' ? '✅' : '❌'}</span>
                        <span className="text-xs">{formatRelativeTime(job.lastRunAt)}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">Nunca</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {job.nextRunAt && job.isActive ? (
                      <span className="text-xs">{formatRelativeTime(job.nextRunAt)}</span>
                    ) : (
                      <span className="text-xs text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {job.totalRuns > 0 ? (
                      <span
                        className={`text-xs font-medium ${
                          job.successfulRuns / job.totalRuns >= 0.95
                            ? 'text-green-600'
                            : job.successfulRuns / job.totalRuns >= 0.8
                            ? 'text-yellow-600'
                            : 'text-red-600'
                        }`}
                      >
                        {Math.round((job.successfulRuns / job.totalRuns) * 100)}%
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      {canRunJob(job) && (
                        <button
                          onClick={() => handleRunNow(job)}
                          className="rounded p-1 text-blue-600 hover:bg-blue-50"
                          title="Ejecutar ahora"
                        >
                          ▶️
                        </button>
                      )}
                      {canPauseJob(job) && (
                        <button
                          onClick={() => handlePause(job)}
                          className="rounded p-1 text-yellow-600 hover:bg-yellow-50"
                          title="Pausar"
                        >
                          ⏸️
                        </button>
                      )}
                      {canResumeJob(job) && (
                        <button
                          onClick={() => handleResume(job)}
                          className="rounded p-1 text-green-600 hover:bg-green-50"
                          title="Reanudar"
                        >
                          ▶️
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(job)}
                        className="rounded p-1 text-red-600 hover:bg-red-50"
                        title="Eliminar"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
    </div>
  );
}

// ============================================================================
// SECCIÓN RUNNING JOBS
// ============================================================================

function RunningJobsSection() {
  const { data, isLoading, isError } = useRunningJobs();
  const jobs = data?.data || [];

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <EmptyState message="Error al cargar" icon="⚠️" />;
  if (jobs.length === 0) {
    return <EmptyState message="No hay jobs en ejecución" icon="🏃" />;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {jobs.map((job) => (
        <div
          key={job.id}
          className="rounded-lg border border-blue-200 bg-blue-50 p-4"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 animate-pulse rounded-full bg-blue-500" />
              <span className="text-2xl">{getJobTypeIcon(job.jobType)}</span>
            </div>
            <StatusBadge status={job.status} />
          </div>
          <h3 className="mt-3 font-semibold text-gray-900">{job.name}</h3>
          <p className="mt-1 text-sm text-gray-600">{getJobTypeName(job.jobType)}</p>
          {job.lastRunAt && (
            <p className="mt-2 text-xs text-gray-500">
              Iniciado: {formatRelativeTime(job.lastRunAt)}
            </p>
          )}
          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-blue-200">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-blue-500" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================================
// SECCIÓN FAILED JOBS
// ============================================================================

function FailedJobsSection() {
  const { data, isLoading, isError } = useFailedJobs();
  const retryJob = useRetryJob();

  const jobs = data?.data || [];

  const handleRetry = async (jobId: string) => {
    await retryJob.mutateAsync(jobId);
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <EmptyState message="Error al cargar" icon="⚠️" />;
  if (jobs.length === 0) {
    return <EmptyState message="No hay jobs fallidos 🎉" icon="✅" />;
  }

  return (
    <div className="space-y-4">
      {jobs.map((job) => (
        <div
          key={job.id}
          className="rounded-lg border border-red-200 bg-red-50 p-4"
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl">{getJobTypeIcon(job.jobType)}</span>
                <h3 className="font-semibold text-gray-900">{job.name}</h3>
              </div>
              <p className="mt-1 text-sm text-gray-600">{getJobTypeName(job.jobType)}</p>
            </div>
            <button
              onClick={() => handleRetry(job.id)}
              disabled={retryJob.isPending}
              className="flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700 disabled:opacity-50"
            >
              🔄 Reintentar
            </button>
          </div>
          {job.lastError && (
            <div className="mt-3 rounded-lg bg-red-100 p-3">
              <p className="text-xs font-medium text-red-800">Error:</p>
              <p className="mt-1 text-sm text-red-700">{job.lastError}</p>
            </div>
          )}
          <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
            <span>Reintentos: {job.currentRetries}/{job.maxRetries}</span>
            {job.lastRunAt && <span>Última ejecución: {formatRelativeTime(job.lastRunAt)}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================================
// SECCIÓN CREAR JOB
// ============================================================================

function CreateJobSection() {
  const [scheduleType, setScheduleType] = useState<ScheduleType>(ScheduleType.CRON);
  const [formData, setFormData] = useState({
    name: '',
    jobType: JobType.CUSTOM,
    description: '',
    cronExpression: COMMON_CRON_EXPRESSIONS.DAILY_3AM as string,
    intervalMinutes: 60,
    runAt: '',
    timezone: SCHEDULER_DEFAULTS.TIMEZONE as string,
    payload: '{}',
    startImmediately: false,
  });

  const createCronJob = useCreateCronJob();
  const createRecurringJob = useCreateRecurringJob();
  const createOneTimeJob = useCreateOneTimeJob();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const baseData = {
        name: formData.name,
        jobType: formData.jobType,
        description: formData.description || undefined,
        timezone: formData.timezone,
        payload: JSON.parse(formData.payload),
      };

      switch (scheduleType) {
        case ScheduleType.CRON:
          await createCronJob.mutateAsync({
            ...baseData,
            cronExpression: formData.cronExpression,
          });
          break;
        case ScheduleType.RECURRING:
          await createRecurringJob.mutateAsync({
            ...baseData,
            intervalMinutes: formData.intervalMinutes,
            startImmediately: formData.startImmediately,
          });
          break;
        case ScheduleType.ONCE:
          await createOneTimeJob.mutateAsync({
            ...baseData,
            runAt: formData.runAt,
          });
          break;
      }

      // Reset form
      setFormData({
        name: '',
        jobType: JobType.CUSTOM,
        description: '',
        cronExpression: COMMON_CRON_EXPRESSIONS.DAILY_3AM as string,
        intervalMinutes: 60,
        runAt: '',
        timezone: SCHEDULER_DEFAULTS.TIMEZONE as string,
        payload: '{}',
        startImmediately: false,
      });

      alert('Job creado exitosamente');
    } catch (error) {
      console.error('Error creating job:', error);
      alert('Error al crear el job');
    }
  };

  const isSubmitting =
    createCronJob.isPending || createRecurringJob.isPending || createOneTimeJob.isPending;

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      {/* Nombre */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Nombre del Job *
        </label>
        <input
          type="text"
          required
          maxLength={100}
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
          placeholder="Ej: Daily Video Cleanup"
        />
      </div>

      {/* Tipo de Job */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Tipo de Job *
        </label>
        <select
          required
          value={formData.jobType}
          onChange={(e) => setFormData({ ...formData, jobType: e.target.value as JobType })}
          className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
        >
          {getJobTypeOptions().map((option) => (
            <option key={option.value} value={option.value}>
              {option.icon} {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Descripción */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Descripción
        </label>
        <textarea
          maxLength={500}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
          rows={2}
          placeholder="Descripción opcional del job"
        />
      </div>

      {/* Tipo de Programación */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Tipo de Programación *
        </label>
        <div className="mt-2 flex gap-4">
          {getScheduleTypeOptions().map((option) => (
            <label
              key={option.value}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 ${
                scheduleType === option.value
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300'
              }`}
            >
              <input
                type="radio"
                name="scheduleType"
                value={option.value}
                checked={scheduleType === option.value}
                onChange={(e) => setScheduleType(e.target.value as ScheduleType)}
                className="hidden"
              />
              <span>{option.icon}</span>
              <span className="text-sm">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Configuración específica según tipo */}
      {scheduleType === ScheduleType.CRON && (
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Expresión Cron *
          </label>
          <select
            value={formData.cronExpression}
            onChange={(e) => setFormData({ ...formData, cronExpression: e.target.value })}
            className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
          >
            {Object.entries(COMMON_CRON_EXPRESSIONS).map(([key, value]) => (
              <option key={key} value={value}>
                {value} - {getCronDescription(value)}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-gray-500">
            Formato: minuto hora día-mes mes día-semana
          </p>
        </div>
      )}

      {scheduleType === ScheduleType.RECURRING && (
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Intervalo (minutos) *
          </label>
          <select
            value={formData.intervalMinutes}
            onChange={(e) =>
              setFormData({ ...formData, intervalMinutes: parseInt(e.target.value) })
            }
            className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
          >
            {Object.entries(COMMON_INTERVALS).map(([key, value]) => (
              <option key={key} value={value}>
                {formatInterval(value)}
              </option>
            ))}
          </select>
          <label className="mt-2 flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.startImmediately}
              onChange={(e) =>
                setFormData({ ...formData, startImmediately: e.target.checked })
              }
              className="rounded border-gray-300"
            />
            <span className="text-sm text-gray-600">Iniciar inmediatamente</span>
          </label>
        </div>
      )}

      {scheduleType === ScheduleType.ONCE && (
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Fecha y Hora de Ejecución *
          </label>
          <input
            type="datetime-local"
            required
            value={formData.runAt}
            onChange={(e) => setFormData({ ...formData, runAt: e.target.value })}
            className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>
      )}

      {/* Zona Horaria */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Zona Horaria
        </label>
        <select
          value={formData.timezone}
          onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
          className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
        >
          {COMMON_TIMEZONES.map((tz) => (
            <option key={tz} value={tz}>
              {tz}
            </option>
          ))}
        </select>
      </div>

      {/* Payload */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Payload (JSON)
        </label>
        <textarea
          value={formData.payload}
          onChange={(e) => setFormData({ ...formData, payload: e.target.value })}
          className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 font-mono text-sm focus:border-blue-500 focus:outline-none"
          rows={4}
          placeholder='{"key": "value"}'
        />
      </div>

      {/* Submit */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? 'Creando...' : 'Crear Job'}
        </button>
        <button
          type="reset"
          className="rounded-lg border border-gray-300 px-6 py-2 hover:bg-gray-50"
          onClick={() =>
            setFormData({
              name: '',
              jobType: JobType.CUSTOM,
              description: '',
              cronExpression: COMMON_CRON_EXPRESSIONS.DAILY_3AM as string,
              intervalMinutes: 60,
              runAt: '',
              timezone: SCHEDULER_DEFAULTS.TIMEZONE as string,
              payload: '{}',
              startImmediately: false,
            })
          }
        >
          Limpiar
        </button>
      </div>
    </form>
  );
}

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export default function SchedulerAdminPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const { data: statsData } = useSchedulerStatistics();
  const { data: runningData } = useRunningJobs();
  const { data: failedData } = useFailedJobs();

  const stats = statsData?.data;
  const runningCount = runningData?.data?.length || 0;
  const failedCount = failedData?.data?.length || 0;

  const tabs: Array<{ id: TabType; label: string; icon: string; count?: number }> = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'jobs', label: 'Jobs', icon: '📋', count: stats?.totalJobs },
    { id: 'running', label: 'En Ejecución', icon: '🔄', count: runningCount },
    { id: 'failed', label: 'Fallidos', icon: '❌', count: failedCount },
    { id: 'create', label: 'Crear Job', icon: '➕' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewSection />;
      case 'jobs':
        return <JobsListSection />;
      case 'running':
        return <RunningJobsSection />;
      case 'failed':
        return <FailedJobsSection />;
      case 'create':
        return <CreateJobSection />;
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
            ⏰ Gestión del Scheduler
          </h1>
          <p className="mt-1 text-gray-600">
            Administra las tareas programadas del sistema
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
