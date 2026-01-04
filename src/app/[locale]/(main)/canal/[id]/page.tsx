'use client';

import Link from 'next/link';
import { Bell, BellOff, Share2, Play, Clock, Eye, ThumbsUp, MoreVertical, Grid, List, CheckCircle, Users, Video, Calendar } from 'lucide-react';
import { useState, use } from 'react';
import Footer from '@/components/layout/Footer';

export default function CanalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeTab, setActiveTab] = useState<'videos' | 'playlists' | 'sobre'>('videos');

  // Datos simulados del canal
  const channel = {
    id,
    name: 'Canal Discovery',
    avatar: 'CD',
    banner: '/assets/channel-banner.jpg',
    verified: true,
    subscribers: '2.5M',
    videoCount: 1248,
    description: 'Canal oficial con contenido educativo, documentales de naturaleza, ciencia, historia y tecnología. Descubre el mundo con nosotros.',
    joinedDate: 'Abril 2020',
    links: [
      { name: 'Sitio Web', url: 'https://discovery.com' },
      { name: 'Instagram', url: 'https://instagram.com/discovery' },
      { name: 'Twitter', url: 'https://twitter.com/discovery' },
    ],
  };

  const videos = [
    {
      id: 1,
      title: 'Los Secretos del Océano Profundo',
      thumbnail: '/placeholder-video.jpg',
      duration: '45:32',
      views: '1.2M',
      uploadedAt: 'Hace 2 días',
      likes: '45K',
    },
    {
      id: 2,
      title: 'Animales en Peligro de Extinción',
      thumbnail: '/placeholder-video.jpg',
      duration: '38:15',
      views: '850K',
      uploadedAt: 'Hace 5 días',
      likes: '32K',
    },
    {
      id: 3,
      title: 'El Universo y sus Misterios',
      thumbnail: '/placeholder-video.jpg',
      duration: '52:08',
      views: '2.1M',
      uploadedAt: 'Hace 1 semana',
      likes: '78K',
    },
    {
      id: 4,
      title: 'Civilizaciones Antiguas',
      thumbnail: '/placeholder-video.jpg',
      duration: '41:20',
      views: '1.5M',
      uploadedAt: 'Hace 1 semana',
      likes: '56K',
    },
    {
      id: 5,
      title: 'Tecnología del Futuro',
      thumbnail: '/placeholder-video.jpg',
      duration: '35:45',
      views: '920K',
      uploadedAt: 'Hace 2 semanas',
      likes: '38K',
    },
    {
      id: 6,
      title: 'Exploración Espacial',
      thumbnail: '/placeholder-video.jpg',
      duration: '48:30',
      views: '1.8M',
      uploadedAt: 'Hace 2 semanas',
      likes: '65K',
    },
    {
      id: 7,
      title: 'Vida Salvaje en África',
      thumbnail: '/placeholder-video.jpg',
      duration: '43:12',
      views: '1.1M',
      uploadedAt: 'Hace 3 semanas',
      likes: '48K',
    },
    {
      id: 8,
      title: 'Cambio Climático: La Realidad',
      thumbnail: '/placeholder-video.jpg',
      duration: '39:55',
      views: '750K',
      uploadedAt: 'Hace 3 semanas',
      likes: '29K',
    },
  ];

  const playlists = [
    {
      id: 1,
      name: 'Documentales de Naturaleza',
      videoCount: 45,
      thumbnail: '/placeholder-playlist.jpg',
      views: '5.2M',
    },
    {
      id: 2,
      name: 'Serie: El Universo',
      videoCount: 12,
      thumbnail: '/placeholder-playlist.jpg',
      views: '3.8M',
    },
    {
      id: 3,
      name: 'Historia de las Civilizaciones',
      videoCount: 28,
      thumbnail: '/placeholder-playlist.jpg',
      views: '4.1M',
    },
    {
      id: 4,
      name: 'Tecnología e Innovación',
      videoCount: 36,
      thumbnail: '/placeholder-playlist.jpg',
      views: '2.9M',
    },
  ];

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Banner del Canal */}
      <div className="relative h-48 w-full bg-gradient-to-r from-blue-900 via-purple-900 to-pink-900 md:h-64">
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Información del Canal */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-16 sm:-mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
            {/* Avatar */}
            <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-4xl font-bold text-white shadow-xl ring-4 ring-[#0a0a0a] sm:h-40 sm:w-40 sm:text-5xl">
              {channel.avatar}
            </div>

            {/* Info y Acciones */}
            <div className="flex flex-1 flex-col gap-4 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold sm:text-3xl">{channel.name}</h1>
                  {channel.verified && (
                    <CheckCircle className="h-6 w-6 fill-blue-500 text-white" />
                  )}
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{channel.subscribers} suscriptores</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Video className="h-4 w-4" />
                    <span>{channel.videoCount} videos</span>
                  </div>
                </div>
              </div>

              {/* Botones de Acción */}
              <div className="flex gap-2">
                <button
                  onClick={handleSubscribe}
                  className={`flex items-center gap-2 rounded-full px-6 py-2.5 font-semibold transition-all ${
                    isSubscribed
                      ? 'bg-zinc-800 text-white hover:bg-zinc-700'
                      : 'bg-red-600 text-white hover:bg-red-500'
                  }`}
                >
                  {isSubscribed ? (
                    <>
                      <BellOff className="h-5 w-5" />
                      Suscrito
                    </>
                  ) : (
                    <>
                      <Bell className="h-5 w-5" />
                      Suscribirse
                    </>
                  )}
                </button>
                <button className="flex items-center gap-2 rounded-full bg-zinc-800 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-zinc-700">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs de Navegación */}
        <div className="mt-6 border-b border-zinc-800">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab('videos')}
              className={`border-b-2 pb-3 font-semibold transition-colors ${
                activeTab === 'videos'
                  ? 'border-red-600 text-white'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              Videos
            </button>
            <button
              onClick={() => setActiveTab('playlists')}
              className={`border-b-2 pb-3 font-semibold transition-colors ${
                activeTab === 'playlists'
                  ? 'border-red-600 text-white'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              Playlists
            </button>
            <button
              onClick={() => setActiveTab('sobre')}
              className={`border-b-2 pb-3 font-semibold transition-colors ${
                activeTab === 'sobre'
                  ? 'border-red-600 text-white'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              Sobre
            </button>
          </div>
        </div>

        {/* Contenido según Tab Activo */}
        <div className="py-8">
          {/* Tab de Videos */}
          {activeTab === 'videos' && (
            <div>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold">Videos Subidos</h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`rounded-lg p-2 transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-zinc-800 text-white'
                        : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                    }`}
                  >
                    <Grid className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`rounded-lg p-2 transition-colors ${
                      viewMode === 'list'
                        ? 'bg-zinc-800 text-white'
                        : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                    }`}
                  >
                    <List className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {viewMode === 'grid' ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {videos.map((video) => (
                    <Link
                      key={video.id}
                      href={`/video/${video.id}`}
                      className="group"
                    >
                      <div className="relative aspect-video overflow-hidden rounded-xl bg-zinc-900">
                        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                          <div className="rounded-full bg-red-600 p-4">
                            <Play className="h-6 w-6 fill-white text-white" />
                          </div>
                        </div>
                        <div className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs font-semibold">
                          {video.duration}
                        </div>
                      </div>
                      <div className="mt-3">
                        <h3 className="line-clamp-2 font-semibold text-white group-hover:text-red-500">
                          {video.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap gap-1 text-xs text-zinc-400">
                          <div className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {video.views} visualizaciones
                          </div>
                          <span>•</span>
                          <span>{video.uploadedAt}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {videos.map((video) => (
                    <Link
                      key={video.id}
                      href={`/video/${video.id}`}
                      className="group flex gap-4 rounded-xl p-2 transition-colors hover:bg-zinc-900"
                    >
                      <div className="relative aspect-video w-64 flex-shrink-0 overflow-hidden rounded-lg bg-zinc-900">
                        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                          <div className="rounded-full bg-red-600 p-3">
                            <Play className="h-5 w-5 fill-white text-white" />
                          </div>
                        </div>
                        <div className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs font-semibold">
                          {video.duration}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white group-hover:text-red-500">
                          {video.title}
                        </h3>
                        <div className="mt-2 flex flex-wrap gap-3 text-sm text-zinc-400">
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            {video.views} visualizaciones
                          </div>
                          <div className="flex items-center gap-1">
                            <ThumbsUp className="h-4 w-4" />
                            {video.likes}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {video.uploadedAt}
                          </div>
                        </div>
                      </div>
                      <button className="self-start rounded-lg p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white">
                        <MoreVertical className="h-5 w-5" />
                      </button>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab de Playlists */}
          {activeTab === 'playlists' && (
            <div>
              <h2 className="mb-6 text-xl font-semibold">Playlists del Canal</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {playlists.map((playlist) => (
                  <Link
                    key={playlist.id}
                    href={`/playlists/${playlist.id}`}
                    className="group"
                  >
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-zinc-900">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-800 to-blue-900" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <div className="mb-2 text-4xl font-bold text-white">
                          {playlist.videoCount}
                        </div>
                        <div className="text-sm font-semibold text-white/80">
                          Videos
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        <div className="flex items-center gap-2 text-xs text-white/80">
                          <Eye className="h-3 w-3" />
                          {playlist.views} visualizaciones
                        </div>
                      </div>
                    </div>
                    <div className="mt-3">
                      <h3 className="font-semibold text-white group-hover:text-red-500">
                        {playlist.name}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-400">
                        Ver playlist completa →
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Tab de Sobre */}
          {activeTab === 'sobre' && (
            <div className="max-w-3xl">
              <div className="rounded-xl bg-zinc-900/50 p-6">
                <h2 className="mb-4 text-xl font-semibold">Descripción</h2>
                <p className="text-zinc-300">{channel.description}</p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className="mb-2 font-semibold text-zinc-400">Estadísticas</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-zinc-500" />
                        <span>{channel.subscribers} suscriptores</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Video className="h-4 w-4 text-zinc-500" />
                        <span>{channel.videoCount} videos</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-zinc-500" />
                        <span>Se unió en {channel.joinedDate}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-2 font-semibold text-zinc-400">Enlaces</h3>
                    <div className="space-y-2">
                      {channel.links.map((link, index) => (
                        <a
                          key={index}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-sm text-blue-400 hover:text-blue-300 hover:underline"
                        >
                          {link.name} →
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
