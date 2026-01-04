'use client';

import { ArrowLeft, Save, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function EditarStreamPage({ params }: { params: { id: string } }) {
  const [isScheduled, setIsScheduled] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href={`/admin/contenido/streams/${params.id}`}
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">Editar Stream</h1>
          <p className="mt-1 text-zinc-400">ID: {params.id}</p>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Información del Stream</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Título *</label>
            <input
              type="text"
              defaultValue="Gaming Session en Vivo"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Descripción</label>
            <textarea
              rows={4}
              defaultValue="Sesión de gaming en vivo jugando los últimos lanzamientos."
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Categoría</label>
              <select 
                defaultValue="gaming"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="gaming">Gaming</option>
                <option value="music">Música</option>
                <option value="education">Educación</option>
                <option value="tech">Tecnología</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Idioma</label>
              <select 
                defaultValue="es"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="es">Español</option>
                <option value="en">Inglés</option>
                <option value="pt">Portugués</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Miniatura</label>
            <input
              type="file"
              accept="image/*"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white file:mr-4 file:rounded file:border-0 file:bg-purple-600 file:px-4 file:py-1 file:text-sm file:text-white hover:file:bg-purple-500"
            />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <div>
              <p className="font-medium text-white">Stream Programado</p>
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

      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 rounded-lg border border-red-700 bg-red-600/20 px-6 py-2 font-medium text-red-400 transition-colors hover:bg-red-600/30">
          <Trash2 className="h-5 w-5" />
          Eliminar Stream
        </button>
        <div className="flex gap-3">
          <Link
            href={`/admin/contenido/streams/${params.id}`}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            Cancelar
          </Link>
          <button className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
            <Save className="h-5 w-5" />
            Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  );
}
