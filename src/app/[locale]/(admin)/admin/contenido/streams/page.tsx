'use client';

import Link from 'next/link';
import { Plus, Radio, Eye, Clock, Settings, Monitor } from 'lucide-react';

export default function StreamsPage() {
  const activeStreams = [
    { id: 1, title: 'Gaming en vivo - Torneo Final', host: 'StreamerPro', viewers: 234, duration: '2h 15m', status: 'En vivo', health: 'Excelente' },
    { id: 2, title: 'Charla Tech - Nuevas tecnologías', host: 'TechTalk', viewers: 128, duration: '45m', status: 'En vivo', health: 'Buena' },
    { id: 3, title: 'Música en directo - Concierto', host: 'MusicLive', viewers: 567, duration: '1h 30m', status: 'En vivo', health: 'Excelente' },
  ];

  const scheduledStreams = [
    { id: 4, title: 'Evento Especial', host: 'EventMaster', scheduledFor: '2024-01-05 18:00', category: 'Entretenimiento' },
    { id: 5, title: 'Taller de Programación', host: 'CodeTeacher', scheduledFor: '2024-01-06 15:00', category: 'Educación' },
  ];

  const pastStreams = [
    { id: 6, title: 'Stream anterior 1', host: 'User1', totalViews: '1.2K', duration: '3h 20m', date: '2024-01-02' },
    { id: 7, title: 'Stream anterior 2', host: 'User2', totalViews: '856', duration: '1h 45m', date: '2024-01-01' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Streams</h1>
          <p className="mt-1 text-zinc-400">Gestiona transmisiones en vivo</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/contenido/streams/monitor"
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            <Monitor className="h-5 w-5" />
            Monitor
          </Link>
          <Link
            href="/admin/contenido/streams/crear"
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition-colors hover:bg-purple-500"
          >
            <Plus className="h-5 w-5" />
            Crear Stream
          </Link>
        </div>
      </div>

      {/* Active Streams */}
      <div>
        <div className="mb-4 flex items-center gap-2">
          <div className="h-3 w-3 animate-pulse rounded-full bg-red-500" />
          <h2 className="text-xl font-bold text-white">Streams Activos ({activeStreams.length})</h2>
        </div>
        <div className="space-y-4">
          {activeStreams.map((stream) => (
            <div
              key={stream.id}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-lg bg-red-600/20">
                      <Radio className="h-6 w-6 text-red-400" />
                      <span className="absolute -right-1 -top-1 h-4 w-4 animate-pulse rounded-full bg-red-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{stream.title}</h3>
                      <p className="text-sm text-zinc-400">Por {stream.host}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-zinc-400" />
                      <span className="font-medium text-white">{stream.viewers} espectadores</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-zinc-400" />
                      <span className="text-zinc-400">{stream.duration}</span>
                    </div>
                    <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400">
                      {stream.health}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/admin/contenido/streams/${stream.id}`}
                    className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
                  >
                    Ver Detalles
                  </Link>
                  <button className="rounded-lg border border-red-700 bg-red-600/20 px-4 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-600/30">
                    Finalizar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scheduled Streams */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Streams Programados ({scheduledStreams.length})</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {scheduledStreams.map((stream) => (
            <div
              key={stream.id}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-white">{stream.title}</h3>
                  <p className="mt-1 text-sm text-zinc-400">Por {stream.host}</p>
                  <div className="mt-3 flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-blue-400" />
                    <span className="text-blue-400">{stream.scheduledFor}</span>
                  </div>
                  <span className="mt-3 inline-block rounded-full bg-blue-500/20 px-3 py-1 text-xs font-medium text-blue-400">
                    {stream.category}
                  </span>
                </div>
                <Link
                  href={`/admin/contenido/streams/${stream.id}/editar`}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
                >
                  <Settings className="h-5 w-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Past Streams */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Streams Anteriores</h2>
        <div className="space-y-3">
          {pastStreams.map((stream) => (
            <div
              key={stream.id}
              className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 p-4"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-800">
                  <Radio className="h-5 w-5 text-zinc-500" />
                </div>
                <div>
                  <p className="font-medium text-white">{stream.title}</p>
                  <p className="text-sm text-zinc-400">Por {stream.host} • {stream.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{stream.totalViews} vistas</p>
                  <p className="text-xs text-zinc-400">{stream.duration}</p>
                </div>
                <Link
                  href={`/admin/contenido/streams/${stream.id}`}
                  className="text-sm text-purple-400 hover:text-purple-300"
                >
                  Ver estadísticas
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
