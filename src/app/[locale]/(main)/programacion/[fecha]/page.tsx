'use client';

import Link from 'next/link';
import Image from 'next/image';
import { use, useMemo } from 'react';
import { Calendar, ChevronLeft, Tv, Clock, Play, Bell, Share2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import Footer from '@/components/layout/Footer';
import { useCalendarEvents } from '@/hooks/useSchedule';
import { usePopularChannels } from '@/hooks/useChannel';
import { ScheduleStatus } from '@/types/schedule.types';

interface PageProps {
  params: Promise<{
    fecha: string;
    locale: string;
  }>;
}

export default function ProgramacionFechaPage({ params }: PageProps) {
  const { fecha } = use(params);
  const [selectedChannel, setSelectedChannel] = useState<string>('all');

  // Parse date from URL parameter
  const parsedDate = useMemo(() => {
    // Example: "4-ene-2026" or "4-ene"
    const parts = fecha.split('-');
    const day = parseInt(parts[0], 10);
    const monthMap: Record<string, number> = {
      'ene': 0, 'feb': 1, 'mar': 2, 'abr': 3,
      'may': 4, 'jun': 5, 'jul': 6, 'ago': 7,
      'sep': 8, 'oct': 9, 'nov': 10, 'dic': 11
    };
    const month = monthMap[parts[1]] ?? new Date().getMonth();
    const year = parts[2] ? parseInt(parts[2], 10) : new Date().getFullYear();
    return new Date(year, month, day);
  }, [fecha]);

  // Format date for display
  const formattedDate = useMemo(() => {
    return parsedDate.toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }, [parsedDate]);

  // Build query for calendar events
  const calendarQuery = useMemo(() => {
    const startDate = new Date(parsedDate);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(parsedDate);
    endDate.setHours(23, 59, 59, 999);
    return {
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      channelId: selectedChannel !== 'all' ? selectedChannel : undefined,
    };
  }, [parsedDate, selectedChannel]);

  // Fetch events for the date from backend
  const { data: calendarData, isLoading: eventsLoading, error: eventsError } = useCalendarEvents(calendarQuery);

  // Fetch channels for filter
  const { data: channelsData, isLoading: channelsLoading } = usePopularChannels({ limit: 20 });

  const isLoading = eventsLoading || channelsLoading;

  // Build channels list for filter
  const channels = useMemo(() => {
    const list = [{ id: 'all', name: 'Todos los canales' }];
    if (channelsData) {
      channelsData.forEach((channel) => {
        list.push({ id: channel.id, name: channel.name });
      });
    }
    return list;
  }, [channelsData]);

  // Transform backend data to display format
  const programs = useMemo(() => {
    if (!calendarData?.slots) return [];

    const allEvents = calendarData.slots.flatMap((slot) => slot.events);

    return allEvents.map((event) => ({
      id: event.id,
      title: event.title,
      channel: event.channelName,
      channelId: event.channelId,
      channelLogo: event.channelName?.substring(0, 2).toUpperCase() || 'CH',
      channelAvatar: event.hostAvatar,
      startTime: new Date(event.scheduledAt).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
      endTime: event.duration
        ? new Date(new Date(event.scheduledAt).getTime() + event.duration * 60000).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
        : '',
      duration: event.duration ? `${event.duration} min` : '',
      category: event.type || 'general',
      description: event.description || '',
      rating: 'TP', // Default rating, could be extended in backend
      isLive: event.status === ScheduleStatus.LIVE,
      thumbnail: event.thumbnail,
    })).sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [calendarData]);

  // Filter programs by channel
  const filteredPrograms = useMemo(() => {
    if (selectedChannel === 'all') return programs;
    return programs.filter(program => program.channelId === selectedChannel);
  }, [programs, selectedChannel]);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'video': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'stream': 'bg-red-500/20 text-red-400 border-red-500/30',
      'premiere': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'event': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Documental': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Noticias': 'bg-red-500/20 text-red-400 border-red-500/30',
      'Película': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'Deportes': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Infantil': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      'Serie': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
    };
    return colors[category] || 'bg-zinc-500/20 text-zinc-400 border-zinc-500/30';
  };

  const getRatingColor = (rating: string) => {
    const colors: Record<string, string> = {
      'TP': 'bg-green-500/20 text-green-400',
      '+7': 'bg-blue-500/20 text-blue-400',
      '+13': 'bg-yellow-500/20 text-yellow-400',
      '+16': 'bg-orange-500/20 text-orange-400',
      '+18': 'bg-red-500/20 text-red-400',
    };
    return colors[rating] || 'bg-zinc-500/20 text-zinc-400';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-red-500" />
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (eventsError) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <h2 className="text-xl font-semibold">Error al cargar la programación</h2>
            <p className="text-zinc-400 mt-2">Por favor, inténtalo de nuevo más tarde.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/programacion"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
            Volver a programación
          </Link>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Programación del Día</h1>
              <p className="mt-2 flex items-center gap-2 text-lg text-zinc-400 capitalize">
                <Calendar className="h-5 w-5" />
                {formattedDate}
              </p>
            </div>
            <button className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/50 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800">
              <Share2 className="h-4 w-4" />
              Compartir
            </button>
          </div>
        </div>

        {/* Channel Filter */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-zinc-400">
            Filtrar por canal
          </label>
          <select
            value={selectedChannel}
            onChange={(e) => setSelectedChannel(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900/50 px-4 py-2 text-white focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 sm:w-auto"
          >
            {channels.map((channel) => (
              <option key={channel.id} value={channel.id}>
                {channel.name}
              </option>
            ))}
          </select>
        </div>

        {/* Programs Timeline */}
        <div className="space-y-4">
          {filteredPrograms.map((program) => (
            <div
              key={program.id}
              className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700 hover:shadow-lg"
            >
              {program.isLive && (
                <div className="absolute right-4 top-4">
                  <div className="flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white shadow-lg">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                    EN VIVO
                  </div>
                </div>
              )}

              <div className="flex gap-6">
                {/* Time Column */}
                <div className="flex-shrink-0 text-center">
                  <div className="text-3xl font-bold text-red-500">{program.startTime}</div>
                  <div className="mt-1 text-sm text-zinc-500">{program.endTime}</div>
                  <div className="mt-3 text-xs font-semibold text-zinc-400">{program.duration}</div>
                </div>

                {/* Channel Logo */}
                <div className="flex-shrink-0">
                  {program.channelAvatar ? (
                    <div className="relative h-20 w-20 overflow-hidden rounded-xl shadow-lg">
                      <Image
                        src={program.channelAvatar}
                        alt={program.channel}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-2xl font-bold text-white shadow-lg">
                      {program.channelLogo}
                    </div>
                  )}
                  <div className="mt-2 text-center text-xs text-zinc-400">{program.channel}</div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white group-hover:text-red-500">
                        {program.title}
                      </h3>
                      <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                        {program.description}
                      </p>
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${getCategoryColor(program.category)}`}>
                      {program.category}
                    </span>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${getRatingColor(program.rating)}`}>
                      {program.rating}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-zinc-500">
                      <Tv className="h-3 w-3" />
                      {program.channel}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex gap-3">
                    {program.isLive ? (
                      <button className="flex items-center gap-2 rounded-lg bg-red-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-red-500 hover:shadow-xl">
                        <Play className="h-4 w-4" />
                        Ver ahora
                      </button>
                    ) : (
                      <button className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700">
                        <Bell className="h-4 w-4" />
                        Crear recordatorio
                      </button>
                    )}
                    <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700">
                      Más información
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPrograms.length === 0 && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 py-20 text-center">
            <Tv className="mx-auto h-16 w-16 text-zinc-600" />
            <h3 className="mt-4 text-xl font-semibold">No hay programas disponibles</h3>
            <p className="mt-2 text-sm text-zinc-400">
              No se encontraron programas para esta fecha
            </p>
          </div>
        )}

        {/* Quick Navigation */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/programacion/hoy"
            className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 transition-all hover:border-zinc-700"
          >
            <Clock className="h-5 w-5 text-red-500" />
            <span className="font-semibold">Programación de hoy</span>
          </Link>
          <Link
            href="/programacion/semana"
            className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 transition-all hover:border-zinc-700"
          >
            <Calendar className="h-5 w-5 text-red-500" />
            <span className="font-semibold">Vista semanal</span>
          </Link>
          <Link
            href="/programacion/mes"
            className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 transition-all hover:border-zinc-700"
          >
            <Calendar className="h-5 w-5 text-red-500" />
            <span className="font-semibold">Vista mensual</span>
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
