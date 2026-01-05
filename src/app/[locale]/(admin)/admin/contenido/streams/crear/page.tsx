'use client';

import { ArrowLeft, Radio, Key, Copy } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function CrearStreamPage() {
  const [rtmpKey] = useState(() => 'rtmp-key-' + Math.random().toString(36).substr(2, 9));
  const [isScheduled, setIsScheduled] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/contenido/streams"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">Nuevo Stream</h1>
          <p className="mt-1 text-zinc-400">Configura tu transmisión en vivo</p>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Información del Stream</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Título *</label>
            <input
              type="text"
              placeholder="Ej: Gaming Session en Vivo"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Descripción</label>
            <textarea
              rows={4}
              placeholder="Descripción del stream..."
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Categoría</label>
              <select className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                <option>Seleccionar...</option>
                <option>Gaming</option>
                <option>Música</option>
                <option>Educación</option>
                <option>Tecnología</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Idioma</label>
              <select className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                <option>Español</option>
                <option>Inglés</option>
                <option>Portugués</option>
              </select>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <div>
              <p className="font-medium text-white">Programar Stream</p>
              <p className="text-sm text-zinc-400">Establecer fecha y hora de inicio</p>
            </div>
            <button
              onClick={() => setIsScheduled(!isScheduled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                isScheduled ? 'bg-purple-600' : 'bg-zinc-700'
              }`}
            >
              <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${
                isScheduled ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
          {isScheduled && (
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Fecha</label>
                <input
                  type="date"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Hora</label>
                <input
                  type="time"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div className="mb-6 flex items-center gap-2">
          <Key className="h-5 w-5 text-purple-400" />
          <h2 className="text-xl font-bold text-white">Configuración RTMP</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">URL del Servidor</label>
            <div className="flex gap-2">
              <input
                type="text"
                value="rtmp://live.ejemplo.com/app"
                readOnly
                className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white"
              />
              <button className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700">
                <Copy className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Clave de Stream</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={rtmpKey}
                readOnly
                className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-mono text-white"
              />
              <button className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700">
                <Copy className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-2 text-xs text-amber-400">⚠️ No compartas esta clave públicamente</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Link
          href="/admin/contenido/streams"
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Cancelar
        </Link>
        <button className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
          <Radio className="h-5 w-5" />
          Crear Stream
        </button>
      </div>
    </div>
  );
}
