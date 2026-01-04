'use client';

import { ArrowLeft, Edit, Play, GripVertical, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function PlaylistDetailPage({ params }: { params: { id: string } }) {
  const videos = [
    { id: 1, title: 'Introducción a React', duration: '15:30', views: 1250, order: 1 },
    { id: 2, title: 'Componentes y Props', duration: '22:45', views: 980, order: 2 },
    { id: 3, title: 'State y Lifecycle', duration: '18:20', views: 850, order: 3 },
    { id: 4, title: 'Hooks en React', duration: '25:10', views: 1100, order: 4 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/contenido/playlists"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">Tutoriales de React</h1>
          <p className="mt-1 text-zinc-400">ID: {params.id} • 24 videos • 12,500 vistas</p>
        </div>
        <Link
          href={`/admin/contenido/playlists/${params.id}/editar`}
          className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
        >
          <Edit className="h-5 w-5" />
          Editar
        </Link>
      </div>

      {/* Playlist Info */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Información</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-zinc-400">Nombre</p>
            <p className="mt-1 font-medium text-white">Tutoriales de React</p>
          </div>
          <div>
            <p className="text-sm text-zinc-400">Estado</p>
            <span className="mt-1 inline-block rounded-full bg-green-500/20 px-3 py-1 text-sm font-medium text-green-400">
              Pública
            </span>
          </div>
          <div className="md:col-span-2">
            <p className="text-sm text-zinc-400">Descripción</p>
            <p className="mt-1 text-white">Aprende React desde cero con estos tutoriales completos</p>
          </div>
        </div>
      </div>

      {/* Videos */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Videos ({videos.length})</h2>
          <button className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-500">
            Agregar Videos
          </button>
        </div>
        <div className="space-y-2">
          {videos.map((video) => (
            <div key={video.id} className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
              <GripVertical className="h-5 w-5 text-zinc-500 cursor-move" />
              <div className="flex h-10 w-10 items-center justify-center rounded bg-zinc-700">
                <Play className="h-5 w-5 text-zinc-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-white">{video.title}</p>
                <div className="flex items-center gap-3 text-sm text-zinc-400">
                  <span>{video.duration}</span>
                  <span>{video.views} vistas</span>
                </div>
              </div>
              <button className="rounded-lg border border-red-700 bg-red-600/20 p-2 text-red-400 transition-colors hover:bg-red-600/30">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
