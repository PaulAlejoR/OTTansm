'use client';

import { ArrowLeft, Flag, Video, MessageSquare, User, AlertTriangle, Clock, CheckCircle, XCircle, Eye, Shield, Ban } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function ReporteDetailPage({ params }: { params: { id: string } }) {
  const [selectedAction, setSelectedAction] = useState('');
  const [notes, setNotes] = useState('');

  // Mock data - en producción vendría de una API
  const reporte = {
    id: params.id,
    type: 'video',
    title: 'Contenido inapropiado',
    target: 'Tutorial de React - Episodio 5',
    targetUrl: '/videos/12345',
    reporter: 'Usuario123',
    reporterEmail: 'usuario123@ejemplo.com',
    priority: 'alta',
    status: 'pending',
    timestamp: '2026-01-04 14:30:00',
    description: 'El video contiene lenguaje ofensivo y contenido que viola nuestros términos de servicio. Esto ocurre aproximadamente en el minuto 15:30 del video.',
    evidence: 'Screenshot adjuntado en el reporte',
    previousReports: 3,
    targetUser: 'CreadorVideo123',
    targetUserReports: 2,
  };

  const timeline = [
    { timestamp: '2026-01-04 14:30:00', action: 'Reporte creado', user: 'Usuario123', type: 'create' },
    { timestamp: '2026-01-04 14:32:15', action: 'Reporte asignado automáticamente', user: 'Sistema', type: 'assign' },
    { timestamp: '2026-01-04 14:35:00', action: 'Estado cambiado a "En Revisión"', user: 'Moderador01', type: 'update' },
  ];

  const relatedReports = [
    { id: 5, title: 'Spam en comentarios', target: 'Mismo video', timestamp: '2026-01-03 10:20:00', status: 'resolved' },
    { id: 12, title: 'Contenido similar reportado', target: 'Tutorial de React - Episodio 4', timestamp: '2026-01-02 16:45:00', status: 'resolved' },
  ];

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'video':
        return <Video className="h-6 w-6 text-purple-400" />;
      case 'comment':
        return <MessageSquare className="h-6 w-6 text-blue-400" />;
      case 'user':
        return <User className="h-6 w-6 text-red-400" />;
      default:
        return <Flag className="h-6 w-6 text-zinc-400" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'alta': return 'border-red-700 bg-red-900/20';
      case 'media': return 'border-yellow-700 bg-yellow-900/20';
      case 'baja': return 'border-blue-700 bg-blue-900/20';
      default: return 'border-zinc-700 bg-zinc-900/20';
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'pending':
        return <span className="flex items-center gap-1 rounded-full bg-yellow-500/20 px-3 py-1 text-sm font-medium text-yellow-400"><Clock className="h-4 w-4" />Pendiente</span>;
      case 'in_review':
        return <span className="flex items-center gap-1 rounded-full bg-blue-500/20 px-3 py-1 text-sm font-medium text-blue-400"><Eye className="h-4 w-4" />En Revisión</span>;
      case 'resolved':
        return <span className="flex items-center gap-1 rounded-full bg-green-500/20 px-3 py-1 text-sm font-medium text-green-400"><CheckCircle className="h-4 w-4" />Resuelto</span>;
      case 'rejected':
        return <span className="flex items-center gap-1 rounded-full bg-red-500/20 px-3 py-1 text-sm font-medium text-red-400"><XCircle className="h-4 w-4" />Rechazado</span>;
      default:
        return <span className="rounded-full bg-zinc-700 px-3 py-1 text-sm font-medium text-zinc-400">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/moderacion/reportes"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">Reporte #{params.id}</h1>
          <p className="mt-1 text-zinc-400">Revisión detallada del reporte</p>
        </div>
        {getStatusBadge(reporte.status)}
      </div>

      {/* Alert for high priority */}
      {reporte.priority === 'alta' && (
        <div className="rounded-xl border border-red-700 bg-red-900/20 p-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            <p className="font-bold text-red-400">Reporte de Alta Prioridad</p>
          </div>
          <p className="mt-2 text-sm text-zinc-300">Este reporte requiere atención inmediata debido a su naturaleza crítica.</p>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Report Details */}
          <div className={`rounded-xl border p-6 ${getPriorityColor(reporte.priority)}`}>
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-zinc-800">
                {getTypeIcon(reporte.type)}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white">{reporte.title}</h2>
                <p className="mt-2 text-zinc-300">Objetivo: <Link href={reporte.targetUrl} className="text-purple-400 hover:text-purple-300">{reporte.target}</Link></p>
                <div className="mt-4 rounded-lg border border-zinc-700 bg-zinc-800/50 p-4">
                  <h3 className="font-medium text-white mb-2">Descripción del Reporte:</h3>
                  <p className="text-zinc-300 leading-relaxed">{reporte.description}</p>
                </div>
                {reporte.evidence && (
                  <div className="mt-3 text-sm text-zinc-400">
                    <span className="font-medium">Evidencia:</span> {reporte.evidence}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Reporter Info */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Información del Reportero</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-zinc-400">Usuario</p>
                <p className="mt-1 font-medium text-white">{reporte.reporter}</p>
              </div>
              <div>
                <p className="text-sm text-zinc-400">Email</p>
                <p className="mt-1 font-medium text-white">{reporte.reporterEmail}</p>
              </div>
              <div>
                <p className="text-sm text-zinc-400">Fecha del Reporte</p>
                <p className="mt-1 font-medium text-white">{reporte.timestamp}</p>
              </div>
              <div>
                <p className="text-sm text-zinc-400">Reportes Previos</p>
                <p className="mt-1 font-medium text-white">{reporte.previousReports}</p>
              </div>
            </div>
          </div>

          {/* Target User Info */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Usuario Reportado</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-zinc-400">Usuario</p>
                <p className="mt-1 font-medium text-white">{reporte.targetUser}</p>
              </div>
              <div>
                <p className="text-sm text-zinc-400">Reportes Recibidos</p>
                <p className="mt-1 font-medium text-red-400">{reporte.targetUserReports}</p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Historial de Acciones</h3>
            <div className="space-y-4">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600">
                      {item.type === 'create' && <Flag className="h-4 w-4 text-white" />}
                      {item.type === 'assign' && <User className="h-4 w-4 text-white" />}
                      {item.type === 'update' && <Eye className="h-4 w-4 text-white" />}
                    </div>
                    {index < timeline.length - 1 && (
                      <div className="h-full w-0.5 bg-zinc-700 mt-2" style={{ minHeight: '40px' }} />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="font-medium text-white">{item.action}</p>
                    <p className="text-sm text-zinc-400">Por {item.user} • {item.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Acciones</h3>
            <div className="space-y-3">
              <select
                value={selectedAction}
                onChange={(e) => setSelectedAction(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="">Seleccionar acción...</option>
                <option value="approve">Aprobar contenido</option>
                <option value="remove">Eliminar contenido</option>
                <option value="warn">Advertir al usuario</option>
                <option value="ban">Suspender usuario</option>
                <option value="reject">Rechazar reporte</option>
              </select>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Notas de moderación (opcional)..."
                rows={4}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
              <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-green-500">
                <CheckCircle className="h-5 w-5" />
                Resolver Reporte
              </button>
              <button className="w-full flex items-center justify-center gap-2 rounded-lg border border-red-700 bg-red-600/20 px-4 py-2 font-medium text-red-400 transition-colors hover:bg-red-600/30">
                <XCircle className="h-5 w-5" />
                Rechazar Reporte
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Acciones Rápidas</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-700">
                <Eye className="h-4 w-4" />
                Ver Contenido
              </button>
              <button className="w-full flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-700">
                <User className="h-4 w-4" />
                Ver Perfil de Usuario
              </button>
              <button className="w-full flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-700">
                <Shield className="h-4 w-4" />
                Historial de Reportes
              </button>
              <button className="w-full flex items-center gap-2 rounded-lg border border-red-700 bg-red-600/20 px-4 py-2 text-sm text-red-400 transition-colors hover:bg-red-600/30">
                <Ban className="h-4 w-4" />
                Bloquear Contenido
              </button>
            </div>
          </div>

          {/* Related Reports */}
          {relatedReports.length > 0 && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="text-lg font-bold text-white mb-4">Reportes Relacionados</h3>
              <div className="space-y-3">
                {relatedReports.map((related) => (
                  <Link
                    key={related.id}
                    href={`/admin/moderacion/reportes/${related.id}`}
                    className="block rounded-lg border border-zinc-700 bg-zinc-800/50 p-3 transition-colors hover:border-zinc-600"
                  >
                    <p className="text-sm font-medium text-white">#{related.id} - {related.title}</p>
                    <p className="text-xs text-zinc-400 mt-1">{related.target}</p>
                    <p className="text-xs text-zinc-500 mt-1">{related.timestamp}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
