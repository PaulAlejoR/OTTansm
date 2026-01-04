'use client';

import { ArrowLeft, MessageSquare, ThumbsUp, ThumbsDown, Trash2, CheckCircle, XCircle, Search, Filter } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function ComentariosPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const comentarios = [
    { id: 1, user: 'Usuario123', content: '¡Excelente video! Me ayudó mucho a entender React', video: 'Tutorial de React', status: 'approved', likes: 12, dislikes: 0, timestamp: '2026-01-04 15:30:00', moderator: 'admin@ejemplo.com' },
    { id: 2, user: 'Viewer456', content: 'Gracias por compartir este contenido', video: 'JavaScript Avanzado', status: 'approved', likes: 8, dislikes: 0, timestamp: '2026-01-04 15:25:00', moderator: 'moderator@ejemplo.com' },
    { id: 3, user: 'Troll789', content: 'Contenido spam inapropiado...', video: 'CSS Moderno', status: 'rejected', likes: 0, dislikes: 15, timestamp: '2026-01-04 15:20:00', moderator: 'moderator@ejemplo.com' },
    { id: 4, user: 'Developer101', content: '¿Podrías hacer un video sobre TypeScript?', video: 'Tutorial de React', status: 'approved', likes: 20, dislikes: 1, timestamp: '2026-01-04 15:15:00', moderator: 'admin@ejemplo.com' },
    { id: 5, user: 'BadUser555', content: 'Mensaje ofensivo bloqueado', video: 'Gaming Live', status: 'rejected', likes: 0, dislikes: 25, timestamp: '2026-01-04 15:10:00', moderator: 'moderator@ejemplo.com' },
    { id: 6, user: 'FanReact', content: 'Me encanta cómo explicas los conceptos', video: 'Tutorial de React', status: 'approved', likes: 15, dislikes: 0, timestamp: '2026-01-04 15:05:00', moderator: 'admin@ejemplo.com' },
  ];

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'approved':
        return <span className="flex items-center gap-1 rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400"><CheckCircle className="h-3 w-3" />Aprobado</span>;
      case 'rejected':
        return <span className="flex items-center gap-1 rounded-full bg-red-500/20 px-3 py-1 text-xs font-medium text-red-400"><XCircle className="h-3 w-3" />Rechazado</span>;
      case 'pending':
        return <span className="rounded-full bg-yellow-500/20 px-3 py-1 text-xs font-medium text-yellow-400">Pendiente</span>;
      default:
        return <span className="rounded-full bg-zinc-700 px-3 py-1 text-xs font-medium text-zinc-400">Desconocido</span>;
    }
  };

  const filteredComentarios = comentarios.filter(comentario => {
    const matchesSearch = comentario.content.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         comentario.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         comentario.video.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || comentario.status === filterStatus;
    return matchesSearch && matchesFilter;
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
          <h1 className="text-3xl font-bold text-white">Comentarios</h1>
          <p className="mt-1 text-zinc-400">Gestión de comentarios moderados</p>
        </div>
        <Link
          href="/admin/moderacion/comentarios/pendientes"
          className="flex items-center gap-2 rounded-lg bg-yellow-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-yellow-500"
        >
          <MessageSquare className="h-5 w-5" />
          Ver Pendientes
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Total Comentarios</p>
          <p className="mt-2 text-2xl font-bold text-white">892</p>
        </div>
        <div className="rounded-xl border border-green-800 bg-green-900/20 p-6">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="h-5 w-5 text-green-400" />
            <p className="text-sm text-green-400">Aprobados</p>
          </div>
          <p className="text-2xl font-bold text-white">{comentarios.filter(c => c.status === 'approved').length}</p>
        </div>
        <div className="rounded-xl border border-red-800 bg-red-900/20 p-6">
          <div className="flex items-center gap-2 mb-2">
            <XCircle className="h-5 w-5 text-red-400" />
            <p className="text-sm text-red-400">Rechazados</p>
          </div>
          <p className="text-2xl font-bold text-white">{comentarios.filter(c => c.status === 'rejected').length}</p>
        </div>
        <div className="rounded-xl border border-yellow-800 bg-yellow-900/20 p-6">
          <p className="text-sm text-yellow-400">Pendientes</p>
          <p className="mt-2 text-2xl font-bold text-white">45</p>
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
                placeholder="Buscar por contenido, usuario o video..."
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
              <option value="approved">Aprobados</option>
              <option value="rejected">Rechazados</option>
              <option value="pending">Pendientes</option>
            </select>
          </div>
        </div>
      </div>

      {/* Comentarios List */}
      <div className="space-y-4">
        {filteredComentarios.map((comentario) => (
          <div key={comentario.id} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600">
                    <span className="font-bold text-white">{comentario.user[0]}</span>
                  </div>
                  <div>
                    <p className="font-bold text-white">{comentario.user}</p>
                    <p className="text-xs text-zinc-400">{comentario.timestamp}</p>
                  </div>
                  {getStatusBadge(comentario.status)}
                </div>
                <p className="mt-3 text-zinc-300">{comentario.content}</p>
                <div className="mt-3 flex items-center gap-4 text-sm text-zinc-400">
                  <span className="font-medium">Video: <span className="text-zinc-300">{comentario.video}</span></span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <ThumbsUp className="h-4 w-4" />
                    {comentario.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <ThumbsDown className="h-4 w-4" />
                    {comentario.dislikes}
                  </span>
                  {comentario.moderator && (
                    <>
                      <span>•</span>
                      <span>Moderado por: {comentario.moderator}</span>
                    </>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                {comentario.status === 'approved' && (
                  <button className="rounded-lg border border-red-700 bg-red-600/20 px-4 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-600/30">
                    Rechazar
                  </button>
                )}
                {comentario.status === 'rejected' && (
                  <button className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-500">
                    Aprobar
                  </button>
                )}
                <button className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-red-400 transition-colors hover:bg-zinc-700">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">Mostrando {filteredComentarios.length} de 892 comentarios</p>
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
