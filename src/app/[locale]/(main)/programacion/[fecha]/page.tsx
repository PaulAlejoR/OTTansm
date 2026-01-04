'use client';

import Link from 'next/link';
import { use } from 'react';
import { Calendar, ChevronLeft, Tv, Clock, Play, Bell, Share2 } from 'lucide-react';
import { useState } from 'react';
import Footer from '@/components/layout/Footer';

interface PageProps {
  params: Promise<{
    fecha: string;
    locale: string;
  }>;
}

interface Program {
  id: number;
  title: string;
  channel: string;
  channelLogo: string;
  startTime: string;
  endTime: string;
  duration: string;
  category: string;
  description: string;
  rating: string;
  isLive: boolean;
}

export default function ProgramacionFechaPage({ params }: PageProps) {
  const { fecha } = use(params);
  const [selectedChannel, setSelectedChannel] = useState<string>('all');

  // Format date from URL parameter
  const formatDate = (dateParam: string) => {
    // Example: "4-ene" -> "4 de Enero de 2026"
    const parts = dateParam.split('-');
    const day = parts[0];
    const monthMap: Record<string, string> = {
      'ene': 'Enero', 'feb': 'Febrero', 'mar': 'Marzo', 'abr': 'Abril',
      'may': 'Mayo', 'jun': 'Junio', 'jul': 'Julio', 'ago': 'Agosto',
      'sep': 'Septiembre', 'oct': 'Octubre', 'nov': 'Noviembre', 'dic': 'Diciembre'
    };
    const month = monthMap[parts[1]] || parts[1];
    return `${day} de ${month} de 2026`;
  };

  const channels = [
    { id: 'all', name: 'Todos los canales' },
    { id: 'nature', name: 'Canal Nature' },
    { id: 'news', name: 'Canal News' },
    { id: 'cinema', name: 'Cinema HD' },
    { id: 'sports', name: 'Deportes TV' },
    { id: 'kids', name: 'Kids Channel' },
  ];

  const programs: Program[] = [
    {
      id: 1,
      title: 'Amanecer Informativo',
      channel: 'Canal News',
      channelLogo: 'CN',
      startTime: '06:00',
      endTime: '08:00',
      duration: '120 min',
      category: 'Noticias',
      description: 'Las noticias más importantes para comenzar el día',
      rating: 'TP',
      isLive: false,
    },
    {
      id: 2,
      title: 'Aventuras Animadas',
      channel: 'Kids Channel',
      channelLogo: 'KC',
      startTime: '08:00',
      endTime: '10:00',
      duration: '120 min',
      category: 'Infantil',
      description: 'Los mejores dibujos animados para niños',
      rating: 'TP',
      isLive: false,
    },
    {
      id: 3,
      title: 'Documental: Planeta Tierra',
      channel: 'Canal Nature',
      channelLogo: 'NT',
      startTime: '11:00',
      endTime: '12:30',
      duration: '90 min',
      category: 'Documental',
      description: 'Explorando los ecosistemas más fascinantes del planeta',
      rating: 'TP',
      isLive: false,
    },
    {
      id: 4,
      title: 'Noticias Express',
      channel: 'Canal News',
      channelLogo: 'CN',
      startTime: '13:00',
      endTime: '14:00',
      duration: '60 min',
      category: 'Noticias',
      description: 'Resumen rápido de las noticias del mediodía',
      rating: 'TP',
      isLive: false,
    },
    {
      id: 5,
      title: 'Partido de la Jornada',
      channel: 'Deportes TV',
      channelLogo: 'DT',
      startTime: '15:00',
      endTime: '17:00',
      duration: '120 min',
      category: 'Deportes',
      description: 'Transmisión en vivo del encuentro más esperado',
      rating: 'TP',
      isLive: true,
    },
    {
      id: 6,
      title: 'Serie: Misterios Urbanos',
      channel: 'Cinema HD',
      channelLogo: 'CH',
      startTime: '18:00',
      endTime: '19:00',
      duration: '60 min',
      category: 'Serie',
      description: 'Nuevo capítulo lleno de suspenso',
      rating: '+13',
      isLive: false,
    },
    {
      id: 7,
      title: 'Documental: Vida Salvaje',
      channel: 'Canal Nature',
      channelLogo: 'NT',
      startTime: '20:00',
      endTime: '21:00',
      duration: '60 min',
      category: 'Documental',
      description: 'Los animales más impresionantes en su hábitat',
      rating: 'TP',
      isLive: true,
    },
    {
      id: 8,
      title: 'Noticias Prime',
      channel: 'Canal News',
      channelLogo: 'CN',
      startTime: '21:00',
      endTime: '22:00',
      duration: '60 min',
      category: 'Noticias',
      description: 'El informativo de mayor audiencia',
      rating: 'TP',
      isLive: true,
    },
    {
      id: 9,
      title: 'Película: Acción Total',
      channel: 'Cinema HD',
      channelLogo: 'CH',
      startTime: '22:00',
      endTime: '00:30',
      duration: '150 min',
      category: 'Película',
      description: 'Una aventura épica llena de acción y emoción',
      rating: '+16',
      isLive: false,
    },
    {
      id: 10,
      title: 'Documental: El Cosmos',
      channel: 'Canal Nature',
      channelLogo: 'NT',
      startTime: '23:00',
      endTime: '00:00',
      duration: '60 min',
      category: 'Documental',
      description: 'Viaje por el universo y sus misterios',
      rating: 'TP',
      isLive: false,
    },
  ];

  const filteredPrograms = programs.filter(program => {
    if (selectedChannel === 'all') return true;
    return program.channel.toLowerCase().includes(selectedChannel);
  });

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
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
              <p className="mt-2 flex items-center gap-2 text-lg text-zinc-400">
                <Calendar className="h-5 w-5" />
                {formatDate(fecha)}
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
                  <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-2xl font-bold text-white shadow-lg">
                    {program.channelLogo}
                  </div>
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
              No se encontraron programas para los filtros seleccionados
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
