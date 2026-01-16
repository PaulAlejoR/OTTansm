'use client';

import { use } from 'react';
import Link from 'next/link';
import {
  GitBranch,
  ChevronLeft,
  Edit,
  Trash2,
  RefreshCw,
  CheckCircle,
  XCircle,
  Settings,
  Play,
  ArrowRight,
  AlertTriangle,
} from 'lucide-react';
import { usePipeline, useDeletePipeline } from '@/hooks/useMediaProcessing';
import { ProcessingJobType } from '@/types/media-processing.types';
import { useRouter } from 'next/navigation';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function PipelineDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { data: pipeline, isLoading, error, refetch } = usePipeline(id);
  const deletePipeline = useDeletePipeline();

  const handleDelete = async () => {
    if (confirm(`¿Eliminar el pipeline "${pipeline?.name}"? Esta acción no se puede deshacer.`)) {
      await deletePipeline.mutateAsync(id);
      router.push('/admin/procesamiento/pipelines');
    }
  };

  const getStepTypeLabel = (type: ProcessingJobType) => {
    const labels: Record<string, string> = {
      transcode: 'Transcodificación',
      thumbnail: 'Generación de Thumbnails',
      preview: 'Generación de Preview',
      analysis: 'Análisis de Video',
      subtitle: 'Procesamiento de Subtítulos',
    };
    return labels[type] || type;
  };

  const getStepTypeDescription = (type: ProcessingJobType) => {
    const descriptions: Record<string, string> = {
      transcode: 'Convierte el video a múltiples resoluciones y formatos',
      thumbnail: 'Genera imágenes de vista previa del video',
      preview: 'Crea un clip corto de preview animado',
      analysis: 'Analiza el contenido y extrae metadatos',
      subtitle: 'Procesa y sincroniza subtítulos',
    };
    return descriptions[type] || '';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <RefreshCw className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (error || !pipeline) {
    return (
      <div className="text-center py-12">
        <XCircle className="w-12 h-12 mx-auto mb-3 text-red-500" />
        <h2 className="text-xl font-bold text-white mb-2">Pipeline no encontrado</h2>
        <Link href="/admin/procesamiento/pipelines" className="text-purple-400 hover:underline">
          Volver a Pipelines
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
            <Link href="/admin/procesamiento/pipelines" className="hover:text-white">
              Pipelines
            </Link>
            <span>/</span>
            <span className="text-white">{pipeline.name}</span>
          </div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <GitBranch className="w-7 h-7 text-purple-500" />
            {pipeline.name}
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
          <Link
            href={`/admin/procesamiento/pipelines/${id}/editar`}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <Edit className="w-4 h-4" />
            Editar
          </Link>
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Eliminar
          </button>
        </div>
      </div>

      {/* Status & Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
          <h2 className="text-lg font-bold text-white mb-4">Información</h2>
          <dl className="space-y-4">
            <div className="flex justify-between">
              <dt className="text-zinc-400">Estado</dt>
              <dd>
                {pipeline.isActive ? (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                    <CheckCircle className="w-3 h-3" />
                    Activo
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-zinc-500/20 text-zinc-400 rounded-full text-sm">
                    <XCircle className="w-3 h-3" />
                    Inactivo
                  </span>
                )}
              </dd>
            </div>
            {pipeline.description && (
              <div className="flex justify-between">
                <dt className="text-zinc-400">Descripción</dt>
                <dd className="text-white text-right max-w-md">{pipeline.description}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-zinc-400">Pasos</dt>
              <dd className="text-white">{pipeline.steps?.length || 0}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-400">Creado</dt>
              <dd className="text-white">
                {new Date(pipeline.createdAt).toLocaleString()}
              </dd>
            </div>
            {pipeline.updatedAt && (
              <div className="flex justify-between">
                <dt className="text-zinc-400">Actualizado</dt>
                <dd className="text-white">
                  {new Date(pipeline.updatedAt).toLocaleString()}
                </dd>
              </div>
            )}
          </dl>
        </div>

        {/* Stats */}
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
          <h2 className="text-lg font-bold text-white mb-4">Estadísticas</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-zinc-400 mb-1">Jobs Completados</p>
              <p className="text-3xl font-bold text-green-400">
                {pipeline.stats?.completedJobs || 0}
              </p>
            </div>
            <div>
              <p className="text-sm text-zinc-400 mb-1">Jobs Fallidos</p>
              <p className="text-3xl font-bold text-red-400">
                {pipeline.stats?.failedJobs || 0}
              </p>
            </div>
            <div>
              <p className="text-sm text-zinc-400 mb-1">Tiempo Promedio</p>
              <p className="text-3xl font-bold text-blue-400">
                {pipeline.stats?.avgProcessingTime 
                  ? `${Math.round(pipeline.stats.avgProcessingTime)}s` 
                  : 'N/A'
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pipeline Steps */}
      <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
        <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
          <Settings className="w-5 h-5 text-purple-500" />
          Pasos del Pipeline
        </h2>

        {pipeline.steps && pipeline.steps.length > 0 ? (
          <div className="space-y-4">
            {pipeline.steps.map((step, index) => (
              <div key={index} className="flex items-start gap-4">
                {/* Step Number */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 flex items-center justify-center bg-purple-500/20 text-purple-400 rounded-full font-bold">
                    {step.order}
                  </div>
                  {index < (pipeline.steps?.length || 0) - 1 && (
                    <div className="w-0.5 h-full min-h-[60px] bg-zinc-700 my-2" />
                  )}
                </div>

                {/* Step Content */}
                <div className="flex-1 bg-zinc-800 rounded-lg p-4 border border-zinc-700">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-white font-semibold">
                        {getStepTypeLabel(step.type)}
                      </h3>
                      <p className="text-sm text-zinc-400">
                        {getStepTypeDescription(step.type)}
                      </p>
                    </div>
                    {step.continueOnError && (
                      <span className="text-xs px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded">
                        Continúa si falla
                      </span>
                    )}
                  </div>

                  {/* Settings */}
                  {step.settings && Object.keys(step.settings).length > 0 && (
                    <div className="mt-3 pt-3 border-t border-zinc-700">
                      <p className="text-xs text-zinc-500 mb-2 uppercase">Configuración</p>
                      <div className="flex flex-wrap gap-2">
                        {Object.entries(step.settings).map(([key, value]) => (
                          <span
                            key={key}
                            className="text-xs px-2 py-1 bg-zinc-700 text-zinc-300 rounded"
                          >
                            <span className="text-zinc-500">{key}:</span>{' '}
                            {Array.isArray(value) ? value.join(', ') : String(value)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-zinc-400">
            <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
            <p>Este pipeline no tiene pasos configurados</p>
          </div>
        )}
      </div>

      {/* Pipeline Flow Visualization */}
      <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
        <h2 className="text-lg font-bold text-white mb-4">Flujo de Procesamiento</h2>
        <div className="flex items-center justify-center gap-2 overflow-x-auto py-4">
          <div className="flex items-center justify-center w-16 h-16 bg-green-500/20 text-green-400 rounded-lg text-xs font-medium text-center">
            Video
            <br />
            Input
          </div>
          {pipeline.steps?.map((step, index) => (
            <div key={index} className="flex items-center">
              <ArrowRight className="w-6 h-6 text-zinc-600 mx-2" />
              <div className="flex items-center justify-center w-20 h-16 bg-purple-500/20 text-purple-400 rounded-lg text-xs font-medium text-center px-2">
                {getStepTypeLabel(step.type).split(' ')[0]}
              </div>
            </div>
          ))}
          <ArrowRight className="w-6 h-6 text-zinc-600 mx-2" />
          <div className="flex items-center justify-center w-16 h-16 bg-blue-500/20 text-blue-400 rounded-lg text-xs font-medium text-center">
            Video
            <br />
            Listo
          </div>
        </div>
      </div>

      {/* Back Link */}
      <Link
        href="/admin/procesamiento/pipelines"
        className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Volver a Pipelines
      </Link>
    </div>
  );
}
