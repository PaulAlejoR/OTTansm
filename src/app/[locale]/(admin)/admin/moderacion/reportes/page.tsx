'use client';

import { ArrowLeft, Flag, Video, MessageSquare, User, AlertTriangle, Clock, CheckCircle, XCircle, Eye, Search, Filter } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function ReportesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  const reportes = [
    { id: 1, type: 'video', title: 'Contenido inapropiado', target: 'Tutorial de React - Episodio 5', reporter: 'Usuario123', priority: 'alta', status: 'pending', timestamp: '2026-01-04 14:30:00', description: 'Video contiene lenguaje ofensivo' },
    { id: 2, type: 'comment', title: 'Spam', target: 'Comentario: "Haz click aquí para ganar..."', reporter: 'Usuario456', priority: 'media', status: 'pending', timestamp: '2026-01-04 13:15:00', description: 'Enlaces de spam repetitivos' },
    { id: 3, type: 'user', title: 'Acoso', target: 'Usuario: TrollAccount123', reporter: 'Usuario789', priority: 'alta', status: 'in_review', timestamp: '2026-01-04 12:00:00', description: 'Acoso persistente a otros usuarios' },
    { id: 4, type: 'video', title: 'Copyright', target: 'Stream de música en vivo', reporter: 'CompanyABC', priority: 'alta', status: 'pending', timestamp: '2026-01-04 10:45:00', description: 'Uso no autorizado de contenido protegido' },
    { id: 5, type: 'comment', title: 'Contenido ofensivo', target: 'Comentario en video de gaming', reporter: 'Moderador01', priority: 'media', status: 'resolved', timestamp: '2026-01-04 09:30:00', description: 'Lenguaje discriminatorio' },
    { id: 6, type: 'video', title: 'Desinformación', target: 'Video sobre salud alternativa', reporter: 'Usuario999', priority: 'alta', status: 'rejected', timestamp: '2026-01-04 08:15:00', description: 'Información médica no verificada' },
    { id: 7, type: 'user', title: 'Cuenta falsa', target: 'Usuario: FakeInfluencer', reporter: 'Usuario555', priority: 'baja', status: 'in_review', timestamp: '2026-01-04 07:00:00', description: 'Suplantación de identidad' },
    { id: 8, type: 'comment', title: 'Phishing', target: 'Comentario con enlaces sospechosos', reporter: 'Sistema', priority: 'alta', status: 'resolved', timestamp: '2026-01-04 06:45:00', description: 'Intento de phishing detectado automáticamente' },
  ];

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'video':
        return <Video className="h-4 w-4 text-purple-400" />;
      case 'comment':
        return <MessageSquare className="h-4 w-4 text-blue-400" />;
      case 'user':
        return <User className="h-4 w-4 text-red-400" />;
      default:
        return <Flag className="h-4 w-4 text-zinc-400" />;
    }
  };

  const getTypeBadge = (type: string) => {
    switch(type) {
      case 'video':
        return <span className="rounded-full bg-purple-500/20 px-2.5 py-1 text-xs font-medium text-purple-400 uppercase">Video</span>;
      case 'comment':
        return <span className="rounded-full bg-blue-500/20 px-2.5 py-1 text-xs font-medium text-blue-400 uppercase">Comentario</span>;
      case 'user':
        return <span className="rounded-full bg-red-500/20 px-2.5 py-1 text-xs font-medium text-red-400 uppercase">Usuario</span>;
      default:
        return <span className="rounded-full bg-zinc-700 px-2.5 py-1 text-xs font-medium text-zinc-400 uppercase">{type}</span>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch(priority) {
      case 'alta':
        return <span className="rounded-full bg-red-500/20 px-2.5 py-1 text-xs font-bold text-red-400 uppercase">Alta</span>;
      case 'media':
        return <span className="rounded-full bg-yellow-500/20 px-2.5 py-1 text-xs font-bold text-yellow-400 uppercase">Media</span>;
      case 'baja':
        return <span className="rounded-full bg-blue-500/20 px-2.5 py-1 text-xs font-bold text-blue-400 uppercase">Baja</span>;
      default:
        return <span className="rounded-full bg-zinc-700 px-2.5 py-1 text-xs font-bold text-zinc-400 uppercase">{priority}</span>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'pending':
        return <span className="flex items-center gap-1 rounded-full bg-yellow-500/20 px-2.5 py-1 text-xs font-medium text-yellow-400"><Clock className="h-3 w-3" />Pendiente</span>;
      case 'in_review':
        return <span className="flex items-center gap-1 rounded-full bg-blue-500/20 px-2.5 py-1 text-xs font-medium text-blue-400"><Eye className="h-3 w-3" />En Revisión</span>;
      case 'resolved':
        return <span className="flex items-center gap-1 rounded-full bg-green-500/20 px-2.5 py-1 text-xs font-medium text-green-400"><CheckCircle className="h-3 w-3" />Resuelto</span>;
      case 'rejected':
        return <span className="flex items-center gap-1 rounded-full bg-red-500/20 px-2.5 py-1 text-xs font-medium text-red-400"><XCircle className="h-3 w-3" />Rechazado</span>;
      default:
        return <span className="rounded-full bg-zinc-700 px-2.5 py-1 text-xs font-medium text-zinc-400">{status}</span>;
    }
  };

  const filteredReportes = reportes.filter(reporte => {
    const matchesSearch = reporte.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         reporte.target.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         reporte.reporter.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || reporte.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || reporte.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/moderacion"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">Reportes</h1>
          <p className="mt-1 text-zinc-400">Gestión de reportes de contenido y usuarios</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-yellow-800 bg-yellow-900/20 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-yellow-400" />
            <p className="text-sm text-yellow-400">Pendientes</p>
          </div>
          <p className="text-2xl font-bold text-white">{reportes.filter(r => r.status === 'pending').length}</p>
        </div>
        <div className="rounded-xl border border-blue-800 bg-blue-900/20 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="h-5 w-5 text-blue-400" />
            <p className="text-sm text-blue-400">En Revisión</p>
          </div>
          <p className="text-2xl font-bold text-white">{reportes.filter(r => r.status === 'in_review').length}</p>
        </div>
        <div className="rounded-xl border border-red-800 bg-red-900/20 p-6">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            <p className="text-sm text-red-400">Alta Prioridad</p>
          </div>
          <p className="text-2xl font-bold text-white">{reportes.filter(r => r.priority === 'alta').length}</p>
        </div>
        <div className="rounded-xl border border-green-800 bg-green-900/20 p-6">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="h-5 w-5 text-green-400" />
            <p className="text-sm text-green-400">Resueltos</p>
          </div>
          <p className="text-2xl font-bold text-white">{reportes.filter(r => r.status === 'resolved').length}</p>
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
                placeholder="Buscar por título, objetivo o reportero..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 py-2 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-zinc-400" />
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="all">Todos los estados</option>
              <option value="pending">Pendientes</option>
              <option value="in_review">En Revisión</option>
              <option value="resolved">Resueltos</option>
              <option value="rejected">Rechazados</option>
            </select>
            <select 
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="all">Todas las prioridades</option>
              <option value="alta">Alta</option>
              <option value="media">Media</option>
              <option value="baja">Baja</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reportes Table */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-zinc-800 bg-zinc-800/50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Tipo</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Razón</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Objetivo</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Reportado Por</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Prioridad</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Estado</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Fecha</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-zinc-400">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {filteredReportes.map((reporte) => (
                <tr key={reporte.id} className="transition-colors hover:bg-zinc-800/30">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(reporte.type)}
                      {getTypeBadge(reporte.type)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-white">{reporte.title}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-zinc-300">{reporte.target}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-zinc-400">{reporte.reporter}</span>
                  </td>
                  <td className="px-6 py-4">
                    {getPriorityBadge(reporte.priority)}
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(reporte.status)}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-zinc-400">{reporte.timestamp}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/admin/moderacion/reportes/${reporte.id}`}
                      className="text-sm font-medium text-purple-400 hover:text-purple-300"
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

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">Mostrando {filteredReportes.length} de {reportes.length} reportes</p>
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
