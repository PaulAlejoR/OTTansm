'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Users,
  Eye,
  Play,
  Clock,
  Activity,
  TrendingUp,
  RefreshCw,
  Globe,
  Monitor,
  Smartphone,
  Tablet,
  Tv,
} from 'lucide-react';
import { useRealTimeMetrics } from '@/hooks/api/useAnalytics';

// Datos simulados para demostración (en producción vendrían del hook)
const mockRealTimeData = {
  activeUsers: 1250,
  activeViewers: 890,
  viewsLastMinute: 45,
  viewsLastHour: 2340,
};

const mockLiveContent = [
  { id: 1, title: 'Estreno: La Gran Película', viewers: 342, type: 'movie' },
  { id: 2, title: 'Serie: Episodio Final', viewers: 289, type: 'series' },
  { id: 3, title: 'Documental: Naturaleza', viewers: 156, type: 'documentary' },
  { id: 4, title: 'En Vivo: Concierto', viewers: 103, type: 'live' },
];

const mockTopPages = [
  { path: '/home', title: 'Inicio', users: 456 },
  { path: '/browse', title: 'Explorar', users: 234 },
  { path: '/my-list', title: 'Mi Lista', users: 123 },
  { path: '/search', title: 'Búsqueda', users: 98 },
];

const mockDeviceBreakdown = [
  { type: 'desktop', icon: Monitor, count: 520, percentage: 42 },
  { type: 'mobile', icon: Smartphone, count: 456, percentage: 36 },
  { type: 'tablet', icon: Tablet, count: 186, percentage: 15 },
  { type: 'tv', icon: Tv, count: 88, percentage: 7 },
];

const mockCountries = [
  { code: 'ES', name: 'España', users: 485, flag: '🇪🇸' },
  { code: 'MX', name: 'México', users: 312, flag: '🇲🇽' },
  { code: 'AR', name: 'Argentina', users: 198, flag: '🇦🇷' },
  { code: 'CO', name: 'Colombia', users: 156, flag: '🇨🇴' },
  { code: 'CL', name: 'Chile', users: 99, flag: '🇨🇱' },
];

export default function RealTimePage() {
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  // En producción, usar el token real
  // const { data: realTimeData, refetch } = useRealTimeMetrics(token);
  const realTimeData = mockRealTimeData;

  // Simular actualizaciones en tiempo real
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 30000); // Actualizar cada 30 segundos
    
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // await refetch();
    await new Promise((r) => setTimeout(r, 500));
    setLastUpdate(new Date());
    setIsRefreshing(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/analytics/overview"
            className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Activity className="h-6 w-6 text-green-400 animate-pulse" />
              Tiempo Real
            </h1>
            <p className="text-sm text-zinc-400">
              Última actualización: {lastUpdate.toLocaleTimeString()}
            </p>
          </div>
        </div>
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-2 rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          Actualizar
        </button>
      </div>

      {/* Main Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-blue-600/20 p-3">
              <Users className="h-6 w-6 text-blue-400" />
            </div>
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold text-white">
              {realTimeData.activeUsers.toLocaleString()}
            </p>
            <p className="text-sm text-zinc-400">Usuarios Activos</p>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-purple-600/20 p-3">
              <Play className="h-6 w-6 text-purple-400" />
            </div>
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold text-white">
              {realTimeData.activeViewers.toLocaleString()}
            </p>
            <p className="text-sm text-zinc-400">Reproduciendo Ahora</p>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-green-600/20 p-3">
              <Eye className="h-6 w-6 text-green-400" />
            </div>
            <span className="text-xs text-zinc-500">Último minuto</span>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold text-white">
              {realTimeData.viewsLastMinute}
            </p>
            <p className="text-sm text-zinc-400">Vistas/min</p>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-orange-600/20 p-3">
              <Clock className="h-6 w-6 text-orange-400" />
            </div>
            <span className="text-xs text-zinc-500">Última hora</span>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold text-white">
              {realTimeData.viewsLastHour.toLocaleString()}
            </p>
            <p className="text-sm text-zinc-400">Vistas/hora</p>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Live Content */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <TrendingUp className="h-5 w-5 text-purple-400" />
            Contenido en Reproducción
          </h2>
          <div className="space-y-3">
            {mockLiveContent.map((content, index) => (
              <div
                key={content.id}
                className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600/20 text-sm font-bold text-purple-400">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-white">{content.title}</p>
                    <p className="text-xs text-zinc-500 capitalize">{content.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Eye className="h-4 w-4 text-zinc-400" />
                  <span className="font-medium text-green-400">
                    {content.viewers}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Pages */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <Activity className="h-5 w-5 text-blue-400" />
            Páginas Activas
          </h2>
          <div className="space-y-3">
            {mockTopPages.map((page) => (
              <div
                key={page.path}
                className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-4"
              >
                <div>
                  <p className="font-medium text-white">{page.title}</p>
                  <p className="text-xs text-zinc-500">{page.path}</p>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="h-4 w-4 text-zinc-400" />
                  <span className="font-medium text-blue-400">{page.users}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Device Breakdown */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <Monitor className="h-5 w-5 text-green-400" />
            Dispositivos
          </h2>
          <div className="space-y-4">
            {mockDeviceBreakdown.map((device) => (
              <div key={device.type}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <device.icon className="h-4 w-4 text-zinc-400" />
                    <span className="font-medium capitalize text-white">{device.type}</span>
                  </div>
                  <span className="text-zinc-400">
                    {device.count} ({device.percentage}%)
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
                    style={{ width: `${device.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Geographic */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <Globe className="h-5 w-5 text-orange-400" />
            Ubicación
          </h2>
          <div className="space-y-3">
            {mockCountries.map((country) => (
              <div
                key={country.code}
                className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{country.flag}</span>
                  <span className="font-medium text-white">{country.name}</span>
                </div>
                <span className="font-medium text-orange-400">{country.users}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
