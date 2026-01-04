'use client';

import { List, Plus, Edit, Trash2, Play } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function PlaylistsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const playlists = [
    { id: 1, name: 'Tutoriales de React', videos: 24, views: 12500, isPublic: true, thumbnail: '/thumb1.jpg' },
    { id: 2, name: 'JavaScript Avanzado', videos: 18, views: 9800, isPublic: true, thumbnail: '/thumb2.jpg' },
    { id: 3, name: 'CSS Moderno', videos: 15, views: 7600, isPublic: true, thumbnail: '/thumb3.jpg' },
    { id: 4, name: 'Backend con Node.js', videos: 22, views: 8900, isPublic: false, thumbnail: '/thumb4.jpg' },
    { id: 5, name: 'TypeScript Essentials', videos: 12, views: 5400, isPublic: true, thumbnail: '/thumb5.jpg' },
  ];

  const filteredPlaylists = playlists.filter(playlist =>
    playlist.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Playlists</h1>
          <p className="mt-1 text-zinc-400">Organiza tu contenido en listas</p>
        </div>
        <Link
          href="/admin/contenido/playlists/crear"
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-purple-500"
        >
          <Plus className="h-5 w-5" />
          Nueva Playlist
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Total Playlists</p>
          <p className="mt-2 text-2xl font-bold text-white">{playlists.length}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Videos Totales</p>
          <p className="mt-2 text-2xl font-bold text-white">{playlists.reduce((acc, p) => acc + p.videos, 0)}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Públicas</p>
          <p className="mt-2 text-2xl font-bold text-green-400">{playlists.filter(p => p.isPublic).length}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Privadas</p>
          <p className="mt-2 text-2xl font-bold text-zinc-400">{playlists.filter(p => !p.isPublic).length}</p>
        </div>
      </div>

      {/* Search */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <input
          type="text"
          placeholder="Buscar playlists..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
        />
      </div>

      {/* Playlists Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredPlaylists.map((playlist) => (
          <div key={playlist.id} className="group rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden transition-all hover:border-zinc-700">
            <div className="aspect-video bg-zinc-800 flex items-center justify-center">
              <List className="h-12 w-12 text-zinc-600" />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-white">{playlist.name}</h3>
                  <div className="mt-2 flex items-center gap-3 text-sm text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Play className="h-4 w-4" />
                      {playlist.videos} videos
                    </span>
                    <span>{playlist.views.toLocaleString()} vistas</span>
                  </div>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  playlist.isPublic
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-zinc-700 text-zinc-400'
                }`}>
                  {playlist.isPublic ? 'Pública' : 'Privada'}
                </span>
              </div>
              <div className="mt-4 flex gap-2">
                <Link
                  href={`/admin/contenido/playlists/${playlist.id}`}
                  className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-center text-sm text-white transition-colors hover:bg-zinc-700"
                >
                  Ver
                </Link>
                <Link
                  href={`/admin/contenido/playlists/${playlist.id}/editar`}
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
