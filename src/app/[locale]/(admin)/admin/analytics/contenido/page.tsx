'use client';

import Link from 'next/link';
import { Video, Radio, Eye, Clock, TrendingUp, ThumbsUp } from 'lucide-react';

export default function ContenidoAnalyticsPage() {
  const stats = [
    { name: 'Total Vistas', value: '1.2M', change: '+15.3%', icon: Eye, color: 'from-blue-600 to-cyan-600' },
    { name: 'Videos Publicados', value: '234', change: '+12', icon: Video, color: 'from-purple-600 to-pink-600' },
    { name: 'Streams Realizados', value: '156', change: '+23', icon: Radio, color: 'from-red-600 to-orange-600' },
    { name: 'Engagement Rate', value: '78%', change: '+5.2%', icon: ThumbsUp, color: 'from-green-600 to-emerald-600' },
  ];

  const topVideos = [
    { id: 1, title: 'Tutorial de React 2024', views: '125K', likes: '8.2K', comments: '1.2K', avgTime: '15:30', completion: '85%' },
    { id: 2, title: 'JavaScript ES2024', views: '98K', likes: '6.5K', comments: '890', avgTime: '18:20', completion: '92%' },
    { id: 3, title: 'Next.js Avanzado', views: '87K', likes: '5.8K', comments: '750', avgTime: '12:45', completion: '78%' },
    { id: 4, title: 'CSS Grid Layout', views: '76K', likes: '4.9K', comments: '620', avgTime: '10:15', completion: '71%' },
  ];

  const topStreams = [
    { id: 1, title: 'Gaming Live Tournament', peakViewers: '2.3K', avgViewers: '1.8K', duration: '3h 25m', engagement: '88%' },
    { id: 2, title: 'Music Concert Live', peakViewers: '1.9K', avgViewers: '1.5K', duration: '2h 15m', engagement: '92%' },
    { id: 3, title: 'Tech Talk Discussion', peakViewers: '1.2K', avgViewers: '950', duration: '1h 30m', engagement: '75%' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Análisis de Contenido</h1>
        <p className="mt-1 text-zinc-400">Rendimiento de videos y streams</p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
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

      {/* Top Content */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Videos */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Videos Más Exitosos</h2>
            <Link
              href="/admin/analytics/contenido/videos"
              className="text-sm text-purple-400 hover:text-purple-300"
            >
              Ver todos
            </Link>
          </div>
          <div className="space-y-3">
            {topVideos.map((video, index) => (
              <div
                key={video.id}
                className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600/20 font-bold text-purple-400">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white">{video.title}</p>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <p className="text-zinc-500">Vistas</p>
                        <p className="font-medium text-white">{video.views}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Completado</p>
                        <p className="font-medium text-green-400">{video.completion}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Likes</p>
                        <p className="font-medium text-white">{video.likes}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Tiempo Prom.</p>
                        <p className="font-medium text-white">{video.avgTime}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Streams */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Streams Más Exitosos</h2>
            <Link
              href="/admin/analytics/contenido/streams"
              className="text-sm text-purple-400 hover:text-purple-300"
            >
              Ver todos
            </Link>
          </div>
          <div className="space-y-3">
            {topStreams.map((stream, index) => (
              <div
                key={stream.id}
                className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-600/20 font-bold text-red-400">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white">{stream.title}</p>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <p className="text-zinc-500">Pico Viewers</p>
                        <p className="font-medium text-white">{stream.peakViewers}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Promedio</p>
                        <p className="font-medium text-white">{stream.avgViewers}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Duración</p>
                        <p className="font-medium text-white">{stream.duration}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Engagement</p>
                        <p className="font-medium text-green-400">{stream.engagement}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href="/admin/analytics/contenido/videos"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Video className="h-8 w-8 text-purple-400" />
          <h3 className="mt-3 font-semibold text-white">Análisis de Videos</h3>
          <p className="mt-1 text-sm text-zinc-400">Métricas detalladas de cada video</p>
        </Link>
        <Link
          href="/admin/analytics/contenido/streams"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Radio className="h-8 w-8 text-red-400" />
          <h3 className="mt-3 font-semibold text-white">Análisis de Streams</h3>
          <p className="mt-1 text-sm text-zinc-400">Rendimiento de transmisiones</p>
        </Link>
      </div>
    </div>
  );
}
