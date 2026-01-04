'use client';

import { Server, Globe, Zap, Shield } from 'lucide-react';
import { useState } from 'react';

export default function CDNPage() {
  const [enabled, setEnabled] = useState(true);
  const [autoOptimize, setAutoOptimize] = useState(true);

  const cdnProviders = [
    { name: 'Cloudflare', status: 'Activo', region: 'Global', latency: '12ms' },
    { name: 'Amazon CloudFront', status: 'Activo', region: 'Global', latency: '18ms' },
    { name: 'Fastly', status: 'Inactivo', region: 'US/EU', latency: '-' },
  ];

  const cacheSettings = [
    { type: 'Imágenes', ttl: '7 días', size: '2.4 GB' },
    { type: 'Videos', ttl: '30 días', size: '45.8 GB' },
    { type: 'CSS/JS', ttl: '1 día', size: '124 MB' },
    { type: 'API Responses', ttl: '5 minutos', size: '8 MB' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Configuración de CDN</h1>
        <p className="mt-1 text-zinc-400">Gestiona la entrega de contenido y caché</p>
      </div>

      {/* Main Settings */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Configuración General</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <div>
              <p className="font-medium text-white">Habilitar CDN</p>
              <p className="text-sm text-zinc-400">Distribuir contenido a través de CDN global</p>
            </div>
            <button
              onClick={() => setEnabled(!enabled)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                enabled ? 'bg-green-600' : 'bg-zinc-700'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                  enabled ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <div>
              <p className="font-medium text-white">Optimización Automática</p>
              <p className="text-sm text-zinc-400">Comprimir y optimizar automáticamente</p>
            </div>
            <button
              onClick={() => setAutoOptimize(!autoOptimize)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                autoOptimize ? 'bg-green-600' : 'bg-zinc-700'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                  autoOptimize ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* CDN Providers */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Proveedores CDN</h2>
        <div className="space-y-3">
          {cdnProviders.map((provider) => (
            <div key={provider.name} className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Server className="h-5 w-5 text-purple-400" />
                  <div>
                    <p className="font-medium text-white">{provider.name}</p>
                    <p className="text-sm text-zinc-400">{provider.region}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-zinc-500">Latencia</p>
                    <p className="font-medium text-white">{provider.latency}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                    provider.status === 'Activo'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-zinc-700 text-zinc-400'
                  }`}>
                    {provider.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cache Settings */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Configuración de Caché</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {cacheSettings.map((setting) => (
            <div key={setting.type} className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <p className="font-medium text-white">{setting.type}</p>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p className="text-xs text-zinc-500">TTL</p>
                  <p className="text-sm font-medium text-blue-400">{setting.ttl}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Tamaño en caché</p>
                  <p className="text-sm font-medium text-green-400">{setting.size}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
          Limpiar Caché
        </button>
        <button className="rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
          Guardar Cambios
        </button>
      </div>
    </div>
  );
}
