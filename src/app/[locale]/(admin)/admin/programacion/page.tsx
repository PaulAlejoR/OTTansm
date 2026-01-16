'use client';

import Link from 'next/link';
import { Calendar, Plus, Clock, Radio, Video, Loader2, RefreshCw, Play, Trash2 } from 'lucide-react';
import { useScheduleStats, useUpcomingEvents, useCancelScheduledEvent } from '@/hooks/useSchedule';
import { ScheduleType, ScheduleStatus } from '@/types/schedule.types';
import { useState } from 'react';

export default function ProgramacionPage() {
  const { data: stats, isLoading: statsLoading, refetch: refetchStats } = useScheduleStats();
  const { data: upcomingEvents, isLoading: eventsLoading, refetch: refetchEvents } = useUpcomingEvents(10);
  const cancelEventMutation = useCancelScheduledEvent();
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const isLoading = statsLoading || eventsLoading;

  const handleRefresh = () => {
    refetchStats();
    refetchEvents();
  };

  const handleCancel = async (eventId: string) => {
    if (!confirm('¿Estás seguro de que quieres cancelar este evento?')) return;
    
    setCancellingId(eventId);
    try {
      await cancelEventMutation.mutateAsync({ eventId, reason: 'Cancelado por administrador' });
    } finally {
      setCancellingId(null);
    }
  };

  const scheduledContent = upcomingEvents || [];
  const upcomingWeek = stats?.weekOverview || [];

  const getStatusBadge = (status: ScheduleStatus) => {
    const styles: Record<ScheduleStatus, string> = {
      [ScheduleStatus.DRAFT]: 'bg-zinc-500/20 text-zinc-400',
      [ScheduleStatus.SCHEDULED]: 'bg-blue-500/20 text-blue-400',
      [ScheduleStatus.LIVE]: 'bg-red-500/20 text-red-400',
      [ScheduleStatus.COMPLETED]: 'bg-green-500/20 text-green-400',
      [ScheduleStatus.CANCELLED]: 'bg-zinc-500/20 text-zinc-400',
    };
    const labels: Record<ScheduleStatus, string> = {
      [ScheduleStatus.DRAFT]: 'Borrador',
      [ScheduleStatus.SCHEDULED]: 'Programado',
      [ScheduleStatus.LIVE]: 'En Vivo',
      [ScheduleStatus.COMPLETED]: 'Completado',
      [ScheduleStatus.CANCELLED]: 'Cancelado',
    };
    return (
      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Programación</h1>
          <p className="mt-1 text-zinc-400">Planifica la publicación de contenido</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50"
          >
            <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
          <Link
            href="/admin/programacion/calendario"
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            <Calendar className="h-5 w-5" />
            Calendario
          </Link>
          <Link
            href="/admin/programacion/crear"
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition-colors hover:bg-purple-500"
          >
            <Plus className="h-5 w-5" />
            Programar
          </Link>
        </div>
      </div>

      {/* Stats Summary */}
      {stats && (
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <p className="text-sm text-zinc-400">Total Programados</p>
            <p className="mt-1 text-2xl font-bold text-white">{stats.totalScheduled}</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <p className="text-sm text-zinc-400">Hoy</p>
            <p className="mt-1 text-2xl font-bold text-blue-400">{stats.upcomingToday}</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <p className="text-sm text-zinc-400">Esta Semana</p>
            <p className="mt-1 text-2xl font-bold text-purple-400">{stats.upcomingWeek}</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <p className="text-sm text-zinc-400">En Vivo Ahora</p>
            <p className="mt-1 text-2xl font-bold text-red-400">{stats.liveNow}</p>
          </div>
        </div>
      )}

      {/* Week Overview */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Próximos 7 Días</h2>
        {statsLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
          </div>
        ) : upcomingWeek.length === 0 ? (
          <p className="text-center text-zinc-500 py-8">No hay datos de la semana</p>
        ) : (
          <div className="grid grid-cols-7 gap-2">
            {upcomingWeek.map((day) => {
              const date = new Date(day.date);
              const dayName = date.toLocaleDateString('es-ES', { weekday: 'short' });
              const dayNumber = date.getDate();
              
              return (
                <div
                  key={day.date}
                  className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-3 text-center"
                >
                  <p className="text-xs font-medium text-zinc-400 uppercase">{dayName}</p>
                  <p className="mt-1 text-2xl font-bold text-white">{dayNumber}</p>
                  {day.eventsCount > 0 ? (
                    <div className="mt-2 rounded-full bg-purple-600/20 px-2 py-1 text-xs font-medium text-purple-400">
                      {day.eventsCount} evento{day.eventsCount !== 1 ? 's' : ''}
                    </div>
                  ) : (
                    <p className="mt-2 text-xs text-zinc-600">Sin eventos</p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Scheduled Content */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Contenido Programado</h2>
        {eventsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
          </div>
        ) : scheduledContent.length === 0 ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-12 text-center">
            <Calendar className="mx-auto h-12 w-12 text-zinc-600" />
            <p className="mt-4 text-zinc-400">No hay contenido programado</p>
            <Link
              href="/admin/programacion/crear"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-500"
            >
              <Plus className="h-4 w-4" />
              Programar contenido
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {scheduledContent.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`rounded-lg p-3 ${
                      item.type === ScheduleType.STREAM || item.type === ScheduleType.EVENT
                        ? 'bg-red-600/20' 
                        : 'bg-purple-600/20'
                    }`}>
                      {item.type === ScheduleType.STREAM || item.type === ScheduleType.EVENT ? (
                        <Radio className="h-6 w-6 text-red-400" />
                      ) : (
                        <Video className="h-6 w-6 text-purple-400" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          item.type === ScheduleType.STREAM || item.type === ScheduleType.EVENT
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-purple-500/20 text-purple-400'
                        }`}>
                          {item.type}
                        </span>
                        {getStatusBadge(item.status)}
                      </div>
                      <p className="mt-1 text-sm text-zinc-400">Por {item.hostName}</p>
                      <div className="mt-3 flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2 text-zinc-400">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(item.scheduledAt).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center gap-2 text-zinc-400">
                          <Clock className="h-4 w-4" />
                          <span>{new Date(item.scheduledAt).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        {item.duration && (
                          <span className="text-zinc-500">({item.duration} min)</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/programacion/${item.id}/editar`}
                      className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
                    >
                      Editar
                    </Link>
                    {item.status === ScheduleStatus.SCHEDULED && (
                      <button
                        onClick={() => handleCancel(item.id)}
                        disabled={cancellingId === item.id}
                        className="flex items-center gap-2 rounded-lg border border-red-700 bg-red-600/20 px-4 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-600/30 disabled:opacity-50"
                      >
                        {cancellingId === item.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                        Cancelar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link
          href="/admin/programacion/calendario"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Calendar className="h-8 w-8 text-purple-400" />
          <h3 className="mt-3 font-semibold text-white">Vista de Calendario</h3>
          <p className="mt-1 text-sm text-zinc-400">Ver toda la programación</p>
        </Link>
        <Link
          href="/admin/programacion/crear"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Plus className="h-8 w-8 text-green-400" />
          <h3 className="mt-3 font-semibold text-white">Programar Contenido</h3>
          <p className="mt-1 text-sm text-zinc-400">Añadir nuevo evento</p>
        </Link>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <Clock className="h-8 w-8 text-blue-400" />
          <h3 className="mt-3 font-semibold text-white">Publicaciones Automáticas</h3>
          <p className="mt-1 text-sm text-zinc-400">Gestión de publicaciones</p>
        </div>
      </div>
    </div>
  );
}
