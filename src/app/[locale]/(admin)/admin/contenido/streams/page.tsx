'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  Plus,
  Radio,
  Eye,
  Clock,
  Settings,
  Monitor,
  RefreshCw,
  Loader2,
  Play,
  Pause,
  StopCircle,
  Activity,
  Users,
  TvMinimalPlay,
  SquareActivity,
} from 'lucide-react';
import {
  useLiveStreams,
  useScheduledStreams,
  useStreams,
  usePlatformStreamStats,
  useEndStream,
  usePauseStream,
  useResumeStream,
} from '@/hooks/useStream';
import { StreamStatus, StreamQuality } from '@/types/stream.types';

export default function StreamsPage() {
  const [selectedStreamId, setSelectedStreamId] = useState<string | null>(null);

  // Queries
  const {
    data: liveStreamsData,
    isLoading: liveLoading,
    refetch: refetchLive,
  } = useLiveStreams({ limit: 20 });

  const {
    data: scheduledStreamsData,
    isLoading: scheduledLoading,
    refetch: refetchScheduled,
  } = useScheduledStreams({ limit: 100 });

  const { data: pastStreamsData, isLoading: pastLoading } = useStreams({
    status: StreamStatus.ENDED,
    limit: 100,
    sortOrder: 'desc',
  });

  const { data: platformStats } = usePlatformStreamStats();

  // Mutations
  const endStreamMutation = useEndStream();
  const pauseStreamMutation = usePauseStream();
  const resumeStreamMutation = useResumeStream();

  const isLoading = liveLoading || scheduledLoading || pastLoading;

  const handleRefresh = () => {
    refetchLive();
    refetchScheduled();
  };

  const handleEndStream = async (streamId: string) => {
    if (!confirm('¿Estás seguro de que quieres finalizar este stream?')) return;

    setSelectedStreamId(streamId);
    try {
      await endStreamMutation.mutateAsync({ streamId, reason: 'Finalizado por administrador' });
    } finally {
      setSelectedStreamId(null);
    }
  };

  const handlePauseStream = async (streamId: string) => {
    setSelectedStreamId(streamId);
    try {
      await pauseStreamMutation.mutateAsync(streamId);
    } finally {
      setSelectedStreamId(null);
    }
  };

  const handleResumeStream = async (streamId: string) => {
    setSelectedStreamId(streamId);
    try {
      await resumeStreamMutation.mutateAsync(streamId);
    } finally {
      setSelectedStreamId(null);
    }
  };

  const activeStreams = liveStreamsData?.data || [];
  const scheduledStreams = scheduledStreamsData?.data || [];
  const pastStreams = pastStreamsData?.data || [];

  const getHealthColor = (health?: boolean) => {
    if (health === undefined) return 'bg-zinc-500/20 text-zinc-400';
    return health ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400';
  };

  const getHealthLabel = (health?: boolean) => {
    if (health === undefined) return 'Desconocido';
    return health ? 'Excelente' : 'Problemas';
  };

  const getQualityLabel = (quality: StreamQuality) => {
    const labels: Record<StreamQuality, string> = {
      [StreamQuality.AUTO]: 'Auto',
      [StreamQuality.FOURK]: '4K',
      [StreamQuality.TWOK]: '2K',
      [StreamQuality.P1080]: '1080p',
      [StreamQuality.P720]: '720p',
      [StreamQuality.P480]: '480p',
      [StreamQuality.P360]: '360p',
    };
    return labels[quality] || quality;
  };

  const formatDuration = (startedAt?: string | null) => {
    if (!startedAt) return '0m';
    const start = new Date(startedAt);
    const now = new Date();
    const diffMs = now.getTime() - start.getTime();
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Streams</h1>
          <p className="mt-1 text-zinc-400">Gestiona transmisiones en vivo</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-blue-800 px-4 py-2 font-medium text-white hover:border-amber-50"
          >
            <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} /> Actualizar
          </button>
          <Link
            href="/admin/contenido/streams/monitor"
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-green-800 px-4 py-2 font-medium text-white hover:border-amber-50"
          >
            <SquareActivity className="h-5 w-5" />
            Monitor
          </Link>
          <Link
            href="/admin/contenido/streams/crear"
            className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-red-600 px-4 py-2 font-medium text-white hover:border-amber-50"
          >
            <TvMinimalPlay className="h-5 w-5" />
            Crear Stream
          </Link>
        </div>
      </div>

      {/* Platform Stats */}
      {platformStats && (
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-red-800/50 bg-red-900/10 p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500"></span>
                </span>
                <span className="text-sm text-zinc-400">Streams en Vivo</span>
              </div>
            </div>
            <p className="mt-2 text-3xl font-bold text-red-400">{platformStats.liveStreamsCount}</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-zinc-400" />
              <span className="text-sm text-zinc-400">Espectadores Totales</span>
            </div>
            <p className="mt-2 text-3xl font-bold text-white">
              {platformStats.totalLiveViewers.toLocaleString()}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-zinc-400" />
              <span className="text-sm text-zinc-400">Programados</span>
            </div>
            <p className="mt-2 text-3xl font-bold text-blue-400">
              {platformStats.scheduledStreamsCount}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:h-[450px] lg:grid-cols-3">
        {/* Active Streams */}
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-red-900/30 bg-[#09090b]">
          <div className="flex shrink-0 items-center gap-2 border-b border-red-900/30 bg-red-950/20 p-4">
            <div className="h-3 w-3 animate-pulse rounded-full bg-red-500" />
            <h2 className="text-xl font-bold text-white">
              Streams Activos ({activeStreams.length})
            </h2>
          </div>

          <div className="scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent flex-1 space-y-4 overflow-y-auto p-4">
            {liveLoading ? (
              <div className="flex h-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
              </div>
            ) : activeStreams.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 p-8 text-center opacity-70">
                <Radio className="mx-auto h-12 w-12 text-zinc-600" />
                <p className="mt-4 text-zinc-400">No hay streams activos en este momento</p>
              </div>
            ) : (
              <div className="space-y-4">
                {activeStreams.map((stream) => (
                  <div
                    key={stream.id}
                    className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-5 shadow-sm transition-colors hover:border-red-900/50"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-3">
                          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600/20">
                            <Radio className="h-6 w-6 text-red-400" />
                            <span className="absolute -top-1 -right-1 h-3 w-3 animate-pulse rounded-full bg-red-500" />
                          </div>
                          <div className="overflow-hidden">
                            <h3
                              className="truncate text-base font-semibold text-white"
                              title={stream.title}
                            >
                              {stream.title}
                            </h3>
                            <p className="truncate text-sm text-zinc-400">
                              Por {stream.user?.displayName || stream.user?.username || 'Usuario'}
                              {stream.channel && ` • ${stream.channel.name}`}
                            </p>
                          </div>
                        </div>
                        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Eye className="h-4 w-4 text-zinc-400" />
                            <span className="font-medium text-white">
                              {stream.currentViewers.toLocaleString()} espectadores
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Activity className="h-4 w-4 text-zinc-400" />
                            <span className="text-zinc-400">
                              Pico: {stream.peakViewers.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-zinc-400" />
                            <span className="text-zinc-400">
                              {formatDuration(stream.actualStartAt)}
                            </span>
                          </div>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${getHealthColor(true)}`}
                          >
                            {getHealthLabel(true)}
                          </span>
                          <span className="rounded-full bg-purple-500/20 px-3 py-1 text-xs font-medium text-purple-400">
                            {getQualityLabel(stream.streamQuality)}
                          </span>
                          {stream.category && (
                            <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-medium text-blue-400">
                              {stream.category.name}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                        <Link
                          href={`/admin/contenido/streams/${stream.id}`}
                          className="col-span-2 flex items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 sm:col-span-1"
                        >
                          Ver Detalles
                        </Link>
                        {stream.status === StreamStatus.LIVE && (
                          <button
                            onClick={() => handlePauseStream(stream.id)}
                            disabled={selectedStreamId === stream.id}
                            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-yellow-700 bg-yellow-600/20 px-3 py-2 text-xs font-medium text-yellow-400 transition-colors hover:bg-yellow-600/30 disabled:opacity-50"
                          >
                            {selectedStreamId === stream.id && pauseStreamMutation.isPending ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Pause className="h-4 w-4" />
                            )}
                            Pausar
                          </button>
                        )}
                        {stream.status === StreamStatus.PAUSED && (
                          <button
                            onClick={() => handleResumeStream(stream.id)}
                            disabled={selectedStreamId === stream.id}
                            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-green-700 bg-green-600/20 px-3 py-2 text-xs font-medium text-green-400 transition-colors hover:bg-green-600/30 disabled:opacity-50"
                          >
                            {selectedStreamId === stream.id && resumeStreamMutation.isPending ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Play className="h-4 w-4" />
                            )}
                            Reanudar
                          </button>
                        )}
                        <button
                          onClick={() => handleEndStream(stream.id)}
                          disabled={selectedStreamId === stream.id}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-700 bg-red-600/20 px-3 py-2 text-xs font-medium text-red-400 transition-colors hover:bg-red-600/30 disabled:opacity-50"
                        >
                          {selectedStreamId === stream.id && endStreamMutation.isPending ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <StopCircle className="h-4 w-4" />
                          )}
                          Finalizar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Scheduled Streams */}
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-blue-900/30 bg-[#09090b]">
          <div className="shrink-0 border-b border-blue-900/30 bg-blue-950/20 p-4">
            <h2 className="text-xl font-bold text-white">
              Streams Programados ({scheduledStreams.length})
            </h2>
          </div>
          <div className="scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent flex-1 space-y-4 overflow-y-auto p-4">
            {scheduledLoading ? (
              <div className="flex h-full items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
              </div>
            ) : scheduledStreams.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 p-8 text-center opacity-70">
                <Clock className="mx-auto h-10 w-10 text-zinc-600" />
                <p className="mt-3 text-zinc-400">No hay streams programados</p>
                <Link
                  href="/admin/contenido/streams/crear"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-500"
                >
                  <Plus className="h-4 w-4" />
                  Programar Stream
                </Link>
              </div>
            ) : (
              <div>
                {scheduledStreams.map((stream) => (
                  <div
                    key={stream.id}
                    className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-5 transition-colors hover:border-blue-500/30"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate font-semibold text-white">{stream.title}</h3>
                        <p className="mt-1 truncate text-sm text-zinc-400">
                          Por {stream.user?.displayName || stream.user?.username}
                        </p>
                        <div className="mt-3 flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-blue-400" />
                          <span className="text-blue-400">
                            {stream.scheduledStartAt
                              ? new Date(stream.scheduledStartAt).toLocaleString('es-ES', {
                                  dateStyle: 'medium',
                                  timeStyle: 'short',
                                })
                              : 'Sin fecha'}
                          </span>
                        </div>
                        {stream.category && (
                          <span className="mt-3 inline-block rounded-full bg-blue-500/20 px-3 py-1 text-xs font-medium text-blue-400">
                            {stream.category.name}
                          </span>
                        )}
                      </div>
                      <Link
                        href={`/admin/contenido/streams/${stream.id}/editar`}
                        className="shrink-0 rounded-lg p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                      >
                        <Settings className="h-5 w-5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Past Streams */}
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800/60 bg-[#09090b]">
          <div className="shrink-0 border-b border-zinc-800/60 bg-zinc-900/30 p-4">
            <h2 className="text-xl font-bold text-white">Streams Anteriores</h2>
          </div>

          <div className="scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent flex-1 space-y-3 overflow-y-auto p-4">
            {pastLoading ? (
              <div className="flex h-full items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
              </div>
            ) : pastStreams.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 p-8 text-center opacity-70">
                <Radio className="mx-auto h-10 w-10 text-zinc-600" />
                <p className="mt-3 text-zinc-400">No hay streams anteriores</p>
              </div>
            ) : (
              <div>
                {pastStreams.map((stream) => (
                  <div
                    key={stream.id}
                    className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:bg-zinc-900"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-800">
                        <Radio className="h-5 w-5 text-zinc-500" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-white">{stream.title}</p>
                        <p className="truncate text-xs text-zinc-400">
                          Por {stream.user?.displayName || stream.user?.username} •
                          {stream.endedAt && new Date(stream.endedAt).toLocaleDateString('es-ES')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-zinc-800/50 pt-3">
                      <div className="text-right">
                        <p className="text-sm font-medium text-white">
                          {stream.totalViews.toLocaleString()} vistas
                        </p>
                        <p className="text-xs text-zinc-400">
                          Pico: {stream.peakViewers.toLocaleString()}
                        </p>
                      </div>
                      <Link
                        href={`/admin/contenido/streams/${stream.id}`}
                        className="text-sm text-purple-400 hover:text-purple-300 hover:underline"
                      >
                        Ver estadísticas
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
