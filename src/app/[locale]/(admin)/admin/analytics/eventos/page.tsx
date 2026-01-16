'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  RefreshCw,
  Download,
  Search,
  Filter,
  Eye,
  Play,
  Heart,
  Share2,
  MessageSquare,
  User,
  Monitor,
  Smartphone,
  Globe,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { AnalyticsEventType, DeviceType } from '@/types/analytics.types';

// Mock data
const mockEvents = [
  {
    id: '1',
    eventType: AnalyticsEventType.VIDEO_START,
    eventName: 'Video Started',
    userId: 'user-123',
    videoId: 'video-456',
    videoTitle: 'Tutorial React 2024',
    deviceType: 'desktop',
    country: 'ES',
    browser: 'Chrome',
    createdAt: '2026-01-16T10:30:00Z',
  },
  {
    id: '2',
    eventType: AnalyticsEventType.VIDEO_COMPLETE,
    eventName: 'Video Completed',
    userId: 'user-456',
    videoId: 'video-789',
    videoTitle: 'Introducción a Next.js',
    deviceType: 'mobile',
    country: 'MX',
    browser: 'Safari',
    createdAt: '2026-01-16T10:28:00Z',
  },
  {
    id: '3',
    eventType: AnalyticsEventType.LIKE,
    eventName: 'Video Liked',
    userId: 'user-789',
    videoId: 'video-456',
    videoTitle: 'Tutorial React 2024',
    deviceType: 'tablet',
    country: 'AR',
    browser: 'Firefox',
    createdAt: '2026-01-16T10:25:00Z',
  },
  {
    id: '4',
    eventType: AnalyticsEventType.SHARE,
    eventName: 'Video Shared',
    userId: 'user-321',
    videoId: 'video-123',
    videoTitle: 'JavaScript ES2024',
    deviceType: 'mobile',
    country: 'CO',
    browser: 'Chrome',
    createdAt: '2026-01-16T10:22:00Z',
  },
  {
    id: '5',
    eventType: AnalyticsEventType.COMMENT,
    eventName: 'Comment Posted',
    userId: 'user-654',
    videoId: 'video-789',
    videoTitle: 'Introducción a Next.js',
    deviceType: 'desktop',
    country: 'ES',
    browser: 'Edge',
    createdAt: '2026-01-16T10:20:00Z',
  },
  {
    id: '6',
    eventType: AnalyticsEventType.PAGE_VIEW,
    eventName: 'Page Viewed',
    userId: null,
    videoId: null,
    videoTitle: null,
    deviceType: 'mobile',
    country: 'CL',
    browser: 'Safari',
    createdAt: '2026-01-16T10:18:00Z',
  },
  {
    id: '7',
    eventType: AnalyticsEventType.SEARCH,
    eventName: 'Search Performed',
    userId: 'user-111',
    videoId: null,
    videoTitle: null,
    deviceType: 'desktop',
    country: 'ES',
    browser: 'Chrome',
    createdAt: '2026-01-16T10:15:00Z',
  },
  {
    id: '8',
    eventType: AnalyticsEventType.VIDEO_PAUSE,
    eventName: 'Video Paused',
    userId: 'user-222',
    videoId: 'video-456',
    videoTitle: 'Tutorial React 2024',
    deviceType: 'tv',
    country: 'MX',
    browser: 'WebOS',
    createdAt: '2026-01-16T10:12:00Z',
  },
];

const eventTypeOptions = [
  { value: '', label: 'Todos los eventos' },
  { value: AnalyticsEventType.VIDEO_VIEW, label: 'Video View' },
  { value: AnalyticsEventType.VIDEO_START, label: 'Video Start' },
  { value: AnalyticsEventType.VIDEO_COMPLETE, label: 'Video Complete' },
  { value: AnalyticsEventType.VIDEO_PAUSE, label: 'Video Pause' },
  { value: AnalyticsEventType.LIKE, label: 'Like' },
  { value: AnalyticsEventType.COMMENT, label: 'Comment' },
  { value: AnalyticsEventType.SHARE, label: 'Share' },
  { value: AnalyticsEventType.PAGE_VIEW, label: 'Page View' },
  { value: AnalyticsEventType.SEARCH, label: 'Search' },
];

const deviceOptions = [
  { value: '', label: 'Todos los dispositivos' },
  { value: 'desktop', label: 'Desktop' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'tablet', label: 'Tablet' },
  { value: 'tv', label: 'TV' },
];

function getEventIcon(eventType: string) {
  switch (eventType) {
    case AnalyticsEventType.VIDEO_VIEW:
    case AnalyticsEventType.VIDEO_START:
    case AnalyticsEventType.VIDEO_COMPLETE:
    case AnalyticsEventType.VIDEO_PAUSE:
      return Play;
    case AnalyticsEventType.LIKE:
      return Heart;
    case AnalyticsEventType.SHARE:
      return Share2;
    case AnalyticsEventType.COMMENT:
      return MessageSquare;
    case AnalyticsEventType.PAGE_VIEW:
      return Eye;
    case AnalyticsEventType.SEARCH:
      return Search;
    default:
      return Eye;
  }
}

function getEventColor(eventType: string): string {
  switch (eventType) {
    case AnalyticsEventType.VIDEO_VIEW:
    case AnalyticsEventType.VIDEO_START:
      return 'bg-blue-500/20 text-blue-400';
    case AnalyticsEventType.VIDEO_COMPLETE:
      return 'bg-green-500/20 text-green-400';
    case AnalyticsEventType.VIDEO_PAUSE:
      return 'bg-yellow-500/20 text-yellow-400';
    case AnalyticsEventType.LIKE:
      return 'bg-pink-500/20 text-pink-400';
    case AnalyticsEventType.SHARE:
      return 'bg-purple-500/20 text-purple-400';
    case AnalyticsEventType.COMMENT:
      return 'bg-orange-500/20 text-orange-400';
    case AnalyticsEventType.PAGE_VIEW:
      return 'bg-cyan-500/20 text-cyan-400';
    case AnalyticsEventType.SEARCH:
      return 'bg-indigo-500/20 text-indigo-400';
    default:
      return 'bg-zinc-500/20 text-zinc-400';
  }
}

function getDeviceIcon(deviceType: string) {
  switch (deviceType) {
    case 'mobile':
      return Smartphone;
    default:
      return Monitor;
  }
}

function formatTime(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
}

export default function EventsPage() {
  const [filters, setFilters] = useState({
    eventType: '',
    deviceType: '',
    country: '',
    search: '',
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  });
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleRefresh = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/analytics/overview"
            className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">Explorador de Eventos</h1>
            <p className="text-sm text-zinc-400">Visualiza y filtra eventos de analytics</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="rounded-lg bg-zinc-800 p-2 text-zinc-400 hover:bg-zinc-700 hover:text-white disabled:opacity-50"
          >
            <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700">
            <Download className="h-4 w-4" />
            Exportar
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <div className="flex flex-wrap items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Buscar por usuario, video..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 py-2 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
            />
          </div>

          {/* Event Type */}
          <select
            value={filters.eventType}
            onChange={(e) => setFilters({ ...filters, eventType: e.target.value })}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white"
          >
            {eventTypeOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Device */}
          <select
            value={filters.deviceType}
            onChange={(e) => setFilters({ ...filters, deviceType: e.target.value })}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white"
          >
            {deviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Date Range */}
          <div className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2">
            <Calendar className="h-4 w-4 text-zinc-400" />
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
              className="bg-transparent text-sm text-white outline-none"
            />
            <span className="text-zinc-500">-</span>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
              className="bg-transparent text-sm text-white outline-none"
            />
          </div>
        </div>
      </div>

      {/* Events Table */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Evento</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Usuario</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Contenido</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Dispositivo</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Ubicación</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Fecha</th>
              </tr>
            </thead>
            <tbody>
              {mockEvents.map((event) => {
                const Icon = getEventIcon(event.eventType);
                const DeviceIcon = getDeviceIcon(event.deviceType);
                
                return (
                  <tr key={event.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`rounded-lg p-2 ${getEventColor(event.eventType)}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium text-white">{event.eventName}</p>
                          <p className="text-xs text-zinc-500">{event.eventType}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {event.userId ? (
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-zinc-400" />
                          <span className="text-sm text-white">{event.userId}</span>
                        </div>
                      ) : (
                        <span className="text-sm text-zinc-500">Anónimo</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {event.videoTitle ? (
                        <span className="text-sm text-white">{event.videoTitle}</span>
                      ) : (
                        <span className="text-sm text-zinc-500">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <DeviceIcon className="h-4 w-4 text-zinc-400" />
                        <div>
                          <p className="text-sm capitalize text-white">{event.deviceType}</p>
                          <p className="text-xs text-zinc-500">{event.browser}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-zinc-400" />
                        <span className="text-sm text-white">{event.country}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm text-white">{formatTime(event.createdAt)}</p>
                        <p className="text-xs text-zinc-500">{formatDate(event.createdAt)}</p>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-zinc-800 px-6 py-4">
          <p className="text-sm text-zinc-400">
            Mostrando 1-{mockEvents.length} de {mockEvents.length} eventos
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="px-3 text-sm text-white">Página {page}</span>
            <button
              onClick={() => setPage(page + 1)}
              className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
