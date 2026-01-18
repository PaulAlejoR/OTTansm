'use client';

import Link from 'next/link';
import { Flag, MessageSquare, Shield, AlertTriangle, CheckCircle, Clock, Loader2, RefreshCw } from 'lucide-react';
import { useModerationStats, useReports, usePendingComments, useApproveComment, useRejectComment } from '@/hooks/useModeration';
import { ReportStatus, ReportPriority } from '@/types/moderation.types';

// Helpers para mapear enums a texto
const getPriorityText = (priority: ReportPriority) => {
  const map: Record<ReportPriority, string> = {
    [ReportPriority.LOW]: 'Baja',
    [ReportPriority.MEDIUM]: 'Media',
    [ReportPriority.HIGH]: 'Alta',
    [ReportPriority.CRITICAL]: 'Crítica',
  };
  return map[priority] || priority;
};

const getStatusText = (status: ReportStatus) => {
  const map: Record<ReportStatus, string> = {
    [ReportStatus.PENDING]: 'Pendiente',
    [ReportStatus.IN_REVIEW]: 'En Revisión',
    [ReportStatus.RESOLVED]: 'Resuelto',
    [ReportStatus.DISMISSED]: 'Descartado',
    [ReportStatus.ESCALATED]: 'Escalado',
  };
  return map[status] || status;
};

export default function ModeracionPage() {
  const { data: stats, isLoading: loadingStats, refetch: refetchStats } = useModerationStats();
  const { data: reportsData, isLoading: loadingReports } = useReports({ limit: 100, status: ReportStatus.PENDING });
  const { data: commentsData, isLoading: loadingComments } = usePendingComments({ limit: 3 });
  
  const approveCommentMutation = useApproveComment();
  const rejectCommentMutation = useRejectComment();

  const recentReports = reportsData?.data ?? [];
  const pendingComments = commentsData?.data ?? [];

  const handleApproveComment = async (id: string) => {
    try {
      await approveCommentMutation.mutateAsync(id);
    } catch (err) {
      console.error('Error al aprobar comentario:', err);
    }
  };

  const handleRejectComment = async (id: string) => {
    try {
      await rejectCommentMutation.mutateAsync({ id });
    } catch (err) {
      console.error('Error al rechazar comentario:', err);
    }
  };

  const statsCards = [
    { name: 'Reportes Pendientes', value: stats?.pendingReports ?? 0, icon: Flag, color: 'from-red-600 to-orange-600', href: '/admin/moderacion/reportes' },
    { name: 'Comentarios Pendientes', value: stats?.pendingComments ?? 0, icon: MessageSquare, color: 'from-yellow-600 to-orange-600', href: '/admin/moderacion/comentarios/pendientes' },
    { name: 'Contenido Bloqueado', value: stats?.blockedContent ?? 0, icon: Shield, color: 'from-purple-600 to-pink-600', href: '/admin/moderacion/contenido-bloqueado' },
    { name: 'Resueltos Hoy', value: stats?.resolvedToday ?? 0, icon: CheckCircle, color: 'from-green-600 to-emerald-600', href: '/admin/moderacion' },
  ];

  if (loadingStats && loadingReports && loadingComments) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        <span className="ml-3 text-zinc-400">Cargando moderación...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Moderación</h1>
          <p className="mt-1 text-zinc-400">Gestiona reportes y contenido reportado</p>
        </div>
        <button
          onClick={() => refetchStats()}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
        >
          <RefreshCw className="h-4 w-4" />
          Actualizar
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat) => (
          <Link
            key={stat.name}
            href={stat.href}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:border-zinc-700"
          >
            <div className="flex items-center justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${stat.color} p-3`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">
                {loadingStats ? <Loader2 className="h-6 w-6 animate-spin" /> : stat.value.toLocaleString()}
              </p>
              <p className="text-sm text-zinc-400">{stat.name}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Reports */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Reportes Recientes</h2>
          <Link
            href="/admin/moderacion/reportes"
            className="text-sm text-purple-400 hover:text-purple-300"
          >
            Ver todos
          </Link>
        </div>
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
          <table className="w-full">
            <thead className="border-b border-zinc-800 bg-zinc-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Tipo</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Razón</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Reportado por</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Prioridad</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Estado</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Fecha</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-zinc-400">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {loadingReports ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <Loader2 className="mx-auto h-6 w-6 animate-spin text-purple-500" />
                  </td>
                </tr>
              ) : recentReports.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-zinc-400">
                    No hay reportes pendientes
                  </td>
                </tr>
              ) : (
                recentReports.map((report) => (
                  <tr key={report.id} className="hover:bg-zinc-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-white">
                        {report.type === 'video' && <Flag className="h-4 w-4 text-red-400" />}
                        {report.type === 'comment' && <MessageSquare className="h-4 w-4 text-yellow-400" />}
                        {report.type === 'user' && <AlertTriangle className="h-4 w-4 text-orange-400" />}
                        {report.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-white">{report.reason}</p>
                      <p className="text-sm text-zinc-400">{report.targetTitle}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-zinc-400">{report.reporterUsername}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        report.priority === ReportPriority.HIGH || report.priority === ReportPriority.CRITICAL
                          ? 'bg-red-500/20 text-red-400'
                          : report.priority === ReportPriority.MEDIUM
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        {getPriorityText(report.priority)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                        report.status === ReportStatus.PENDING
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : report.status === ReportStatus.IN_REVIEW
                          ? 'bg-blue-500/20 text-blue-400'
                          : 'bg-green-500/20 text-green-400'
                      }`}>
                        {report.status === ReportStatus.PENDING && <Clock className="h-3 w-3" />}
                        {getStatusText(report.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-zinc-400">
                      {new Date(report.createdAt).toLocaleDateString('es-ES')}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/admin/moderacion/reportes/${report.id}`}
                        className="text-sm text-purple-400 hover:text-purple-300"
                      >
                        Revisar
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pending Comments */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Comentarios Pendientes</h2>
          <Link
            href="/admin/moderacion/comentarios/pendientes"
            className="text-sm text-purple-400 hover:text-purple-300"
          >
            Ver todos
          </Link>
        </div>
        <div className="space-y-3">
          {loadingComments ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
            </div>
          ) : pendingComments.length === 0 ? (
            <div className="text-center py-12 text-zinc-400">
              No hay comentarios pendientes de revisión
            </div>
          ) : (
            pendingComments.map((comment) => (
              <div
                key={comment.id}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-white">{comment.authorUsername}</p>
                      <span className="text-sm text-zinc-500">•</span>
                      <p className="text-sm text-zinc-400">
                        {new Date(comment.createdAt).toLocaleDateString('es-ES')}
                      </p>
                    </div>
                    <p className="mt-2 text-sm text-zinc-300">{comment.content}</p>
                    <p className="mt-1 text-xs text-zinc-500">En: {comment.videoTitle}</p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleApproveComment(comment.id)}
                      disabled={approveCommentMutation.isPending}
                      className="rounded-lg border border-green-700 bg-green-600/20 px-3 py-1.5 text-sm font-medium text-green-400 transition-colors hover:bg-green-600/30 disabled:opacity-50"
                    >
                      {approveCommentMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Aprobar'}
                    </button>
                    <button 
                      onClick={() => handleRejectComment(comment.id)}
                      disabled={rejectCommentMutation.isPending}
                      className="rounded-lg border border-red-700 bg-red-600/20 px-3 py-1.5 text-sm font-medium text-red-400 transition-colors hover:bg-red-600/30 disabled:opacity-50"
                    >
                      {rejectCommentMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Rechazar'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link
          href="/admin/moderacion/reportes"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Flag className="h-8 w-8 text-red-400" />
          <h3 className="mt-3 font-semibold text-white">Todos los Reportes</h3>
          <p className="mt-1 text-sm text-zinc-400">Ver historial completo</p>
        </Link>
        <Link
          href="/admin/moderacion/comentarios"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <MessageSquare className="h-8 w-8 text-yellow-400" />
          <h3 className="mt-3 font-semibold text-white">Comentarios</h3>
          <p className="mt-1 text-sm text-zinc-400">Moderar comentarios</p>
        </Link>
        <Link
          href="/admin/moderacion/contenido-bloqueado"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Shield className="h-8 w-8 text-purple-400" />
          <h3 className="mt-3 font-semibold text-white">Contenido Bloqueado</h3>
          <p className="mt-1 text-sm text-zinc-400">Gestionar bloqueos</p>
        </Link>
      </div>
    </div>
  );
}
