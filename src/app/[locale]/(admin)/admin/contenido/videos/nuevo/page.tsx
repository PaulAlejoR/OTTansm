'use client';

import { ArrowLeft, Upload, Film } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function NuevoVideoPage() {
  const [isPublic, setIsPublic] = useState(true);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/contenido/videos"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">Subir Video</h1>
          <p className="mt-1 text-zinc-400">Agrega un nuevo video a tu plataforma</p>
        </div>
      </div>

      {/* Upload Area */}
      <div className="rounded-xl border-2 border-dashed border-zinc-700 bg-zinc-900/50 p-12">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="rounded-full bg-purple-600/20 p-6">
            <Upload className="h-12 w-12 text-purple-400" />
          </div>
          <h3 className="mt-4 text-xl font-bold text-white">Arrastra tu video aquí</h3>
          <p className="mt-2 text-zinc-400">o haz clic para seleccionar archivos</p>
          <button className="mt-6 rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
            Seleccionar Video
          </button>
          <p className="mt-4 text-xs text-zinc-500">Formatos soportados: MP4, MOV, AVI, MKV (Máx. 5GB)</p>
        </div>
      </div>

      {/* Video Info */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Información del Video</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Título *</label>
            <input
              type="text"
              placeholder="Ej: Tutorial completo de React"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Descripción</label>
            <textarea
              rows={4}
              placeholder="Describe tu video..."
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Categoría *</label>
              <select className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                <option>Seleccionar...</option>
                <option>Tecnología</option>
                <option>Educación</option>
                <option>Entretenimiento</option>
                <option>Gaming</option>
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
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Tags</label>
            <input
              type="text"
              placeholder="Separados por comas: react, javascript, tutorial"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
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
              <p className="font-medium text-white">Hacer Público</p>
              <p className="text-sm text-zinc-400">El video será visible para todos</p>
            </div>
            <button
              onClick={() => setIsPublic(!isPublic)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                isPublic ? 'bg-green-600' : 'bg-zinc-700'
              }`}
            >
              <span className={`inline-block h-4 w-4 rounded-full bg-white transition ${
                isPublic ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Link
          href="/admin/contenido/videos"
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Cancelar
        </Link>
        <button className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-purple-500">
          <Film className="h-5 w-5" />
          Subir Video
        </button>
      </div>
    </div>
  );
}
