'use client';

import { Users, Video, Radio, TrendingUp, Eye, Clock, DollarSign, Play } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const stats = [
    { name: 'Usuarios Totales', value: '12,458', change: '+12.5%', icon: Users, color: 'from-blue-600 to-cyan-600' },
    { name: 'Videos Publicados', value: '1,234', change: '+8.2%', icon: Video, color: 'from-purple-600 to-pink-600' },
    { name: 'Streams Activos', value: '23', change: '+15.3%', icon: Radio, color: 'from-green-600 to-emerald-600' },
    { name: 'Vistas del Mes', value: '456.7K', change: '+23.1%', icon: Eye, color: 'from-orange-600 to-red-600' },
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
      <div>
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="mt-1 text-zinc-400">Resumen general de la plataforma</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${stat.color} p-3`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <span className="text-sm font-medium text-green-400">{stat.change}</span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-zinc-400">{stat.name}</p>
            </div>
          </div>
        ))}
      </div>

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
