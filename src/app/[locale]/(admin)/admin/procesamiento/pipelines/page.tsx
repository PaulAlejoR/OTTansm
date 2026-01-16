'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  GitBranch,
  Plus,
  Edit,
  Trash2,
  RefreshCw,
  Eye,
  Play,
  ChevronRight,
  Settings,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import {
  usePipelines,
  useDeletePipeline,
} from '@/hooks/useMediaProcessing';

export default function PipelinesPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const { data, isLoading, error, refetch } = usePipelines();
  const deletePipeline = useDeletePipeline();

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`¿Eliminar el pipeline "${name}"? Esta acción no se puede deshacer.`)) {
      await deletePipeline.mutateAsync(id);
    }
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
            <span className="text-white">Pipelines</span>
          </div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <GitBranch className="w-7 h-7 text-purple-500" />
            Pipelines de Procesamiento
          </h1>
          <p className="text-zinc-400 mt-1">
            Configura flujos de procesamiento para diferentes tipos de contenido
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => refetch()}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Actualizar
          </button>
          <Link
            href="/admin/procesamiento/pipelines/nuevo"
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nuevo Pipeline
          </Link>
        </div>
      </div>

      {/* Pipeline Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="w-8 h-8 animate-spin text-purple-500" />
        </div>
      ) : error ? (
        <div className="text-center py-12 text-red-400">
          Error al cargar pipelines
        </div>
      ) : data && data.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.map((pipeline) => (
            <div
              key={pipeline.id}
              className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${pipeline.isActive ? 'bg-green-500/20' : 'bg-zinc-700'}`}>
                    <GitBranch className={`w-5 h-5 ${pipeline.isActive ? 'text-green-400' : 'text-zinc-400'}`} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{pipeline.name}</h3>
                    <span className={`text-xs ${pipeline.isActive ? 'text-green-400' : 'text-zinc-500'}`}>
                      {pipeline.isActive ? 'Activo' : 'Inactivo'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Link
                    href={`/admin/procesamiento/pipelines/${pipeline.id}`}
                    className="p-1.5 hover:bg-zinc-700 rounded-lg transition-colors"
                    title="Ver detalles"
                  >
                    <Eye className="w-4 h-4 text-zinc-400" />
                  </Link>
                  <Link
                    href={`/admin/procesamiento/pipelines/${pipeline.id}/editar`}
                    className="p-1.5 hover:bg-zinc-700 rounded-lg transition-colors"
                    title="Editar"
                  >
                    <Edit className="w-4 h-4 text-zinc-400" />
                  </Link>
                  <button
                    onClick={() => handleDelete(pipeline.id, pipeline.name)}
                    className="p-1.5 hover:bg-zinc-700 rounded-lg transition-colors"
                    title="Eliminar"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>

              {pipeline.description && (
                <p className="text-sm text-zinc-400 mb-4 line-clamp-2">
                  {pipeline.description}
                </p>
              )}

              {/* Steps Preview */}
              <div className="mb-4">
                <h4 className="text-xs font-medium text-zinc-500 uppercase mb-2">
                  Pasos ({pipeline.steps?.length || 0})
                </h4>
                <div className="flex flex-wrap gap-1">
                  {pipeline.steps?.slice(0, 4).map((step, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded"
                    >
                      {step.type}
                    </span>
                  ))}
                  {pipeline.steps && pipeline.steps.length > 4 && (
                    <span className="text-xs px-2 py-1 bg-zinc-700 text-zinc-400 rounded">
                      +{pipeline.steps.length - 4} más
                    </span>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
                <div>
                  <p className="text-xs text-zinc-500">Jobs completados</p>
                  <p className="text-lg font-bold text-green-400">
                    {pipeline.stats?.completedJobs || 0}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Jobs fallidos</p>
                  <p className="text-lg font-bold text-red-400">
                    {pipeline.stats?.failedJobs || 0}
                  </p>
                </div>
              </div>

              <Link
                href={`/admin/procesamiento/pipelines/${pipeline.id}`}
                className="mt-4 flex items-center justify-center gap-2 w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors text-sm"
              >
                Ver configuración
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-zinc-900/50 rounded-xl border border-zinc-800">
          <GitBranch className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
          <h3 className="text-lg font-medium text-white mb-2">No hay pipelines</h3>
          <p className="text-zinc-400 mb-4">
            Crea tu primer pipeline para automatizar el procesamiento de videos
          </p>
          <Link
            href="/admin/procesamiento/pipelines/nuevo"
            className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Crear Pipeline
          </Link>
        </div>
      )}

      {/* Pipeline Templates */}
      <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5 text-purple-500" />
          Plantillas de Pipeline
        </h2>
        <p className="text-zinc-400 mb-4">
          Usa estas plantillas predefinidas para crear pipelines comunes rápidamente
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/admin/procesamiento/pipelines/nuevo?template=vod"
            className="p-4 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors group"
          >
            <div className="flex items-center gap-3 mb-2">
              <Play className="w-5 h-5 text-blue-400" />
              <h3 className="text-white font-medium group-hover:text-purple-400">VOD Standard</h3>
            </div>
            <p className="text-sm text-zinc-400">
              Transcodificación a múltiples resoluciones + thumbnails + preview
            </p>
          </Link>
          
          <Link
            href="/admin/procesamiento/pipelines/nuevo?template=live"
            className="p-4 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors group"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <h3 className="text-white font-medium group-hover:text-purple-400">Live Recording</h3>
            </div>
            <p className="text-sm text-zinc-400">
              Procesamiento de grabaciones de streams en vivo
            </p>
          </Link>
          
          <Link
            href="/admin/procesamiento/pipelines/nuevo?template=quick"
            className="p-4 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors group"
          >
            <div className="flex items-center gap-3 mb-2">
              <RefreshCw className="w-5 h-5 text-yellow-400" />
              <h3 className="text-white font-medium group-hover:text-purple-400">Quick Transcode</h3>
            </div>
            <p className="text-sm text-zinc-400">
              Transcodificación rápida a una sola resolución
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
