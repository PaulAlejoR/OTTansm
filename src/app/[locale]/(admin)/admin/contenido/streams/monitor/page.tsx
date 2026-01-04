'use client';

import { ArrowLeft, Activity, Users, Wifi, Server, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function MonitorStreamPage() {
  const liveStreams = [
    { 
      id: 1, 
      title: 'Gaming Session', 
      viewers: 1250, 
      bitrate: 4500, 
      fps: 60, 
      health: 98,
      uptime: '2h 30m',
      resolution: '1080p'
    },
    { 
      id: 4, 
      title: 'Tutorial de React', 
      viewers: 450, 
      bitrate: 3000, 
      fps: 30, 
      health: 95,
      uptime: '45m',
      resolution: '720p'
    },
  ];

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
          <p className="text-2xl font-bold text-white">{liveStreams.length}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Users className="h-5 w-5 text-blue-400" />
            <p className="text-sm text-zinc-400">Espectadores</p>
          </div>
          <p className="text-2xl font-bold text-white">{liveStreams.reduce((acc, s) => acc + s.viewers, 0).toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Wifi className="h-5 w-5 text-green-400" />
            <p className="text-sm text-zinc-400">Bitrate Prom.</p>
          </div>
          <p className="text-2xl font-bold text-white">{Math.round(liveStreams.reduce((acc, s) => acc + s.bitrate, 0) / liveStreams.length)} kbps</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Server className="h-5 w-5 text-amber-400" />
            <p className="text-sm text-zinc-400">Carga Servidor</p>
          </div>
          <p className="text-2xl font-bold text-white">45%</p>
        </div>
      </div>

      {/* Live Streams */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Streams en Vivo</h2>
        <div className="space-y-4">
          {liveStreams.map((stream) => (
            <div key={stream.id} className="rounded-xl border border-zinc-800 bg-zinc-800/50 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{stream.title}</h3>
                  <p className="text-sm text-zinc-400">ID: {stream.id} • Uptime: {stream.uptime}</p>
                </div>
                <div className={`flex items-center gap-2 rounded-lg ${getHealthBg(stream.health)} px-3 py-1`}>
                  <Activity className={`h-4 w-4 ${getHealthColor(stream.health)}`} />
                  <span className={`text-sm font-medium ${getHealthColor(stream.health)}`}>
                    {stream.health}% Salud
                  </span>
                </div>
              </div>
              
              <div className="grid gap-4 md:grid-cols-5">
                <div className="rounded-lg border border-zinc-700 bg-zinc-900/50 p-4">
                  <p className="text-xs text-zinc-400">Espectadores</p>
                  <p className="mt-1 text-xl font-bold text-white">{stream.viewers.toLocaleString()}</p>
                </div>
                <div className="rounded-lg border border-zinc-700 bg-zinc-900/50 p-4">
                  <p className="text-xs text-zinc-400">Bitrate</p>
                  <p className="mt-1 text-xl font-bold text-white">{stream.bitrate}</p>
                  <p className="text-xs text-zinc-500">kbps</p>
                </div>
                <div className="rounded-lg border border-zinc-700 bg-zinc-900/50 p-4">
                  <p className="text-xs text-zinc-400">FPS</p>
                  <p className="mt-1 text-xl font-bold text-white">{stream.fps}</p>
                </div>
                <div className="rounded-lg border border-zinc-700 bg-zinc-900/50 p-4">
                  <p className="text-xs text-zinc-400">Resolución</p>
                  <p className="mt-1 text-xl font-bold text-white">{stream.resolution}</p>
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
          ))}
        </div>
      </div>

      {/* Alerts */}
      <div className="rounded-xl border border-amber-700 bg-amber-600/10 p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="h-5 w-5 text-amber-400" />
          <h2 className="text-xl font-bold text-white">Alertas del Sistema</h2>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-amber-400"></div>
            <p className="text-zinc-300">Bitrate bajo detectado en Stream #1 (hace 5 min)</p>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="h-2 w-2 rounded-full bg-green-400"></div>
            <p className="text-zinc-300">Todos los servidores operando normalmente</p>
          </div>
        </div>
      </div>
    </div>
  );
}
