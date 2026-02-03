'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import { Loader2 } from 'lucide-react';
import { useUpcomingEvents } from '@/hooks/useSchedule';
import { ScheduleType } from '@/types/schedule.types';

type TimeFilter = 'all' | 'today' | 'week' | 'month';

export default function ProgramadosPage() {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('all');

  const { data: eventsData, isLoading, error } = useUpcomingEvents(50);

  // Format date for display
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  // Format scheduled time relative to now
  const formatScheduledTime = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const isToday = date.toDateString() === now.toDateString();
    const isTomorrow = date.toDateString() === tomorrow.toDateString();

    const time = date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    const dayName = date.toLocaleDateString('es-ES', { weekday: 'short' });

    if (isToday) return `Hoy a las ${time}`;
    if (isTomorrow) return `Mañana a las ${time}`;
    return `${dayName.charAt(0).toUpperCase() + dayName.slice(1)} a las ${time}`;
  };

  // Format duration
  const formatDuration = (minutes?: number): string => {
    if (!minutes) return 'Duración no especificada';
    if (minutes < 60) return `${minutes} minutos`;
    const hours = Math.floor(minutes / 60);
    const remainingMins = minutes % 60;
    if (remainingMins === 0) return `${hours} ${hours === 1 ? 'hora' : 'horas'}`;
    return `${hours}h ${remainingMins}min`;
  };

  // Get type emoji
  const getTypeEmoji = (type: ScheduleType): string => {
    const emojis: Record<ScheduleType, string> = {
      [ScheduleType.STREAM]: '📹',
      [ScheduleType.VIDEO]: '🎬',
      [ScheduleType.PREMIERE]: '🎥',
      [ScheduleType.EVENT]: '🎤',
    };
    return emojis[type] || '📺';
  };

  // Filter events by time
  const filteredStreams = useMemo(() => {
    if (!eventsData) return [];

    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(23, 59, 59, 999);

    const endOfWeek = new Date(now);
    endOfWeek.setDate(endOfWeek.getDate() + 7);
    endOfWeek.setHours(23, 59, 59, 999);

    const endOfMonth = new Date(now);
    endOfMonth.setMonth(endOfMonth.getMonth() + 1);
    endOfMonth.setHours(23, 59, 59, 999);

    return eventsData
      .filter((event) => {
        const eventDate = new Date(event.scheduledAt);
        switch (timeFilter) {
          case 'today':
            return eventDate <= tomorrow;
          case 'week':
            return eventDate <= endOfWeek;
          case 'month':
            return eventDate <= endOfMonth;
          default:
            return true;
        }
      })
      .map((event) => ({
        id: event.id,
        title: event.title,
        category: event.type.charAt(0).toUpperCase() + event.type.slice(1),
        scheduledTime: formatScheduledTime(event.scheduledAt),
        duration: formatDuration(event.duration),
        description: event.description || 'Sin descripción disponible',
        thumbnail: event.thumbnail || '',
        thumbnailEmoji: getTypeEmoji(event.type),
        date: formatDate(event.scheduledAt),
        channelName: event.channelName,
      }));
  }, [eventsData, timeFilter]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-black px-4 py-8 pt-24 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-black px-4 py-8 pt-24 text-white">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/en-vivo"
            className="mb-4 inline-flex items-center text-blue-500 hover:text-blue-400"
          >
            ← Volver a transmisiones en vivo
          </Link>
          <div className="text-center py-20">
            <h2 className="text-xl font-semibold">Error al cargar transmisiones programadas</h2>
            <p className="text-zinc-400 mt-2">Por favor, inténtalo de nuevo más tarde.</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black px-4 py-8 pt-24 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/en-vivo"
            className="mb-4 inline-flex items-center text-blue-500 hover:text-blue-400"
          >
            ← Volver a transmisiones en vivo
          </Link>
          <h1 className="mb-2 text-4xl font-bold text-white">Transmisiones Programadas</h1>
          <p className="text-lg text-gray-400">Próximos eventos y transmisiones en directo</p>
        </div>

        {/* Filtros */}
        <div className="mb-8 flex flex-wrap gap-3">
          <button
            onClick={() => setTimeFilter('all')}
            className={`rounded-full px-6 py-2 text-sm font-medium transition ${
              timeFilter === 'all'
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
            }`}
          >
            📅 Todas
          </button>
          <button
            onClick={() => setTimeFilter('today')}
            className={`rounded-full px-6 py-2 text-sm font-medium transition ${
              timeFilter === 'today'
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
            }`}
          >
            Hoy
          </button>
          <button
            onClick={() => setTimeFilter('week')}
            className={`rounded-full px-6 py-2 text-sm font-medium transition ${
              timeFilter === 'week'
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
            }`}
          >
            Esta semana
          </button>
          <button
            onClick={() => setTimeFilter('month')}
            className={`rounded-full px-6 py-2 text-sm font-medium transition ${
              timeFilter === 'month'
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
            }`}
          >
            Este mes
          </button>
        </div>

        {/* Grid de transmisiones programadas */}
        {filteredStreams.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredStreams.map((stream) => (
              <div
                key={stream.id}
                className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 transition-colors hover:border-blue-600"
              >
                {/* Thumbnail */}
                <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-blue-900 to-zinc-900">
                  {stream.thumbnail ? (
                    <Image
                      src={stream.thumbnail}
                      alt={stream.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <span className="text-6xl">{stream.thumbnailEmoji}</span>
                  )}

                  {/* Badge Programado */}
                  <div className="absolute top-2 left-2 flex items-center gap-1 rounded bg-blue-600 px-2 py-1 text-xs font-bold text-white">
                    📅 PROGRAMADO
                  </div>

                  {/* Fecha */}
                  <div className="absolute top-2 right-2 rounded bg-black/80 px-2 py-1 text-xs font-medium text-white">
                    {stream.date}
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="mb-2 line-clamp-2 font-semibold text-white">{stream.title}</h3>
                  <p className="mb-1 text-sm text-gray-400">{stream.category}</p>
                  {stream.channelName && (
                    <p className="mb-3 text-xs text-gray-500">{stream.channelName}</p>
                  )}

                  <div className="mb-4 space-y-2">
                    <p className="flex items-center gap-1 text-sm font-medium text-blue-400">
                      🕐 {stream.scheduledTime}
                    </p>
                    <p className="flex items-center gap-1 text-sm text-gray-500">
                      ⏱️ Duración: {stream.duration}
                    </p>
                  </div>

                  <p className="mb-4 line-clamp-2 text-xs text-gray-500">{stream.description}</p>

                  <button className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700">
                    🔔 Recordar
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-lg bg-zinc-900 border border-zinc-800">
            <div className="text-5xl mb-4">📅</div>
            <h3 className="text-xl font-semibold mb-2">No hay transmisiones programadas</h3>
            <p className="text-gray-400">
              {timeFilter === 'all'
                ? 'No hay transmisiones programadas próximamente'
                : `No hay transmisiones programadas para ${
                    timeFilter === 'today' ? 'hoy' : timeFilter === 'week' ? 'esta semana' : 'este mes'
                  }`}
            </p>
          </div>
        )}

        {/* Sección de calendario */}
        <section className="mt-12 rounded-lg bg-zinc-900 p-6">
          <h2 className="mb-4 text-2xl font-bold text-white">Calendario de Transmisiones</h2>
          <p className="mb-4 text-gray-400">
            Activa las notificaciones para recibir recordatorios de tus transmisiones favoritas
          </p>
          <button className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-700">
            🔔 Activar Notificaciones
          </button>
        </section>
      </div>
    </main>
  );
}
