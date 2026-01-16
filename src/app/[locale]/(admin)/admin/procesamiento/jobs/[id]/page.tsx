'use client';

import { use } from 'react';
import Link from 'next/link';
import {
  ListTodo,
  ChevronLeft,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  RotateCcw,
  Trash2,
  Pause,
  Video,
  Settings,
  Terminal,
  Timer,
  X,
} from 'lucide-react';
import {
  useJob,
  useCancelJob,
  useRetryJob,
  useDeleteJob,
} from '@/hooks/useMediaProcessing';
import { TranscodingStatus } from '@/types/media-processing.types';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function JobDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { data: job, isLoading, error, refetch } = useJob(id);
  const cancelJob = useCancelJob();
  const retryJob = useRetryJob();
  const deleteJob = useDeleteJob();

  const handleCancel = async () => {
    if (confirm('¿Cancelar este job?')) {
      await cancelJob.mutateAsync(id);
    }
  };

  const handleRetry = async () => {
    await retryJob.mutateAsync(id);
  };

  const handleDelete = async () => {
    if (confirm('¿Eliminar este job? Esta acción no se puede deshacer.')) {
      await deleteJob.mutateAsync(id);
    }
  };

  const getStatusColor = (status: TranscodingStatus) => {
    switch (status) {
      case TranscodingStatus.PROCESSING:
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case TranscodingStatus.COMPLETED:
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case TranscodingStatus.FAILED:
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case TranscodingStatus.QUEUED:
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case TranscodingStatus.CANCELLED:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusIcon = (status: TranscodingStatus) => {
    switch (status) {
      case TranscodingStatus.PROCESSING:
        return <RefreshCw className="w-5 h-5 animate-spin" />;
      case TranscodingStatus.COMPLETED:
        return <CheckCircle className="w-5 h-5" />;
      case TranscodingStatus.FAILED:
        return <XCircle className="w-5 h-5" />;
      case TranscodingStatus.QUEUED:
        return <Clock className="w-5 h-5" />;
      case TranscodingStatus.CANCELLED:
        return <X className="w-5 h-5" />;
      default:
        return <AlertTriangle className="w-5 h-5" />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <RefreshCw className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="text-center py-12">
        <XCircle className="w-12 h-12 mx-auto mb-3 text-red-500" />
        <h2 className="text-xl font-bold text-white mb-2">Job no encontrado</h2>
        <Link href="/admin/procesamiento/jobs" className="text-purple-400 hover:underline">
          Volver a Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-zinc-400 mb-2">
            <Link href="/admin/procesamiento" className="hover:text-white">
              Procesamiento
            </Link>
            <span>/</span>
            <Link href="/admin/procesamiento/jobs" className="hover:text-white">
              Jobs
            </Link>
            <span>/</span>
            <span className="text-white">{job.id.slice(0, 8)}...</span>
          </div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <ListTodo className="w-7 h-7 text-purple-500" />
            Detalle del Job
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Actualizar
          </button>
          {(job.status === TranscodingStatus.PROCESSING || job.status === TranscodingStatus.QUEUED) && (
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors"
            >
              <Pause className="w-4 h-4" />
              Cancelar
            </button>
          )}
          {job.status === TranscodingStatus.FAILED && (
            <button
              onClick={handleRetry}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reintentar
            </button>
          )}
          {(job.status === TranscodingStatus.COMPLETED || 
            job.status === TranscodingStatus.FAILED ||
            job.status === TranscodingStatus.CANCELLED) && (
            <button
              onClick={handleDelete}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Eliminar
            </button>
          )}
        </div>
      </div>

      {/* Status Banner */}
      <div className={`rounded-xl border p-4 ${getStatusColor(job.status)}`}>
        <div className="flex items-center gap-3">
          {getStatusIcon(job.status)}
          <div>
            <h3 className="font-bold text-lg capitalize">{job.status}</h3>
            {job.status === TranscodingStatus.PROCESSING && (
              <p>El job está siendo procesado actualmente</p>
            )}
            {job.status === TranscodingStatus.QUEUED && (
              <p>El job está en cola esperando ser procesado</p>
            )}
            {job.status === TranscodingStatus.COMPLETED && (
              <p>El job se completó exitosamente</p>
            )}
            {job.status === TranscodingStatus.FAILED && (
              <p>El job falló durante el procesamiento</p>
            )}
            {job.status === TranscodingStatus.CANCELLED && (
              <p>El job fue cancelado manualmente</p>
            )}
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-sm mb-1">
            <span>Progreso</span>
            <span>{job.progress}%</span>
          </div>
          <div className="w-full h-3 bg-black/20 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                job.status === TranscodingStatus.COMPLETED
                  ? 'bg-green-500'
                  : job.status === TranscodingStatus.FAILED
                  ? 'bg-red-500'
                  : 'bg-blue-500'
              }`}
              style={{ width: `${job.progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Job Info */}
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Video className="w-5 h-5 text-purple-500" />
            Información del Job
          </h2>
          <dl className="space-y-4">
            <div className="flex justify-between">
              <dt className="text-zinc-400">ID</dt>
              <dd className="text-white font-mono text-sm">{job.id}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-400">Video ID</dt>
              <dd className="text-white font-mono text-sm">{job.videoId}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-400">Tipo</dt>
              <dd className="text-white capitalize">{job.type}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-400">Prioridad</dt>
              <dd className="text-white capitalize">{job.priority}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-400">Intentos</dt>
              <dd className="text-white">{job.attempts} / {job.maxAttempts}</dd>
            </div>
            {job.workerId && (
              <div className="flex justify-between">
                <dt className="text-zinc-400">Worker</dt>
                <dd className="text-white font-mono text-sm">{job.workerId}</dd>
              </div>
            )}
          </dl>
        </div>

        {/* Timestamps */}
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Timer className="w-5 h-5 text-purple-500" />
            Tiempos
          </h2>
          <dl className="space-y-4">
            <div className="flex justify-between">
              <dt className="text-zinc-400">Creado</dt>
              <dd className="text-white">
                {new Date(job.createdAt).toLocaleString()}
              </dd>
            </div>
            {job.startedAt && (
              <div className="flex justify-between">
                <dt className="text-zinc-400">Iniciado</dt>
                <dd className="text-white">
                  {new Date(job.startedAt).toLocaleString()}
                </dd>
              </div>
            )}
            {job.completedAt && (
              <div className="flex justify-between">
                <dt className="text-zinc-400">Completado</dt>
                <dd className="text-white">
                  {new Date(job.completedAt).toLocaleString()}
                </dd>
              </div>
            )}
            {job.startedAt && job.completedAt && (
              <div className="flex justify-between">
                <dt className="text-zinc-400">Duración</dt>
                <dd className="text-white">
                  {Math.round(
                    (new Date(job.completedAt).getTime() - new Date(job.startedAt).getTime()) / 1000
                  )}s
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {/* Input Settings */}
      {job.input && (
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5 text-purple-500" />
            Configuración de Entrada
          </h2>
          <pre className="bg-zinc-800 rounded-lg p-4 overflow-auto text-sm text-zinc-300">
            {JSON.stringify(job.input, null, 2)}
          </pre>
        </div>
      )}

      {/* Output */}
      {job.output && (
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-500" />
            Resultado
          </h2>
          <pre className="bg-zinc-800 rounded-lg p-4 overflow-auto text-sm text-zinc-300">
            {JSON.stringify(job.output, null, 2)}
          </pre>
        </div>
      )}

      {/* Error */}
      {job.error && (
        <div className="bg-zinc-900/50 rounded-xl border border-red-500/30 p-6">
          <h2 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
            <Terminal className="w-5 h-5" />
            Error
          </h2>
          <div className="bg-red-500/10 rounded-lg p-4">
            <p className="text-red-300 font-mono text-sm">{job.error.message}</p>
            {job.error.code && (
              <p className="text-red-400 text-xs mt-2">Código: {job.error.code}</p>
            )}
            {job.error.stack && (
              <pre className="mt-3 text-xs text-red-400/70 overflow-auto">
                {job.error.stack}
              </pre>
            )}
          </div>
        </div>
      )}

      {/* Back Link */}
      <Link
        href="/admin/procesamiento/jobs"
        className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Volver a Jobs
      </Link>
    </div>
  );
}
