'use client';

import Link from 'next/link';
import { FileText, AlertTriangle, Info, CheckCircle, XCircle, RefreshCw, Download, Loader2, Shield, Cookie, Database, FileUser, FileBarChart } from 'lucide-react';
import { useLogStats, useSystemLogs, useExportLogs } from '@/hooks/useLogs';
import { LogLevel } from '@/types/logs.types';

export default function LogsPage() {
  const { data: stats, isLoading: statsLoading, refetch: refetchStats } = useLogStats();
  const { data: recentLogsData, isLoading: logsLoading, refetch: refetchLogs } = useSystemLogs({ limit: 7 });
  const exportLogsMutation = useExportLogs();

  const isLoading = statsLoading || logsLoading;

  const logCategories = [
    { 
      name: 'Sistema', 
      count: stats?.byCategory?.system || 0, 
      icon: FileText, 
      color: 'from-blue-600 to-cyan-600', 
      href: '/admin/logs/sistema' 
    },
    { 
      name: 'Errores', 
      count: stats?.errorsToday || 0, 
      icon: XCircle, 
      color: 'from-red-600 to-orange-600', 
      href: '/admin/logs/errores' 
    },
    { 
      name: 'Auditoría', 
      count: stats?.byCategory?.audit || 0, 
      icon: CheckCircle, 
      color: 'from-green-600 to-emerald-600', 
      href: '/admin/logs/auditoria' 
    },
    { 
      name: 'Advertencias', 
      count: stats?.warningsToday || 0, 
      icon: AlertTriangle, 
      color: 'from-yellow-600 to-orange-600', 
      href: '/admin/logs' 
    },
  ];

  const recentLogs = recentLogsData?.data || [];

  const handleRefresh = () => {
    refetchStats();
    refetchLogs();
  };

  const handleExport = () => {
    exportLogsMutation.mutate({ format: 'csv' });
  };

  const getLogIcon = (level: LogLevel | string) => {
    switch (level) {
      case LogLevel.ERROR:
      case LogLevel.CRITICAL:
      case 'error':
        return <XCircle className="h-5 w-5 text-red-400" />;
      case LogLevel.WARNING:
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-400" />;
      case LogLevel.INFO:
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      default:
        return <Info className="h-5 w-5 text-blue-400" />;
    }
  };

  const getLogColor = (level: LogLevel | string) => {
    switch (level) {
      case LogLevel.ERROR:
      case LogLevel.CRITICAL:
      case 'error':
        return 'border-red-500/20 bg-red-500/10';
      case LogLevel.WARNING:
      case 'warning':
        return 'border-yellow-500/20 bg-yellow-500/10';
      case LogLevel.INFO:
      case 'success':
        return 'border-green-500/20 bg-green-500/10';
      default:
        return 'border-blue-500/20 bg-blue-500/10';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Logs del Sistema</h1>
          <p className="mt-1 text-zinc-400">Monitorea la actividad y errores</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
          <button
            onClick={handleExport}
            disabled={exportLogsMutation.isPending}
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 disabled:opacity-50"
          >
            {exportLogsMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            Exportar
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      {stats && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-400">Total de logs:</span>
            <span className="font-medium text-white">{stats.total?.toLocaleString()}</span>
          </div>
        </div>
      )}

      {/* Categories */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {logCategories.map((category) => (
          <Link
            key={category.name}
            href={category.href}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:border-zinc-700"
          >
            <div className="flex items-center justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${category.color} p-3`}>
                <category.icon className="h-6 w-6 text-white" />
              </div>
              {statsLoading && <Loader2 className="h-4 w-4 animate-spin text-zinc-500" />}
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">
                {statsLoading ? '...' : category.count.toLocaleString()}
              </p>
              <p className="text-sm text-zinc-400">{category.name}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Logs */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Logs Recientes</h2>
        {logsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
          </div>
        ) : recentLogs.length === 0 ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-12 text-center">
            <FileText className="mx-auto h-12 w-12 text-zinc-600" />
            <p className="mt-4 text-zinc-400">No hay logs recientes</p>
          </div>
        ) : (
          <div className="space-y-2">
            {recentLogs.map((log) => (
              <div
                key={log.id}
                className={`rounded-lg border p-4 ${getLogColor(log.level)}`}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {getLogIcon(log.level)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-white">{log.message}</p>
                        <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400">
                          <span>{log.category}</span>
                          <span>•</span>
                          <span>{log.source}</span>
                          <span>•</span>
                          <span>{new Date(log.timestamp).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link
          href="/admin/logs/sistema"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <FileText className="h-8 w-8 text-blue-400" />
          <h3 className="mt-3 font-semibold text-white">Logs de Sistema</h3>
          <p className="mt-1 text-sm text-zinc-400">Actividad general del sistema</p>
        </Link>
        <Link
          href="/admin/logs/errores"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <XCircle className="h-8 w-8 text-red-400" />
          <h3 className="mt-3 font-semibold text-white">Registro de Errores</h3>
          <p className="mt-1 text-sm text-zinc-400">Errores y excepciones</p>
        </Link>
        <Link
          href="/admin/logs/auditoria"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <CheckCircle className="h-8 w-8 text-green-400" />
          <h3 className="mt-3 font-semibold text-white">Logs de Auditoría</h3>
          <p className="mt-1 text-sm text-zinc-400">Acciones de usuarios</p>
        </Link>
      </div>

      {/* Compliance & Security */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Compliance y Seguridad</h2>
        <div className="grid gap-4 md:grid-cols-5">
          <Link
            href="/admin/logs/gdpr"
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-blue-500/50 hover:bg-blue-500/5"
          >
            <FileUser className="h-8 w-8 text-blue-400" />
            <h3 className="mt-3 font-semibold text-white">Solicitudes GDPR</h3>
            <p className="mt-1 text-sm text-zinc-400">Derechos de datos RGPD</p>
          </Link>
          <Link
            href="/admin/logs/seguridad"
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-red-500/50 hover:bg-red-500/5"
          >
            <Shield className="h-8 w-8 text-red-400" />
            <h3 className="mt-3 font-semibold text-white">Eventos de Seguridad</h3>
            <p className="mt-1 text-sm text-zinc-400">Alertas y amenazas</p>
          </Link>
          <Link
            href="/admin/logs/consentimientos"
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-amber-500/50 hover:bg-amber-500/5"
          >
            <Cookie className="h-8 w-8 text-amber-400" />
            <h3 className="mt-3 font-semibold text-white">Consentimientos</h3>
            <p className="mt-1 text-sm text-zinc-400">Gestión de permisos</p>
          </Link>
          <Link
            href="/admin/logs/retencion"
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-purple-500/50 hover:bg-purple-500/5"
          >
            <Database className="h-8 w-8 text-purple-400" />
            <h3 className="mt-3 font-semibold text-white">Retención de Datos</h3>
            <p className="mt-1 text-sm text-zinc-400">Políticas de ciclo de vida</p>
          </Link>
          <Link
            href="/admin/logs/compliance"
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-indigo-500/50 hover:bg-indigo-500/5"
          >
            <FileBarChart className="h-8 w-8 text-indigo-400" />
            <h3 className="mt-3 font-semibold text-white">Reportes</h3>
            <p className="mt-1 text-sm text-zinc-400">Compliance y auditoría</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
