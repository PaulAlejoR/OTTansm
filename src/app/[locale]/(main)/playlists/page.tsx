'use client';

import Link from 'next/link';
import { ListVideo, Plus, Search, Play, Lock, Globe, MoreVertical, Eye, Video, Clock } from 'lucide-react';
import { useState } from 'react';
import Footer from '@/components/layout/Footer';

interface Playlist {
  id: number;
  name: string;
  description: string;
  videoCount: number;
  totalDuration: string;
  visibility: 'public' | 'private' | 'unlisted';
  thumbnail: string;
  views: string;
  updatedAt: string;
  channel: string;
}

export default function PlaylistsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterVisibility, setFilterVisibility] = useState<'all' | 'public' | 'private'>('all');

  const playlists: Playlist[] = [
    {
      id: 1,
      name: 'Mis Videos Favoritos',
      description: 'Los mejores videos que he encontrado',
      videoCount: 24,
      totalDuration: '8h 45min',
      visibility: 'private',
      thumbnail: 'MV',
      views: '0',
      updatedAt: 'Actualizada hoy',
      channel: 'Mi Canal',
    },
    {
      id: 2,
      name: 'Documentales de Naturaleza',
      description: 'Colección de documentales sobre vida salvaje',
      videoCount: 45,
      totalDuration: '32h 15min',
      visibility: 'public',
      thumbnail: 'DN',
      views: '12.5K',
      updatedAt: 'Hace 2 días',
      channel: 'Mi Canal',
    },
    {
      id: 3,
      name: 'Tutoriales de Programación',
      description: 'Aprende a programar desde cero',
      videoCount: 67,
      totalDuration: '45h 30min',
      visibility: 'public',
      thumbnail: 'TP',
      views: '8.3K',
      updatedAt: 'Hace 3 días',
      channel: 'Mi Canal',
    },
    {
      id: 4,
      name: 'Música para Trabajar',
      description: 'Música instrumental y ambiental',
      videoCount: 89,
      totalDuration: '72h 10min',
      visibility: 'public',
      thumbnail: 'MT',
      views: '15.7K',
      updatedAt: 'Hace 5 días',
      channel: 'Mi Canal',
    },
    {
      id: 5,
      name: 'Recetas de Cocina',
      description: 'Las mejores recetas y técnicas culinarias',
      videoCount: 32,
      totalDuration: '12h 20min',
      visibility: 'unlisted',
      thumbnail: 'RC',
      views: '245',
      updatedAt: 'Hace 1 semana',
      channel: 'Mi Canal',
    },
    {
      id: 6,
      name: 'Series que Ver',
      description: 'Lista de series pendientes',
      videoCount: 18,
      totalDuration: '24h 0min',
      visibility: 'private',
      thumbnail: 'SV',
      views: '0',
      updatedAt: 'Hace 1 semana',
      channel: 'Mi Canal',
    },
    {
      id: 7,
      name: 'Ejercicios en Casa',
      description: 'Rutinas de entrenamiento sin equipamiento',
      videoCount: 28,
      totalDuration: '9h 30min',
      visibility: 'public',
      thumbnail: 'EC',
      views: '5.2K',
      updatedAt: 'Hace 2 semanas',
      channel: 'Mi Canal',
    },
    {
      id: 8,
      name: 'Películas Clásicas',
      description: 'Cine clásico imperdible',
      videoCount: 15,
      totalDuration: '28h 45min',
      visibility: 'private',
      thumbnail: 'PC',
      views: '0',
      updatedAt: 'Hace 3 semanas',
      channel: 'Mi Canal',
    },
  ];

  const filteredPlaylists = playlists.filter(playlist => {
    const matchesSearch = playlist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         playlist.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVisibility = filterVisibility === 'all' || playlist.visibility === filterVisibility;
    return matchesSearch && matchesVisibility;
  });

  const getVisibilityIcon = (visibility: Playlist['visibility']) => {
    switch (visibility) {
      case 'public':
        return <Globe className="h-4 w-4" />;
      case 'private':
        return <Lock className="h-4 w-4" />;
      case 'unlisted':
        return <Eye className="h-4 w-4" />;
    }
  };

  const getVisibilityLabel = (visibility: Playlist['visibility']) => {
    switch (visibility) {
      case 'public':
        return 'Pública';
      case 'private':
        return 'Privada';
      case 'unlisted':
        return 'No listada';
    }
  };

  const getVisibilityColor = (visibility: Playlist['visibility']) => {
    switch (visibility) {
      case 'public':
        return 'bg-green-500/20 text-green-400';
      case 'private':
        return 'bg-red-500/20 text-red-400';
      case 'unlisted':
        return 'bg-yellow-500/20 text-yellow-400';
    }
  };

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white">
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 pb-8 sm:pb-12 md:pb-16 lg:pb-20">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">Mis Playlists</h1>
              <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-zinc-400">
                {filteredPlaylists.length} lista{filteredPlaylists.length !== 1 ? 's' : ''} de reproducción
              </p>
            </div>
            <button className="flex items-center gap-2 rounded-lg bg-red-600 px-4 sm:px-6 py-2.5 sm:py-3 font-semibold text-white transition-colors hover:bg-red-500 text-sm sm:text-base">
              <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
              Nueva Playlist
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 space-y-4">
          {/* Search */}
          <div className="relative max-w-xl">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Buscar playlists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900/50 py-3 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
            />
          </div>

          {/* Visibility Filter */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilterVisibility('all')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filterVisibility === 'all'
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'
              }`}
            >
              Todas
            </button>
            <button
              onClick={() => setFilterVisibility('public')}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filterVisibility === 'public'
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'
              }`}
            >
              <Globe className="h-4 w-4" />
              Públicas
            </button>
            <button
              onClick={() => setFilterVisibility('private')}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filterVisibility === 'private'
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'
              }`}
            >
              <Lock className="h-4 w-4" />
              Privadas
            </button>
          </div>
        </div>

        {/* Playlists Grid */}
        {filteredPlaylists.length > 0 ? (
          <div className="grid gap-4 sm:gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {filteredPlaylists.map((playlist) => (
              <div
                key={playlist.id}
                className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-zinc-700 hover:shadow-lg"
              >
                <Link href={`/playlists/${playlist.id}`}>
                  {/* Thumbnail */}
                  <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex flex-col items-center">
                        <div className="mb-2 text-5xl font-bold text-white">
                          {playlist.videoCount}
                        </div>
                        <div className="flex items-center gap-1 text-sm font-semibold text-white/80">
                          <Video className="h-4 w-4" />
                          Videos
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:bg-black/40" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="rounded-full bg-red-600 p-4">
                        <Play className="h-6 w-6 fill-white text-white" />
                      </div>
                    </div>
                    {/* Visibility Badge */}
                    <div className="absolute right-2 top-2">
                      <div className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium backdrop-blur-sm ${
                        getVisibilityColor(playlist.visibility)
                      }`}>
                        {getVisibilityIcon(playlist.visibility)}
                        {getVisibilityLabel(playlist.visibility)}
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="line-clamp-1 font-semibold text-white group-hover:text-red-500">
                      {playlist.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
                      {playlist.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {playlist.totalDuration}
                      </div>
                      {playlist.visibility === 'public' && (
                        <>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {playlist.views} vistas
                          </div>
                        </>
                      )}
                      <span>•</span>
                      <span>{playlist.updatedAt}</span>
                    </div>
                  </div>
                </Link>

                {/* Actions Menu */}
                <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <button className="rounded-lg bg-black/60 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/80">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 py-16 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-zinc-800">
              <ListVideo className="h-10 w-10 text-zinc-600" />
            </div>
            <h3 className="text-lg font-semibold text-white">
              No se encontraron playlists
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              {searchQuery ? 'Intenta con otro término de búsqueda' : 'Crea tu primera playlist para organizar tus videos'}
            </p>
            {!searchQuery && (
              <button className="mt-6 inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-500">
                <Plus className="h-5 w-5" />
                Crear Playlist
              </button>
            )}
          </div>
        )}

        {/* Info Card */}
        <div className="mt-8 rounded-xl border border-blue-900/50 bg-blue-950/30 p-4">
          <div className="flex gap-3">
            <ListVideo className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-400">Organiza tus videos</h3>
              <p className="mt-1 text-sm text-blue-300/80">
                Las playlists te permiten agrupar videos por temas, guardar tus favoritos y compartir colecciones con otros usuarios.
                Puedes hacer tus playlists públicas, privadas o no listadas.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
