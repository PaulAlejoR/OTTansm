'use client';

import Link from 'next/link';
import { Play, Plus, Share2, Edit, Trash2, Lock, Globe, Eye, Clock, ThumbsUp, MoreVertical, Shuffle, Repeat, ChevronDown, ChevronUp } from 'lucide-react';
import { useState, use } from 'react';
import Footer from '@/components/layout/Footer';

interface Video {
  id: number;
  title: string;
  channel: string;
  channelAvatar: string;
  duration: string;
  views: string;
  uploadedAt: string;
  thumbnail: string;
}

export default function PlaylistDetailPage({ params }: { params: Promise<{ playlistId: string }> }) {
  const { playlistId } = use(params);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  // Datos simulados de la playlist
  const playlist = {
    id: playlistId,
    name: 'Documentales de Naturaleza',
    description: 'Una colección completa de los mejores documentales sobre vida salvaje, ecosistemas y maravillas naturales de nuestro planeta. Descubre la belleza de la naturaleza a través de estas increíbles producciones.',
    author: 'Mi Canal',
    authorAvatar: 'MC',
    videoCount: 45,
    totalViews: '12.5K',
    totalDuration: '32h 15min',
    visibility: 'public' as 'public' | 'private' | 'unlisted',
    updatedAt: 'Actualizada hace 2 días',
    createdAt: 'Creada el 15 de marzo de 2023',
  };

  const videos: Video[] = [
    {
      id: 1,
      title: 'Los Secretos del Océano Profundo',
      channel: 'Canal Discovery',
      channelAvatar: 'CD',
      duration: '45:32',
      views: '1.2M',
      uploadedAt: 'Hace 2 meses',
      thumbnail: '/placeholder.jpg',
    },
    {
      id: 2,
      title: 'Vida Salvaje en el Amazonas',
      channel: 'National Geographic',
      channelAvatar: 'NG',
      duration: '52:18',
      views: '890K',
      uploadedAt: 'Hace 3 meses',
      thumbnail: '/placeholder.jpg',
    },
    {
      id: 3,
      title: 'El Reino de los Leones',
      channel: 'Animal Planet',
      channelAvatar: 'AP',
      duration: '48:45',
      views: '1.5M',
      uploadedAt: 'Hace 4 meses',
      thumbnail: '/placeholder.jpg',
    },
    {
      id: 4,
      title: 'Aves Migratorias del Mundo',
      channel: 'BBC Earth',
      channelAvatar: 'BE',
      duration: '38:22',
      views: '750K',
      uploadedAt: 'Hace 5 meses',
      thumbnail: '/placeholder.jpg',
    },
    {
      id: 5,
      title: 'Vida en la Antártida',
      channel: 'Canal Discovery',
      channelAvatar: 'CD',
      duration: '41:15',
      views: '980K',
      uploadedAt: 'Hace 6 meses',
      thumbnail: '/placeholder.jpg',
    },
    {
      id: 6,
      title: 'Los Grandes Felinos de África',
      channel: 'National Geographic',
      channelAvatar: 'NG',
      duration: '55:30',
      views: '1.8M',
      uploadedAt: 'Hace 7 meses',
      thumbnail: '/placeholder.jpg',
    },
    {
      id: 7,
      title: 'Ecosistemas de Arrecifes de Coral',
      channel: 'Blue Planet',
      channelAvatar: 'BP',
      duration: '43:12',
      views: '650K',
      uploadedAt: 'Hace 8 meses',
      thumbnail: '/placeholder.jpg',
    },
    {
      id: 8,
      title: 'Desiertos: Vida en Condiciones Extremas',
      channel: 'BBC Earth',
      channelAvatar: 'BE',
      duration: '39:45',
      views: '820K',
      uploadedAt: 'Hace 9 meses',
      thumbnail: '/placeholder.jpg',
    },
  ];

  const getVisibilityIcon = () => {
    switch (playlist.visibility) {
      case 'public':
        return <Globe className="h-4 w-4" />;
      case 'private':
        return <Lock className="h-4 w-4" />;
      case 'unlisted':
        return <Eye className="h-4 w-4" />;
    }
  };

  const getVisibilityLabel = () => {
    switch (playlist.visibility) {
      case 'public':
        return 'Pública';
      case 'private':
        return 'Privada';
      case 'unlisted':
        return 'No listada';
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
          {/* Main Content */}
          <div>
            {/* Header */}
            <div className="mb-6">
              <Link
                href="/playlists"
                className="inline-flex items-center text-sm text-zinc-400 hover:text-white"
              >
                ← Volver a mis playlists
              </Link>
            </div>

            {/* Playlist Hero */}
            <div className="mb-8 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
              <div className="relative aspect-video bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900">
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="rounded-full bg-red-600 p-6 transition-transform hover:scale-110">
                    <Play className="h-12 w-12 fill-white text-white" />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="rounded-lg bg-black/60 p-4 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-3xl font-bold text-white">
                          {playlist.videoCount}
                        </div>
                        <div className="text-sm text-white/80">Videos en esta playlist</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-white">
                          {playlist.totalDuration}
                        </div>
                        <div className="text-sm text-white/80">Duración total</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold">{playlist.name}</h1>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
                      <Link
                        href="/canal/1"
                        className="flex items-center gap-2 hover:text-white"
                      >
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-xs font-bold text-white">
                          {playlist.authorAvatar}
                        </div>
                        {playlist.author}
                      </Link>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        {getVisibilityIcon()}
                        {getVisibilityLabel()}
                      </div>
                      <span>•</span>
                      <span>{playlist.totalViews} vistas</span>
                      <span>•</span>
                      <span>{playlist.updatedAt}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="rounded-lg bg-zinc-800 p-2 transition-colors hover:bg-zinc-700">
                      <Shuffle className="h-5 w-5" />
                    </button>
                    <button className="rounded-lg bg-zinc-800 p-2 transition-colors hover:bg-zinc-700">
                      <Share2 className="h-5 w-5" />
                    </button>
                    <button className="rounded-lg bg-zinc-800 p-2 transition-colors hover:bg-zinc-700">
                      <Edit className="h-5 w-5" />
                    </button>
                    <button className="rounded-lg bg-zinc-800 p-2 text-red-400 transition-colors hover:bg-red-900/50">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Description */}
                <div className="mt-4">
                  <div className={`overflow-hidden transition-all ${isExpanded ? 'max-h-none' : 'max-h-12'}`}>
                    <p className="text-sm text-zinc-300">{playlist.description}</p>
                  </div>
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="mt-2 flex items-center gap-1 text-sm font-semibold text-zinc-400 hover:text-white"
                  >
                    {isExpanded ? (
                      <>
                        Mostrar menos <ChevronUp className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Mostrar más <ChevronDown className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Video List */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Videos ({videos.length})</h2>
                <button className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-500">
                  <Play className="h-4 w-4" />
                  Reproducir todo
                </button>
              </div>

              <div className="space-y-2">
                {videos.map((video, index) => (
                  <Link
                    key={video.id}
                    href={`/video/${video.id}`}
                    className={`group flex gap-4 rounded-xl p-3 transition-colors hover:bg-zinc-900 ${
                      index === currentVideoIndex ? 'bg-zinc-900/50' : ''
                    }`}
                  >
                    {/* Index */}
                    <div className="flex w-8 flex-shrink-0 items-start justify-center pt-2">
                      <span className="text-sm font-medium text-zinc-500">{index + 1}</span>
                    </div>

                    {/* Thumbnail */}
                    <div className="relative aspect-video w-40 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-zinc-800 to-zinc-900">
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                        <div className="rounded-full bg-red-600 p-2">
                          <Play className="h-4 w-4 fill-white text-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-1 right-1 rounded bg-black/80 px-1.5 py-0.5 text-xs font-semibold">
                        {video.duration}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="line-clamp-2 font-semibold text-white group-hover:text-red-500">
                        {video.title}
                      </h3>
                      <div className="mt-1 flex items-center gap-2">
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-xs font-bold text-white">
                          {video.channelAvatar}
                        </div>
                        <Link
                          href={`/canal/${video.id}`}
                          className="text-sm text-zinc-400 hover:text-white"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {video.channel}
                        </Link>
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
                        <span>{video.views} vistas</span>
                        <span>•</span>
                        <span>{video.uploadedAt}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-start">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                        }}
                        className="rounded-lg p-2 text-zinc-400 opacity-0 transition-all hover:bg-zinc-800 hover:text-white group-hover:opacity-100"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-4 font-semibold">Acciones Rápidas</h3>
              <div className="space-y-2">
                <button className="flex w-full items-center gap-3 rounded-lg bg-zinc-800 px-4 py-3 text-sm font-medium transition-colors hover:bg-zinc-700">
                  <Play className="h-4 w-4" />
                  Reproducir todo
                </button>
                <button className="flex w-full items-center gap-3 rounded-lg bg-zinc-800 px-4 py-3 text-sm font-medium transition-colors hover:bg-zinc-700">
                  <Shuffle className="h-4 w-4" />
                  Modo aleatorio
                </button>
                <button className="flex w-full items-center gap-3 rounded-lg bg-zinc-800 px-4 py-3 text-sm font-medium transition-colors hover:bg-zinc-700">
                  <Plus className="h-4 w-4" />
                  Agregar videos
                </button>
                <button className="flex w-full items-center gap-3 rounded-lg bg-zinc-800 px-4 py-3 text-sm font-medium transition-colors hover:bg-zinc-700">
                  <Share2 className="h-4 w-4" />
                  Compartir playlist
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-4 font-semibold">Estadísticas</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Total de videos</span>
                  <span className="font-semibold">{playlist.videoCount}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Duración total</span>
                  <span className="font-semibold">{playlist.totalDuration}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Vistas totales</span>
                  <span className="font-semibold">{playlist.totalViews}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Visibilidad</span>
                  <span className="flex items-center gap-1 font-semibold">
                    {getVisibilityIcon()}
                    {getVisibilityLabel()}
                  </span>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-4 font-semibold">Información</h3>
              <div className="space-y-2 text-sm text-zinc-400">
                <p>{playlist.createdAt}</p>
                <p>{playlist.updatedAt}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
