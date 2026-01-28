'use client';

import Link from 'next/link';
import {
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
  Timer,
} from 'lucide-react';
import { useState } from 'react';

// --- Interfaces de TypeScript ---
interface Metric {
  name: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ElementType;
  color: string;
}

interface AudienceData {
  country: string;
  code: string;
  users: string;
  percentage: number;
  trend: string;
  status: 'up' | 'down';
  avgTime: string;
  bounceRate: string;
}

interface DockItem {
  name: string;
  icon: React.ElementType;
  href: string;
}

export default function AnalyticsOverviewPage() {
  const [activeTab, setActiveTab] = useState<'list' | 'map'>('list');

  // --- DATOS ---
  const metrics: Metric[] = [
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

  const extendedAudienceData: AudienceData[] = [
    {
      country: 'España',
      code: 'ES',
      users: '12.5K',
      percentage: 45,
      trend: '+12%',
      status: 'up',
      avgTime: '18m 30s',
      bounceRate: '24%',
    },
    {
      country: 'México',
      code: 'MX',
      users: '8.3K',
      percentage: 30,
      trend: '+5%',
      status: 'up',
      avgTime: '15m 45s',
      bounceRate: '32%',
    },
    {
      country: 'Argentina',
      code: 'AR',
      users: '4.2K',
      percentage: 15,
      trend: '-2%',
      status: 'down',
      avgTime: '12m 10s',
      bounceRate: '45%',
    },
    {
      country: 'Colombia',
      code: 'CO',
      users: '2.8K',
      percentage: 10,
      trend: '+8%',
      status: 'up',
      avgTime: '14m 20s',
      bounceRate: '28%',
    },
    {
      country: 'Chile',
      code: 'CL',
      users: '1.2K',
      percentage: 5,
      trend: '+1%',
      status: 'up',
      avgTime: '11m 00s',
      bounceRate: '35%',
    },
  ];

  const dockItems: DockItem[] = [
    { name: 'Tiempo Real', icon: Clock, href: '/admin/analytics/tiempo-real' },
    { name: 'Audiencia', icon: Users, href: '/admin/analytics/audiencia' },
    { name: 'Videos Top', icon: Video, href: '/admin/analytics/contenido/videos' },
    { name: 'Contenido', icon: Layers, href: '/admin/analytics/contenido' },
    { name: 'Retención', icon: Activity, href: '/admin/analytics/retencion' },
    { name: 'KPIs', icon: BarChart3, href: '/admin/analytics/kpis' },
    { name: 'Engagement', icon: PieChart, href: '/admin/analytics/engagement' },
    { name: 'Eventos', icon: Eye, href: '/admin/analytics/eventos' },
    { name: 'Reportes', icon: FileText, href: '/admin/analytics/reportes' },
    { name: 'Revenue', icon: DollarSign, href: '/admin/analytics/revenue' },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Analytics Overview</h1>
        <p className="mt-1 text-zinc-400">Últimos 30 días</p>
      </div>

      {/* 1. Key Metrics Cards */}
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

      {/* 2. Sección Central: Audiencia Global (Con Tablas detalladas) */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-bold text-white">
              <Globe className="h-5 w-5 text-indigo-400" />
              Distribución Global
            </h2>
            <p className="text-sm text-zinc-400">Rendimiento detallado por región geográfica</p>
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
              Tabla Detallada
            </button>
            <button
              onClick={() => setActiveTab('map')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'map'
                  ? 'bg-zinc-700 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Mapa Térmico
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Visualización Gráfica (Columna Izquierda - Gráfica de barras verticales) */}
          <div className="relative flex min-h-[250px] flex-col justify-end rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-6 lg:col-span-1">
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
                  <div className="absolute -top-8 hidden rounded bg-zinc-800 px-2 py-1 text-[10px] text-white group-hover/bar:block">
                    {d.percentage}%
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-zinc-500">Volumen vs. Región</p>
          </div>

          {/* Tabla de Datos (Columnas Derecha) */}
          <div className="lg:col-span-2">
            {/* Header de la Tabla */}
            <div className="mb-2 grid grid-cols-12 px-4 text-xs font-medium tracking-wider text-zinc-500 uppercase">
              <div className="col-span-4">País</div>
              <div className="col-span-3 text-right">Usuarios</div>
              <div className="col-span-3 text-right">Tiempo Prom.</div>
              <div className="col-span-2 text-right">Rebote</div>
            </div>

            <div className="space-y-2">
              {extendedAudienceData.map((data) => (
                <div
                  key={data.country}
                  className="group grid grid-cols-12 items-center rounded-lg border border-transparent px-4 py-3 transition-colors hover:border-zinc-800 hover:bg-zinc-800/50"
                >
                  {/* Columna 1: País + Barra de progreso mejorada */}
                  <div className="col-span-4 flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-bold text-zinc-400 transition-colors group-hover:bg-zinc-700 group-hover:text-white">
                      {data.code}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-zinc-200 group-hover:text-white">
                        {data.country}
                      </p>

                      {/* BARRA DE PROGRESO PERSONALIZADA */}
                      <div className="group/progress relative mt-2 w-full max-w-[140px]">
                        {/* Tooltip flotante (se muestra al hacer hover sobre el wrapper de la barra) */}
                        <div className="absolute -top-8 left-0 z-10 hidden -translate-x-2 transform rounded bg-zinc-950 px-2 py-1 text-[10px] font-bold text-white ring-1 shadow-xl ring-zinc-800 group-hover/progress:block">
                          {data.percentage}%{/* Triangulito decorativo del tooltip */}
                          <div className="absolute -bottom-1 left-3 h-2 w-2 rotate-45 border-r border-b border-zinc-800/50 bg-zinc-950"></div>
                        </div>

                        {/* Contenedor gris (fondo de la barra) */}
                        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                          {/* Relleno de color */}
                          <div
                            className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                            style={{ width: `${data.percentage}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Columna 2: Usuarios + Tendencia */}
                  <div className="col-span-3 text-right">
                    <span className="block text-sm font-bold text-white">{data.users}</span>
                    <span
                      className={`flex items-center justify-end gap-1 text-xs ${
                        data.status === 'up' ? 'text-emerald-400' : 'text-red-400'
                      }`}
                    >
                      {data.status === 'up' ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                      {data.trend}
                    </span>
                  </div>

                  {/* Columna 3: Tiempo Promedio */}
                  <div className="col-span-3 flex items-center justify-end gap-2 text-right">
                    <div className="hidden sm:block">
                      <span className="block text-sm font-medium text-zinc-300">
                        {data.avgTime}
                      </span>
                      <span className="text-[10px] text-zinc-500">por sesión</span>
                    </div>
                    <Timer className="h-4 w-4 text-zinc-600 transition-colors group-hover:text-purple-400" />
                  </div>

                  {/* Columna 4: Tasa de Rebote */}
                  <div className="col-span-2 text-right">
                    <span className="text-sm font-medium text-zinc-400 transition-colors group-hover:text-white">
                      {data.bounceRate}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer de la tabla */}
            <div className="mt-4 flex justify-end border-t border-zinc-800 pt-4">
              <Link
                href="/admin/analytics/audiencia"
                className="flex items-center gap-1 text-xs font-medium text-indigo-400 transition-colors hover:text-indigo-300"
              >
                Ver reporte demográfico completo <ArrowUp className="h-3 w-3 rotate-45" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Dock de navegación estilo MAC */}
      <div className="pt-8">
        <h3 className="mb-6 text-center text-sm font-medium tracking-widest text-zinc-500 uppercase">
          Reportes Detallados
        </h3>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {dockItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group relative flex flex-col items-center"
            >
              <div className="absolute -top-10 mb-2 rounded-md bg-zinc-800 px-3 py-1.5 text-xs font-bold whitespace-nowrap text-white opacity-0 shadow-xl transition-all duration-200 group-hover:-translate-y-1 group-hover:opacity-100">
                {item.name}
                <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-zinc-800"></div>
              </div>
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
