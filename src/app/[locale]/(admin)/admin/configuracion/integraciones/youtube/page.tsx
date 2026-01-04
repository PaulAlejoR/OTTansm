'use client';

import { Youtube, Play, Upload, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';

export default function YoutubeIntegrationPage() {
  const [connected, setConnected] = useState(false);
  const [autoSync, setAutoSync] = useState(false);
  const [autoUpload, setAutoUpload] = useState(false);

  const recentVideos = [
    { title: 'Tutorial de React 2024', status: 'synced', views: 12500, date: '2024-01-03' },
    { title: 'JavaScript ES2024', status: 'synced', views: 9800, date: '2024-01-02' },
    { title: 'Next.js Avanzado', status: 'pending', views: 0, date: '2024-01-04' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Integración de YouTube</h1>
        <p className="mt-1 text-zinc-400">Sincroniza tu contenido con YouTube</p>
      </div>

      {/* Connection Status */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-red-600/20 p-3">
              <Youtube className="h-8 w-8 text-red-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Estado de Conexión</h2>
              <div className="mt-1 flex items-center gap-2">
                {connected ? (
                  <>
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm text-green-400">Conectado a YouTube</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-zinc-500" />
                    <span className="text-sm text-zinc-500">No conectado</span>
                  </>
                )}
              </div>
            </div>
          </div>
          {connected ? (
            <button
              onClick={() => setConnected(false)}
              className="rounded-lg border border-red-700 bg-red-600/20 px-6 py-2 font-medium text-red-400 transition-colors hover:bg-red-600/30"
            >
              Desconectar
            </button>
          ) : (
            <button
              onClick={() => setConnected(true)}
              className="rounded-lg bg-red-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-red-500"
            >
              Conectar con YouTube
            </button>
          )}
        </div>
      </div>

      {connected && (
        <>
          {/* Channel Info */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="mb-4 text-xl font-bold text-white">Información del Canal</h2>
            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <p className="text-sm text-zinc-400">Nombre del Canal</p>
                <p className="mt-1 font-medium text-white">Mi Canal de Tecnología</p>
              </div>
              <div>
                <p className="text-sm text-zinc-400">Suscriptores</p>
                <p className="mt-1 font-medium text-white">45.2K</p>
              </div>
              <div>
                <p className="text-sm text-zinc-400">Videos Totales</p>
                <p className="mt-1 font-medium text-white">234</p>
              </div>
              <div>
                <p className="text-sm text-zinc-400">Vistas Totales</p>
                <p className="mt-1 font-medium text-white">1.2M</p>
              </div>
            </div>
          </div>

          {/* Sync Settings */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="mb-6 text-xl font-bold text-white">Configuración de Sincronización</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
                <div>
                  <p className="font-medium text-white">Sincronización Automática</p>
                  <p className="text-sm text-zinc-400">Importar automáticamente videos nuevos</p>
                </div>
                <button
                  onClick={() => setAutoSync(!autoSync)}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    autoSync ? 'bg-green-600' : 'bg-zinc-700'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                      autoSync ? 'translate-x-6' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
                <div>
                  <p className="font-medium text-white">Subida Automática</p>
                  <p className="text-sm text-zinc-400">Subir videos de la plataforma a YouTube</p>
                </div>
                <button
                  onClick={() => setAutoUpload(!autoUpload)}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    autoUpload ? 'bg-green-600' : 'bg-zinc-700'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                      autoUpload ? 'translate-x-6' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Recent Videos */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Videos Recientes</h2>
              <button className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-500">
                <Upload className="h-4 w-4" />
                Sincronizar Ahora
              </button>
            </div>
            <div className="space-y-3">
              {recentVideos.map((video, index) => (
                <div key={index} className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
                  <div className="flex items-center gap-3">
                    <Play className="h-5 w-5 text-zinc-400" />
                    <div>
                      <p className="font-medium text-white">{video.title}</p>
                      <p className="text-sm text-zinc-400">{video.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm font-medium text-white">{video.views.toLocaleString()}</p>
                      <p className="text-xs text-zinc-500">vistas</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                      video.status === 'synced'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {video.status === 'synced' ? 'Sincronizado' : 'Pendiente'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end">
            <button className="rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
              Guardar Cambios
            </button>
          </div>
        </>
      )}
    </div>
  );
}
