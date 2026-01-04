'use client';

import Link from 'next/link';
import { Plus, Search, Filter, Video, Eye, Clock, MoreVertical, Edit, Trash2, BarChart3 } from 'lucide-react';
import { useState } from 'react';

export default function VideosPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');

  const videos = [
    { id: 1, title: 'Tutorial de React 2024', thumbnail: '/thumb1.jpg', status: 'Publicado', views: '12.5K', duration: '15:30', date: '2024-01-03', category: 'Tecnología' },
    { id: 2, title: 'Introducción a Next.js', thumbnail: '/thumb2.jpg', status: 'Publicado', views: '8.3K', duration: '22:15', date: '2024-01-02', category: 'Tecnología' },
    { id: 3, title: 'CSS Avanzado', thumbnail: '/thumb3.jpg', status: 'Borrador', views: '5.2K', duration: '18:45', date: '2024-01-01', category: 'Diseño' },
    { id: 4, title: 'JavaScript ES2024', thumbnail: '/thumb4.jpg', status: 'Publicado', views: '15.8K', duration: '25:00', date: '2023-12-30', category: 'Tecnología' },
    { id: 5, title: 'Node.js Backend', thumbnail: '/thumb5.jpg', status: 'Publicado', views: '9.7K', duration: '30:20', date: '2023-12-28', category: 'Tecnología' },
    { id: 6, title: 'TypeScript Basics', thumbnail: '/thumb6.jpg', status: 'Programado', views: '0', duration: '20:10', date: '2024-01-05', category: 'Tecnología' },
  ];

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'todos' || video.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Videos</h1>
          <p className="mt-1 text-zinc-400">Gestiona todo tu contenido de video</p>
        </div>
        <Link
          href="/admin/contenido/videos/nuevo"
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition-colors hover:bg-purple-500"
        >
          <Plus className="h-5 w-5" />
          Subir Video
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Buscar videos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 py-2 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilterStatus('todos')}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              filterStatus === 'todos'
                ? 'bg-purple-600 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setFilterStatus('publicado')}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              filterStatus === 'publicado'
                ? 'bg-purple-600 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            Publicados
          </button>
          <button
            onClick={() => setFilterStatus('borrador')}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              filterStatus === 'borrador'
                ? 'bg-purple-600 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:text-white'
            }`}
          >
            Borradores
          </button>
        </div>
      </div>

      {/* Videos Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredVideos.map((video) => (
          <div
            key={video.id}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden transition-all hover:border-zinc-700"
          >
            {/* Thumbnail */}
            <div className="relative aspect-video bg-zinc-800">
              <div className="absolute inset-0 flex items-center justify-center">
                <Video className="h-12 w-12 text-zinc-600" />
              </div>
              <div className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs font-medium text-white">
                {video.duration}
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="font-semibold text-white line-clamp-2 group-hover:text-purple-400 transition-colors">
                {video.title}
              </h3>
              <div className="mt-2 flex items-center gap-2 text-sm text-zinc-400">
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {video.views}
                </span>
                <span>•</span>
                <span>{video.date}</span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    video.status === 'Publicado'
                      ? 'bg-green-500/20 text-green-400'
                      : video.status === 'Borrador'
                      ? 'bg-yellow-500/20 text-yellow-400'
                      : 'bg-blue-500/20 text-blue-400'
                  }`}
                >
                  {video.status}
                </span>
                <div className="flex gap-1">
                  <Link
                    href={`/admin/contenido/videos/${video.id}/editar`}
                    className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/admin/contenido/videos/${video.id}/estadisticas`}
                    className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
                  >
                    <BarChart3 className="h-4 w-4" />
                  </Link>
                  <button className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-red-400 transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredVideos.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Video className="h-16 w-16 text-zinc-700" />
          <h3 className="mt-4 text-lg font-semibold text-white">No se encontraron videos</h3>
          <p className="mt-1 text-sm text-zinc-400">
            {searchQuery
              ? 'Intenta con otro término de búsqueda'
              : 'Comienza subiendo tu primer video'}
          </p>
        </div>
      )}
    </div>
  );
}
