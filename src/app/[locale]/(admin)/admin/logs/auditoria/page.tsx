'use client';

import { ArrowLeft, User, Shield, Settings, Eye, Download, Filter, Search, Loader2, RefreshCw, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useAuditLogs } from '@/hooks/useAdmin';
import { formatRelativeDate, formatFullDate, getAuditSeverityColor, getAuditSeverityIcon } from '@/services/admin';
import type { AuditSeverity } from '@/types/admin.types';

export default function AuditoriaPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAction, setFilterAction] = useState('');
  const [filterSeverity, setFilterSeverity] = useState<AuditSeverity | ''>('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const { data: logsData, isLoading, error, refetch } = useAuditLogs({
    page: currentPage,
    limit: itemsPerPage,
    action: filterAction || undefined,
    severity: filterSeverity || undefined,
  });

  const logs = logsData?.data ?? [];
  const totalItems = logsData?.meta?.total ?? 0;
  const totalPages = logsData?.meta?.totalPages ?? 1;

  const getActionIcon = (resourceType: string) => {
    switch(resourceType) {
      case 'settings': 
      case 'config': return Settings;
      case 'content': 
      case 'video': return Eye;
      case 'moderation': return Shield;
      case 'user': return User;
      default: return Eye;
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'success':
        return <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400">Exitoso</span>;
      case 'failure':
        return <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-medium text-red-400">Fallido</span>;
      case 'pending':
        return <span className="rounded-full bg-yellow-500/20 px-3 py-1 text-xs font-medium text-yellow-400">Pendiente</span>;
      default:
        return <span className="rounded-full bg-zinc-700 px-3 py-1 text-xs font-medium text-zinc-400">{status}</span>;
    }
  };

  // Filtrar logs localmente por búsqueda
  const filteredLogs = logs.filter(log => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      log.action?.toLowerCase().includes(query) ||
      log.description?.toLowerCase().includes(query) ||
      log.user?.username?.toLowerCase().includes(query) ||
      log.user?.email?.toLowerCase().includes(query)
    );
  });

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        <span className="ml-3 text-zinc-400">Cargando logs de auditoría...</span>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="py-12 text-center">
        <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
        <h3 className="mt-4 text-lg font-medium text-white">Error al cargar logs</h3>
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
        <button
          onClick={() => refetch()}
          className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
        >
          <RefreshCw className="h-5 w-5" />
          Actualizar
        </button>
        <button className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
          <Download className="h-5 w-5" />
          Exportar
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Total de Acciones</p>
          <p className="mt-2 text-2xl font-bold text-white">{totalItems.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Éxitos</p>
          <p className="mt-2 text-2xl font-bold text-green-400">
            {logs.filter(l => l.status === 'success').length}
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Errores</p>
          <p className="mt-2 text-2xl font-bold text-red-400">
            {logs.filter(l => l.status === 'failure').length}
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Críticos</p>
          <p className="mt-2 text-2xl font-bold text-orange-400">
            {logs.filter(l => l.severity === 'critical' || l.severity === 'error').length}
          </p>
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
              value={filterAction}
              onChange={(e) => { setFilterAction(e.target.value); setCurrentPage(1); }}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="">Todas las acciones</option>
              <option value="user.ban">Baneos</option>
              <option value="user.suspend">Suspensiones</option>
              <option value="role.assigned">Roles asignados</option>
              <option value="permission.assigned">Permisos asignados</option>
              <option value="admin.created">Admins creados</option>
            </select>
            <select 
              value={filterSeverity}
              onChange={(e) => { setFilterSeverity(e.target.value as AuditSeverity | ''); setCurrentPage(1); }}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="">Toda severidad</option>
              <option value="debug">Debug</option>
              <option value="info">Info</option>
              <option value="warning">Warning</option>
              <option value="error">Error</option>
              <option value="critical">Crítico</option>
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
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Severidad</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Usuario</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Acción</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Descripción</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">IP</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Fecha</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-zinc-400">
                    No se encontraron logs de auditoría
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => {
                  const Icon = getActionIcon(log.resourceType);
                  return (
                    <tr key={log.id} className="transition-colors hover:bg-zinc-800/30">
                      <td className="px-6 py-4">
                        <span className={getAuditSeverityColor(log.severity)} title={log.severity}>
                          {getAuditSeverityIcon(log.severity)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-white">{log.user?.username ?? 'Sistema'}</p>
                        <p className="text-xs text-zinc-500">{log.user?.email ?? ''}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-zinc-400" />
                          <span className="text-zinc-300">{log.action}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-zinc-400 text-sm max-w-xs truncate block" title={log.description ?? ''}>
                          {log.description ?? '-'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-zinc-400">{log.ipAddress ?? '-'}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-zinc-400" title={formatFullDate(log.createdAt)}>
                          {formatRelativeDate(log.createdAt)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(log.status)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">
          Mostrando {filteredLogs.length} de {totalItems.toLocaleString()} registros
          {totalPages > 1 && ` • Página ${currentPage} de ${totalPages}`}
        </p>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Anterior
          </button>
          <button 
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
}