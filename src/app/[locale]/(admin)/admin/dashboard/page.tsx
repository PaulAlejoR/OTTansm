'use client';

import { useState, useMemo } from 'react';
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
  Tv,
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
import { useAdminDashboard, useAdminStats } from '@/hooks/useAdmin';
import { useVideos } from '@/hooks/useVideo';
import { useLiveStreams } from '@/hooks/useStream';
import { formatLargeNumber } from '@/services/admin';
import { VideoStatus } from '@/types/video.types';

// --- INTERFACES PARA EL TIPADO ---

// 1. Interfaz para los datos que recibe el Tooltip de Recharts
interface CustomPayload {
  name: string;
  value: number | string;
  color?: string;
  fill?: string;
  payload?: Record<string, unknown>;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: CustomPayload[];
  label?: string;
}

// 2. Interfaz unificada para Videos y Streams
interface ContentItem {
  id: string | number;
  title: string;
  duration: string;
  status?: string;
  date?: string;
  views?: string;
  host?: string;
  viewers?: number;
}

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
  const { data: dashboard, isLoading, error, refetch } = useAdminDashboard();
  const { data: stats } = useAdminStats('month');
  const { data: videosData, isLoading: videosLoading } = useVideos({ limit: 4, sortBy: 'createdAt', sortOrder: 'desc' });
  const { data: liveStreamsData, isLoading: streamsLoading } = useLiveStreams({ limit: 4 });
  const [userChartType, setUserChartType] = useState<'growth' | 'status'>('growth');

  // Preparar datos de videos recientes desde el backend
  const recentVideos: ContentItem[] = useMemo(() => {
    if (!videosData?.data) return [];
    return videosData.data.slice(0, 4).map((video) => ({
      id: video.id,
      title: video.title,
      views: formatLargeNumber(video.views || 0),
      status: video.status === VideoStatus.PUBLISHED ? 'Publicado' : video.status === VideoStatus.DRAFT ? 'Borrador' : video.status,
      date: video.createdAt ? new Date(video.createdAt).toLocaleDateString('es-ES') : 'N/A',
      duration: formatDuration(video.duration || 0),
    }));
  }, [videosData]);

  // Preparar datos de streams activos desde el backend
  const activeStreams: ContentItem[] = useMemo(() => {
    if (!liveStreamsData?.data) return [];
    return liveStreamsData.data.slice(0, 4).map((stream) => ({
      id: stream.id,
      title: stream.title,
      viewers: stream.currentViewers || 0,
      host: stream.user?.displayName || stream.user?.username || 'Usuario',
      duration: formatStreamDuration(stream.actualStartAt),
    }));
  }, [liveStreamsData]);

  // Preparar datos para gráficas basados en datos del backend
  const estadoUsuario = useMemo(() => {
    if (!stats?.users?.byStatus) {
      return [
        { name: 'Activos', value: dashboard?.users?.active || 0, color: '#8b5cf6' },
        { name: 'Inactivos', value: 0, color: '#71717a' },
        { name: 'Suspendidos', value: 0, color: '#f97316' },
        { name: 'Baneados', value: 0, color: '#ef4444' },
      ];
    }
    return [
      { name: 'Activos', value: stats.users.byStatus.active || 0, color: '#8b5cf6' },
      { name: 'Inactivos', value: stats.users.byStatus.inactive || 0, color: '#71717a' },
      { name: 'Suspendidos', value: stats.users.byStatus.suspended || 0, color: '#f97316' },
      { name: 'Baneados', value: stats.users.byStatus.banned || 0, color: '#ef4444' },
    ];
  }, [stats, dashboard]);

  const contenidoData = useMemo(() => {
    return [
      { name: 'Videos', cantidad: dashboard?.videos?.total || stats?.content?.videos || 0, color: '#8b5cf6' },
      { name: 'Procesando', cantidad: dashboard?.videos?.processing || 0, color: '#ec4899' },
      { name: 'Publicados', cantidad: dashboard?.videos?.published || 0, color: '#3b82f6' },
      { name: 'Canales', cantidad: dashboard?.channels?.total || stats?.content?.channels || 0, color: '#10b981' },
    ];
  }, [dashboard, stats]);

  const engagementData = useMemo(() => {
    return [
      { name: 'Vistas Totales', valor: stats?.engagement?.totalViews || 0 },
      { name: 'Likes', valor: stats?.engagement?.totalLikes || 0 },
      { name: 'Comentarios', valor: stats?.engagement?.totalComments || 0 },
    ];
  }, [stats]);

  // Datos de ingresos desde el backend
  const revenueData = useMemo(() => {
    const today = dashboard?.revenue?.today || 0;
    const week = dashboard?.revenue?.thisWeek || 0;
    const month = dashboard?.revenue?.thisMonth || 0;
    // Crear datos aproximados basados en los totales disponibles
    return [
      { name: 'Lun', value: Math.round(week / 7) },
      { name: 'Mar', value: Math.round(week / 7 * 0.9) },
      { name: 'Mie', value: Math.round(week / 7 * 1.1) },
      { name: 'Jue', value: Math.round(week / 7 * 0.8) },
      { name: 'Vie', value: Math.round(week / 7 * 1.2) },
      { name: 'Sab', value: Math.round(week / 7 * 0.7) },
      { name: 'Dom', value: today },
    ];
  }, [dashboard]);

  // Datos de crecimiento de usuarios (placeholder basado en datos disponibles)
  const crecimientoUsuario = useMemo(() => {
    const total = dashboard?.users?.total || stats?.users?.total || 0;
    const newToday = dashboard?.users?.newToday || stats?.users?.newUsers || 0;
    const newWeek = dashboard?.users?.newThisWeek || 0;
    return [
      { name: 'Ene', total: Math.round(total * 0.7), nuevos: Math.round(newWeek * 0.8), cancelados: Math.round(newWeek * 0.1) },
      { name: 'Feb', total: Math.round(total * 0.75), nuevos: Math.round(newWeek * 0.9), cancelados: Math.round(newWeek * 0.08) },
      { name: 'Mar', total: Math.round(total * 0.8), nuevos: Math.round(newWeek * 1.0), cancelados: Math.round(newWeek * 0.12) },
      { name: 'Abr', total: Math.round(total * 0.85), nuevos: Math.round(newWeek * 1.1), cancelados: Math.round(newWeek * 0.06) },
      { name: 'May', total: Math.round(total * 0.92), nuevos: Math.round(newWeek * 0.95), cancelados: Math.round(newWeek * 0.1) },
      { name: 'Jun', total: total, nuevos: newToday * 7, cancelados: Math.round(newWeek * 0.08) },
    ];
  }, [dashboard, stats]);

  // Helper para formatear duración de video
  function formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${minutes}:${String(secs).padStart(2, '0')}`;
  }

  // Helper para formatear duración de stream
  function formatStreamDuration(startedAt?: string | null): string {
    if (!startedAt) return '0m';
    const start = new Date(startedAt);
    const now = new Date();
    const diffMs = now.getTime() - start.getTime();
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  }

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

      {/* KPI CARDS - Datos del Backend */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Total Usuarios</p>
              <p className="mt-2 text-3xl font-bold text-white">
                {formatLargeNumber(dashboard?.users?.total || 0)}
              </p>
              <p className="mt-1 text-xs text-green-400">
                +{dashboard?.users?.newToday || 0} hoy
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/20">
              <Users className="h-6 w-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Total Videos</p>
              <p className="mt-2 text-3xl font-bold text-white">
                {formatLargeNumber(dashboard?.videos?.total || 0)}
              </p>
              <p className="mt-1 text-xs text-purple-400">
                {dashboard?.videos?.published || 0} publicados
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/20">
              <Video className="h-6 w-6 text-purple-400" />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Canales</p>
              <p className="mt-2 text-3xl font-bold text-white">
                {formatLargeNumber(dashboard?.channels?.total || 0)}
              </p>
              <p className="mt-1 text-xs text-green-400">
                {dashboard?.channels?.verified || 0} verificados
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20">
              <Tv className="h-6 w-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Ingresos del Mes</p>
              <p className="mt-2 text-3xl font-bold text-white">
                ${formatLargeNumber(dashboard?.revenue?.thisMonth || 0)}
              </p>
              <p className="mt-1 text-xs text-green-400">
                ${dashboard?.revenue?.today || 0} hoy
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20">
              <DollarSign className="h-6 w-6 text-green-400" />
            </div>
          </div>
        </div>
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
                Total: <b className="text-white">{formatLargeNumber(dashboard?.users?.total || stats?.users?.total || 0)}</b>
              </span>
              <span className="text-zinc-400">
                Nuevos hoy: <b className="text-green-400">+{dashboard?.users?.newToday || stats?.users?.newUsers || 0}</b>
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
              <p className="font-mono text-lg text-white">{formatDuration(stats?.engagement?.avgWatchTime || 0)}</p>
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
            {videosLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
              </div>
            ) : recentVideos.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Video className="h-10 w-10 text-zinc-600" />
                <p className="mt-2 text-sm text-zinc-400">No hay videos recientes</p>
              </div>
            ) : (
              recentVideos.map((video) => (
                <ContentListItem key={video.id} item={video} type="video" />
              ))
            )}
          </div>
        </div>

        {/* Streams Activos */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white">Streams Activos</h2>
              {activeStreams.length > 0 && (
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500"></span>
                </span>
              )}
            </div>
            <Link
              href="/admin/contenido/streams"
              className="text-sm text-purple-400 hover:text-purple-300"
            >
              Ver todos
            </Link>
          </div>
          <div className="space-y-4">
            {streamsLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-red-500" />
              </div>
            ) : activeStreams.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Radio className="h-10 w-10 text-zinc-600" />
                <p className="mt-2 text-sm text-zinc-400">No hay streams activos</p>
              </div>
            ) : (
              activeStreams.map((stream) => (
                <ContentListItem key={stream.id} item={stream} type="stream" />
              ))
            )}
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
