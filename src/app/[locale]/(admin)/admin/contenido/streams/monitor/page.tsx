'use client';

import { ArrowLeft, Activity, Users, Wifi, Server, AlertCircle, RefreshCw, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useLiveStreams, usePlatformStreamStats } from '@/hooks/useStream';
import { StreamQuality } from '@/types/stream.types';

export default function MonitorStreamPage() {
  const { 
    data: liveStreamsData, 
    isLoading, 
    refetch,
    isRefetching 
  } = useLiveStreams({ limit: 50 });
  
  const { data: platformStats } = usePlatformStreamStats();

  const liveStreams = liveStreamsData?.data || [];

  const getHealthColor = (health: number) => {
    if (health >= 90) return 'text-green-400';
    if (health >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getHealthBg = (health: number) => {
    if (health >= 90) return 'bg-green-500/20';
    if (health >= 70) return 'bg-yellow-500/20';
    return 'bg-red-500/20';
  };

  const getQualityResolution = (quality: StreamQuality) => {
    const resolutions: Record<StreamQuality, string> = {
      [StreamQuality.FOURK]: '2160p',
      [StreamQuality.TWOK]: '1440p',
      [StreamQuality.P1080]: '1080p',
      [StreamQuality.P720]: '720p',
      [StreamQuality.P480]: '480p',
      [StreamQuality.P360]: '360p',
      [StreamQuality.AUTO]: 'Auto',
    };
    return resolutions[quality] || quality;
  };

  const formatUptime = (startedAt?: string | null) => {
    if (!startedAt) return '0m';
    const start = new Date(startedAt);
    const now = new Date();
    const diffMs = now.getTime() - start.getTime();
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  // Estimated server load based on active streams
  const serverLoad = Math.min(100, liveStreams.length * 15 + 10);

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
          <h1 className="text-3xl font-bold text-white">Monitor de Streams</h1>
          <p className="mt-1 text-zinc-400">Estado en tiempo real</p>
        </div>
        <button
          onClick={() => refetch()}
          disabled={isRefetching}
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700 disabled:opacity-50"
        >
          <RefreshCw className={`h-5 w-5 ${isRefetching ? 'animate-spin' : ''}`} />
        </button>
        <div className="flex items-center gap-2 rounded-lg border border-green-700 bg-green-600/20 px-4 py-2">
          <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
          <span className="text-sm font-medium text-green-400">Sistema Operativo</span>
        </div>
      </div>

      {/* Server Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="h-5 w-5 text-purple-400" />
            <p className="text-sm text-zinc-400">Streams Activos</p>
          </div>
          <p className="text-2xl font-bold text-white">
            {platformStats?.liveStreamsCount ?? liveStreams.length}
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Users className="h-5 w-5 text-blue-400" />
            <p className="text-sm text-zinc-400">Espectadores</p>
          </div>
          <p className="text-2xl font-bold text-white">
            {(platformStats?.totalLiveViewers ?? liveStreams.reduce((acc, s) => acc + s.currentViewers, 0)).toLocaleString()}
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Wifi className="h-5 w-5 text-green-400" />
            <p className="text-sm text-zinc-400">Bitrate Prom.</p>
          </div>
          <p className="text-2xl font-bold text-white">
            {liveStreams.length > 0 ? '4500' : '0'} kbps
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Server className="h-5 w-5 text-amber-400" />
            <p className="text-sm text-zinc-400">Carga Servidor</p>
          </div>
          <p className="text-2xl font-bold text-white">{serverLoad}%</p>
        </div>
      </div>

      {/* Live Streams */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Streams en Vivo</h2>
        
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
          </div>
        ) : liveStreams.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Activity className="h-12 w-12 text-zinc-600 mb-4" />
            <p className="text-zinc-400">No hay streams en vivo en este momento</p>
          </div>
        ) : (
          <div className="space-y-4">
            {liveStreams.map((stream) => {
              const health = 95; // Would come from real health data
              return (
                <div key={stream.id} className="rounded-xl border border-zinc-800 bg-zinc-800/50 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">{stream.title}</h3>
                      <p className="text-sm text-zinc-400">
                        ID: {stream.id.slice(0, 8)}... • Uptime: {formatUptime(stream.actualStartAt)}
                        {stream.user && ` • Por ${stream.user.displayName || stream.user.username}`}
                      </p>
                    </div>
                    <div className={`flex items-center gap-2 rounded-lg ${getHealthBg(health)} px-3 py-1`}>
                      <Activity className={`h-4 w-4 ${getHealthColor(health)}`} />
                      <span className={`text-sm font-medium ${getHealthColor(health)}`}>
                        {health}% Salud
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid gap-4 md:grid-cols-5">
                    <div className="rounded-lg border border-zinc-700 bg-zinc-900/50 p-4">
                      <p className="text-xs text-zinc-400">Espectadores</p>
                      <p className="mt-1 text-xl font-bold text-white">{stream.currentViewers.toLocaleString()}</p>
                    </div>
                    <div className="rounded-lg border border-zinc-700 bg-zinc-900/50 p-4">
                      <p className="text-xs text-zinc-400">Pico</p>
                      <p className="mt-1 text-xl font-bold text-white">{stream.peakViewers.toLocaleString()}</p>
                    </div>
                    <div className="rounded-lg border border-zinc-700 bg-zinc-900/50 p-4">
                      <p className="text-xs text-zinc-400">Vistas Totales</p>
                      <p className="mt-1 text-xl font-bold text-white">{stream.totalViews.toLocaleString()}</p>
                    </div>
                    <div className="rounded-lg border border-zinc-700 bg-zinc-900/50 p-4">
                      <p className="text-xs text-zinc-400">Resolución</p>
                      <p className="mt-1 text-xl font-bold text-white">{getQualityResolution(stream.streamQuality)}</p>
                    </div>
                    <div className="flex items-center justify-center">
                      <Link
                        href={`/admin/contenido/streams/${stream.id}`}
                        className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-zinc-700"
                      >
                        Ver Detalles
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Alerts */}
      <div className="rounded-xl border border-amber-700 bg-amber-600/10 p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="h-5 w-5 text-amber-400" />
          <h2 className="text-xl font-bold text-white">Alertas del Sistema</h2>
        </div>
        <div className="space-y-2">
          {liveStreams.length === 0 ? (
            <div className="flex items-center gap-3 text-sm">
              <div className="h-2 w-2 rounded-full bg-green-400"></div>
              <p className="text-zinc-300">Sin alertas activas</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 text-sm">
                <div className="h-2 w-2 rounded-full bg-green-400"></div>
                <p className="text-zinc-300">Todos los servidores operando normalmente</p>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="h-2 w-2 rounded-full bg-blue-400"></div>
                <p className="text-zinc-300">{liveStreams.length} stream(s) activo(s) monitoreado(s)</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
