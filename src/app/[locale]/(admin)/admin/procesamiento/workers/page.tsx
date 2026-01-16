'use client';

import Link from 'next/link';
import {
  Server,
  RefreshCw,
  Activity,
  Cpu,
  HardDrive,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Pause,
  Play,
} from 'lucide-react';
import { useWorkers } from '@/hooks/useMediaProcessing';

type WorkerStatus = 'idle' | 'processing' | 'paused' | 'offline' | 'error' | 'busy';

export default function WorkersPage() {
  const { data: workers, isLoading, error, refetch } = useWorkers();

  const getStatusColor = (status?: WorkerStatus) => {
    switch (status) {
      case 'idle':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'processing':
      case 'busy':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'paused':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'offline':
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'error':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusIcon = (status?: WorkerStatus) => {
    switch (status) {
      case 'idle':
        return <CheckCircle className="w-4 h-4" />;
      case 'processing':
      case 'busy':
        return <RefreshCw className="w-4 h-4 animate-spin" />;
      case 'paused':
        return <Pause className="w-4 h-4" />;
      case 'offline':
        return <XCircle className="w-4 h-4" />;
      case 'error':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getStatusLabel = (status?: WorkerStatus) => {
    switch (status) {
      case 'idle':
        return 'Disponible';
      case 'processing':
        return 'Procesando';
      case 'busy':
        return 'Ocupado';
      case 'paused':
        return 'Pausado';
      case 'offline':
        return 'Desconectado';
      case 'error':
        return 'Error';
      default:
        return status || 'Desconocido';
    }
  };

  // Calculate totals
  const totalWorkers = workers?.length || 0;
  const activeWorkers = workers?.filter(w => w.status === 'processing').length || 0;
  const idleWorkers = workers?.filter(w => w.status === 'idle').length || 0;
  const errorWorkers = workers?.filter(w => w.status === 'error' || w.status === 'offline').length || 0;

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
            <span className="text-white">Workers</span>
          </div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Server className="w-7 h-7 text-purple-500" />
            Workers de Procesamiento
          </h1>
          <p className="text-zinc-400 mt-1">
            Monitorea el estado de los workers que procesan los jobs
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

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Server className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-400">Total Workers</p>
              <p className="text-2xl font-bold text-white">{totalWorkers}</p>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <RefreshCw className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-400">Procesando</p>
              <p className="text-2xl font-bold text-white">{activeWorkers}</p>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-400">Disponibles</p>
              <p className="text-2xl font-bold text-white">{idleWorkers}</p>
            </div>
          </div>
        </div>
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-500/20 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-zinc-400">Con Errores</p>
              <p className="text-2xl font-bold text-white">{errorWorkers}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Workers List */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="w-8 h-8 animate-spin text-purple-500" />
        </div>
      ) : error ? (
        <div className="text-center py-12 text-red-400">
          Error al cargar workers
        </div>
      ) : workers && workers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workers.map((worker) => (
            <div
              key={worker.id}
              className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6 hover:border-zinc-700 transition-colors"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    worker.status === 'processing' 
                      ? 'bg-blue-500/20' 
                      : worker.status === 'idle'
                      ? 'bg-green-500/20'
                      : 'bg-zinc-700'
                  }`}>
                    <Server className={`w-5 h-5 ${
                      worker.status === 'processing' 
                        ? 'text-blue-400' 
                        : worker.status === 'idle'
                        ? 'text-green-400'
                        : 'text-zinc-400'
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{worker.name || worker.id}</h3>
                    <p className="text-xs text-zinc-500">{worker.hostname || 'N/A'}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(worker.status)}`}>
                  {getStatusIcon(worker.status)}
                  {getStatusLabel(worker.status)}
                </span>
              </div>

              {/* Current Job */}
              {worker.currentJobId && (
                <div className="mb-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <p className="text-xs text-blue-400 mb-1">Procesando:</p>
                  <Link
                    href={`/admin/procesamiento/jobs/${worker.currentJobId}`}
                    className="text-sm text-white hover:text-blue-300 font-mono"
                  >
                    {worker.currentJobId.slice(0, 12)}...
                  </Link>
                </div>
              )}

              {/* Resources */}
              <div className="space-y-3 mb-4">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="flex items-center gap-1 text-zinc-400">
                      <Cpu className="w-3 h-3" />
                      CPU
                    </span>
                    <span className="text-white">{worker.cpuUsage || 0}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        (worker.cpuUsage || 0) > 80 
                          ? 'bg-red-500' 
                          : (worker.cpuUsage || 0) > 60 
                          ? 'bg-yellow-500' 
                          : 'bg-green-500'
                      }`}
                      style={{ width: `${worker.cpuUsage || 0}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="flex items-center gap-1 text-zinc-400">
                      <HardDrive className="w-3 h-3" />
                      Memoria
                    </span>
                    <span className="text-white">{worker.memoryUsage || 0}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        (worker.memoryUsage || 0) > 80 
                          ? 'bg-red-500' 
                          : (worker.memoryUsage || 0) > 60 
                          ? 'bg-yellow-500' 
                          : 'bg-blue-500'
                      }`}
                      style={{ width: `${worker.memoryUsage || 0}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-zinc-800">
                <div className="text-center">
                  <p className="text-xs text-zinc-500">Completados</p>
                  <p className="text-sm font-bold text-green-400">
                    {worker.completedJobs || 0}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-zinc-500">Fallidos</p>
                  <p className="text-sm font-bold text-red-400">
                    {worker.failedJobs || 0}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-zinc-500">Uptime</p>
                  <p className="text-sm font-bold text-zinc-300">
                    {worker.uptime ? `${Math.floor(worker.uptime / 3600)}h` : 'N/A'}
                  </p>
                </div>
              </div>

              {/* Last Seen */}
              <div className="mt-4 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Última vez visto
                </span>
                <span>
                  {worker.lastSeen 
                    ? new Date(worker.lastSeen).toLocaleString()
                    : 'N/A'
                  }
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-zinc-900/50 rounded-xl border border-zinc-800">
          <Server className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
          <h3 className="text-lg font-medium text-white mb-2">No hay workers</h3>
          <p className="text-zinc-400">
            Los workers se registrarán automáticamente cuando inicien
          </p>
        </div>
      )}

      {/* Worker Info */}
      <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-purple-500" />
          Información sobre Workers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-white mb-2">¿Qué son los workers?</h3>
            <p className="text-sm text-zinc-400">
              Los workers son procesos que ejecutan las tareas de procesamiento de video
              (transcodificación, generación de thumbnails, etc.). Se ejecutan en paralelo
              para procesar múltiples jobs simultáneamente.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-white mb-2">Estados de Workers</h3>
            <ul className="text-sm text-zinc-400 space-y-1">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <strong className="text-green-400">Disponible:</strong> Listo para procesar
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <strong className="text-blue-400">Procesando:</strong> Ejecutando un job
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                <strong className="text-yellow-400">Pausado:</strong> Temporalmente detenido
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                <strong className="text-gray-400">Desconectado:</strong> No responde
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
