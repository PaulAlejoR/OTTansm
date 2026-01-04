'use client';

import { Radio, Server, Wifi, Zap } from 'lucide-react';
import { useState } from 'react';

export default function StreamingPage() {
  const [adaptiveBitrate, setAdaptiveBitrate] = useState(true);
  const [lowLatency, setLowLatency] = useState(false);

  const servers = [
    { name: 'Servidor Principal', location: 'Madrid, ES', status: 'online', viewers: 1234, latency: '25ms' },
    { name: 'Servidor Secundario', location: 'Buenos Aires, AR', status: 'online', viewers: 892, latency: '45ms' },
    { name: 'Servidor Backup', location: 'Ciudad de México, MX', status: 'standby', viewers: 0, latency: '-' },
  ];

  const protocols = [
    { name: 'HLS', enabled: true, description: 'HTTP Live Streaming - Alta compatibilidad' },
    { name: 'DASH', enabled: true, description: 'Dynamic Adaptive Streaming' },
    { name: 'RTMP', enabled: true, description: 'Real-Time Messaging Protocol' },
    { name: 'WebRTC', enabled: false, description: 'Baja latencia para streams en vivo' },
  ];

  const qualityLevels = [
    { quality: '1080p', bitrate: '8000 kbps', enabled: true },
    { quality: '720p', bitrate: '5000 kbps', enabled: true },
    { quality: '480p', bitrate: '2500 kbps', enabled: true },
    { quality: '360p', bitrate: '1000 kbps', enabled: true },
    { quality: '240p', bitrate: '500 kbps', enabled: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Configuración de Streaming</h1>
        <p className="mt-1 text-zinc-400">Gestiona los servidores y calidad de transmisión</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <Radio className="h-8 w-8 text-red-400" />
          <p className="mt-3 text-2xl font-bold text-white">23</p>
          <p className="text-sm text-zinc-400">Streams Activos</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <Server className="h-8 w-8 text-green-400" />
          <p className="mt-3 text-2xl font-bold text-white">2/3</p>
          <p className="text-sm text-zinc-400">Servidores Online</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <Wifi className="h-8 w-8 text-blue-400" />
          <p className="mt-3 text-2xl font-bold text-white">2,126</p>
          <p className="text-sm text-zinc-400">Espectadores</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <Zap className="h-8 w-8 text-yellow-400" />
          <p className="mt-3 text-2xl font-bold text-white">35ms</p>
          <p className="text-sm text-zinc-400">Latencia Promedio</p>
        </div>
      </div>

      {/* Servers */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Servidores de Streaming</h2>
          <button className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-500">
            Agregar Servidor
          </button>
        </div>
        <div className="space-y-3">
          {servers.map((server) => (
            <div key={server.name} className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Server className="h-5 w-5 text-purple-400" />
                  <div>
                    <p className="font-medium text-white">{server.name}</p>
                    <p className="text-sm text-zinc-400">{server.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm text-zinc-500">Espectadores</p>
                    <p className="font-medium text-white">{server.viewers.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-zinc-500">Latencia</p>
                    <p className="font-medium text-white">{server.latency}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                    server.status === 'online'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-zinc-700 text-zinc-400'
                  }`}>
                    {server.status === 'online' ? 'Online' : 'Standby'}
                  </span>
                  <button className="rounded-lg border border-zinc-700 px-3 py-1 text-sm text-white transition-colors hover:bg-zinc-700">
                    Configurar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quality Levels */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Niveles de Calidad</h2>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
          {qualityLevels.map((level) => (
            <div key={level.quality} className={`rounded-lg border p-4 ${
              level.enabled
                ? 'border-purple-700 bg-purple-600/20'
                : 'border-zinc-800 bg-zinc-800/50'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <p className="font-bold text-white">{level.quality}</p>
                <input
                  type="checkbox"
                  defaultChecked={level.enabled}
                  className="h-4 w-4 rounded border-zinc-700 bg-zinc-800 text-purple-600 focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
              <p className="text-sm text-zinc-400">{level.bitrate}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Protocols */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Protocolos de Streaming</h2>
        <div className="space-y-3">
          {protocols.map((protocol) => (
            <div key={protocol.name} className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div>
                <p className="font-medium text-white">{protocol.name}</p>
                <p className="text-sm text-zinc-400">{protocol.description}</p>
              </div>
              <button className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                protocol.enabled ? 'bg-green-600' : 'bg-zinc-700'
              }`}>
                <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${
                  protocol.enabled ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Advanced Settings */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Configuración Avanzada</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <div>
              <p className="font-medium text-white">Adaptive Bitrate (ABR)</p>
              <p className="text-sm text-zinc-400">Ajustar calidad según ancho de banda</p>
            </div>
            <button
              onClick={() => setAdaptiveBitrate(!adaptiveBitrate)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                adaptiveBitrate ? 'bg-green-600' : 'bg-zinc-700'
              }`}
            >
              <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${
                adaptiveBitrate ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <div>
              <p className="font-medium text-white">Modo Baja Latencia</p>
              <p className="text-sm text-zinc-400">Reducir delay en streams en vivo</p>
            </div>
            <button
              onClick={() => setLowLatency(!lowLatency)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                lowLatency ? 'bg-green-600' : 'bg-zinc-700'
              }`}
            >
              <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${
                lowLatency ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Buffer Size (segundos)</label>
              <input
                type="number"
                defaultValue="5"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Max Concurrent Streams</label>
              <input
                type="number"
                defaultValue="100"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
          Probar Configuración
        </button>
        <button className="rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}
