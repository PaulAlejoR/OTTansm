'use client';

import Link from 'next/link';
import {
  Cog,
  Play,
  Pause,
  CheckCircle,
  XCircle,
  Clock,
  RefreshCw,
  Server,
  Layers,
  ListTodo,
  Activity,
  TrendingUp,
} from 'lucide-react';
import { useJobs, useQueues, useWorkers } from '@/hooks/useMediaProcessing';
import { TranscodingStatus } from '@/types/media-processing.types';

export default function MediaProcessingPage() {
  const { data: jobsData, isLoading: jobsLoading } = useJobs({ limit: 100 });
  const { data: queues, isLoading: queuesLoading } = useQueues();
  const { data: workers, isLoading: workersLoading } = useWorkers();

  const isLoading = jobsLoading || queuesLoading || workersLoading;

  // Stats
  const totalJobs = jobsData?.total || 0;
  const activeJobs = jobsData?.jobs?.filter(j => j.status === TranscodingStatus.PROCESSING).length || 0;
  const queuedJobs = jobsData?.jobs?.filter(j => j.status === TranscodingStatus.QUEUED).length || 0;
  const failedJobs = jobsData?.jobs?.filter(j => j.status === TranscodingStatus.FAILED).length || 0;

  const totalQueued = queues?.reduce((acc, q) => acc + q.waiting, 0) || 0;
  const totalActive = queues?.reduce((acc, q) => acc + q.active, 0) || 0;
  const activeWorkers = workers?.filter(w => w.isActive).length || 0;

  const stats = [
    {
      name: 'Jobs Activos',
      value: activeJobs,
      icon: Play,
      color: 'from-green-600 to-emerald-600',
      href: '/admin/procesamiento/jobs?status=processing',
    },
    {
      name: 'En Cola',
      value: totalQueued,
      icon: Clock,
      color: 'from-yellow-600 to-orange-600',
      href: '/admin/procesamiento/colas',
    },
    {
      name: 'Workers Activos',
      value: activeWorkers,
      icon: Server,
      color: 'from-blue-600 to-cyan-600',
      href: '/admin/procesamiento/workers',
    },
    {
      name: 'Jobs Fallidos',
      value: failedJobs,
      icon: XCircle,
      color: 'from-red-600 to-pink-600',
      href: '/admin/procesamiento/jobs?status=failed',
    },
  ];

  const sections = [
    {
      title: 'Jobs de Procesamiento',
      description: 'Gestiona tareas de transcodificación, thumbnails y análisis',
      icon: ListTodo,
      href: '/admin/procesamiento/jobs',
      color: 'text-purple-400',
    },
    {
      title: 'Pipelines',
      description: 'Configura flujos de procesamiento automatizados',
      icon: Layers,
      href: '/admin/procesamiento/pipelines',
      color: 'text-blue-400',
    },
    {
      title: 'Workers',
      description: 'Monitorea servidores de procesamiento',
      icon: Server,
      href: '/admin/procesamiento/workers',
      color: 'text-green-400',
    },
    {
      title: 'Colas',
      description: 'Administra colas de procesamiento',
      icon: Activity,
      href: '/admin/procesamiento/colas',
      color: 'text-yellow-400',
    },
  ];

  const getStatusColor = (status: TranscodingStatus) => {
    switch (status) {
      case TranscodingStatus.PROCESSING:
        return 'text-blue-400 bg-blue-400/10';
      case TranscodingStatus.COMPLETED:
        return 'text-green-400 bg-green-400/10';
      case TranscodingStatus.FAILED:
        return 'text-red-400 bg-red-400/10';
      case TranscodingStatus.QUEUED:
        return 'text-yellow-400 bg-yellow-400/10';
      case TranscodingStatus.CANCELLED:
        return 'text-gray-400 bg-gray-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getStatusIcon = (status: TranscodingStatus) => {
    switch (status) {
      case TranscodingStatus.PROCESSING:
        return <RefreshCw className="w-4 h-4 animate-spin" />;
      case TranscodingStatus.COMPLETED:
        return <CheckCircle className="w-4 h-4" />;
      case TranscodingStatus.FAILED:
        return <XCircle className="w-4 h-4" />;
      case TranscodingStatus.QUEUED:
        return <Clock className="w-4 h-4" />;
      case TranscodingStatus.CANCELLED:
        return <Pause className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Cog className="w-8 h-8 text-purple-500" />
            Procesamiento de Media
          </h1>
          <p className="mt-1 text-zinc-400">
            Gestión de transcodificación, thumbnails y análisis de video
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.name}
            href={stat.href}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:border-zinc-700"
          >
            <div className="flex items-center justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${stat.color} p-3`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              {isLoading && <RefreshCw className="h-4 w-4 animate-spin text-zinc-500" />}
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">
                {isLoading ? '...' : stat.value.toLocaleString()}
              </p>
              <p className="text-sm text-zinc-400">{stat.name}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Queue Status */}
      {queues && queues.length > 0 && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-purple-400" />
            Estado de las Colas
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {queues.map((queue) => (
              <div
                key={queue.name}
                className={`rounded-lg border p-4 ${
                  queue.paused ? 'border-yellow-500/30 bg-yellow-500/5' : 'border-zinc-700 bg-zinc-800/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-white capitalize">{queue.name}</h3>
                  {queue.paused && (
                    <span className="text-xs px-2 py-1 rounded bg-yellow-500/20 text-yellow-400">
                      Pausada
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-sm">
                  <div>
                    <p className="text-yellow-400 font-bold">{queue.waiting}</p>
                    <p className="text-zinc-500 text-xs">Esperando</p>
                  </div>
                  <div>
                    <p className="text-blue-400 font-bold">{queue.active}</p>
                    <p className="text-zinc-500 text-xs">Activos</p>
                  </div>
                  <div>
                    <p className="text-green-400 font-bold">{queue.completed}</p>
                    <p className="text-zinc-500 text-xs">Completados</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sections */}
      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((section) => (
          <Link
            key={section.title}
            href={section.href}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
          >
            <section.icon className={`h-8 w-8 ${section.color}`} />
            <h3 className="mt-3 font-semibold text-white">{section.title}</h3>
            <p className="mt-1 text-sm text-zinc-400">{section.description}</p>
          </Link>
        ))}
      </div>

      {/* Recent Jobs */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-400" />
            Jobs Recientes
          </h2>
          <Link
            href="/admin/procesamiento/jobs"
            className="text-sm text-purple-400 hover:text-purple-300"
          >
            Ver todos →
          </Link>
        </div>

        {jobsLoading ? (
          <div className="flex items-center justify-center py-8">
            <RefreshCw className="w-6 h-6 animate-spin text-purple-500" />
          </div>
        ) : jobsData?.jobs && jobsData.jobs.length > 0 ? (
          <div className="space-y-3">
            {jobsData.jobs.slice(0, 5).map((job) => (
              <div
                key={job.id}
                className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50 border border-zinc-700"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${getStatusColor(job.status)}`}>
                    {getStatusIcon(job.status)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      {job.type} - {job.videoId.slice(0, 8)}...
                    </p>
                    <p className="text-xs text-zinc-400">
                      Prioridad: {job.priority} | Intentos: {job.attempts}/{job.maxAttempts}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{job.progress}%</p>
                  <p className="text-xs text-zinc-500">
                    {new Date(job.createdAt).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-zinc-400">
            <ListTodo className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No hay jobs recientes</p>
          </div>
        )}
      </div>
    </div>
  );
}
