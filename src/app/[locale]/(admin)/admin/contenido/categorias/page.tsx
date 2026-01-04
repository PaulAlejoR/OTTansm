'use client';

import { FolderOpen, Plus, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function CategoriasPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 1, name: 'Tecnología', slug: 'tecnologia', videos: 234, color: '#3b82f6', description: 'Videos sobre tecnología y desarrollo' },
    { id: 2, name: 'Educación', slug: 'educacion', videos: 156, color: '#10b981', description: 'Contenido educativo y tutoriales' },
    { id: 3, name: 'Entretenimiento', slug: 'entretenimiento', videos: 189, color: '#f59e0b', description: 'Videos de entretenimiento' },
    { id: 4, name: 'Gaming', slug: 'gaming', videos: 145, color: '#8b5cf6', description: 'Juegos y gameplays' },
    { id: 5, name: 'Música', slug: 'musica', videos: 98, color: '#ec4899', description: 'Videos musicales y conciertos' },
    { id: 6, name: 'Deportes', slug: 'deportes', videos: 78, color: '#ef4444', description: 'Contenido deportivo' },
  ];

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Categorías</h1>
          <p className="mt-1 text-zinc-400">Gestiona las categorías de contenido</p>
        </div>
        <Link
          href="/admin/contenido/categorias/crear"
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-purple-500"
        >
          <Plus className="h-5 w-5" />
          Nueva Categoría
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Total Categorías</p>
          <p className="mt-2 text-2xl font-bold text-white">{categories.length}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Videos Totales</p>
          <p className="mt-2 text-2xl font-bold text-white">{categories.reduce((acc, cat) => acc + cat.videos, 0)}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Promedio por Categoría</p>
          <p className="mt-2 text-2xl font-bold text-white">{Math.round(categories.reduce((acc, cat) => acc + cat.videos, 0) / categories.length)}</p>
        </div>
      </div>

      {/* Search */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <input
          type="text"
          placeholder="Buscar categorías..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
        />
      </div>

      {/* Categories Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredCategories.map((category) => (
          <div key={category.id} className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="rounded-lg p-3"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <FolderOpen className="h-6 w-6" style={{ color: category.color }} />
                </div>
                <div>
                  <h3 className="font-bold text-white">{category.name}</h3>
                  <p className="text-sm text-zinc-400">{category.slug}</p>
                </div>
              </div>
            </div>
            <p className="mt-3 text-sm text-zinc-400">{category.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-zinc-500">{category.videos} videos</span>
              <div className="flex gap-2">
                <Link
                  href={`/admin/contenido/categorias/${category.id}`}
                  className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
                >
                  <Edit className="h-4 w-4" />
                </Link>
                <button className="rounded-lg border border-red-700 bg-red-600/20 p-2 text-red-400 transition-colors hover:bg-red-600/30">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
