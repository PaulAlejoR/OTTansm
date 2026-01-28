'use client';

import { useState } from 'react';
import {
  Users,
  Video,
  Radio,
  TrendingUp,
  Loader2,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  BarChart3,
  DollarSign,
} from 'lucide-react';
import Link from 'next/link';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  Legend,
} from 'recharts';
import { useAdminDashboard } from '@/hooks/useAdmin';
import { formatLargeNumber } from '@/services/admin';

// --- INTERFACES PARA EL TIPADO ---

// 1. Interfaz para los datos que recibe el Tooltip de Recharts
interface CustomPayload {
  name: string;
  value: number | string;
  color?: string;
  fill?: string;
  payload?: Record<string, unknown>; // Para datos extra anidados si fuera necesario
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: CustomPayload[];
  label?: string;
}

// 2. Interfaz unificada para Videos y Streams
// Usamos '?' para propiedades que solo existen en uno de los dos tipos
interface ContentItem {
  id: number;
  title: string;
  duration: string;
  status?: string; // Común (aunque opcional en streams según tus mocks)
  date?: string; // Solo Video
  views?: string; // Solo Video
  host?: string; // Solo Stream
  viewers?: number; // Solo Stream
}

// --- DATOS MOCK ---

const revenueData = [
  { name: 'Lun', value: 4000 },
  { name: 'Mar', value: 3000 },
  { name: 'Mie', value: 2000 },
  { name: 'Jue', value: 2780 },
  { name: 'Vie', value: 1890 },
  { name: 'Sab', value: 2390 },
  { name: 'Dom', value: 3490 },
];

const crecimientoUsuario = [
  { name: 'Ene', total: 1200, nuevos: 200, cancelados: 50 },
  { name: 'Feb', total: 1350, nuevos: 250, cancelados: 40 },
  { name: 'Mar', total: 1600, nuevos: 350, cancelados: 60 },
  { name: 'Abr', total: 2100, nuevos: 550, cancelados: 30 },
  { name: 'May', total: 2500, nuevos: 450, cancelados: 50 },
  { name: 'Jun', total: 2900, nuevos: 480, cancelados: 40 },
];

const estadoUsuario = [
  { name: 'Activos', value: 2400, color: '#8b5cf6' },
  { name: 'Inactivos', value: 400, color: '#71717a' },
  { name: 'Suspendidos', value: 50, color: '#f97316' },
  { name: 'Baneados', value: 20, color: '#ef4444' },
];

const contenidoData = [
  { name: 'Videos', cantidad: 450, color: '#8b5cf6' },
  { name: 'Streams', cantidad: 120, color: '#ec4899' },
  { name: 'Original', cantidad: 80, color: '#3b82f6' },
  { name: 'Canales', cantidad: 50, color: '#10b981' },
];

const engagementData = [
  { name: 'Vistas Totales', valor: 85000 },
  { name: 'Orig. Views', valor: 35000 },
  { name: 'Stream Views', valor: 25000 },
];

const recentVideos: ContentItem[] = [
  {
    id: 1,
    title: 'Tutorial de React 2024',
    views: '12.5K',
    status: 'Publicado',
    date: '2024-01-03',
    duration: '14:20',
  },
  {
    id: 2,
    title: 'Introducción a Next.js',
    views: '8.3K',
    status: 'Publicado',
    date: '2024-01-02',
    duration: '10:05',
  },
  {
    id: 3,
    title: 'CSS Avanzado',
    views: '5.2K',
    status: 'Borrador',
    date: '2024-01-01',
    duration: '22:15',
  },
  {
    id: 4,
    title: 'JavaScript ES2024',
    views: '15.8K',
    status: 'Publicado',
    date: '2023-12-30',
    duration: '08:50',
  },
];

const activeStreams: ContentItem[] = [
  { id: 1, title: 'Gaming en vivo', viewers: 234, host: 'StreamerPro', duration: '2h 15m' },
  { id: 2, title: 'Charla Tech', viewers: 128, host: 'TechTalk', duration: '45m' },
  { id: 3, title: 'Música en directo', viewers: 567, host: 'MusicLive', duration: '1h 30m' },
];

// --- COMPONENTES AUXILIARES CON TIPADO ---

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-zinc-700 bg-zinc-900/95 p-3 shadow-xl backdrop-blur-md">
        <p className="mb-2 font-medium text-white">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color || entry.fill }}>
            {entry.name}:{' '}
            <span className="font-bold">{formatLargeNumber(Number(entry.value))}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Componente para items de lista Hover detallado
const ContentListItem = ({ item, type }: { item: ContentItem; type: 'video' | 'stream' }) => {
  return (
    <div className="group relative flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-all hover:bg-zinc-800">
      {/* Tooltip Detallado al Hover */}
      <div className="pointer-events-none absolute top-0 left-1/2 z-50 w-64 -translate-x-1/2 -translate-y-[110%] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <div className="rounded-xl border border-zinc-700 bg-zinc-950 p-4 shadow-2xl">
          <h4 className="mb-2 line-clamp-1 font-bold text-white">{item.title}</h4>
          <div className="space-y-2 text-xs text-zinc-400">
            <div className="flex justify-between">
              <span>Subido/Creado:</span>
              <span className="text-zinc-200">{item.date || 'Hace 2h'}</span>
            </div>
            <div className="flex justify-between">
              <span>Vistas Totales:</span>
              <span className="text-zinc-200">{type === 'video' ? item.views : item.viewers}</span>
            </div>
            <div className="flex justify-between">
              <span>Duración/Uptime:</span>
              <span className="text-zinc-200">{item.duration}</span>
            </div>
            <div className="flex items-center justify-between border-t border-zinc-800 pt-2">
              <span>Estado:</span>
              <span
                className={`flex items-center gap-1 font-medium ${item.status === 'Baneado' ? 'text-red-400' : 'text-green-400'}`}
              >
                {item.status === 'Baneado' ? <AlertCircle size={12} /> : <CheckCircle2 size={12} />}
                {item.status || 'Activo'}
              </span>
            </div>
          </div>
          {/* Triángulo del tooltip */}
          <div className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 translate-y-1/2 rotate-45 border-r border-b border-zinc-700 bg-zinc-950"></div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg ${type === 'video' ? 'bg-purple-600/20' : 'relative bg-red-600/20'}`}
        >
          {type === 'video' ? (
            <Video className="h-5 w-5 text-purple-400" />
          ) : (
            <>
              <Radio className="h-5 w-5 text-red-400" />
              <span className="absolute -top-1 -right-1 h-3 w-3 animate-pulse rounded-full bg-red-500" />
            </>
          )}
        </div>
        <div>
          <p className="cursor-help font-medium text-white transition-colors group-hover:text-purple-400">
            {item.title}
          </p>
          <p className="text-sm text-zinc-400">{type === 'video' ? item.date : item.host}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-medium text-white">
          {type === 'video' ? item.views : `${item.viewers} viewers`}
        </p>
        <span
          className={`text-xs ${item.status === 'Publicado' || !item.status ? 'text-green-400' : 'text-yellow-400'}`}
        >
          {item.status || 'En vivo'}
        </span>
      </div>
    </div>
  );
};

export default function DashboardPage() {
  const { data: _dashboard, isLoading, error, refetch } = useAdminDashboard(); // "_" prefix para variable no usada si es necesario
  const [userChartType, setUserChartType] = useState<'growth' | 'status'>('growth');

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

  return (
    <div className="space-y-8 pb-24">
      {' '}
      {/* Padding bottom para el dock */}
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="mt-1 text-zinc-400">Resumen general de la plataforma</p>
        </div>
        <button
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition-all duration-200 hover:scale-105 hover:bg-blue-500 active:scale-95"
        >
          <RefreshCw className="animate-spin-once h-4 w-4" />
          Actualizar
        </button>
      </div>
      {/* GRAFICA DE INGRESOS (revenue) */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xl font-bold text-white">
            <DollarSign className="h-5 w-5 text-green-500" />
            Ingresos Recientes
          </h2>
          <select className="rounded border-none bg-zinc-800 p-1 text-xs text-white">
            <option>Esta semana</option>
            <option>Este mes</option>
          </select>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis
                dataKey="name"
                stroke="#71717a"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#71717a"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value: number) => `$${value}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#10b981"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* GRAFICA DE USUARIOS (con toggle) */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-bold text-white">
              <Users className="h-5 w-5 text-blue-500" />
              Métricas de Usuarios
            </h2>
            <div className="mt-2 flex gap-4 text-sm">
              <span className="text-zinc-400">
                Total: <b className="text-white">12.5k</b>
              </span>
              <span className="text-zinc-400">
                Nuevos hoy: <b className="text-green-400">+124</b>
              </span>
            </div>
          </div>

          {/* Toggle Button */}
          <div className="flex items-center rounded-lg bg-zinc-800 p-1">
            <button
              onClick={() => setUserChartType('growth')}
              className={`rounded-md px-3 py-1.5 text-sm transition-all ${userChartType === 'growth' ? 'bg-zinc-700 text-white shadow' : 'text-zinc-400 hover:text-white'}`}
            >
              Crecimiento
            </button>
            <button
              onClick={() => setUserChartType('status')}
              className={`rounded-md px-3 py-1.5 text-sm transition-all ${userChartType === 'status' ? 'bg-zinc-700 text-white shadow' : 'text-zinc-400 hover:text-white'}`}
            >
              Estado
            </button>
          </div>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            {userChartType === 'growth' ? (
              <AreaChart data={crecimientoUsuario}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#71717a"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="total"
                  name="Total"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="url(#colorTotal)"
                />
                <Area
                  type="monotone"
                  dataKey="nuevos"
                  name="Nuevos"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="transparent"
                />
                <Area
                  type="monotone"
                  dataKey="cancelados"
                  name="Cancelados"
                  stroke="#ef4444"
                  strokeWidth={2}
                  fill="transparent"
                />
                <Legend iconType="circle" />
              </AreaChart>
            ) : (
              <BarChart data={estadoUsuario} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
                <XAxis type="number" stroke="#71717a" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="#e4e4e7"
                  width={80}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                  {estadoUsuario.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
      {/* COLUMNAS DE CONTENIDO Y ENGAGEMENT */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Contenido */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
            <Video className="h-5 w-5 text-purple-500" />
            Resumen de Contenido
          </h2>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={contenidoData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#71717a"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#27272a' }} />
                <Bar dataKey="cantidad" radius={[4, 4, 0, 0]}>
                  {contenidoData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Engagement */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="mb-4 flex items-start justify-between">
            <h2 className="flex items-center gap-2 text-xl font-bold text-white">
              <TrendingUp className="h-5 w-5 text-pink-500" />
              Engagement
            </h2>
            <div className="text-right">
              <p className="text-xs text-zinc-400">Tiempo Promedio</p>
              <p className="font-mono text-lg text-white">12m 45s</p>
            </div>
          </div>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagementData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={90}
                  stroke="#a1a1aa"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#27272a' }} />
                <Bar dataKey="valor" fill="#ec4899" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* LISTAS DETALLADAS (VIDEOS & STREAMS) */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Videos Recientes */}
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
              <ContentListItem key={video.id} item={video} type="video" />
            ))}
          </div>
        </div>

        {/* Streams Activos */}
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
              <ContentListItem key={stream.id} item={stream} type="stream" />
            ))}
          </div>
        </div>
      </div>
      {/* DOCK PARA LAS ACCIONES RÁPIDAS (estilo mac) */}
      <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2">
        <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 shadow-2xl backdrop-blur-2xl">
          {[
            {
              name: 'Subir Video',
              icon: Video,
              color: 'text-purple-400',
              href: '/admin/videos/new',
            },
            {
              name: 'Crear Stream',
              icon: Radio,
              color: 'text-red-400',
              href: '/admin/streams/new',
            },
            { name: 'Usuarios', icon: Users, color: 'text-blue-400', href: '/admin/users' },
            {
              name: 'Analytics',
              icon: BarChart3,
              color: 'text-green-400',
              href: '/admin/analytics',
            },
          ].map((action) => (
            <Link
              key={action.name}
              href={action.href}
              className="group relative flex flex-col items-center justify-end transition-all duration-300 hover:-translate-y-2"
            >
              {/* Tooltip del Dock */}
              <div className="absolute -top-10 opacity-0 transition-all duration-300 group-hover:-top-12 group-hover:opacity-100">
                <div className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs font-medium whitespace-nowrap text-white shadow-lg">
                  {action.name}
                </div>
                {/* Flecha pequeña */}
                <div className="mx-auto h-2 w-2 -translate-y-1 rotate-45 border-r border-b border-zinc-700 bg-zinc-700"></div>
              </div>

              {/* Icono con efecto de escala */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/5 bg-zinc-800/80 shadow-lg transition-all duration-200 group-hover:h-14 group-hover:w-14 group-hover:bg-zinc-700 group-hover:shadow-purple-500/20">
                <action.icon
                  className={`h-6 w-6 ${action.color} transition-all group-hover:h-7 group-hover:w-7`}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
