'use client';

import Link from 'next/link';
import { TrendingUp, Users, Video, Eye, Clock, ArrowUp, ArrowDown } from 'lucide-react';

export default function AnalyticsOverviewPage() {
  const metrics = [
    { name: 'Vistas Totales', value: '1.2M', change: '+15.3%', trend: 'up', icon: Eye, color: 'from-blue-600 to-cyan-600' },
    { name: 'Usuarios Activos', value: '45.2K', change: '+8.7%', trend: 'up', icon: Users, color: 'from-green-600 to-emerald-600' },
    { name: 'Tiempo de Visión', value: '3.2M min', change: '+12.1%', trend: 'up', icon: Clock, color: 'from-purple-600 to-pink-600' },
    { name: 'Videos Vistos', value: '234K', change: '-2.3%', trend: 'down', icon: Video, color: 'from-orange-600 to-red-600' },
  ];

  const topVideos = [
    { id: 1, title: 'Tutorial de React 2024', views: '125K', avgTime: '15:30', engagement: '85%' },
    { id: 2, title: 'Introducción a Next.js', views: '98K', avgTime: '12:45', engagement: '78%' },
    { id: 3, title: 'JavaScript ES2024', views: '87K', avgTime: '18:20', engagement: '92%' },
    { id: 4, title: 'CSS Avanzado', views: '76K', avgTime: '10:15', engagement: '71%' },
  ];

  const audienceData = [
    { country: 'España', users: '12.5K', percentage: '45%' },
    { country: 'México', users: '8.3K', percentage: '30%' },
    { country: 'Argentina', users: '4.2K', percentage: '15%' },
    { country: 'Colombia', users: '2.8K', percentage: '10%' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Analytics Overview</h1>
        <p className="mt-1 text-zinc-400">Últimos 30 días</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.name}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${metric.color} p-3`}>
                <metric.icon className="h-6 w-6 text-white" />
              </div>
              <span className={`flex items-center gap-1 text-sm font-medium ${
                metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}>
                {metric.trend === 'up' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                {metric.change}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-white">{metric.value}</p>
              <p className="text-sm text-zinc-400">{metric.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Videos */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Videos Más Vistos</h2>
            <Link
              href="/admin/analytics/contenido/videos"
              className="text-sm text-purple-400 hover:text-purple-300"
            >
              Ver más
            </Link>
          </div>
          <div className="space-y-3">
            {topVideos.map((video, index) => (
              <div
                key={video.id}
                className="flex items-center gap-4 rounded-lg border border-zinc-800 bg-zinc-800/50 p-4"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600/20 font-bold text-purple-400">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-white">{video.title}</p>
                  <div className="mt-1 flex items-center gap-3 text-xs text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {video.views}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {video.avgTime}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-green-400">{video.engagement}</p>
                  <p className="text-xs text-zinc-500">Engagement</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audience by Country */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Audiencia por País</h2>
            <Link
              href="/admin/analytics/audiencia/geografica"
              className="text-sm text-purple-400 hover:text-purple-300"
            >
              Ver más
            </Link>
          </div>
          <div className="space-y-4">
            {audienceData.map((data) => (
              <div key={data.country}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium text-white">{data.country}</span>
                  <span className="text-zinc-400">{data.users}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-purple-600 to-blue-600"
                    style={{ width: data.percentage }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Reportes Detallados</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <Link
            href="/admin/analytics/tiempo-real"
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
          >
            <TrendingUp className="h-8 w-8 text-green-400" />
            <h3 className="mt-3 font-semibold text-white">Tiempo Real</h3>
            <p className="mt-1 text-sm text-zinc-400">Usuarios activos ahora</p>
          </Link>
          <Link
            href="/admin/analytics/audiencia"
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
          >
            <Users className="h-8 w-8 text-blue-400" />
            <h3 className="mt-3 font-semibold text-white">Audiencia</h3>
            <p className="mt-1 text-sm text-zinc-400">Demografía y comportamiento</p>
          </Link>
          <Link
            href="/admin/analytics/contenido"
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
          >
            <Video className="h-8 w-8 text-purple-400" />
            <h3 className="mt-3 font-semibold text-white">Contenido</h3>
            <p className="mt-1 text-sm text-zinc-400">Rendimiento de videos</p>
          </Link>
          <Link
            href="/admin/analytics/retencion"
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
          >
            <TrendingUp className="h-8 w-8 text-yellow-400" />
            <h3 className="mt-3 font-semibold text-white">Retención</h3>
            <p className="mt-1 text-sm text-zinc-400">Análisis de cohortes</p>
          </Link>
          <Link
            href="/admin/analytics/kpis"
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
          >
            <TrendingUp className="h-8 w-8 text-orange-400" />
            <h3 className="mt-3 font-semibold text-white">KPIs</h3>
            <p className="mt-1 text-sm text-zinc-400">Dashboard de métricas</p>
          </Link>
        </div>
      </div>

      {/* Secondary Links */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/admin/analytics/engagement"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <TrendingUp className="h-8 w-8 text-pink-400" />
          <h3 className="mt-3 font-semibold text-white">Engagement</h3>
          <p className="mt-1 text-sm text-zinc-400">Interacción de usuarios</p>
        </Link>
        <Link
          href="/admin/analytics/eventos"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Eye className="h-8 w-8 text-cyan-400" />
          <h3 className="mt-3 font-semibold text-white">Eventos</h3>
          <p className="mt-1 text-sm text-zinc-400">Explorador de eventos</p>
        </Link>
        <Link
          href="/admin/analytics/reportes"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <TrendingUp className="h-8 w-8 text-indigo-400" />
          <h3 className="mt-3 font-semibold text-white">Reportes</h3>
          <p className="mt-1 text-sm text-zinc-400">Exportar datos</p>
        </Link>
        <Link
          href="/admin/analytics/revenue"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <TrendingUp className="h-8 w-8 text-emerald-400" />
          <h3 className="mt-3 font-semibold text-white">Revenue</h3>
          <p className="mt-1 text-sm text-zinc-400">Ingresos y monetización</p>
        </Link>
      </div>
    </div>
  );
}
