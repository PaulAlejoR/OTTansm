'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ListTodo,
  Play,
  Pause,
  RefreshCw,
  Trash2,
  Filter,
  ChevronLeft,
  ChevronRight,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Search,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  useJobs,
  useCancelJob,
  useRetryJob,
  useDeleteJob,
} from '@/hooks/useMediaProcessing';
import {
  TranscodingStatus,
  ProcessingJobType,
  JobPriority,
} from '@/types/media-processing.types';

export default function JobsPage() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<string>('');
  const [searchVideoId, setSearchVideoId] = useState('');

  const { data, isLoading, error, refetch } = useJobs({
    page,
    limit: 15,
    status: statusFilter as TranscodingStatus || undefined,
    type: typeFilter as ProcessingJobType || undefined,
    priority: priorityFilter as JobPriority || undefined,
    videoId: searchVideoId || undefined,
  });

  const cancelJob = useCancelJob();
  const retryJob = useRetryJob();
  const deleteJob = useDeleteJob();

  const handleCancel = async (id: string) => {
    if (confirm('¿Cancelar este job?')) {
      await cancelJob.mutateAsync(id);
    }
  };

  const handleRetry = async (id: string) => {
    await retryJob.mutateAsync(id);
  };

  const handleDelete = async (id: string) => {
    if (confirm('¿Eliminar este job? Esta acción no se puede deshacer.')) {
      await deleteJob.mutateAsync(id);
    }
  };

  const getStatusColor = (status: TranscodingStatus) => {
    switch (status) {
      case TranscodingStatus.PROCESSING:
        return 'bg-blue-500/20 text-blue-400';
      case TranscodingStatus.COMPLETED:
        return 'bg-green-500/20 text-green-400';
      case TranscodingStatus.FAILED:
        return 'bg-red-500/20 text-red-400';
      case TranscodingStatus.QUEUED:
        return 'bg-yellow-500/20 text-yellow-400';
      case TranscodingStatus.CANCELLED:
        return 'bg-gray-500/20 text-gray-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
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
        return <X className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: JobPriority) => {
    switch (priority) {
      case JobPriority.URGENT:
        return 'text-red-400';
      case JobPriority.HIGH:
        return 'text-orange-400';
      case JobPriority.NORMAL:
        return 'text-blue-400';
      case JobPriority.LOW:
        return 'text-gray-400';
      default:
        return 'text-gray-400';
    }
  };

  const getTypeLabel = (type: ProcessingJobType) => {
    const labels: Record<string, string> = {
      transcode: 'Transcodificación',
      thumbnail: 'Thumbnail',
      preview: 'Preview',
      analysis: 'Análisis',
      subtitle: 'Subtítulos',
    };
    return labels[type] || type;
  };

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
            <span className="text-white">Jobs</span>
          </div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <ListTodo className="w-7 h-7 text-purple-500" />
            Jobs de Procesamiento
          </h1>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Actualizar
        </button>
      </div>

      {/* Filters */}
      <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-zinc-400" />
            <span className="text-sm text-zinc-400">Filtros:</span>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Buscar por Video ID..."
              value={searchVideoId}
              onChange={(e) => setSearchVideoId(e.target.value)}
              className="bg-zinc-800 text-white rounded-lg pl-10 pr-4 py-2 text-sm border border-zinc-700 focus:border-purple-500 focus:outline-none w-64"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-zinc-800 text-white rounded-lg px-3 py-2 text-sm border border-zinc-700 focus:border-purple-500 focus:outline-none"
          >
            <option value="">Todos los estados</option>
            <option value={TranscodingStatus.QUEUED}>En cola</option>
            <option value={TranscodingStatus.PROCESSING}>Procesando</option>
            <option value={TranscodingStatus.COMPLETED}>Completado</option>
            <option value={TranscodingStatus.FAILED}>Fallido</option>
            <option value={TranscodingStatus.CANCELLED}>Cancelado</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-zinc-800 text-white rounded-lg px-3 py-2 text-sm border border-zinc-700 focus:border-purple-500 focus:outline-none"
          >
            <option value="">Todos los tipos</option>
            <option value={ProcessingJobType.TRANSCODE}>Transcodificación</option>
            <option value={ProcessingJobType.THUMBNAIL}>Thumbnail</option>
            <option value={ProcessingJobType.PREVIEW}>Preview</option>
            <option value={ProcessingJobType.ANALYSIS}>Análisis</option>
            <option value={ProcessingJobType.SUBTITLE}>Subtítulos</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="bg-zinc-800 text-white rounded-lg px-3 py-2 text-sm border border-zinc-700 focus:border-purple-500 focus:outline-none"
          >
            <option value="">Todas las prioridades</option>
            <option value={JobPriority.URGENT}>Urgente</option>
            <option value={JobPriority.HIGH}>Alta</option>
            <option value={JobPriority.NORMAL}>Normal</option>
            <option value={JobPriority.LOW}>Baja</option>
          </select>
        </div>
      </div>

      {/* Jobs Table */}
      <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-8 h-8 animate-spin text-purple-500" />
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-400">
            Error al cargar jobs
          </div>
        ) : data?.jobs && data.jobs.length > 0 ? (
          <table className="w-full">
            <thead className="bg-zinc-800/50">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">ID</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Video</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Tipo</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Estado</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Progreso</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Prioridad</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Intentos</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Creado</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-zinc-400">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {data.jobs.map((job) => (
                <tr key={job.id} className="hover:bg-zinc-800/30">
                  <td className="px-4 py-3 text-sm text-zinc-300 font-mono">
                    {job.id.slice(0, 8)}...
                  </td>
                  <td className="px-4 py-3 text-sm text-zinc-300 font-mono">
                    {job.videoId.slice(0, 8)}...
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-white">
                      {getTypeLabel(job.type)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
                      {getStatusIcon(job.status)}
                      {job.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-zinc-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            job.status === TranscodingStatus.COMPLETED
                              ? 'bg-green-500'
                              : job.status === TranscodingStatus.FAILED
                              ? 'bg-red-500'
                              : 'bg-blue-500'
                          }`}
                          style={{ width: `${job.progress}%` }}
                        />
                      </div>
                      <span className="text-sm text-zinc-400">{job.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-sm font-medium capitalize ${getPriorityColor(job.priority)}`}>
                      {job.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-zinc-400">
                    {job.attempts}/{job.maxAttempts}
                  </td>
                  <td className="px-4 py-3 text-sm text-zinc-400">
                    {new Date(job.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/admin/procesamiento/jobs/${job.id}`}
                        className="p-1.5 hover:bg-zinc-700 rounded-lg transition-colors"
                        title="Ver detalles"
                      >
                        <Eye className="w-4 h-4 text-zinc-400" />
                      </Link>
                      {job.status === TranscodingStatus.PROCESSING || job.status === TranscodingStatus.QUEUED ? (
                        <button
                          onClick={() => handleCancel(job.id)}
                          className="p-1.5 hover:bg-zinc-700 rounded-lg transition-colors"
                          title="Cancelar"
                        >
                          <Pause className="w-4 h-4 text-yellow-400" />
                        </button>
                      ) : null}
                      {job.status === TranscodingStatus.FAILED && (
                        <button
                          onClick={() => handleRetry(job.id)}
                          className="p-1.5 hover:bg-zinc-700 rounded-lg transition-colors"
                          title="Reintentar"
                        >
                          <RotateCcw className="w-4 h-4 text-blue-400" />
                        </button>
                      )}
                      {(job.status === TranscodingStatus.COMPLETED || 
                        job.status === TranscodingStatus.FAILED ||
                        job.status === TranscodingStatus.CANCELLED) && (
                        <button
                          onClick={() => handleDelete(job.id)}
                          className="p-1.5 hover:bg-zinc-700 rounded-lg transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-12 text-zinc-400">
            <ListTodo className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No hay jobs que coincidan con los filtros</p>
          </div>
        )}

        {/* Pagination */}
        {data && data.totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-800">
            <div className="text-sm text-zinc-400">
              Página {page} de {data.totalPages} ({data.total} jobs)
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 hover:bg-zinc-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPage(p => Math.min(data.totalPages, p + 1))}
                disabled={page === data.totalPages}
                className="p-2 hover:bg-zinc-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
