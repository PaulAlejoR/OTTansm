'use client';

import Link from 'next/link';
import {
  ListOrdered,
  RefreshCw,
  Pause,
  Play,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Layers,
  Zap,
} from 'lucide-react';
import { useQueues, usePauseQueue, useResumeQueue } from '@/hooks/useMediaProcessing';
import { JobPriority } from '@/types/media-processing.types';

export default function QueuesPage() {
  const { data: queues, isLoading, error, refetch } = useQueues();
  const pauseQueue = usePauseQueue();
  const resumeQueue = useResumeQueue();

  const handlePauseQueue = async (id: string) => {
    if (confirm('¿Pausar esta cola? Los jobs en proceso continuarán, pero no se iniciarán nuevos.')) {
      await pauseQueue.mutateAsync(id);
    }
  };

  const handleResumeQueue = async (id: string) => {
    await resumeQueue.mutateAsync(id);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case JobPriority.URGENT:
        return 'text-red-400 bg-red-500/20 border-red-500/30';
      case JobPriority.HIGH:
        return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
      case JobPriority.NORMAL:
        return 'text-blue-400 bg-blue-500/20 border-blue-500/30';
      case JobPriority.LOW:
        return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
      default:
        return 'text-zinc-400 bg-zinc-500/20 border-zinc-500/30';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case JobPriority.URGENT:
        return <Zap className="w-4 h-4" />;
      case JobPriority.HIGH:
        return <AlertTriangle className="w-4 h-4" />;
      case JobPriority.NORMAL:
        return <Layers className="w-4 h-4" />;
      case JobPriority.LOW:
        return <Clock className="w-4 h-4" />;
      default:
        return <Layers className="w-4 h-4" />;
    }
  };

  // Calculate totals
  const totalWaiting = queues?.reduce((acc, q) => acc + (q.waiting || 0), 0) || 0;
  const totalActive = queues?.reduce((acc, q) => acc + (q.active || 0), 0) || 0;
  const totalCompleted = queues?.reduce((acc, q) => acc + (q.completed || 0), 0) || 0;
  const totalFailed = queues?.reduce((acc, q) => acc + (q.failed || 0), 0) || 0;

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
            <span className="text-white">Colas</span>
          </div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <ListOrdered className="w-7 h-7 text-purple-500" />
            Colas de Procesamiento
          </h1>
          <p className="text-zinc-400 mt-1">
            Gestiona las colas de jobs por prioridad
          </p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Actualizar
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-500/20 rounded-lg">
              <Clock className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-400">En espera</p>
              <p className="text-2xl font-bold text-white">{totalWaiting}</p>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <RefreshCw className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-400">Activos</p>
              <p className="text-2xl font-bold text-white">{totalActive}</p>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-400">Completados</p>
              <p className="text-2xl font-bold text-white">{totalCompleted}</p>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-500/20 rounded-lg">
              <XCircle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-400">Fallidos</p>
              <p className="text-2xl font-bold text-white">{totalFailed}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Queues */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="w-8 h-8 animate-spin text-purple-500" />
        </div>
      ) : error ? (
        <div className="text-center py-12 text-red-400">
          Error al cargar colas
        </div>
      ) : queues && queues.length > 0 ? (
        <div className="space-y-4">
          {queues.map((queue) => (
            <div
              key={queue.id}
              className={`bg-zinc-900/50 rounded-xl border p-6 transition-colors ${
                queue.isPaused ? 'border-yellow-500/30 bg-yellow-500/5' : 'border-zinc-800'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg border ${getPriorityColor(queue.priority || 'normal')}`}>
                    {getPriorityIcon(queue.priority || 'normal')}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold text-white">{queue.name}</h3>
                      {queue.isPaused && (
                        <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 text-xs rounded-full border border-yellow-500/30">
                          Pausada
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-zinc-400">
                      Prioridad: <span className="capitalize">{queue.priority || 'normal'}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {queue.isPaused ? (
                    <button
                      onClick={() => queue.id && handleResumeQueue(queue.id)}
                      disabled={resumeQueue.isPending || !queue.id}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                    >
                      <Play className="w-4 h-4" />
                      Reanudar
                    </button>
                  ) : (
                    <button
                      onClick={() => queue.id && handlePauseQueue(queue.id)}
                      disabled={pauseQueue.isPending || !queue.id}
                      className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors"
                    >
                      <Pause className="w-4 h-4" />
                      Pausar
                    </button>
                  )}
                </div>
              </div>

              {/* Queue Stats */}
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-zinc-800/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-zinc-400">En espera</span>
                    <Clock className="w-4 h-4 text-yellow-400" />
                  </div>
                  <p className="text-2xl font-bold text-yellow-400">{queue.waiting || 0}</p>
                </div>
                <div className="bg-zinc-800/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-zinc-400">Activos</span>
                    <RefreshCw className="w-4 h-4 text-blue-400" />
                  </div>
                  <p className="text-2xl font-bold text-blue-400">{queue.active || 0}</p>
                </div>
                <div className="bg-zinc-800/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-zinc-400">Completados</span>
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  </div>
                  <p className="text-2xl font-bold text-green-400">{queue.completed || 0}</p>
                </div>
                <div className="bg-zinc-800/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-zinc-400">Fallidos</span>
                    <XCircle className="w-4 h-4 text-red-400" />
                  </div>
                  <p className="text-2xl font-bold text-red-400">{queue.failed || 0}</p>
                </div>
              </div>

              {/* Processing Rate */}
              {queue.processingRate && (
                <div className="mt-4 pt-4 border-t border-zinc-800">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">Tasa de procesamiento</span>
                    <span className="text-white font-medium">
                      {queue.processingRate} jobs/min
                    </span>
                  </div>
                </div>
              )}

              {/* Progress visualization */}
              {queue.waiting > 0 && (
                <div className="mt-4">
                  <div className="h-2 bg-zinc-700 rounded-full overflow-hidden flex">
                    {queue.completed > 0 && (
                      <div 
                        className="h-full bg-green-500"
                        style={{ 
                          width: `${(queue.completed / (queue.completed + queue.waiting + queue.active)) * 100}%` 
                        }}
                      />
                    )}
                    {queue.active > 0 && (
                      <div 
                        className="h-full bg-blue-500"
                        style={{ 
                          width: `${(queue.active / (queue.completed + queue.waiting + queue.active)) * 100}%` 
                        }}
                      />
                    )}
                    {queue.waiting > 0 && (
                      <div 
                        className="h-full bg-yellow-500"
                        style={{ 
                          width: `${(queue.waiting / (queue.completed + queue.waiting + queue.active)) * 100}%` 
                        }}
                      />
                    )}
                  </div>
                  <div className="flex items-center justify-center gap-4 mt-2 text-xs">
                    <span className="flex items-center gap-1 text-green-400">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Completados
                    </span>
                    <span className="flex items-center gap-1 text-blue-400">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      Activos
                    </span>
                    <span className="flex items-center gap-1 text-yellow-400">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                      En espera
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-zinc-900/50 rounded-xl border border-zinc-800">
          <ListOrdered className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
          <h3 className="text-lg font-medium text-white mb-2">No hay colas activas</h3>
          <p className="text-zinc-400">
            Las colas se crearán automáticamente cuando se agreguen jobs
          </p>
        </div>
      )}

      {/* Queue Info */}
      <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-yellow-500" />
          Sobre las Colas de Prioridad
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-white mb-3">Niveles de Prioridad</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-6 h-6 bg-red-500/20 text-red-400 rounded">
                  <Zap className="w-3 h-3" />
                </span>
                <div>
                  <p className="text-sm text-white font-medium">Urgente</p>
                  <p className="text-xs text-zinc-400">Se procesa inmediatamente, interrumpe otros jobs</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-6 h-6 bg-orange-500/20 text-orange-400 rounded">
                  <AlertTriangle className="w-3 h-3" />
                </span>
                <div>
                  <p className="text-sm text-white font-medium">Alta</p>
                  <p className="text-xs text-zinc-400">Se procesa antes que jobs normales</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-6 h-6 bg-blue-500/20 text-blue-400 rounded">
                  <Layers className="w-3 h-3" />
                </span>
                <div>
                  <p className="text-sm text-white font-medium">Normal</p>
                  <p className="text-xs text-zinc-400">Prioridad por defecto para jobs regulares</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-6 h-6 bg-gray-500/20 text-gray-400 rounded">
                  <Clock className="w-3 h-3" />
                </span>
                <div>
                  <p className="text-sm text-white font-medium">Baja</p>
                  <p className="text-xs text-zinc-400">Se procesa cuando no hay otros jobs pendientes</p>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium text-white mb-3">Pausar una Cola</h3>
            <p className="text-sm text-zinc-400 mb-3">
              Al pausar una cola:
            </p>
            <ul className="text-sm text-zinc-400 space-y-1 list-disc list-inside">
              <li>Los jobs en proceso continuarán hasta completarse</li>
              <li>No se iniciarán nuevos jobs de esa cola</li>
              <li>Los jobs existentes permanecerán en espera</li>
              <li>Puedes reanudar la cola en cualquier momento</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
