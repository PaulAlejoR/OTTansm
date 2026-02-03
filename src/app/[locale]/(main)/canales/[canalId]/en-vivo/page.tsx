'use client';

import Link from 'next/link';
import Image from 'next/image';
import { use, useMemo } from 'react';
import { Loader2 } from 'lucide-react';
import { useScheduledEvents, useUpcomingEvents } from '@/hooks/useSchedule';
import { ScheduleStatus, ScheduleType } from '@/types/schedule.types';

interface PageProps {
  params: Promise<{ canalId: string }>;
}

export default function EnVivoPage({ params }: PageProps) {
  const { canalId } = use(params);

  // Fetch live events for this channel
  const { data: allEventsData, isLoading: eventsLoading, error: eventsError } = useScheduledEvents({
    channelId: canalId,
    limit: 50,
  });

  // Fetch upcoming events
  const { data: upcomingData, isLoading: upcomingLoading } = useUpcomingEvents(20);

  const isLoading = eventsLoading || upcomingLoading;

  // Filter live streams (currently live)
  const liveStreams = useMemo(() => {
    if (!allEventsData?.data) return [];

    return allEventsData.data
      .filter((event) => event.status === ScheduleStatus.LIVE)
      .map((event) => ({
        id: event.id,
        title: event.title,
        viewers: event.viewersCount ? formatViewers(event.viewersCount) : '0',
        startedAt: formatRelativeTime(event.scheduledAt),
        thumbnail: event.thumbnail || '',
        type: event.type,
      }));
  }, [allEventsData]);

  // Filter upcoming streams for this channel
  const upcomingStreams = useMemo(() => {
    if (!allEventsData?.data) return [];

    return allEventsData.data
      .filter((event) => event.status === ScheduleStatus.SCHEDULED)
      .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())
      .slice(0, 10)
      .map((event) => ({
        id: event.id,
        title: event.title,
        scheduledFor: formatScheduledTime(event.scheduledAt),
        thumbnail: event.thumbnail || '',
        type: event.type,
      }));
  }, [allEventsData]);

  // Helper functions
  function formatViewers(count: number): string {
    if (count >= 1000000) return (count / 1000000).toFixed(1) + 'M';
    if (count >= 1000) return (count / 1000).toFixed(1) + 'K';
    return count.toString();
  }

  function formatRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);

    if (diffMins < 1) return 'Hace un momento';
    if (diffMins < 60) return `Hace ${diffMins} minutos`;
    if (diffHours < 24) return `Hace ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  }

  function formatScheduledTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const isToday = date.toDateString() === now.toDateString();
    const isTomorrow = date.toDateString() === tomorrow.toDateString();

    const time = date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

    if (isToday) return `Hoy a las ${time}`;
    if (isTomorrow) return `Mañana a las ${time}`;

    const dayName = date.toLocaleDateString('es-ES', { weekday: 'long' });
    return `${dayName.charAt(0).toUpperCase() + dayName.slice(1)} a las ${time}`;
  }

  function getTypeEmoji(type: ScheduleType): string {
    const emojis: Record<ScheduleType, string> = {
      [ScheduleType.STREAM]: '📹',
      [ScheduleType.VIDEO]: '🎬',
      [ScheduleType.PREMIERE]: '🎥',
      [ScheduleType.EVENT]: '🎤',
    };
    return emojis[type] || '📹';
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-black text-white pt-20">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-red-500" />
          </div>
        </div>
      </main>
    );
  }

  if (eventsError) {
    return (
      <main className="min-h-screen bg-black text-white pt-20">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <Link
            href={`/canales/${canalId}`}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition mb-6"
          >
            ← Volver al canal
          </Link>
          <div className="text-center py-20">
            <h2 className="text-xl font-semibold">Error al cargar transmisiones</h2>
            <p className="text-zinc-400 mt-2">Por favor, inténtalo de nuevo más tarde.</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white pt-20">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Navigation back */}
        <Link
          href={`/canales/${canalId}`}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition mb-6"
        >
          ← Volver al canal
        </Link>

        {/* Live Streams Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            En vivo ahora ({liveStreams.length})
          </h2>

          {liveStreams.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {liveStreams.map((stream) => (
                <Link
                  key={stream.id}
                  href={`/en-vivo/${stream.id}`}
                  className="group relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-red-600/50 transition-all duration-300 hover:scale-[1.02]"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video bg-gradient-to-br from-red-900 to-zinc-900 flex items-center justify-center">
                    {stream.thumbnail ? (
                      <Image
                        src={stream.thumbnail}
                        alt={stream.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-6xl">{getTypeEmoji(stream.type)}</span>
                    )}

                    {/* LIVE badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                      <span className="flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                      </span>
                      EN VIVO
                    </div>

                    {/* Viewers */}
                    <div className="absolute bottom-3 right-3 bg-black/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5">
                      <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                      {stream.viewers}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4 space-y-2">
                    <h3 className="font-semibold text-white group-hover:text-red-400 transition line-clamp-2">
                      {stream.title}
                    </h3>
                    <p className="text-sm text-gray-400">Inició {stream.startedAt}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 rounded-2xl bg-zinc-900/50 border border-zinc-800">
              <div className="text-5xl mb-4">📹</div>
              <p className="text-gray-400">No hay transmisiones en vivo en este momento</p>
            </div>
          )}
        </section>

        {/* Upcoming Streams Section */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
            Próximas transmisiones ({upcomingStreams.length})
          </h2>

          {upcomingStreams.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingStreams.map((stream) => (
                <div
                  key={stream.id}
                  className="overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-blue-600/50 transition-all duration-300"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video bg-gradient-to-br from-blue-900 to-zinc-900 flex items-center justify-center">
                    {stream.thumbnail ? (
                      <Image
                        src={stream.thumbnail}
                        alt={stream.title}
                        fill
                        className="object-cover opacity-80"
                      />
                    ) : (
                      <span className="text-6xl">{getTypeEmoji(stream.type)}</span>
                    )}

                    {/* Scheduled badge */}
                    <div className="absolute top-3 left-3 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      PROGRAMADO
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4 space-y-3">
                    <h3 className="font-semibold text-white line-clamp-2">
                      {stream.title}
                    </h3>
                    <p className="text-sm text-blue-400 font-medium flex items-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      {stream.scheduledFor}
                    </p>
                    <button className="w-full py-2 rounded-lg bg-zinc-800 text-white font-medium hover:bg-zinc-700 transition-colors flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                      </svg>
                      Recordar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 rounded-2xl bg-zinc-900/50 border border-zinc-800">
              <div className="text-5xl mb-4">📅</div>
              <p className="text-gray-400">No hay transmisiones programadas próximamente</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
