'use client';

import Link from 'next/link';
import { FileText, AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';

export default function LogsPage() {
  const logCategories = [
    { name: 'Sistema', count: 1234, icon: FileText, color: 'from-blue-600 to-cyan-600', href: '/admin/logs/sistema' },
    { name: 'Errores', count: 45, icon: XCircle, color: 'from-red-600 to-orange-600', href: '/admin/logs/errores' },
    { name: 'Auditoría', count: 890, icon: CheckCircle, color: 'from-green-600 to-emerald-600', href: '/admin/logs/auditoria' },
    { name: 'Advertencias', count: 123, icon: AlertTriangle, color: 'from-yellow-600 to-orange-600', href: '/admin/logs' },
  ];

  const recentLogs = [
    { id: 1, type: 'info', message: 'Usuario admin@example.com inició sesión', category: 'Auditoría', timestamp: '2024-01-04 15:30:25' },
    { id: 2, type: 'error', message: 'Error al procesar video ID: 1234', category: 'Sistema', timestamp: '2024-01-04 15:28:10' },
    { id: 3, type: 'warning', message: 'Uso de CPU al 85%', category: 'Sistema', timestamp: '2024-01-04 15:25:45' },
    { id: 4, type: 'success', message: 'Backup completado exitosamente', category: 'Sistema', timestamp: '2024-01-04 15:20:00' },
    { id: 5, type: 'info', message: 'Video publicado: Tutorial de React', category: 'Auditoría', timestamp: '2024-01-04 15:15:30' },
    { id: 6, type: 'error', message: 'Fallo en conexión a base de datos', category: 'Sistema', timestamp: '2024-01-04 15:10:15' },
    { id: 7, type: 'info', message: 'Nuevo usuario registrado: user@example.com', category: 'Auditoría', timestamp: '2024-01-04 15:05:00' },
  ];

  const getLogIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <XCircle className="h-5 w-5 text-red-400" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-400" />;
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      default:
        return <Info className="h-5 w-5 text-blue-400" />;
    }
  };

  const getLogColor = (type: string) => {
    switch (type) {
      case 'error':
        return 'border-red-500/20 bg-red-500/10';
      case 'warning':
        return 'border-yellow-500/20 bg-yellow-500/10';
      case 'success':
        return 'border-green-500/20 bg-green-500/10';
      default:
        return 'border-blue-500/20 bg-blue-500/10';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Logs del Sistema</h1>
        <p className="mt-1 text-zinc-400">Monitorea la actividad y errores</p>
      </div>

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
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">{category.count}</p>
              <p className="text-sm text-zinc-400">{category.name}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Logs */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Logs Recientes</h2>
        <div className="space-y-2">
          {recentLogs.map((log) => (
            <div
              key={log.id}
              className={`rounded-lg border p-4 ${getLogColor(log.type)}`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {getLogIcon(log.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-white">{log.message}</p>
                      <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400">
                        <span>{log.category}</span>
                        <span>•</span>
                        <span>{log.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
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
    </div>
  );
}
