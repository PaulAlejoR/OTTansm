'use client';

import { ArrowLeft, Shield, Video, MessageSquare, User, Eye, Unlock, Trash2, Search, Filter } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function ContenidoBloqueadoPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  const blockedContent = [
    { id: 1, type: 'video', title: 'Video con contenido inapropiado', reason: 'Violación de términos de servicio', blockedBy: 'admin@ejemplo.com', timestamp: '2026-01-04 15:30:00', views: 1250, reports: 15 },
    { id: 2, type: 'comment', title: 'Comentario ofensivo hacia otros usuarios', reason: 'Lenguaje inapropiado', blockedBy: 'moderator@ejemplo.com', timestamp: '2026-01-04 15:25:00', views: 0, reports: 8 },
    { id: 3, type: 'video', title: 'Stream con contenido protegido por copyright', reason: 'Infracción de copyright', blockedBy: 'admin@ejemplo.com', timestamp: '2026-01-04 15:20:00', views: 3400, reports: 3 },
    { id: 4, type: 'user', title: 'Usuario: SpamAccount123', reason: 'Spam repetitivo', blockedBy: 'moderator@ejemplo.com', timestamp: '2026-01-04 15:15:00', views: 0, reports: 25 },
    { id: 5, type: 'comment', title: 'Comentario con enlaces de phishing', reason: 'Contenido malicioso', blockedBy: 'admin@ejemplo.com', timestamp: '2026-01-04 15:10:00', views: 0, reports: 12 },
    { id: 6, type: 'video', title: 'Video con desinformación médica', reason: 'Desinformación peligrosa', blockedBy: 'moderator@ejemplo.com', timestamp: '2026-01-04 15:05:00', views: 890, reports: 20 },
  ];

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'video':
        return <Video className="h-5 w-5 text-purple-400" />;
      case 'comment':
        return <MessageSquare className="h-5 w-5 text-blue-400" />;
      case 'user':
        return <User className="h-5 w-5 text-red-400" />;
      default:
        return <Shield className="h-5 w-5 text-zinc-400" />;
    }
  };

  const getTypeBadge = (type: string) => {
    switch(type) {
      case 'video':
        return <span className="rounded-full bg-purple-500/20 px-3 py-1 text-xs font-medium text-purple-400 uppercase">Video</span>;
      case 'comment':
        return <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-medium text-blue-400 uppercase">Comentario</span>;
      case 'user':
        return <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-medium text-red-400 uppercase">Usuario</span>;
      default:
        return <span className="rounded-full bg-zinc-700 px-3 py-1 text-xs font-medium text-zinc-400 uppercase">{type}</span>;
    }
  };

  const filteredContent = blockedContent.filter(content => {
    const matchesSearch = content.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         content.reason.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || content.type === filterType;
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
          <h1 className="text-3xl font-bold text-white">Contenido Bloqueado</h1>
          <p className="mt-1 text-zinc-400">Gestión de contenido y usuarios bloqueados</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="h-5 w-5 text-red-400" />
            <p className="text-sm text-zinc-400">Total Bloqueados</p>
          </div>
          <p className="text-2xl font-bold text-white">{blockedContent.length}</p>
        </div>
        <div className="rounded-xl border border-purple-800 bg-purple-900/20 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Video className="h-5 w-5 text-purple-400" />
            <p className="text-sm text-purple-400">Videos</p>
          </div>
          <p className="text-2xl font-bold text-white">{blockedContent.filter(c => c.type === 'video').length}</p>
        </div>
        <div className="rounded-xl border border-blue-800 bg-blue-900/20 p-6">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="h-5 w-5 text-blue-400" />
            <p className="text-sm text-blue-400">Comentarios</p>
          </div>
          <p className="text-2xl font-bold text-white">{blockedContent.filter(c => c.type === 'comment').length}</p>
        </div>
        <div className="rounded-xl border border-red-800 bg-red-900/20 p-6">
          <div className="flex items-center gap-2 mb-2">
            <User className="h-5 w-5 text-red-400" />
            <p className="text-sm text-red-400">Usuarios</p>
          </div>
          <p className="text-2xl font-bold text-white">{blockedContent.filter(c => c.type === 'user').length}</p>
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
                placeholder="Buscar por título o razón..."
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
              <option value="video">Videos</option>
              <option value="comment">Comentarios</option>
              <option value="user">Usuarios</option>
            </select>
          </div>
        </div>
      </div>

      {/* Blocked Content List */}
      <div className="space-y-4">
        {filteredContent.map((content) => (
          <div key={content.id} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-900/30 border border-red-700">
                  {getTypeIcon(content.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-white">{content.title}</h3>
                    {getTypeBadge(content.type)}
                  </div>
                  <div className="mb-3 rounded-lg border border-red-700 bg-red-900/20 p-3">
                    <p className="text-sm font-medium text-red-400">Razón de bloqueo:</p>
                    <p className="mt-1 text-sm text-zinc-300">{content.reason}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400">
                    <span>Bloqueado por: <span className="text-zinc-300">{content.blockedBy}</span></span>
                    <span>•</span>
                    <span>{content.timestamp}</span>
                    {content.views > 0 && (
                      <>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          {content.views.toLocaleString()} vistas
                        </span>
                      </>
                    )}
                    <span>•</span>
                    <span className="text-red-400 font-medium">{content.reports} reportes</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 rounded-lg border border-green-700 bg-green-600/20 px-4 py-2 text-sm font-medium text-green-400 transition-colors hover:bg-green-600/30">
                  <Unlock className="h-4 w-4" />
                  Desbloquear
                </button>
                <button className="rounded-lg border border-red-700 bg-red-600/20 p-2 text-red-400 transition-colors hover:bg-red-600/30">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-400">Mostrando {filteredContent.length} elementos bloqueados</p>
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
