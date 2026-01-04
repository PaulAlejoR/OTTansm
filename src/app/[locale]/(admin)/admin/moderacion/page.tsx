'use client';

import Link from 'next/link';
import { Flag, MessageSquare, Shield, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export default function ModeracionPage() {
  const stats = [
    { name: 'Reportes Pendientes', value: '23', icon: Flag, color: 'from-red-600 to-orange-600', href: '/admin/moderacion/reportes' },
    { name: 'Comentarios Pendientes', value: '45', icon: MessageSquare, color: 'from-yellow-600 to-orange-600', href: '/admin/moderacion/comentarios/pendientes' },
    { name: 'Contenido Bloqueado', value: '12', icon: Shield, color: 'from-purple-600 to-pink-600', href: '/admin/moderacion/contenido-bloqueado' },
    { name: 'Resueltos Hoy', value: '67', icon: CheckCircle, color: 'from-green-600 to-emerald-600', href: '/admin/moderacion' },
  ];

  const recentReports = [
    { id: 1, type: 'Video', title: 'Contenido inapropiado', reporter: 'Usuario123', target: 'Tutorial de React', status: 'Pendiente', priority: 'Alta', date: '2024-01-03 14:30' },
    { id: 2, type: 'Comentario', title: 'Spam', reporter: 'Usuario456', target: 'Comentario en video X', status: 'Pendiente', priority: 'Media', date: '2024-01-03 13:15' },
    { id: 3, type: 'Usuario', title: 'Acoso', reporter: 'Usuario789', target: 'UsuarioProblema', status: 'En Revisión', priority: 'Alta', date: '2024-01-03 12:00' },
    { id: 4, type: 'Video', title: 'Copyright', reporter: 'CompanyABC', target: 'Música en vivo', status: 'Pendiente', priority: 'Alta', date: '2024-01-03 10:45' },
  ];

  const pendingComments = [
    { id: 1, author: 'Usuario1', content: 'Este es un comentario que necesita revisión...', video: 'Tutorial JavaScript', date: '2024-01-03 15:20' },
    { id: 2, author: 'Usuario2', content: 'Comentario sospechoso que podría ser spam...', video: 'Curso de CSS', date: '2024-01-03 14:50' },
    { id: 3, author: 'Usuario3', content: 'Este mensaje ha sido reportado por otro usuario...', video: 'React Avanzado', date: '2024-01-03 14:10' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Moderación</h1>
        <p className="mt-1 text-zinc-400">Gestiona reportes y contenido reportado</p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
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
              <p className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">{stat.value}</p>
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
              {recentReports.map((report) => (
                <tr key={report.id} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-white">
                      {report.type === 'Video' && <Flag className="h-4 w-4 text-red-400" />}
                      {report.type === 'Comentario' && <MessageSquare className="h-4 w-4 text-yellow-400" />}
                      {report.type === 'Usuario' && <AlertTriangle className="h-4 w-4 text-orange-400" />}
                      {report.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-white">{report.title}</p>
                    <p className="text-sm text-zinc-400">{report.target}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{report.reporter}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                      report.priority === 'Alta'
                        ? 'bg-red-500/20 text-red-400'
                        : report.priority === 'Media'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {report.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                      report.status === 'Pendiente'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {report.status === 'Pendiente' && <Clock className="h-3 w-3" />}
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{report.date}</td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/admin/moderacion/reportes/${report.id}`}
                      className="text-sm text-purple-400 hover:text-purple-300"
                    >
                      Revisar
                    </Link>
                  </td>
                </tr>
              ))}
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
          {pendingComments.map((comment) => (
            <div
              key={comment.id}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-white">{comment.author}</p>
                    <span className="text-sm text-zinc-500">•</span>
                    <p className="text-sm text-zinc-400">{comment.date}</p>
                  </div>
                  <p className="mt-2 text-sm text-zinc-300">{comment.content}</p>
                  <p className="mt-1 text-xs text-zinc-500">En: {comment.video}</p>
                </div>
                <div className="flex gap-2">
                  <button className="rounded-lg border border-green-700 bg-green-600/20 px-3 py-1.5 text-sm font-medium text-green-400 transition-colors hover:bg-green-600/30">
                    Aprobar
                  </button>
                  <button className="rounded-lg border border-red-700 bg-red-600/20 px-3 py-1.5 text-sm font-medium text-red-400 transition-colors hover:bg-red-600/30">
                    Rechazar
                  </button>
                </div>
              </div>
            </div>
          ))}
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
