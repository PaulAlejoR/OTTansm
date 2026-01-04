'use client';

import Link from 'next/link';
import { Calendar, ChevronLeft, Tv, Clock, Play, Bell, Filter } from 'lucide-react';
import { useState } from 'react';
import Footer from '@/components/layout/Footer';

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
  isLive: boolean;
}

export default function ProgramacionHoyPage() {
  const [selectedChannel, setSelectedChannel] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const channels = [
    { id: 'all', name: 'Todos los canales' },
    { id: 'nature', name: 'Canal Nature' },
    { id: 'news', name: 'Canal News' },
    { id: 'cinema', name: 'Cinema HD' },
    { id: 'sports', name: 'Deportes TV' },
    { id: 'kids', name: 'Kids Channel' },
  ];

  const categories = [
    { id: 'all', name: 'Todas las categorías' },
    { id: 'documental', name: 'Documental' },
    { id: 'noticias', name: 'Noticias' },
    { id: 'pelicula', name: 'Película' },
    { id: 'deportes', name: 'Deportes' },
    { id: 'infantil', name: 'Infantil' },
    { id: 'serie', name: 'Series' },
  ];

  const programs: Program[] = [
    {
      id: 1,
      title: 'Buenos Días Mundo',
      channel: 'Canal News',
      channelLogo: 'CN',
      startTime: '06:00',
      endTime: '09:00',
      duration: '180 min',
      category: 'noticias',
      description: 'Informativo matutino con las últimas noticias',
      isLive: false,
    },
    {
      id: 2,
      title: 'Dibujos Animados',
      channel: 'Kids Channel',
      channelLogo: 'KC',
      startTime: '07:00',
      endTime: '09:00',
      duration: '120 min',
      category: 'infantil',
      description: 'Programación infantil matutina',
      isLive: false,
    },
    {
      id: 3,
      title: 'Documental: Océanos',
      channel: 'Canal Nature',
      channelLogo: 'CN',
      startTime: '10:00',
      endTime: '11:00',
      duration: '60 min',
      category: 'documental',
      description: 'Explorando las profundidades marinas',
      isLive: false,
    },
    {
      id: 4,
      title: 'Noticias al Mediodía',
      channel: 'Canal News',
      channelLogo: 'CN',
      startTime: '14:00',
      endTime: '15:00',
      duration: '60 min',
      category: 'noticias',
      description: 'Resumen informativo del mediodía',
      isLive: false,
    },
    {
      id: 5,
      title: 'Fútbol en Vivo',
      channel: 'Deportes TV',
      channelLogo: 'DT',
      startTime: '16:00',
      endTime: '18:00',
      duration: '120 min',
      category: 'deportes',
      description: 'Partido de la liga profesional',
      isLive: true,
    },
    {
      id: 6,
      title: 'Serie: Drama Nocturno',
      channel: 'Cinema HD',
      channelLogo: 'CH',
      startTime: '19:00',
      endTime: '20:00',
      duration: '60 min',
      category: 'serie',
      description: 'Nuevo episodio de la temporada 2',
      isLive: false,
    },
    {
      id: 7,
      title: 'Documental: Vida Salvaje',
      channel: 'Canal Nature',
      channelLogo: 'CN',
      startTime: '20:00',
      endTime: '21:00',
      duration: '60 min',
      category: 'documental',
      description: 'Animales en su hábitat natural',
      isLive: true,
    },
    {
      id: 8,
      title: 'Noticias de la Noche',
      channel: 'Canal News',
      channelLogo: 'CN',
      startTime: '21:00',
      endTime: '21:30',
      duration: '30 min',
      category: 'noticias',
      description: 'Informativo nocturno',
      isLive: true,
    },
    {
      id: 9,
      title: 'Película: Acción Extrema',
      channel: 'Cinema HD',
      channelLogo: 'CH',
      startTime: '22:00',
      endTime: '00:00',
      duration: '120 min',
      category: 'pelicula',
      description: 'Acción y adrenalina sin parar',
      isLive: false,
    },
    {
      id: 10,
      title: 'Documental: El Universo',
      channel: 'Canal Nature',
      channelLogo: 'CN',
      startTime: '22:30',
      endTime: '23:30',
      duration: '60 min',
      category: 'documental',
      description: 'Misterios del cosmos',
      isLive: false,
    },
  ];

  const filteredPrograms = programs.filter(program => {
    const matchesChannel = selectedChannel === 'all' || program.channel.includes(channels.find(c => c.id === selectedChannel)?.name || '');
    const matchesCategory = selectedCategory === 'all' || program.category === selectedCategory;
    return matchesChannel && matchesCategory;
  });

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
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
              <p className="mt-2 text-sm text-zinc-400">
                Sábado, 4 de enero de 2026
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
                  <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-lg font-bold text-white">
                    {program.channelLogo}
                  </div>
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
                      {categories.find(c => c.id === program.category)?.name}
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
