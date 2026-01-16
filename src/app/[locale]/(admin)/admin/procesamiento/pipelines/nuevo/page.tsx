'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  GitBranch,
  ChevronLeft,
  Plus,
  Trash2,
  GripVertical,
  Save,
  Settings,
  Video,
  Image,
  FileText,
  AlertTriangle,
} from 'lucide-react';
import { useCreatePipeline } from '@/hooks/useMediaProcessing';
import {
  ProcessingJobType,
  MediaVideoQuality,
  VideoCodec,
  AudioCodec,
  VideoContainer,
  EncodingPreset,
} from '@/types/media-processing.types';

interface PipelineStep {
  order: number;
  type: ProcessingJobType;
  settings: Record<string, unknown>;
  continueOnError: boolean;
}

const TEMPLATES: Record<string, { name: string; description: string; steps: PipelineStep[] }> = {
  vod: {
    name: 'VOD Standard',
    description: 'Pipeline para Video On Demand con múltiples resoluciones',
    steps: [
      {
        order: 1,
        type: ProcessingJobType.ANALYSIS,
        settings: {},
        continueOnError: false,
      },
      {
        order: 2,
        type: ProcessingJobType.TRANSCODE,
        settings: {
          qualities: [MediaVideoQuality.UHD_4K, MediaVideoQuality.FHD_1080P, MediaVideoQuality.HD_720P, MediaVideoQuality.SD_480P],
          codec: VideoCodec.H264,
          audioCodec: AudioCodec.AAC,
          container: VideoContainer.MP4,
          preset: EncodingPreset.BALANCED,
        },
        continueOnError: false,
      },
      {
        order: 3,
        type: ProcessingJobType.THUMBNAIL,
        settings: { count: 10, format: 'jpg' },
        continueOnError: true,
      },
      {
        order: 4,
        type: ProcessingJobType.PREVIEW,
        settings: { duration: 15 },
        continueOnError: true,
      },
    ],
  },
  live: {
    name: 'Live Recording',
    description: 'Procesamiento de grabaciones de transmisiones en vivo',
    steps: [
      {
        order: 1,
        type: ProcessingJobType.TRANSCODE,
        settings: {
          qualities: [MediaVideoQuality.FHD_1080P, MediaVideoQuality.HD_720P],
          codec: VideoCodec.H264,
          preset: EncodingPreset.FAST,
        },
        continueOnError: false,
      },
      {
        order: 2,
        type: ProcessingJobType.THUMBNAIL,
        settings: { count: 5 },
        continueOnError: true,
      },
    ],
  },
  quick: {
    name: 'Quick Transcode',
    description: 'Transcodificación rápida a una sola resolución',
    steps: [
      {
        order: 1,
        type: ProcessingJobType.TRANSCODE,
        settings: {
          qualities: [MediaVideoQuality.HD_720P],
          codec: VideoCodec.H264,
          preset: EncodingPreset.ULTRAFAST,
        },
        continueOnError: false,
      },
    ],
  },
};

export default function NewPipelinePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const template = searchParams.get('template');

  const initialTemplate = template && TEMPLATES[template] ? TEMPLATES[template] : null;

  const [name, setName] = useState(initialTemplate?.name || '');
  const [description, setDescription] = useState(initialTemplate?.description || '');
  const [isActive, setIsActive] = useState(true);
  const [steps, setSteps] = useState<PipelineStep[]>(initialTemplate?.steps || []);

  const createPipeline = useCreatePipeline();

  const addStep = () => {
    const newStep: PipelineStep = {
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

  const updateStep = (index: number, updates: Partial<PipelineStep>) => {
    const newSteps = [...steps];
    newSteps[index] = { ...newSteps[index], ...updates };
    setSteps(newSteps);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await createPipeline.mutateAsync({
        name,
        description,
        isActive,
        steps: steps.map(s => ({
          name: `Step ${s.order}`,
          type: s.type,
          order: s.order,
          config: s.settings || {},
          isRequired: true,
          continueOnError: s.continueOnError,
        })),
      });
      router.push('/admin/procesamiento/pipelines');
    } catch (error) {
      console.error('Error creating pipeline:', error);
    }
  };

  const getStepIcon = (type: ProcessingJobType) => {
    switch (type) {
      case ProcessingJobType.TRANSCODE:
        return <Video className="w-5 h-5" />;
      case ProcessingJobType.THUMBNAIL:
        return <Image className="w-5 h-5" />;
      case ProcessingJobType.ANALYSIS:
        return <Settings className="w-5 h-5" />;
      case ProcessingJobType.SUBTITLE:
        return <FileText className="w-5 h-5" />;
      default:
        return <Settings className="w-5 h-5" />;
    }
  };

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
          <span className="text-white">Nuevo</span>
        </div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <GitBranch className="w-7 h-7 text-purple-500" />
          Crear Pipeline
        </h1>
        {template && TEMPLATES[template] && (
          <p className="text-zinc-400 mt-1">
            Basado en la plantilla: {TEMPLATES[template].name}
          </p>
        )}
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
                Pipeline activo (puede ser usado inmediatamente)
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
              <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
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
            href="/admin/procesamiento/pipelines"
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={!name || steps.length === 0 || createPipeline.isPending}
            className="flex items-center gap-2 px-6 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
          >
            <Save className="w-4 h-4" />
            {createPipeline.isPending ? 'Guardando...' : 'Crear Pipeline'}
          </button>
        </div>
      </form>
    </div>
  );
}
