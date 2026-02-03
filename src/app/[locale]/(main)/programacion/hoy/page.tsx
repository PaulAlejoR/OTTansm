'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Calendar, ChevronLeft, Tv, Clock, Play, Bell, Loader2 } from 'lucide-react';
import { useState, useMemo } from 'react';
import Footer from '@/components/layout/Footer';
import { useTodayEvents } from '@/hooks/useSchedule';
import { usePopularChannels } from '@/hooks/useChannel';
import { useCategories } from '@/hooks/useCategory';
import { ScheduleStatus } from '@/types/schedule.types';

export default function ProgramacionHoyPage() {
  const [selectedChannel, setSelectedChannel] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Fetch today's scheduled events from backend
  const { data: todayEvents, isLoading: eventsLoading, error: eventsError } = useTodayEvents();

  // Fetch channels for filter
  const { data: channelsData, isLoading: channelsLoading } = usePopularChannels({ limit: 20 });

  // Fetch categories for filter
  const { data: categoriesData, isLoading: categoriesLoading } = useCategories({ limit: 20 });

  const isLoading = eventsLoading || channelsLoading || categoriesLoading;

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

  // Build categories list for filter
  const categories = useMemo(() => {
    const list = [{ id: 'all', name: 'Todas las categorías' }];
    if (categoriesData?.data) {
      categoriesData.data.forEach((category) => {
        list.push({ id: category.id, name: category.name });
      });
    }
    return list;
  }, [categoriesData]);

  // Transform backend data to display format
  const programs = useMemo(() => {
    if (!todayEvents) return [];
    return todayEvents.map((event) => ({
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
      isLive: event.status === ScheduleStatus.LIVE,
      thumbnail: event.thumbnail,
    }));
  }, [todayEvents]);

  // Filter programs
  const filteredPrograms = useMemo(() => {
    return programs.filter(program => {
      const matchesChannel = selectedChannel === 'all' || program.channelId === selectedChannel;
      const matchesCategory = selectedCategory === 'all' || program.category === selectedCategory;
      return matchesChannel && matchesCategory;
    });
  }, [programs, selectedChannel, selectedCategory]);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      video: 'bg-blue-500/20 text-blue-400',
      stream: 'bg-red-500/20 text-red-400',
      premiere: 'bg-purple-500/20 text-purple-400',
      event: 'bg-green-500/20 text-green-400',
      documental: 'bg-blue-500/20 text-blue-400',
      noticias: 'bg-red-500/20 text-red-400',
      pelicula: 'bg-purple-500/20 text-purple-400',
      deportes: 'bg-green-500/20 text-green-400',
      infantil: 'bg-yellow-500/20 text-yellow-400',
      serie: 'bg-pink-500/20 text-pink-400',
    };
    return colors[category] || 'bg-zinc-500/20 text-zinc-400';
  };

  const getCurrentTime = () => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  };

  const today = new Date();
  const formattedDate = today.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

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
              <h1 className="text-3xl font-bold">Programación de Hoy</h1>
              <p className="mt-2 text-sm text-zinc-400 capitalize">
                {formattedDate}
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-red-500" />
              <span className="font-semibold">{getCurrentTime()}</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-400">
              Canal
            </label>
            <select
              value={selectedChannel}
              onChange={(e) => setSelectedChannel(e.target.value)}
              className="rounded-lg border border-zinc-700 bg-zinc-900/50 px-4 py-2 text-white focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
            >
              {channels.map((channel) => (
                <option key={channel.id} value={channel.id}>
                  {channel.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-400">
              Categoría
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="rounded-lg border border-zinc-700 bg-zinc-900/50 px-4 py-2 text-white focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Programs Timeline */}
        <div className="space-y-4">
          {filteredPrograms.map((program) => (
            <div
              key={program.id}
              className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700"
            >
              {program.isLive && (
                <div className="absolute right-4 top-4">
                  <div className="flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                    EN VIVO
                  </div>
                </div>
              )}

              <div className="flex gap-6">
                {/* Time */}
                <div className="flex-shrink-0 text-center">
                  <div className="text-2xl font-bold text-red-500">{program.startTime}</div>
                  <div className="mt-1 text-xs text-zinc-500">{program.endTime}</div>
                  <div className="mt-2 text-xs text-zinc-400">{program.duration}</div>
                </div>

                {/* Channel Logo */}
                <div className="flex-shrink-0">
                  {program.channelAvatar ? (
                    <div className="relative h-16 w-16 overflow-hidden rounded-lg">
                      <Image
                        src={program.channelAvatar}
                        alt={program.channel}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-lg font-bold text-white">
                      {program.channelLogo}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-red-500">
                        {program.title}
                      </h3>
                      <div className="mt-1 flex items-center gap-2 text-sm text-zinc-400">
                        <Tv className="h-4 w-4" />
                        {program.channel}
                      </div>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${getCategoryColor(program.category)}`}>
                      {program.category}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-zinc-400">{program.description}</p>

                  {/* Actions */}
                  <div className="mt-4 flex gap-2">
                    {program.isLive ? (
                      <button className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-500">
                        <Play className="h-4 w-4" />
                        Ver ahora
                      </button>
                    ) : (
                      <button className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-700">
                        <Bell className="h-4 w-4" />
                        Recordar
                      </button>
                    )}
                    <button className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-700">
                      Más info
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPrograms.length === 0 && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 py-16 text-center">
            <Calendar className="mx-auto h-12 w-12 text-zinc-600" />
            <h3 className="mt-4 text-lg font-semibold">No hay programas</h3>
            <p className="mt-2 text-sm text-zinc-400">
              No se encontraron programas con los filtros seleccionados
            </p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
