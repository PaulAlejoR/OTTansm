'use client';

import { ArrowLeft, User, Shield, Settings, Eye, Download, Filter, Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function AuditoriaPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  const auditLogs = [
    { id: 1, user: 'admin@ejemplo.com', action: 'Modificó configuración de CDN', type: 'config', timestamp: '2026-01-04 15:30:25', ip: '192.168.1.100', status: 'success' },
    { id: 2, user: 'editor@ejemplo.com', action: 'Publicó nuevo video', type: 'content', timestamp: '2026-01-04 15:25:10', ip: '192.168.1.105', status: 'success' },
    { id: 3, user: 'admin@ejemplo.com', action: 'Creó nueva categoría', type: 'content', timestamp: '2026-01-04 15:20:45', ip: '192.168.1.100', status: 'success' },
    { id: 4, user: 'moderator@ejemplo.com', action: 'Eliminó comentario inapropiado', type: 'moderation', timestamp: '2026-01-04 15:15:30', ip: '192.168.1.110', status: 'success' },
    { id: 5, user: 'admin@ejemplo.com', action: 'Cambió permisos de usuario', type: 'user', timestamp: '2026-01-04 15:10:15', ip: '192.168.1.100', status: 'success' },
    { id: 6, user: 'editor@ejemplo.com', action: 'Intentó eliminar video protegido', type: 'content', timestamp: '2026-01-04 15:05:00', ip: '192.168.1.105', status: 'blocked' },
    { id: 7, user: 'admin@ejemplo.com', action: 'Actualizó configuración de streaming', type: 'config', timestamp: '2026-01-04 15:00:45', ip: '192.168.1.100', status: 'success' },
    { id: 8, user: 'moderator@ejemplo.com', action: 'Aprobó comentario pendiente', type: 'moderation', timestamp: '2026-01-04 14:55:30', ip: '192.168.1.110', status: 'success' },
  ];

  const getActionIcon = (type: string) => {
    switch(type) {
      case 'config': return Settings;
      case 'content': return Eye;
      case 'moderation': return Shield;
      case 'user': return User;
      default: return Eye;
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'success':
        return <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400">Exitoso</span>;
      case 'blocked':
        return <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-medium text-red-400">Bloqueado</span>;
      default:
        return <span className="rounded-full bg-zinc-700 px-3 py-1 text-xs font-medium text-zinc-400">Desconocido</span>;
    }
  };

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         log.user.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || log.type === filterType;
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
          <h1 className="text-3xl font-bold text-white">Logs de Auditoría</h1>
          <p className="mt-1 text-zinc-400">Registro de acciones administrativas</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
          <Download className="h-5 w-5" />
          Exportar
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Total de Acciones</p>
          <p className="mt-2 text-2xl font-bold text-white">890</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Hoy</p>
          <p className="mt-2 text-2xl font-bold text-green-400">24</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Esta Semana</p>
          <p className="mt-2 text-2xl font-bold text-blue-400">156</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Bloqueadas</p>
          <p className="mt-2 text-2xl font-bold text-red-400">3</p>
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
                placeholder="Buscar por acción o usuario..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 py-2 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-zinc-400" />
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="all">Todos los tipos</option>
              <option value="config">Configuración</option>
              <option value="content">Contenido</option>
              <option value="moderation">Moderación</option>
              <option value="user">Usuarios</option>
            </select>
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-zinc-800 bg-zinc-800/50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Usuario</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Acción</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Tipo</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">IP</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Fecha y Hora</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {filteredLogs.map((log) => {
                const Icon = getActionIcon(log.type);
                return (
                  <tr key={log.id} className="transition-colors hover:bg-zinc-800/30">
                    <td className="px-6 py-4">
                      <p className="font-medium text-white">{log.user}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-zinc-400" />
                        <span className="text-zinc-300">{log.action}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-zinc-400 capitalize">{log.type}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm text-zinc-400">{log.ip}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-zinc-400">{log.timestamp}</span>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(log.status)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">Mostrando {filteredLogs.length} de 890 registros</p>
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
