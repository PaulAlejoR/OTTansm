'use client';

import { useState } from 'react';
import {
  Play,
  Pause,
  RefreshCw,
  Trash2,
  Server,
  Cpu,
  HardDrive,
  Activity,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Loader2,
  BarChart3,
  Layers,
  Zap,
  X,
  RotateCcw,
} from 'lucide-react';
import {
  useTranscodingJobs,
  useQueueStats,
  useWorkers,
  useCancelJob,
  useRetryJob,
  usePauseQueue,
  useResumeQueue,
  useClearQueue,
  transcodingKeys,
} from '@/hooks/useTranscoding';
import {
  TranscodingStatus,
  VideoQuality,
  WorkerStatus,
  ITranscodingQueryDto,
} from '@/types/transcoding.types';
import {
  mapTranscodingJobToCard,
  mapWorkerToDisplay,
  mapQueueStatsToDisplay,
  getStatusColor,
  getStatusBgColor,
  statusFilterOptions,
  qualityFilterOptions,
  STATUS_LABELS,
  QUALITY_LABELS,
} from '@/services/transcoding/transcoding.mappers';

// Mock token - replace with actual auth
const ADMIN_TOKEN = 'admin-token';

export default function AdminTranscodingPage() {
  const [filters, setFilters] = useState<ITranscodingQueryDto>({
    page: 1,
    limit: 20,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });
  const [isQueuePaused, setIsQueuePaused] = useState(false);

  // Queries
  const { data: jobsData, isLoading: jobsLoading, refetch: refetchJobs } = 
    useTranscodingJobs(filters, ADMIN_TOKEN);
  const { data: queueStats, isLoading: statsLoading } = 
    useQueueStats(ADMIN_TOKEN);
  const { data: workersData, isLoading: workersLoading } = 
    useWorkers(ADMIN_TOKEN);

  // Mutations
  const cancelJobMutation = useCancelJob();
  const retryJobMutation = useRetryJob();
  const pauseQueueMutation = usePauseQueue();
  const resumeQueueMutation = useResumeQueue();
  const clearQueueMutation = useClearQueue();

  // Handlers
  const handleCancelJob = async (jobId: string) => {
    if (confirm('¿Estás seguro de que deseas cancelar este job?')) {
      await cancelJobMutation.mutateAsync({ jobId, token: ADMIN_TOKEN });
    }
  };

  const handleRetryJob = async (jobId: string) => {
    await retryJobMutation.mutateAsync({ jobId, token: ADMIN_TOKEN });
  };

  const handlePauseQueue = async () => {
    await pauseQueueMutation.mutateAsync(ADMIN_TOKEN);
    setIsQueuePaused(true);
  };

  const handleResumeQueue = async () => {
    await resumeQueueMutation.mutateAsync(ADMIN_TOKEN);
    setIsQueuePaused(false);
  };

  const handleClearQueue = async () => {
    if (confirm('¿Estás seguro de que deseas limpiar toda la cola? Esta acción cancelará todos los jobs en cola.')) {
      await clearQueueMutation.mutateAsync(ADMIN_TOKEN);
    }
  };

  const handleFilterChange = (key: keyof ITranscodingQueryDto, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value || undefined,
      page: 1,
    }));
  };

  // Map data for display
  const jobs = jobsData?.data?.map(mapTranscodingJobToCard) || [];
  const stats = queueStats ? mapQueueStatsToDisplay(queueStats) : null;
  const workers = workersData?.data?.map(mapWorkerToDisplay) || [];

  const isLoading = jobsLoading || statsLoading || workersLoading;

  if (statsLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        <span className="ml-3 text-zinc-400">Cargando transcodificación...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Transcodificación</h1>
          <p className="text-zinc-400">Gestión de jobs, workers y cola de procesamiento</p>
        </div>
        <div className="flex items-center gap-3">
          {isQueuePaused ? (
            <button
              onClick={handleResumeQueue}
              disabled={resumeQueueMutation.isPending}
              className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-500 disabled:opacity-50"
            >
              {resumeQueueMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Play className="h-4 w-4" />
              )}
              Reanudar Cola
            </button>
          ) : (
            <button
              onClick={handlePauseQueue}
              disabled={pauseQueueMutation.isPending}
              className="inline-flex items-center gap-2 rounded-lg bg-yellow-600 px-4 py-2 text-white hover:bg-yellow-500 disabled:opacity-50"
            >
              {pauseQueueMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Pause className="h-4 w-4" />
              )}
              Pausar Cola
            </button>
          )}
          <button
            onClick={handleClearQueue}
            disabled={clearQueueMutation.isPending}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-500 disabled:opacity-50"
          >
            {clearQueueMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
            Limpiar Cola
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="En Cola"
            value={stats.queued}
            icon={Clock}
            color="from-yellow-600 to-orange-600"
          />
          <StatsCard
            title="Procesando"
            value={stats.processing}
            icon={Zap}
            color="from-blue-600 to-cyan-600"
          />
          <StatsCard
            title="Completados Hoy"
            value={stats.completed}
            icon={CheckCircle}
            color="from-green-600 to-emerald-600"
          />
          <StatsCard
            title="Fallidos Hoy"
            value={stats.failed}
            icon={XCircle}
            color="from-red-600 to-pink-600"
          />
        </div>
      )}

      {/* Workers Section */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
          <Server className="h-5 w-5" />
          Workers ({workers.length})
        </h2>
        {workersLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
          </div>
        ) : workers.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {workers.map((worker) => (
              <WorkerCard key={worker.id} worker={worker} />
            ))}
          </div>
        ) : (
          <p className="py-4 text-center text-zinc-500">No hay workers disponibles</p>
        )}
      </div>

      {/* Queue Stats */}
      {stats && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <BarChart3 className="h-5 w-5" />
            Estadísticas de Cola
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg bg-zinc-800/50 p-4">
              <p className="text-sm text-zinc-400">Tiempo Promedio de Espera</p>
              <p className="mt-1 text-xl font-semibold text-white">{stats.averageWaitTime}</p>
            </div>
            <div className="rounded-lg bg-zinc-800/50 p-4">
              <p className="text-sm text-zinc-400">Tiempo Promedio de Procesamiento</p>
              <p className="mt-1 text-xl font-semibold text-white">{stats.averageProcessingTime}</p>
            </div>
            <div className="rounded-lg bg-zinc-800/50 p-4">
              <p className="text-sm text-zinc-400">Workers Online</p>
              <p className="mt-1 text-xl font-semibold text-white">
                {stats.workersBusy} / {stats.workersOnline}
              </p>
            </div>
            <div className="rounded-lg bg-zinc-800/50 p-4">
              <p className="text-sm text-zinc-400">Utilización</p>
              <p className="mt-1 text-xl font-semibold text-white">{stats.utilizationPercent}</p>
            </div>
          </div>
        </div>
      )}

      {/* Jobs Table */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50">
        <div className="flex items-center justify-between border-b border-zinc-800 p-4">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
            <Layers className="h-5 w-5" />
            Jobs de Transcodificación
          </h2>
          <div className="flex items-center gap-3">
            {/* Status Filter */}
            <select
              value={filters.status || ''}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white focus:border-purple-500 focus:outline-none"
            >
              {statusFilterOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {/* Quality Filter */}
            <select
              value={filters.quality || ''}
              onChange={(e) => handleFilterChange('quality', e.target.value)}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white focus:border-purple-500 focus:outline-none"
            >
              {qualityFilterOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {/* Refresh */}
            <button
              onClick={() => refetchJobs()}
              className="rounded-lg border border-zinc-700 p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {jobsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
          </div>
        ) : jobs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800 text-left text-sm text-zinc-400">
                  <th className="px-4 py-3">Job ID</th>
                  <th className="px-4 py-3">Video ID</th>
                  <th className="px-4 py-3">Calidad</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3">Progreso</th>
                  <th className="px-4 py-3">Creado</th>
                  <th className="px-4 py-3">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30">
                    <td className="px-4 py-3">
                      <span className="font-mono text-sm text-zinc-300">
                        {job.id.slice(0, 8)}...
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-sm text-zinc-300">
                        {job.videoId.slice(0, 8)}...
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-purple-500/20 px-2 py-1 text-xs text-purple-400">
                        {job.qualityLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`flex items-center gap-1 text-sm ${job.statusColor}`}>
                        <StatusIcon status={job.status} />
                        {job.statusLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-zinc-700">
                          <div
                            className={`h-full ${getProgressBarColor(job.status)}`}
                            style={{ width: `${job.progress}%` }}
                          />
                        </div>
                        <span className="text-sm text-zinc-400">{job.progressText}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-zinc-400">{job.createdAt}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {job.canCancel && (
                          <button
                            onClick={() => handleCancelJob(job.id)}
                            disabled={cancelJobMutation.isPending}
                            className="rounded p-1 text-zinc-400 hover:bg-zinc-700 hover:text-red-400"
                            title="Cancelar"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                        {job.canRetry && (
                          <button
                            onClick={() => handleRetryJob(job.id)}
                            disabled={retryJobMutation.isPending}
                            className="rounded p-1 text-zinc-400 hover:bg-zinc-700 hover:text-green-400"
                            title="Reintentar"
                          >
                            <RotateCcw className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="py-12 text-center text-zinc-500">No hay jobs de transcodificación</p>
        )}

        {/* Pagination */}
        {jobsData && jobsData.meta.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-zinc-800 p-4">
            <p className="text-sm text-zinc-400">
              Página {jobsData.meta.page} de {jobsData.meta.totalPages} ({jobsData.meta.total} jobs)
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setFilters((prev) => ({ ...prev, page: (prev.page || 1) - 1 }))}
                disabled={jobsData.meta.page <= 1}
                className="rounded-lg border border-zinc-700 px-3 py-1 text-sm text-zinc-400 hover:bg-zinc-800 disabled:opacity-50"
              >
                Anterior
              </button>
              <button
                onClick={() => setFilters((prev) => ({ ...prev, page: (prev.page || 1) + 1 }))}
                disabled={jobsData.meta.page >= jobsData.meta.totalPages}
                className="rounded-lg border border-zinc-700 px-3 py-1 text-sm text-zinc-400 hover:bg-zinc-800 disabled:opacity-50"
              >
                Siguiente
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Stats Card Component
function StatsCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: number | string;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-zinc-400">{title}</p>
          <p className="mt-1 text-2xl font-bold text-white">{value}</p>
        </div>
        <div className={`rounded-lg bg-gradient-to-br ${color} p-3`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
}

// Worker Card Component
function WorkerCard({ worker }: { worker: ReturnType<typeof mapWorkerToDisplay> }) {
  return (
    <div className="rounded-lg border border-zinc-700 bg-zinc-800/50 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Server className="h-5 w-5 text-zinc-400" />
          <span className="font-medium text-white">{worker.hostname}</span>
        </div>
        <span className={`flex items-center gap-1 text-sm ${worker.statusColor}`}>
          <span className={`h-2 w-2 rounded-full ${worker.status === WorkerStatus.IDLE ? 'bg-green-500' : worker.status === WorkerStatus.BUSY ? 'bg-blue-500' : 'bg-red-500'}`} />
          {worker.statusLabel}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="flex items-center gap-2 text-zinc-400">
          <Cpu className="h-4 w-4" />
          CPU: <span className="text-white">{worker.cpuUsage}</span>
        </div>
        <div className="flex items-center gap-2 text-zinc-400">
          <HardDrive className="h-4 w-4" />
          RAM: <span className="text-white">{worker.memoryUsage}</span>
        </div>
        <div className="flex items-center gap-2 text-zinc-400">
          <CheckCircle className="h-4 w-4" />
          Completados: <span className="text-white">{worker.jobsCompleted}</span>
        </div>
        <div className="flex items-center gap-2 text-zinc-400">
          <XCircle className="h-4 w-4" />
          Fallidos: <span className="text-white">{worker.jobsFailed}</span>
        </div>
      </div>
      {worker.currentJob && (
        <div className="mt-3 rounded bg-zinc-700/50 p-2 text-xs text-zinc-400">
          Job actual: <span className="font-mono text-white">{worker.currentJob.slice(0, 12)}...</span>
        </div>
      )}
    </div>
  );
}

// Status Icon Component
function StatusIcon({ status }: { status: TranscodingStatus }) {
  switch (status) {
    case TranscodingStatus.QUEUED:
      return <Clock className="h-4 w-4" />;
    case TranscodingStatus.PROCESSING:
      return <Loader2 className="h-4 w-4 animate-spin" />;
    case TranscodingStatus.COMPLETED:
      return <CheckCircle className="h-4 w-4" />;
    case TranscodingStatus.FAILED:
      return <XCircle className="h-4 w-4" />;
    case TranscodingStatus.CANCELLED:
      return <AlertCircle className="h-4 w-4" />;
    default:
      return null;
  }
}

// Progress bar color helper
function getProgressBarColor(status: TranscodingStatus): string {
  switch (status) {
    case TranscodingStatus.PROCESSING:
      return 'bg-blue-500';
    case TranscodingStatus.COMPLETED:
      return 'bg-green-500';
    case TranscodingStatus.FAILED:
      return 'bg-red-500';
    case TranscodingStatus.CANCELLED:
      return 'bg-zinc-500';
    default:
      return 'bg-yellow-500';
  }
}
