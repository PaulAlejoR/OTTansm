'use client';

import { ArrowLeft, Calendar, Clock, Video, Users, Eye, MapPin, Edit, Trash2, Send, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function ProgramDetailPage({ params }: { params: { id: string } }) {
  const [showCancelModal, setShowCancelModal] = useState(false);

  // Mock data - en producción vendría de una API
  const programa = {
    id: params.id,
    title: 'Live Stream: Tutorial de Next.js',
    type: 'live',
    status: 'scheduled',
    scheduledDate: '2026-01-10',
    scheduledTime: '18:00',
    duration: 120,
    description: 'Tutorial completo sobre las nuevas características de Next.js 15. Cubriremos App Router, Server Components, y las mejores prácticas para optimización.',
    category: 'Desarrollo Web',
    thumbnail: '/placeholder-video.jpg',
    host: 'Juan Pérez',
    hostEmail: 'juan@ejemplo.com',
    estimatedViewers: 500,
    language: 'Español',
    tags: ['Next.js', 'React', 'Web Development', 'Tutorial'],
    platform: 'YouTube',
    streamUrl: 'https://youtube.com/stream/abc123',
    chatEnabled: true,
    recordingEnabled: true,
    notificationsSent: false,
    createdAt: '2026-01-02 10:30:00',
    createdBy: 'Admin01',
  };

  const timeline = [
    { timestamp: '2026-01-02 10:30:00', action: 'Programa creado', user: 'Admin01', type: 'create' },
    { timestamp: '2026-01-02 11:15:00', action: 'Detalles actualizados', user: 'Admin01', type: 'update' },
    { timestamp: '2026-01-03 09:00:00', action: 'Thumbnail actualizado', user: 'Admin02', type: 'update' },
  ];

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'scheduled':
        return <span className="flex items-center gap-1 rounded-full bg-blue-500/20 px-3 py-1 text-sm font-medium text-blue-400"><Clock className="h-4 w-4" />Programado</span>;
      case 'live':
        return <span className="flex items-center gap-1 rounded-full bg-red-500/20 px-3 py-1 text-sm font-medium text-red-400"><span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />En Vivo</span>;
      case 'completed':
        return <span className="flex items-center gap-1 rounded-full bg-green-500/20 px-3 py-1 text-sm font-medium text-green-400"><CheckCircle className="h-4 w-4" />Completado</span>;
      case 'cancelled':
        return <span className="flex items-center gap-1 rounded-full bg-red-500/20 px-3 py-1 text-sm font-medium text-red-400"><XCircle className="h-4 w-4" />Cancelado</span>;
      default:
        return <span className="rounded-full bg-zinc-700 px-3 py-1 text-sm font-medium text-zinc-400">{status}</span>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'live':
        return <Video className="h-6 w-6 text-red-400" />;
      case 'premiere':
        return <Video className="h-6 w-6 text-purple-400" />;
      default:
        return <Calendar className="h-6 w-6 text-blue-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/programacion"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">{programa.title}</h1>
          <p className="mt-1 text-zinc-400">ID: {params.id}</p>
        </div>
        {getStatusBadge(programa.status)}
      </div>

      {/* Alert for upcoming event */}
      {programa.status === 'scheduled' && (
        <div className="rounded-xl border border-blue-700 bg-blue-900/20 p-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-blue-400" />
            <p className="font-bold text-blue-400">Evento Próximo</p>
          </div>
          <p className="mt-2 text-sm text-zinc-300">Este evento está programado para el {programa.scheduledDate} a las {programa.scheduledTime}. Asegúrate de que todo esté configurado correctamente.</p>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Program Details */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-zinc-800">
                {getTypeIcon(programa.type)}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white">{programa.title}</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {programa.tags.map((tag, index) => (
                    <span key={index} className="rounded-full bg-purple-600/20 px-3 py-1 text-sm text-purple-300">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 rounded-lg border border-zinc-700 bg-zinc-800/50 p-4">
                  <h3 className="font-medium text-white mb-2">Descripción:</h3>
                  <p className="text-zinc-300 leading-relaxed">{programa.description}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Schedule Info */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Información de Programación</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-zinc-400">Fecha</p>
                <div className="mt-1 flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-400" />
                  <p className="font-medium text-white">{programa.scheduledDate}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-zinc-400">Hora</p>
                <div className="mt-1 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-400" />
                  <p className="font-medium text-white">{programa.scheduledTime}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-zinc-400">Duración</p>
                <p className="mt-1 font-medium text-white">{programa.duration} minutos</p>
              </div>
              <div>
                <p className="text-sm text-zinc-400">Zona Horaria</p>
                <p className="mt-1 font-medium text-white">UTC-5 (EST)</p>
              </div>
            </div>
          </div>

          {/* Host Info */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Información del Presentador</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-zinc-400">Nombre</p>
                <p className="mt-1 font-medium text-white">{programa.host}</p>
              </div>
              <div>
                <p className="text-sm text-zinc-400">Email</p>
                <p className="mt-1 font-medium text-white">{programa.hostEmail}</p>
              </div>
            </div>
          </div>

          {/* Stream Settings */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Configuración de Transmisión</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50">
                <span className="text-zinc-300">Plataforma</span>
                <span className="font-medium text-white">{programa.platform}</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50">
                <span className="text-zinc-300">Chat Habilitado</span>
                {programa.chatEnabled ? 
                  <CheckCircle className="h-5 w-5 text-green-400" /> : 
                  <XCircle className="h-5 w-5 text-red-400" />
                }
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50">
                <span className="text-zinc-300">Grabación Habilitada</span>
                {programa.recordingEnabled ? 
                  <CheckCircle className="h-5 w-5 text-green-400" /> : 
                  <XCircle className="h-5 w-5 text-red-400" />
                }
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50">
                <span className="text-zinc-300">URL de Stream</span>
                <a href={programa.streamUrl} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 text-sm truncate max-w-[200px]">
                  {programa.streamUrl}
                </a>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Historial de Cambios</h3>
            <div className="space-y-4">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600">
                      {item.type === 'create' && <Calendar className="h-4 w-4 text-white" />}
                      {item.type === 'update' && <Edit className="h-4 w-4 text-white" />}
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
              <Link
                href={`/admin/programacion/${params.id}/editar`}
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-purple-500"
              >
                <Edit className="h-5 w-5" />
                Editar Programa
              </Link>
              {!programa.notificationsSent && programa.status === 'scheduled' && (
                <button className="w-full flex items-center justify-center gap-2 rounded-lg border border-blue-700 bg-blue-600/20 px-4 py-2 font-medium text-blue-400 transition-colors hover:bg-blue-600/30">
                  <Send className="h-5 w-5" />
                  Enviar Notificaciones
                </button>
              )}
              <button 
                onClick={() => setShowCancelModal(true)}
                className="w-full flex items-center justify-center gap-2 rounded-lg border border-red-700 bg-red-600/20 px-4 py-2 font-medium text-red-400 transition-colors hover:bg-red-600/30"
              >
                <XCircle className="h-5 w-5" />
                Cancelar Programa
              </button>
              <button className="w-full flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
                <Trash2 className="h-5 w-5" />
                Eliminar
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Estadísticas</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-zinc-400">Espectadores Estimados</span>
                  <Users className="h-4 w-4 text-purple-400" />
                </div>
                <p className="text-2xl font-bold text-white">{programa.estimatedViewers}</p>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-zinc-400">Categoría</span>
                  <MapPin className="h-4 w-4 text-blue-400" />
                </div>
                <p className="font-medium text-white">{programa.category}</p>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-zinc-400">Idioma</span>
                </div>
                <p className="font-medium text-white">{programa.language}</p>
              </div>
            </div>
          </div>

          {/* Metadata */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Información del Sistema</h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-zinc-400">Creado:</span>
                <p className="text-white">{programa.createdAt}</p>
              </div>
              <div>
                <span className="text-zinc-400">Por:</span>
                <p className="text-white">{programa.createdBy}</p>
              </div>
              <div>
                <span className="text-zinc-400">ID:</span>
                <p className="text-white">{params.id}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-white mb-4">Cancelar Programa</h3>
            <p className="text-zinc-300 mb-6">¿Estás seguro de que deseas cancelar este programa? Se notificará a todos los usuarios registrados.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
              >
                Volver
              </button>
              <button className="flex-1 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-red-500">
                Confirmar Cancelación
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
