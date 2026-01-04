'use client';

import { ArrowLeft, Activity, Server, Database, Wifi, Download, Filter, Search, CheckCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function SistemaPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLevel, setFilterLevel] = useState('all');

  const systemLogs = [
    { id: 1, message: 'Servidor de streaming iniciado correctamente', level: 'info', service: 'streaming', timestamp: '2026-01-04 15:40:10', status: 'success' },
    { id: 2, message: 'Backup automático completado', level: 'info', service: 'database', timestamp: '2026-01-04 15:35:25', status: 'success' },
    { id: 3, message: 'CDN sincronizado con éxito', level: 'info', service: 'cdn', timestamp: '2026-01-04 15:30:40', status: 'success' },
    { id: 4, message: 'Advertencia: Uso de CPU al 85%', level: 'warning', service: 'server', timestamp: '2026-01-04 15:28:15', status: 'warning' },
    { id: 5, message: 'Transcoding de video completado: video_12345.mp4', level: 'info', service: 'transcoding', timestamp: '2026-01-04 15:25:30', status: 'success' },
    { id: 6, message: 'Conexión a base de datos restablecida', level: 'info', service: 'database', timestamp: '2026-01-04 15:20:45', status: 'success' },
    { id: 7, message: 'Advertencia: Espacio en disco por debajo del 20%', level: 'warning', service: 'storage', timestamp: '2026-01-04 15:18:00', status: 'warning' },
    { id: 8, message: 'Cache de CDN limpiado automáticamente', level: 'info', service: 'cdn', timestamp: '2026-01-04 15:15:10', status: 'success' },
    { id: 9, message: 'Servicio de correo electrónico operativo', level: 'info', service: 'email', timestamp: '2026-01-04 15:10:25', status: 'success' },
    { id: 10, message: 'Certificado SSL renovado automáticamente', level: 'info', service: 'security', timestamp: '2026-01-04 15:05:40', status: 'success' },
  ];

  const getLevelBadge = (level: string) => {
    switch(level) {
      case 'info':
        return <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-medium text-blue-400 uppercase">Info</span>;
      case 'warning':
        return <span className="rounded-full bg-yellow-500/20 px-3 py-1 text-xs font-medium text-yellow-400 uppercase">Advertencia</span>;
      case 'error':
        return <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-medium text-red-400 uppercase">Error</span>;
      case 'debug':
        return <span className="rounded-full bg-zinc-700 px-3 py-1 text-xs font-medium text-zinc-400 uppercase">Debug</span>;
      default:
        return <span className="rounded-full bg-zinc-700 px-3 py-1 text-xs font-medium text-zinc-400 uppercase">{level}</span>;
    }
  };

  const getLevelIcon = (level: string) => {
    switch(level) {
      case 'info':
        return <CheckCircle className="h-5 w-5 text-blue-400" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-400" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-400" />;
      default:
        return <Activity className="h-5 w-5 text-zinc-400" />;
    }
  };

  const getServiceIcon = (service: string) => {
    switch(service) {
      case 'database':
        return <Database className="h-4 w-4" />;
      case 'server':
      case 'streaming':
        return <Server className="h-4 w-4" />;
      case 'cdn':
        return <Wifi className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  const filteredLogs = systemLogs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         log.service.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterLevel === 'all' || log.level === filterLevel;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/logs"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">Logs del Sistema</h1>
          <p className="mt-1 text-zinc-400">Registro de eventos y operaciones del sistema</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
          <Download className="h-5 w-5" />
          Exportar
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Total Logs</p>
          <p className="mt-2 text-2xl font-bold text-white">1,234</p>
        </div>
        <div className="rounded-xl border border-blue-800 bg-blue-900/20 p-6">
          <p className="text-sm text-blue-400">Info</p>
          <p className="mt-2 text-2xl font-bold text-white">{systemLogs.filter(l => l.level === 'info').length}</p>
        </div>
        <div className="rounded-xl border border-yellow-800 bg-yellow-900/20 p-6">
          <p className="text-sm text-yellow-400">Advertencias</p>
          <p className="mt-2 text-2xl font-bold text-white">{systemLogs.filter(l => l.level === 'warning').length}</p>
        </div>
        <div className="rounded-xl border border-green-800 bg-green-900/20 p-6">
          <p className="text-sm text-green-400">Uptime</p>
          <p className="mt-2 text-2xl font-bold text-white">99.9%</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Última Act.</p>
          <p className="mt-2 text-lg font-bold text-white">Hace 2m</p>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Buscar por mensaje o servicio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 py-2 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-zinc-400" />
            <select 
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="all">Todos los niveles</option>
              <option value="info">Info</option>
              <option value="warning">Advertencia</option>
              <option value="error">Error</option>
              <option value="debug">Debug</option>
            </select>
          </div>
        </div>
      </div>

      {/* System Logs */}
      <div className="space-y-3">
        {filteredLogs.map((log) => (
          <div key={log.id} className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <div className="flex items-center justify-center rounded-full bg-zinc-800 p-2">
              {getLevelIcon(log.level)}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <p className="font-medium text-white">{log.message}</p>
                {getLevelBadge(log.level)}
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-400">
                <span className="flex items-center gap-1 capitalize">
                  {getServiceIcon(log.service)}
                  {log.service}
                </span>
                <span>•</span>
                <span>{log.timestamp}</span>
              </div>
            </div>
            <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-700">
              Detalles
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">Mostrando {filteredLogs.length} de 1,234 registros</p>
        <div className="flex gap-2">
          <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-700">
            Anterior
          </button>
          <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-700">
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
}
