'use client';

import { ArrowLeft, Edit, Users, Eye, Clock, TrendingUp, Loader2, StopCircle, Pause, Play, ThumbsUp, MessageSquare, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { use } from 'react';
import { useStream, useStreamStats, useStreamAnalytics, useEndStream, usePauseStream, useResumeStream } from '@/hooks/useStream';
import { StreamStatus, StreamQuality } from '@/types/stream.types';

export default function StreamDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  
  const { data: stream, isLoading, error } = useStream(id);
  const { data: stats } = useStreamStats(id);
  const { data: analytics } = useStreamAnalytics(id);
  
  const endStreamMutation = useEndStream();
  const pauseStreamMutation = usePauseStream();
  const resumeStreamMutation = useResumeStream();

  const getStatusLabel = (status: StreamStatus) => {
    const labels: Record<StreamStatus, { text: string; color: string }> = {
      [StreamStatus.IDLE]: { text: 'Inactivo', color: 'bg-zinc-500/20 text-zinc-400' },
      [StreamStatus.STARTING]: { text: 'Iniciando', color: 'bg-yellow-500/20 text-yellow-400' },
      [StreamStatus.LIVE]: { text: '● EN VIVO', color: 'bg-red-500/20 text-red-400' },
      [StreamStatus.PAUSED]: { text: 'Pausado', color: 'bg-yellow-500/20 text-yellow-400' },
      [StreamStatus.ENDING]: { text: 'Finalizando', color: 'bg-orange-500/20 text-orange-400' },
      [StreamStatus.ENDED]: { text: 'Finalizado', color: 'bg-zinc-500/20 text-zinc-400' },
      [StreamStatus.ERROR]: { text: 'Error', color: 'bg-red-500/20 text-red-400' },
    };
    return labels[status] || { text: status, color: 'bg-zinc-500/20 text-zinc-400' };
  };

  const getQualityLabel = (quality: StreamQuality) => {
    const labels: Record<StreamQuality, string> = {
      [StreamQuality.AUTO]: 'Auto',
      [StreamQuality.FOURK]: '4K @ 60fps',
      [StreamQuality.TWOK]: '2K @ 60fps',
      [StreamQuality.P1080]: '1080p @ 60fps',
      [StreamQuality.P720]: '720p @ 30fps',
      [StreamQuality.P480]: '480p @ 30fps',
      [StreamQuality.P360]: '360p @ 30fps',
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
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const handleEndStream = async () => {
    if (!confirm('¿Estás seguro de que quieres finalizar este stream?')) return;
    await endStreamMutation.mutateAsync({ streamId: id, reason: 'Finalizado por administrador' });
  };

  const handlePauseStream = async () => {
    await pauseStreamMutation.mutateAsync(id);
  };

  const handleResumeStream = async () => {
    await resumeStreamMutation.mutateAsync(id);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (error || !stream) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <AlertCircle className="h-12 w-12 text-red-400 mb-4" />
        <p className="text-zinc-400">Error al cargar el stream</p>
        <Link href="/admin/contenido/streams" className="mt-4 text-purple-400 hover:underline">
          Volver a streams
        </Link>
      </div>
    );
  }

  const statusInfo = getStatusLabel(stream.status);
  const isLive = stream.status === StreamStatus.LIVE;
  const isPaused = stream.status === StreamStatus.PAUSED;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/contenido/streams"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">{stream.title}</h1>
          <p className="mt-1 text-zinc-400">
            ID: {stream.id.slice(0, 8)}... • 
            {isLive && ` En vivo hace ${formatDuration(stream.actualStartAt)}`}
            {stream.user && ` • Por ${stream.user.displayName || stream.user.username}`}
          </p>
        </div>
        <div className="flex gap-2">
          {isLive && (
            <>
              <button
                onClick={handlePauseStream}
                disabled={pauseStreamMutation.isPending}
                className="flex items-center gap-2 rounded-lg border border-yellow-700 bg-yellow-600/20 px-4 py-2 font-medium text-yellow-400 transition-colors hover:bg-yellow-600/30 disabled:opacity-50"
              >
                {pauseStreamMutation.isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Pause className="h-5 w-5" />}
                Pausar
              </button>
              <button
                onClick={handleEndStream}
                disabled={endStreamMutation.isPending}
                className="flex items-center gap-2 rounded-lg border border-red-700 bg-red-600/20 px-4 py-2 font-medium text-red-400 transition-colors hover:bg-red-600/30 disabled:opacity-50"
              >
                {endStreamMutation.isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <StopCircle className="h-5 w-5" />}
                Finalizar
              </button>
            </>
          )}
          {isPaused && (
            <button
              onClick={handleResumeStream}
              disabled={resumeStreamMutation.isPending}
              className="flex items-center gap-2 rounded-lg border border-green-700 bg-green-600/20 px-4 py-2 font-medium text-green-400 transition-colors hover:bg-green-600/30 disabled:opacity-50"
            >
              {resumeStreamMutation.isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Play className="h-5 w-5" />}
              Reanudar
            </button>
          )}
          <Link
            href={`/admin/contenido/streams/${id}/editar`}
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            <Edit className="h-5 w-5" />
            Editar
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Users className="h-5 w-5 text-purple-400" />
            <p className="text-sm text-zinc-400">Espectadores Actuales</p>
          </div>
          <p className="text-2xl font-bold text-white">{stream.currentViewers.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="h-5 w-5 text-blue-400" />
            <p className="text-sm text-zinc-400">Vistas Totales</p>
          </div>
          <p className="text-2xl font-bold text-white">{stream.totalViews.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-green-400" />
            <p className="text-sm text-zinc-400">Tiempo Promedio</p>
          </div>
          <p className="text-2xl font-bold text-white">{stats?.averageWatchTime || '--'}m</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-5 w-5 text-amber-400" />
            <p className="text-sm text-zinc-400">Pico de Audiencia</p>
          </div>
          <p className="text-2xl font-bold text-white">{stream.peakViewers.toLocaleString()}</p>
        </div>
      </div>

      {/* Stream Info */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Información del Stream</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-zinc-400">Estado</span>
              <span className={`rounded-full px-3 py-0.5 text-sm font-medium ${statusInfo.color}`}>
                {statusInfo.text}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Categoría</span>
              <span className="text-white">{stream.category?.name || 'Sin categoría'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Idioma</span>
              <span className="text-white">{stream.language}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Inicio</span>
              <span className="text-white">
                {stream.actualStartAt 
                  ? new Date(stream.actualStartAt).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
                  : 'No iniciado'
                }
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Resolución</span>
              <span className="text-white">{getQualityLabel(stream.streamQuality)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Canal</span>
              <span className="text-white">{stream.channel?.name || stream.channelId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Espectadores únicos</span>
              <span className="text-white">{stream.uniqueViewers.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Descripción</h2>
          <p className="text-zinc-300 leading-relaxed">
            {stream.description || 'Sin descripción'}
          </p>
          {stream.tags && stream.tags.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-medium text-zinc-400 mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {stream.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-zinc-800 px-3 py-1 text-sm text-zinc-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
          <div className="mt-4 pt-4 border-t border-zinc-800">
            <h3 className="text-sm font-medium text-zinc-400 mb-2">Interacciones</h3>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <ThumbsUp className="h-4 w-4 text-green-400" />
                <span className="text-white">{stream.likesCount.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-blue-400" />
                <span className="text-white">{stream.commentsCount.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Chart */}
      {analytics?.viewersOverTime && analytics.viewersOverTime.length > 0 && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Audiencia en el Tiempo</h2>
          <div className="flex h-64 items-end gap-2">
            {analytics.viewersOverTime.slice(-10).map((point, i) => {
              const viewersData = analytics.viewersOverTime!;
              const maxViewers = Math.max(...viewersData.map(p => p.viewers));
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div 
                    className="w-full rounded-t bg-gradient-to-t from-purple-600 to-blue-600"
                    style={{ height: `${maxViewers > 0 ? (point.viewers / maxViewers) * 100 : 0}%` }}
                  />
                  <span className="text-xs text-zinc-500">
                    {new Date(point.timestamp).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Stream Settings */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Configuración</h2>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-3">
            <span className="text-sm text-zinc-300">Contenido Adulto</span>
            <span className={`text-sm font-medium ${stream.isAdult ? 'text-red-400' : 'text-green-400'}`}>
              {stream.isAdult ? 'Sí' : 'No'}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-3">
            <span className="text-sm text-zinc-300">Premium Requerido</span>
            <span className={`text-sm font-medium ${stream.requiresPremium ? 'text-amber-400' : 'text-green-400'}`}>
              {stream.requiresPremium ? 'Sí' : 'No'}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-3">
            <span className="text-sm text-zinc-300">Comentarios</span>
            <span className={`text-sm font-medium ${stream.allowComments ? 'text-green-400' : 'text-red-400'}`}>
              {stream.allowComments ? 'Habilitados' : 'Deshabilitados'}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-3">
            <span className="text-sm text-zinc-300">Reacciones</span>
            <span className={`text-sm font-medium ${stream.allowReactions ? 'text-green-400' : 'text-red-400'}`}>
              {stream.allowReactions ? 'Habilitadas' : 'Deshabilitadas'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
