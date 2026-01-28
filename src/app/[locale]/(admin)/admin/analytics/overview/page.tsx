'use client';

import Link from 'next/link';
import {
  TrendingUp,
  Users,
  Video,
  Eye,
  Clock,
  ArrowUp,
  ArrowDown,
  Globe,
  Activity,
  BarChart3,
  PieChart,
  Layers,
  DollarSign,
  FileText,
} from 'lucide-react';
import { useState } from 'react';

export default function AnalyticsOverviewPage() {
  const [activeTab, setActiveTab] = useState('list');

  const metrics = [
    {
      name: 'Vistas Totales',
      value: '1.2M',
      change: '+15.3%',
      trend: 'up',
      icon: Eye,
      color: 'from-blue-600 to-cyan-600',
    },
    {
      name: 'Usuarios Activos',
      value: '45.2K',
      change: '+8.7%',
      trend: 'up',
      icon: Users,
      color: 'from-green-600 to-emerald-600',
    },
    {
      name: 'Tiempo de Visión',
      value: '3.2M min',
      change: '+12.1%',
      trend: 'up',
      icon: Clock,
      color: 'from-purple-600 to-pink-600',
    },
    {
      name: 'Videos Vistos',
      value: '234K',
      change: '-2.3%',
      trend: 'down',
      icon: Video,
      color: 'from-orange-600 to-red-600',
    },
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

  const extendedAudienceData = [
    { country: 'España', code: 'ES', users: '12.5K', percentage: 45, trend: '+12%', status: 'up' },
    { country: 'México', code: 'MX', users: '8.3K', percentage: 30, trend: '+5%', status: 'up' },
    {
      country: 'Argentina',
      code: 'AR',
      users: '4.2K',
      percentage: 15,
      trend: '-2%',
      status: 'down',
    },
    { country: 'Colombia', code: 'CO', users: '2.8K', percentage: 10, trend: '+8%', status: 'up' },
    { country: 'Chile', code: 'CL', users: '1.2K', percentage: 5, trend: '+1%', status: 'up' },
  ];

  const dockItems = [
    { name: 'Tiempo Real', icon: Clock, href: '/admin/analytics/tiempo-real' },
    { name: 'Audiencia', icon: Users, href: '/admin/analytics/audiencia' },
    { name: 'Videos Top', icon: Video, href: '/admin/analytics/contenido/videos' }, // Agregado como pediste
    { name: 'Contenido', icon: Layers, href: '/admin/analytics/contenido' },
    { name: 'Retención', icon: Activity, href: '/admin/analytics/retencion' },
    { name: 'KPIs', icon: BarChart3, href: '/admin/analytics/kpis' },
    { name: 'Engagement', icon: PieChart, href: '/admin/analytics/engagement' },
    { name: 'Eventos', icon: Eye, href: '/admin/analytics/eventos' },
    { name: 'Reportes', icon: FileText, href: '/admin/analytics/reportes' },
    { name: 'Revenue', icon: DollarSign, href: '/admin/analytics/revenue' },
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
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm transition-colors hover:border-zinc-700"
          >
            <div className="flex items-center justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${metric.color} p-3`}>
                <metric.icon className="h-6 w-6 text-white" />
              </div>
              <span
                className={`flex items-center gap-1 text-sm font-medium ${
                  metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {metric.trend === 'up' ? (
                  <ArrowUp className="h-4 w-4" />
                ) : (
                  <ArrowDown className="h-4 w-4" />
                )}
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

      {/* Grafica con audencia Global */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-bold text-white">
              <Globe className="h-5 w-5 text-indigo-400" />
              Distribución Global
            </h2>
            <p className="text-sm text-zinc-400">Densidad de usuarios por región</p>
          </div>

          {/* Toggle Tabs */}
          <div className="flex items-center gap-1 rounded-lg bg-zinc-800/50 p-1">
            <button
              onClick={() => setActiveTab('list')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'list'
                  ? 'bg-zinc-700 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Gráfica
            </button>
            <button
              onClick={() => setActiveTab('map')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'map'
                  ? 'bg-zinc-700 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Mapa
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Visualización (Izquierda) */}
          <div className="relative flex min-h-[250px] flex-col justify-end rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-6 lg:col-span-1">
            {/* Simulación de Barras Verticales */}
            <div className="flex h-40 items-end justify-between gap-2">
              {extendedAudienceData.map((d) => (
                <div
                  key={d.code}
                  className="group/bar relative flex h-full w-full flex-col items-center justify-end"
                >
                  <div
                    className="w-full rounded-t-sm bg-indigo-500/20 transition-all duration-500 group-hover/bar:bg-indigo-500"
                    style={{ height: `${d.percentage}%` }}
                  ></div>
                  <span className="mt-2 text-xs font-medium text-zinc-500">{d.code}</span>
                  {/* Tooltip pequeño */}
                  <div className="absolute -top-8 hidden rounded bg-zinc-800 px-2 py-1 text-[10px] text-white group-hover/bar:block">
                    {d.percentage}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabla de Datos (Derecha) */}
          <div className="lg:col-span-2">
            <div className="space-y-2">
              {extendedAudienceData.map((data) => (
                <div
                  key={data.country}
                  className="group flex items-center justify-between rounded-lg border border-transparent px-4 py-3 transition-colors hover:border-zinc-800 hover:bg-zinc-800/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-bold text-zinc-400">
                      {data.code}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-zinc-200 group-hover:text-white">
                        {data.country}
                      </p>
                      <div className="mt-1 h-1 w-24 overflow-hidden rounded-full bg-zinc-800">
                        <div
                          className="h-full bg-indigo-500"
                          style={{ width: `${data.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block text-sm font-bold text-white">{data.users}</span>
                    <span
                      className={`text-xs ${data.status === 'up' ? 'text-emerald-400' : 'text-red-400'}`}
                    >
                      {data.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dock de navegación estilo MAC */}
      <div className="pt-8">
        <h3 className="mb-6 text-center text-sm font-medium tracking-widest text-zinc-500 uppercase">
          Reportes Detallados
        </h3>

        {/* Contenedor del Dock */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {dockItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group relative flex flex-col items-center"
            >
              {/* Tooltip (Aparece arriba con nombre) */}
              <div className="absolute -top-10 mb-2 rounded-md bg-zinc-800 px-3 py-1.5 text-xs font-bold whitespace-nowrap text-white opacity-0 shadow-xl transition-all duration-200 group-hover:-translate-y-1 group-hover:opacity-100">
                {item.name}
                {/* Triangulito del tooltip */}
                <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-zinc-800"></div>
              </div>

              {/* Icono Cuadrado (Efecto Zoom + Borde Rosa) */}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-400 transition-all duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-110 group-hover:border-pink-500 group-hover:text-pink-500 group-hover:shadow-[0_0_20px_rgba(236,72,153,0.3)] sm:h-16 sm:w-16">
                <item.icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
