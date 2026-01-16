'use client';

import { Users, Video, Radio, TrendingUp, Eye, Clock, DollarSign, Play, Loader2, RefreshCw, Tv } from 'lucide-react';
import Link from 'next/link';
import { useAdminDashboard, useAdminStats } from '@/hooks/useAdmin';
import { formatLargeNumber, formatCurrency } from '@/services/admin';

export default function DashboardPage() {
  const { data: dashboard, isLoading, error, refetch } = useAdminDashboard();
  const { data: stats } = useAdminStats('week');

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        <span className="ml-3 text-zinc-400">Cargando dashboard...</span>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="py-12 text-center">
        <TrendingUp className="mx-auto h-12 w-12 text-red-500" />
        <h3 className="mt-4 text-lg font-medium text-white">Error al cargar dashboard</h3>
        <p className="mt-2 text-sm text-zinc-400">{(error as Error).message}</p>
        <button
          onClick={() => refetch()}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-500"
        >
          <RefreshCw className="h-4 w-4" />
          Reintentar
        </button>
      </div>
    );
  }

  const statsCards = [
    { 
      name: 'Usuarios Totales', 
      value: formatLargeNumber(dashboard?.users?.total ?? 0), 
      subValue: `+${dashboard?.users?.newToday ?? 0} hoy`,
      icon: Users, 
      color: 'from-blue-600 to-cyan-600' 
    },
    { 
      name: 'Videos Publicados', 
      value: formatLargeNumber(dashboard?.videos?.published ?? 0), 
      subValue: `${dashboard?.videos?.processing ?? 0} procesando`,
      icon: Video, 
      color: 'from-purple-600 to-pink-600' 
    },
    { 
      name: 'Canales Activos', 
      value: formatLargeNumber(dashboard?.channels?.active ?? 0), 
      subValue: `${dashboard?.channels?.verified ?? 0} verificados`,
      icon: Tv, 
      color: 'from-green-600 to-emerald-600' 
    },
    { 
      name: 'Ingresos del Mes', 
      value: formatCurrency(dashboard?.revenue?.thisMonth ?? 0), 
      subValue: `${formatCurrency(dashboard?.revenue?.today ?? 0)} hoy`,
      icon: DollarSign, 
      color: 'from-orange-600 to-red-600' 
    },
  ];

  const recentVideos = [
    { id: 1, title: 'Tutorial de React 2024', views: '12.5K', status: 'Publicado', date: '2024-01-03' },
    { id: 2, title: 'Introducción a Next.js', views: '8.3K', status: 'Publicado', date: '2024-01-02' },
    { id: 3, title: 'CSS Avanzado', views: '5.2K', status: 'Borrador', date: '2024-01-01' },
    { id: 4, title: 'JavaScript ES2024', views: '15.8K', status: 'Publicado', date: '2023-12-30' },
  ];

  const activeStreams = [
    { id: 1, title: 'Gaming en vivo', viewers: 234, host: 'StreamerPro', duration: '2h 15m' },
    { id: 2, title: 'Charla Tech', viewers: 128, host: 'TechTalk', duration: '45m' },
    { id: 3, title: 'Música en directo', viewers: 567, host: 'MusicLive', duration: '1h 30m' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="mt-1 text-zinc-400">Resumen general de la plataforma</p>
        </div>
        <button
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white hover:bg-zinc-700"
        >
          <RefreshCw className="h-4 w-4" />
          Actualizar
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat) => (
          <div
            key={stat.name}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${stat.color} p-3`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <span className="text-sm font-medium text-green-400">{stat.subValue}</span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-zinc-400">{stat.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Stats detallados */}
      {stats && (
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Usuarios por Estado</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-zinc-400">Activos</span>
                <span className="text-green-400">{formatLargeNumber(stats.users?.byStatus?.active ?? 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Inactivos</span>
                <span className="text-yellow-400">{formatLargeNumber(stats.users?.byStatus?.inactive ?? 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Suspendidos</span>
                <span className="text-orange-400">{formatLargeNumber(stats.users?.byStatus?.suspended ?? 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Baneados</span>
                <span className="text-red-400">{formatLargeNumber(stats.users?.byStatus?.banned ?? 0)}</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Contenido</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-zinc-400">Videos</span>
                <span className="text-white">{formatLargeNumber(stats.content?.videos ?? 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Canales</span>
                <span className="text-white">{formatLargeNumber(stats.content?.channels ?? 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Comentarios</span>
                <span className="text-white">{formatLargeNumber(stats.content?.comments ?? 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Playlists</span>
                <span className="text-white">{formatLargeNumber(stats.content?.playlists ?? 0)}</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Engagement</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-zinc-400">Vistas Totales</span>
                <span className="text-white">{formatLargeNumber(stats.engagement?.totalViews ?? 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Likes</span>
                <span className="text-white">{formatLargeNumber(stats.engagement?.totalLikes ?? 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Comentarios</span>
                <span className="text-white">{formatLargeNumber(stats.engagement?.totalComments ?? 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Tiempo Promedio</span>
                <span className="text-white">{Math.round((stats.engagement?.avgWatchTime ?? 0) / 60)}min</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Videos */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Videos Recientes</h2>
            <Link
              href="/admin/contenido/videos"
              className="text-sm text-purple-400 hover:text-purple-300"
            >
              Ver todos
            </Link>
          </div>
          <div className="space-y-4">
            {recentVideos.map((video) => (
              <div
                key={video.id}
                className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-600/20">
                    <Video className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">{video.title}</p>
                    <p className="text-sm text-zinc-400">{video.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{video.views}</p>
                  <span
                    className={`text-xs ${
                      video.status === 'Publicado' ? 'text-green-400' : 'text-yellow-400'
                    }`}
                  >
                    {video.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Streams */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Streams Activos</h2>
            <Link
              href="/admin/contenido/streams"
              className="text-sm text-purple-400 hover:text-purple-300"
            >
              Ver todos
            </Link>
          </div>
          <div className="space-y-4">
            {activeStreams.map((stream) => (
              <div
                key={stream.id}
                className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-red-600/20">
                    <Radio className="h-5 w-5 text-red-400" />
                    <span className="absolute -right-1 -top-1 h-3 w-3 animate-pulse rounded-full bg-red-500" />
                  </div>
                  <div>
                    <p className="font-medium text-white">{stream.title}</p>
                    <p className="text-sm text-zinc-400">{stream.host}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-sm font-medium text-white">
                    <Eye className="h-4 w-4" />
                    {stream.viewers}
                  </div>
                  <p className="text-xs text-zinc-400">{stream.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Acciones Rápidas</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/admin/contenido/videos/nuevo"
            className="flex items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800"
          >
            <div className="rounded-lg bg-purple-600/20 p-2">
              <Video className="h-5 w-5 text-purple-400" />
            </div>
            <span className="font-medium text-white">Subir Video</span>
          </Link>
          <Link
            href="/admin/contenido/streams/crear"
            className="flex items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800"
          >
            <div className="rounded-lg bg-red-600/20 p-2">
              <Radio className="h-5 w-5 text-red-400" />
            </div>
            <span className="font-medium text-white">Crear Stream</span>
          </Link>
          <Link
            href="/admin/usuarios/lista"
            className="flex items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800"
          >
            <div className="rounded-lg bg-blue-600/20 p-2">
              <Users className="h-5 w-5 text-blue-400" />
            </div>
            <span className="font-medium text-white">Gestionar Usuarios</span>
          </Link>
          <Link
            href="/admin/analytics/overview"
            className="flex items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-800/50 p-4 transition-colors hover:bg-zinc-800"
          >
            <div className="rounded-lg bg-green-600/20 p-2">
              <TrendingUp className="h-5 w-5 text-green-400" />
            </div>
            <span className="font-medium text-white">Ver Analytics</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
