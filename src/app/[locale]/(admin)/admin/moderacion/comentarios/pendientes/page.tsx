'use client';

import { ArrowLeft, MessageSquare, CheckCircle, XCircle, ThumbsUp, ThumbsDown, Clock } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function ComentariosPendientesPage() {
  const [selectedComments, setSelectedComments] = useState<number[]>([]);

  const pendingComments = [
    { id: 1, user: 'NuevoUsuario123', content: 'Muy buen contenido, me gustó mucho el enfoque que le diste', video: 'Tutorial de React Hooks', timestamp: '2026-01-04 16:30:00', reportCount: 0 },
    { id: 2, user: 'Viewer456', content: '¿Cuándo subirás la siguiente parte?', video: 'JavaScript Avanzado - Parte 1', timestamp: '2026-01-04 16:25:00', reportCount: 0 },
    { id: 3, user: 'SuspectUser789', content: 'Click aquí para ganar dinero fácil...', video: 'CSS Grid Tutorial', timestamp: '2026-01-04 16:20:00', reportCount: 3 },
    { id: 4, user: 'DevFan2024', content: 'Excelente explicación, muy clara y concisa', video: 'Node.js Backend', timestamp: '2026-01-04 16:15:00', reportCount: 0 },
    { id: 5, user: 'TrollAccount', content: 'Este canal es pésimo, no sirve para nada', video: 'Tutorial de React Hooks', timestamp: '2026-01-04 16:10:00', reportCount: 5 },
    { id: 6, user: 'StudentDev', content: '¿Podrías profundizar más en el tema de los custom hooks?', video: 'Tutorial de React Hooks', timestamp: '2026-01-04 16:05:00', reportCount: 0 },
    { id: 7, user: 'SpamBot001', content: 'Compra productos baratos en mi página web...', video: 'TypeScript Basics', timestamp: '2026-01-04 16:00:00', reportCount: 7 },
    { id: 8, user: 'RealViewer', content: 'Gracias por compartir tu conocimiento con la comunidad', video: 'Next.js 14 Features', timestamp: '2026-01-04 15:55:00', reportCount: 0 },
  ];

  const toggleSelect = (id: number) => {
    setSelectedComments(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    setSelectedComments(pendingComments.map(c => c.id));
  };

  const deselectAll = () => {
    setSelectedComments([]);
  };

  const getReportBadge = (count: number) => {
    if (count === 0) return null;
    if (count >= 5) {
      return <span className="rounded-full bg-red-500/20 px-2 py-0.5 text-xs font-bold text-red-400">{count} reportes</span>;
    }
    return <span className="rounded-full bg-yellow-500/20 px-2 py-0.5 text-xs font-bold text-yellow-400">{count} reportes</span>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/moderacion/comentarios"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">Comentarios Pendientes</h1>
          <p className="mt-1 text-zinc-400">Revisa y modera los comentarios nuevos</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-yellow-700 bg-yellow-600/20 px-4 py-2">
          <Clock className="h-5 w-5 text-yellow-400" />
          <span className="font-bold text-yellow-400">{pendingComments.length} pendientes</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Total Pendientes</p>
          <p className="mt-2 text-2xl font-bold text-white">{pendingComments.length}</p>
        </div>
        <div className="rounded-xl border border-red-800 bg-red-900/20 p-6">
          <p className="text-sm text-red-400">Con Reportes</p>
          <p className="mt-2 text-2xl font-bold text-white">{pendingComments.filter(c => c.reportCount > 0).length}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Seleccionados</p>
          <p className="mt-2 text-2xl font-bold text-purple-400">{selectedComments.length}</p>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedComments.length > 0 && (
        <div className="rounded-xl border border-purple-700 bg-purple-900/20 p-4">
          <div className="flex items-center justify-between">
            <p className="font-medium text-white">{selectedComments.length} comentarios seleccionados</p>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-500">
                <CheckCircle className="h-4 w-4" />
                Aprobar Todos
              </button>
              <button className="flex items-center gap-2 rounded-lg border border-red-700 bg-red-600/20 px-4 py-2 text-sm font-semibold text-red-400 transition-colors hover:bg-red-600/30">
                <XCircle className="h-4 w-4" />
                Rechazar Todos
              </button>
              <button onClick={deselectAll} className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white transition-colors hover:bg-zinc-700">
                Deseleccionar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Select All */}
      <div className="flex justify-between items-center">
        <button 
          onClick={selectAll}
          className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
        >
          Seleccionar todos
        </button>
        <p className="text-sm text-zinc-400">Haz clic en los comentarios para seleccionarlos</p>
      </div>

      {/* Pending Comments */}
      <div className="space-y-4">
        {pendingComments.map((comment) => (
          <div 
            key={comment.id} 
            onClick={() => toggleSelect(comment.id)}
            className={`rounded-xl border transition-all cursor-pointer ${
              selectedComments.includes(comment.id)
                ? 'border-purple-600 bg-purple-900/20'
                : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
            } p-6`}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600">
                <span className="font-bold text-white">{comment.user[0]}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <p className="font-bold text-white">{comment.user}</p>
                  {getReportBadge(comment.reportCount)}
                  {selectedComments.includes(comment.id) && (
                    <span className="rounded-full bg-purple-500/20 px-3 py-1 text-xs font-medium text-purple-400">
                      ✓ Seleccionado
                    </span>
                  )}
                </div>
                <p className={`text-zinc-300 ${
                  comment.reportCount >= 5 ? 'font-medium' : ''
                }`}>
                  {comment.content}
                </p>
                <div className="mt-3 flex items-center gap-4 text-sm text-zinc-400">
                  <span className="flex items-center gap-1">
                    <MessageSquare className="h-4 w-4" />
                    Video: <span className="text-zinc-300">{comment.video}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {comment.timestamp}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-500"
                >
                  <CheckCircle className="h-4 w-4" />
                  Aprobar
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="flex items-center gap-2 rounded-lg border border-red-700 bg-red-600/20 px-4 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-600/30"
                >
                  <XCircle className="h-4 w-4" />
                  Rechazar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">Mostrando {pendingComments.length} comentarios pendientes</p>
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
