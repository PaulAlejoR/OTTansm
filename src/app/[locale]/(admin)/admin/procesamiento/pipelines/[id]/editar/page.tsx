'use client';

import { useState, use, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  GitBranch,
  ChevronLeft,
  Plus,
  Trash2,
  GripVertical,
  Save,
  RefreshCw,
} from 'lucide-react';
import { usePipeline, useUpdatePipeline } from '@/hooks/useMediaProcessing';
import {
  ProcessingJobType,
  MediaVideoQuality,
  EncodingPreset,
} from '@/types/media-processing.types';

interface PageProps {
  params: Promise<{ id: string }>;
}

// Local type for editing steps - compatible with IPipelineStep for submission
interface EditablePipelineStep {
  id?: string;
  name?: string;
  order: number;
  type: ProcessingJobType;
  config?: Record<string, unknown>;
  settings: Record<string, unknown>;
  isRequired?: boolean;
  continueOnError: boolean;
}

export default function EditPipelinePage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { data: pipeline, isLoading, error } = usePipeline(id);
  const updatePipeline = useUpdatePipeline();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [steps, setSteps] = useState<EditablePipelineStep[]>([]);

  // Load pipeline data when available
  useEffect(() => {
    if (pipeline) {
      setName(pipeline.name);
      setDescription(pipeline.description || '');
      setIsActive(pipeline.isActive);
      setSteps((pipeline.steps || []).map(s => ({
        ...s,
        settings: s.settings || s.config || {},
        continueOnError: s.continueOnError ?? false,
      })));
    }
  }, [pipeline]);

  const addStep = () => {
    const newStep: EditablePipelineStep = {
      order: steps.length + 1,
      type: ProcessingJobType.TRANSCODE,
      settings: {},
      continueOnError: false,
    };
    setSteps([...steps, newStep]);
  };

  const removeStep = (index: number) => {
    const newSteps = steps.filter((_, i) => i !== index);
    setSteps(newSteps.map((s, i) => ({ ...s, order: i + 1 })));
  };

  const updateStep = (index: number, updates: Partial<EditablePipelineStep>) => {
    const newSteps = [...steps];
    newSteps[index] = { ...newSteps[index], ...updates };
    setSteps(newSteps);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await updatePipeline.mutateAsync({
        id,
        data: {
          name,
          description,
          isActive,
          steps: steps.map(s => ({
            name: s.name || `Step ${s.order}`,
            type: s.type,
            order: s.order,
            config: s.config || s.settings || {},
            isRequired: s.isRequired ?? true,
            continueOnError: s.continueOnError,
          })),
        },
      });
      router.push(`/admin/procesamiento/pipelines/${id}`);
    } catch (error) {
      console.error('Error updating pipeline:', error);
    }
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
          <Link href={`/admin/procesamiento/pipelines/${id}`} className="hover:text-white">
            {pipeline.name}
          </Link>
          <span>/</span>
          <span className="text-white">Editar</span>
        </div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <GitBranch className="w-7 h-7 text-purple-500" />
          Editar Pipeline
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
          <h2 className="text-lg font-bold text-white mb-4">Información Básica</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Nombre del Pipeline
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2 border border-zinc-700 focus:border-purple-500 focus:outline-none"
                placeholder="Ej: VOD HD Transcode"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Descripción
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2 border border-zinc-700 focus:border-purple-500 focus:outline-none resize-none"
                rows={3}
                placeholder="Describe el propósito de este pipeline..."
              />
            </div>
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="isActive"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 rounded bg-zinc-700 border-zinc-600 text-purple-500 focus:ring-purple-500"
              />
              <label htmlFor="isActive" className="text-sm text-zinc-300">
                Pipeline activo
              </label>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Pasos del Pipeline</h2>
            <button
              type="button"
              onClick={addStep}
              className="flex items-center gap-2 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Agregar Paso
            </button>
          </div>

          {steps.length === 0 ? (
            <div className="text-center py-8 border-2 border-dashed border-zinc-700 rounded-lg">
              <p className="text-zinc-400">
                El pipeline necesita al menos un paso
              </p>
              <button
                type="button"
                onClick={addStep}
                className="mt-4 text-purple-400 hover:text-purple-300"
              >
                + Agregar primer paso
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-zinc-800 rounded-lg border border-zinc-700"
                >
                  <div className="flex items-center gap-2 text-zinc-400">
                    <GripVertical className="w-4 h-4 cursor-move" />
                    <span className="w-6 h-6 flex items-center justify-center bg-purple-500/20 text-purple-400 rounded-full text-sm font-bold">
                      {step.order}
                    </span>
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <label className="block text-xs text-zinc-500 mb-1">
                          Tipo de Proceso
                        </label>
                        <select
                          value={step.type}
                          onChange={(e) => updateStep(index, { 
                            type: e.target.value as ProcessingJobType,
                            settings: {} 
                          })}
                          className="w-full bg-zinc-700 text-white rounded-lg px-3 py-2 text-sm border border-zinc-600 focus:border-purple-500 focus:outline-none"
                        >
                          <option value={ProcessingJobType.TRANSCODE}>Transcodificación</option>
                          <option value={ProcessingJobType.THUMBNAIL}>Thumbnails</option>
                          <option value={ProcessingJobType.PREVIEW}>Preview</option>
                          <option value={ProcessingJobType.ANALYSIS}>Análisis</option>
                          <option value={ProcessingJobType.SUBTITLE}>Subtítulos</option>
                        </select>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id={`continueOnError-${index}`}
                          checked={step.continueOnError}
                          onChange={(e) => updateStep(index, { continueOnError: e.target.checked })}
                          className="w-4 h-4 rounded bg-zinc-700 border-zinc-600 text-purple-500 focus:ring-purple-500"
                        />
                        <label htmlFor={`continueOnError-${index}`} className="text-xs text-zinc-400">
                          Continuar si falla
                        </label>
                      </div>
                    </div>

                    {/* Type-specific settings */}
                    {step.type === ProcessingJobType.TRANSCODE && (
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-zinc-500 mb-1">
                            Calidades
                          </label>
                          <select
                            multiple
                            value={(step.settings.qualities as string[]) || []}
                            onChange={(e) => {
                              const selected = Array.from(e.target.selectedOptions, o => o.value);
                              updateStep(index, { 
                                settings: { ...step.settings, qualities: selected }
                              });
                            }}
                            className="w-full bg-zinc-700 text-white rounded-lg px-3 py-2 text-sm border border-zinc-600 focus:border-purple-500 focus:outline-none"
                          >
                            <option value={MediaVideoQuality.UHD_4K}>4K (2160p)</option>
                            <option value={MediaVideoQuality.FHD_1080P}>Full HD (1080p)</option>
                            <option value={MediaVideoQuality.HD_720P}>HD (720p)</option>
                            <option value={MediaVideoQuality.SD_480P}>SD (480p)</option>
                            <option value={MediaVideoQuality.SD_360P}>360p</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-zinc-500 mb-1">
                            Preset
                          </label>
                          <select
                            value={(step.settings.preset as string) || EncodingPreset.BALANCED}
                            onChange={(e) => updateStep(index, { 
                              settings: { ...step.settings, preset: e.target.value }
                            })}
                            className="w-full bg-zinc-700 text-white rounded-lg px-3 py-2 text-sm border border-zinc-600 focus:border-purple-500 focus:outline-none"
                          >
                            <option value={EncodingPreset.ULTRAFAST}>Ultra Fast</option>
                            <option value={EncodingPreset.FAST}>Fast</option>
                            <option value={EncodingPreset.BALANCED}>Balanced</option>
                            <option value={EncodingPreset.QUALITY}>Quality</option>
                            <option value={EncodingPreset.BEST}>Best</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {step.type === ProcessingJobType.THUMBNAIL && (
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-zinc-500 mb-1">
                            Cantidad
                          </label>
                          <input
                            type="number"
                            min="1"
                            max="100"
                            value={(step.settings.count as number) || 10}
                            onChange={(e) => updateStep(index, { 
                              settings: { ...step.settings, count: parseInt(e.target.value) }
                            })}
                            className="w-full bg-zinc-700 text-white rounded-lg px-3 py-2 text-sm border border-zinc-600 focus:border-purple-500 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-zinc-500 mb-1">
                            Formato
                          </label>
                          <select
                            value={(step.settings.format as string) || 'jpg'}
                            onChange={(e) => updateStep(index, { 
                              settings: { ...step.settings, format: e.target.value }
                            })}
                            className="w-full bg-zinc-700 text-white rounded-lg px-3 py-2 text-sm border border-zinc-600 focus:border-purple-500 focus:outline-none"
                          >
                            <option value="jpg">JPEG</option>
                            <option value="png">PNG</option>
                            <option value="webp">WebP</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {step.type === ProcessingJobType.PREVIEW && (
                      <div>
                        <label className="block text-xs text-zinc-500 mb-1">
                          Duración (segundos)
                        </label>
                        <input
                          type="number"
                          min="5"
                          max="60"
                          value={(step.settings.duration as number) || 15}
                          onChange={(e) => updateStep(index, { 
                            settings: { ...step.settings, duration: parseInt(e.target.value) }
                          })}
                          className="w-full bg-zinc-700 text-white rounded-lg px-3 py-2 text-sm border border-zinc-600 focus:border-purple-500 focus:outline-none max-w-[200px]"
                        />
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeStep(index)}
                    className="p-2 hover:bg-zinc-700 rounded-lg transition-colors text-red-400"
                    title="Eliminar paso"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <Link
            href={`/admin/procesamiento/pipelines/${id}`}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={!name || steps.length === 0 || updatePipeline.isPending}
            className="flex items-center gap-2 px-6 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
          >
            <Save className="w-4 h-4" />
            {updatePipeline.isPending ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </div>
      </form>
    </div>
  );
}
