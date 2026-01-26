'use client';

import Link from 'next/link';
import {
  Video,
  Radio,
  List,
  FolderOpen,
  Plus,
  TrendingUp,
  Loader2,
  RefreshCw,
  Tv,
} from 'lucide-react';
import { useContentStats, useActiveStreams } from '@/hooks/useContent';

export default function ContenidoPage() {
  const { data: stats, isLoading: statsLoading, refetch: refetchStats } = useContentStats();
  const { data: activeStreams, isLoading: streamsLoading } = useActiveStreams();

  const isLoading = statsLoading;

  const handleRefresh = () => {
    refetchStats();
  };

  const statsCards = [
    {
      name: 'Total Videos',
      value: stats?.totalVideos?.toLocaleString() || '0',
      icon: Video,
      color: 'from-purple-600 to-pink-600',
      href: '/admin/contenido/videos',
    },
    {
      name: 'Streams Activos',
      value: stats?.activeStreams?.toString() || '0',
      icon: Radio,
      color: 'from-red-600 to-orange-600',
      href: '/admin/contenido/streams',
    },
    {
      name: 'Categorías',
      value: stats?.totalCategories?.toString() || '0',
      icon: List,
      color: 'from-blue-600 to-cyan-600',
      href: '/admin/contenido/categorias',
    },
    {
      name: 'Playlists',
      value: stats?.totalPlaylists?.toString() || '0',
      icon: FolderOpen,
      color: 'from-green-600 to-emerald-600',
      href: '/admin/contenido/playlists',
    },
  ];

  const quickActions = [
    {
      name: 'Subir Video',
      description: 'Añadir nuevo contenido de video',
      icon: Video,
      href: '/admin/contenido/videos/nuevo',
      color: 'purple',
    },
    {
      name: 'Crear Stream',
      description: 'Iniciar una transmisión en vivo',
      icon: Radio,
      href: '/admin/contenido/streams/crear',
      color: 'red',
    },
    {
      name: 'Nueva Categoría',
      description: 'Organizar el contenido',
      icon: List,
      href: '/admin/contenido/categorias/crear',
      color: 'blue',
    },
    {
      name: 'Nueva Playlist',
      description: 'Agrupar videos relacionados',
      icon: FolderOpen,
      href: '/admin/contenido/playlists/crear',
      color: 'green',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Gestión de Contenido</h1>
          <p className="mt-1 text-zinc-400">Administra videos, streams, categorías y playlists</p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={isLoading}
          className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-indigo-500 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50"
        >
          <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
          Actualizar
        </button>
      </div>

      {/* Extra Stats */}
      {stats && (
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <p className="text-sm text-zinc-400">Videos Publicados</p>
            <p className="mt-1 text-2xl font-bold text-green-400">{stats.publishedVideos}</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <p className="text-sm text-zinc-400">En Procesamiento</p>
            <p className="mt-1 text-2xl font-bold text-yellow-400">{stats.processingVideos}</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <p className="text-sm text-zinc-400">Canales Verificados</p>
            <p className="mt-1 text-2xl font-bold text-blue-400">{stats.verifiedChannels}</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <p className="text-sm text-zinc-400">Vistas Totales</p>
            <p className="mt-1 text-2xl font-bold text-purple-400">
              {stats.totalViews?.toLocaleString()}
            </p>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat) => (
          <Link
            key={stat.name}
            href={stat.href}
            className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090b] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:shadow-xl hover:shadow-black/50"
          >
            <div
              className={`absolute -top-10 -right-12 h-32 w-32 bg-gradient-to-br ${stat.color} opacity-0 blur-[60px] transition-opacity duration-500 group-hover:opacity-50`}
            />
            <div className="flex items-center justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${stat.color} p-3`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>

              <p className="text-4xl font-bold text-white">{statsLoading ? '...' : stat.value}</p>
              {statsLoading && <Loader2 className="h-4 w-4 animate-spin text-zinc-500" />}
            </div>
            <div className="mt-4">
              <p className="text-m text-zinc-400">{stat.name}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Active Streams Section */}
      {activeStreams && activeStreams.length > 0 && (
        <div className="rounded-xl border border-red-800/50 bg-red-900/10 p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500"></span>
              </span>
              <h2 className="text-xl font-bold text-white">Streams en Vivo</h2>
            </div>
            <span className="rounded-full bg-red-500/20 px-2 py-1 text-xs font-medium text-red-400">
              {activeStreams.length} activos
            </span>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {activeStreams.slice(0, 3).map((stream) => (
              <Link
                key={stream.id}
                href={`/admin/contenido/streams/${stream.id}`}
                className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 hover:border-red-800"
              >
                <Radio className="h-5 w-5 text-red-400" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-white">{stream.title}</p>
                  <p className="text-sm text-zinc-400">{stream.viewerCount} espectadores</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Acciones Rápidas</h2>
        <div className="grid gap-2 md:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.name}
              href={action.href}
              className="group relative flex items-center gap-5 rounded-2xl border border-zinc-800/60 bg-[#09090b] p-5 transition-all duration-300 hover:border-zinc-700 hover:shadow-lg hover:shadow-black/40"
            >
              <div
                className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/80 transition-all duration-300 group-hover:border-${action.color}-500/30 group-hover:bg-${action.color}-500/10`}
              >
                <action.icon className={`h-6 w-6 text-${action.color}-400`} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white transition-colors group-hover:text-purple-400">
                  {action.name}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{action.description}</p>
              </div>
              <Plus className="h-5 w-5 text-zinc-500 transition-colors group-hover:text-purple-400" />
            </Link>
          ))}
        </div>
      </div>

      {/* Content Sections */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h3 className="mb-4 text-lg font-bold text-white">Gestión de Videos</h3>
          <div className="space-y-3">
            <Link
              href="/admin/contenido/videos"
              className="block rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800"
            >
              <p className="font-medium text-white">Ver Todos los Videos</p>
              <p className="text-sm text-zinc-400">Buscar, editar y eliminar videos</p>
            </Link>
            <Link
              href="/admin/contenido/videos/nuevo"
              className="block rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800"
            >
              <p className="font-medium text-white">Subir Nuevo Video</p>
              <p className="text-sm text-zinc-400">Añadir contenido de video</p>
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h3 className="mb-4 text-lg font-bold text-white">Gestión de Streams</h3>
          <div className="space-y-3">
            <Link
              href="/admin/contenido/streams"
              className="block rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800"
            >
              <p className="font-medium text-white">Ver Streams</p>
              <p className="text-sm text-zinc-400">Monitorear transmisiones activas</p>
            </Link>
            <Link
              href="/admin/contenido/streams/crear"
              className="block rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800"
            >
              <p className="font-medium text-white">Crear Stream</p>
              <p className="text-sm text-zinc-400">Iniciar nueva transmisión</p>
            </Link>
            <Link
              href="/admin/contenido/streams/monitor"
              className="block rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800"
            >
              <p className="font-medium text-white">Monitor de Streams</p>
              <p className="text-sm text-zinc-400">Vista en tiempo real</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
