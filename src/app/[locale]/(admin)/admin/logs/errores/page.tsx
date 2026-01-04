'use client';

import { ArrowLeft, AlertTriangle, XCircle, AlertOctagon, Download, Filter, Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function ErroresPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('all');

  const errorLogs = [
    { id: 1, message: 'Error al cargar video: timeout después de 30s', severity: 'critical', file: 'video-player.ts:145', timestamp: '2026-01-04 15:35:10', count: 3, resolved: false },
    { id: 2, message: 'Base de datos no responde', severity: 'critical', file: 'database.ts:89', timestamp: '2026-01-04 15:30:45', count: 1, resolved: true },
    { id: 3, message: 'Fallo en autenticación de usuario', severity: 'high', file: 'auth.service.ts:234', timestamp: '2026-01-04 15:28:20', count: 5, resolved: false },
    { id: 4, message: 'Miniatura no encontrada para video ID: 12345', severity: 'medium', file: 'thumbnail.service.ts:67', timestamp: '2026-01-04 15:25:15', count: 2, resolved: false },
    { id: 5, message: 'Error al procesar transcoding', severity: 'high', file: 'transcode.worker.ts:178', timestamp: '2026-01-04 15:20:30', count: 1, resolved: false },
    { id: 6, message: 'Rate limit excedido para API externa', severity: 'medium', file: 'external-api.ts:45', timestamp: '2026-01-04 15:15:45', count: 12, resolved: false },
    { id: 7, message: 'Memoria insuficiente en servidor de streaming', severity: 'critical', file: 'stream.server.ts:312', timestamp: '2026-01-04 15:10:00', count: 1, resolved: true },
    { id: 8, message: 'Validación fallida en formulario de configuración', severity: 'low', file: 'config.validator.ts:56', timestamp: '2026-01-04 15:05:30', count: 8, resolved: false },
  ];

  const getSeverityBadge = (severity: string) => {
    switch(severity) {
      case 'critical':
        return <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-bold text-red-400 uppercase">Crítico</span>;
      case 'high':
        return <span className="rounded-full bg-orange-500/20 px-3 py-1 text-xs font-bold text-orange-400 uppercase">Alto</span>;
      case 'medium':
        return <span className="rounded-full bg-yellow-500/20 px-3 py-1 text-xs font-bold text-yellow-400 uppercase">Medio</span>;
      case 'low':
        return <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-bold text-blue-400 uppercase">Bajo</span>;
      default:
        return <span className="rounded-full bg-zinc-700 px-3 py-1 text-xs font-bold text-zinc-400 uppercase">Desconocido</span>;
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch(severity) {
      case 'critical':
        return <AlertOctagon className="h-5 w-5 text-red-400" />;
      case 'high':
        return <XCircle className="h-5 w-5 text-orange-400" />;
      case 'medium':
        return <AlertTriangle className="h-5 w-5 text-yellow-400" />;
      case 'low':
        return <AlertTriangle className="h-5 w-5 text-blue-400" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-zinc-400" />;
    }
  };

  const filteredLogs = errorLogs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         log.file.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterSeverity === 'all' || log.severity === filterSeverity;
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
          <h1 className="text-3xl font-bold text-white">Logs de Errores</h1>
          <p className="mt-1 text-zinc-400">Monitoreo y seguimiento de errores del sistema</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
          <Download className="h-5 w-5" />
          Exportar
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-red-800 bg-red-900/20 p-6">
          <div className="flex items-center gap-2 mb-2">
            <AlertOctagon className="h-5 w-5 text-red-400" />
            <p className="text-sm text-red-400">Críticos</p>
          </div>
          <p className="text-2xl font-bold text-white">{errorLogs.filter(e => e.severity === 'critical').length}</p>
        </div>
        <div className="rounded-xl border border-orange-800 bg-orange-900/20 p-6">
          <div className="flex items-center gap-2 mb-2">
            <XCircle className="h-5 w-5 text-orange-400" />
            <p className="text-sm text-orange-400">Altos</p>
          </div>
          <p className="text-2xl font-bold text-white">{errorLogs.filter(e => e.severity === 'high').length}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Total Errores</p>
          <p className="mt-2 text-2xl font-bold text-white">45</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Resueltos Hoy</p>
          <p className="mt-2 text-2xl font-bold text-green-400">2</p>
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
                placeholder="Buscar por mensaje o archivo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 py-2 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-zinc-400" />
            <select 
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="all">Todas las severidades</option>
              <option value="critical">Crítico</option>
              <option value="high">Alto</option>
              <option value="medium">Medio</option>
              <option value="low">Bajo</option>
            </select>
          </div>
        </div>
      </div>

      {/* Error Logs */}
      <div className="space-y-4">
        {filteredLogs.map((error) => (
          <div key={error.id} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                {getSeverityIcon(error.severity)}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-white">{error.message}</h3>
                    {getSeverityBadge(error.severity)}
                    {error.resolved && (
                      <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400">Resuelto</span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-zinc-400">
                    <span className="font-mono">{error.file}</span>
                    <span>•</span>
                    <span>{error.timestamp}</span>
                    <span>•</span>
                    <span className="text-red-400">{error.count} {error.count === 1 ? 'ocurrencia' : 'ocurrencias'}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-700">
                  Ver Detalles
                </button>
                {!error.resolved && (
                  <button className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-500">
                    Marcar Resuelto
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">Mostrando {filteredLogs.length} de 45 errores</p>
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
