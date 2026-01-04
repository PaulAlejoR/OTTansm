'use client';

import { ArrowLeft, Save, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function EditarVideoPage({ params }: { params: { id: string } }) {
  const [isPublic, setIsPublic] = useState(true);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href={`/admin/contenido/videos/${params.id}`}
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">Editar Video</h1>
          <p className="mt-1 text-zinc-400">ID: {params.id}</p>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Información del Video</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Título *</label>
            <input
              type="text"
              defaultValue="Tutorial completo de React"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Slug</label>
            <input
              type="text"
              defaultValue="tutorial-completo-react"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Descripción</label>
            <textarea
              rows={4}
              defaultValue="Aprende React desde cero con este tutorial completo."
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Categoría *</label>
              <select 
                defaultValue="tech"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="tech">Tecnología</option>
                <option value="education">Educación</option>
                <option value="entertainment">Entretenimiento</option>
                <option value="gaming">Gaming</option>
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
            <label className="block text-sm font-medium text-zinc-300 mb-2">Tags</label>
            <input
              type="text"
              defaultValue="react, javascript, tutorial, frontend"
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

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Configuración Avanzada</h2>
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Comentarios</label>
              <select className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                <option value="enabled">Habilitados</option>
                <option value="disabled">Deshabilitados</option>
                <option value="moderated">Moderados</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">Edad Mínima</label>
              <select className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                <option value="all">Para todos</option>
                <option value="13">13+</option>
                <option value="16">16+</option>
                <option value="18">18+</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 rounded-lg border border-red-700 bg-red-600/20 px-6 py-2 font-medium text-red-400 transition-colors hover:bg-red-600/30">
          <Trash2 className="h-5 w-5" />
          Eliminar Video
        </button>
        <div className="flex gap-3">
          <Link
            href={`/admin/contenido/videos/${params.id}`}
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
