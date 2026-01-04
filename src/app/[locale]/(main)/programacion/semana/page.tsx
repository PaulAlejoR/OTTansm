'use client';

import Link from 'next/link';
import { Calendar, ChevronLeft, ChevronRight, Clock, Tv, Play } from 'lucide-react';
import { useState } from 'react';
import Footer from '@/components/layout/Footer';

interface DayProgram {
  date: string;
  dayName: string;
  programs: {
    id: number;
    time: string;
    title: string;
    channel: string;
    isLive: boolean;
  }[];
}

export default function ProgramacionSemanaPage() {
  const [currentWeek, setCurrentWeek] = useState(0);

  const weekData: DayProgram[] = [
    {
      date: '4 Ene',
      dayName: 'Sábado',
      programs: [
        { id: 1, time: '20:00', title: 'Documental: Vida Salvaje', channel: 'Nature', isLive: true },
        { id: 2, time: '21:00', title: 'Noticias de la Noche', channel: 'News', isLive: true },
        { id: 3, time: '22:00', title: 'Película: Acción Extrema', channel: 'Cinema', isLive: false },
      ],
    },
    {
      date: '5 Ene',
      dayName: 'Domingo',
      programs: [
        { id: 4, time: '10:00', title: 'Documental: Océanos', channel: 'Nature', isLive: false },
        { id: 5, time: '16:00', title: 'Fútbol en Vivo', channel: 'Deportes', isLive: true },
        { id: 6, time: '20:00', title: 'Serie: Drama Familiar', channel: 'Cinema', isLive: false },
      ],
    },
    {
      date: '6 Ene',
      dayName: 'Lunes',
      programs: [
        { id: 7, time: '06:00', title: 'Buenos Días Mundo', channel: 'News', isLive: false },
        { id: 8, time: '14:00', title: 'Noticias al Mediodía', channel: 'News', isLive: false },
        { id: 9, time: '21:00', title: 'Debate Político', channel: 'News', isLive: true },
      ],
    },
    {
      date: '7 Ene',
      dayName: 'Martes',
      programs: [
        { id: 10, time: '07:00', title: 'Dibujos Animados', channel: 'Kids', isLive: false },
        { id: 11, time: '19:00', title: 'Cocina Gourmet', channel: 'Lifestyle', isLive: false },
        { id: 12, time: '22:00', title: 'Película: Suspenso', channel: 'Cinema', isLive: false },
      ],
    },
    {
      date: '8 Ene',
      dayName: 'Miércoles',
      programs: [
        { id: 13, time: '10:00', title: 'Documental: Historia', channel: 'Nature', isLive: false },
        { id: 14, time: '18:00', title: 'Champions League', channel: 'Deportes', isLive: true },
        { id: 15, time: '21:30', title: 'Talk Show Nocturno', channel: 'Entertainment', isLive: true },
      ],
    },
    {
      date: '9 Ene',
      dayName: 'Jueves',
      programs: [
        { id: 16, time: '15:00', title: 'Reality Show', channel: 'Entertainment', isLive: false },
        { id: 17, time: '20:00', title: 'Serie: Comedia', channel: 'Cinema', isLive: false },
        { id: 18, time: '23:00', title: 'Concierto en Vivo', channel: 'Music', isLive: true },
      ],
    },
    {
      date: '10 Ene',
      dayName: 'Viernes',
      programs: [
        { id: 19, time: '19:00', title: 'Viernes de Película', channel: 'Cinema', isLive: false },
        { id: 20, time: '21:00', title: 'Stand Up Comedy', channel: 'Entertainment', isLive: true },
        { id: 21, time: '00:00', title: 'Maratón Series', channel: 'Cinema', isLive: false },
      ],
    },
  ];

  const getChannelColor = (channel: string) => {
    const colors: Record<string, string> = {
      Nature: 'from-green-600 to-emerald-600',
      News: 'from-red-600 to-orange-600',
      Cinema: 'from-purple-600 to-pink-600',
      Deportes: 'from-blue-600 to-cyan-600',
      Kids: 'from-yellow-600 to-orange-600',
      Lifestyle: 'from-pink-600 to-rose-600',
      Entertainment: 'from-indigo-600 to-purple-600',
      Music: 'from-violet-600 to-fuchsia-600',
    };
    return colors[channel] || 'from-zinc-600 to-zinc-700';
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
              <h1 className="text-3xl font-bold">Programación Semanal</h1>
              <p className="mt-2 text-sm text-zinc-400">
                Del 4 al 10 de enero de 2026
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentWeek(currentWeek - 1)}
                className="rounded-lg border border-zinc-700 bg-zinc-900/50 p-2 text-white transition-colors hover:bg-zinc-800"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setCurrentWeek(currentWeek + 1)}
                className="rounded-lg border border-zinc-700 bg-zinc-900/50 p-2 text-white transition-colors hover:bg-zinc-800"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Week Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {weekData.map((day) => (
            <div
              key={day.date}
              className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50"
            >
              {/* Day Header */}
              <div className="border-b border-zinc-800 bg-gradient-to-r from-red-600 to-red-700 p-4">
                <h2 className="text-lg font-bold text-white">{day.dayName}</h2>
                <p className="text-sm text-red-100">{day.date}</p>
              </div>

              {/* Programs */}
              <div className="p-4">
                <div className="space-y-3">
                  {day.programs.map((program) => (
                    <Link
                      key={program.id}
                      href={`/programacion/${day.date.toLowerCase().replace(' ', '-')}`}
                      className="group block"
                    >
                      <div className="relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 p-3 transition-all hover:border-zinc-700 hover:bg-zinc-800">
                        {program.isLive && (
                          <div className="absolute right-2 top-2">
                            <span className="flex h-2 w-2">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500"></span>
                            </span>
                          </div>
                        )}
                        <div className="mb-2 flex items-center gap-2">
                          <Clock className="h-3 w-3 text-red-500" />
                          <span className="text-sm font-semibold text-red-500">
                            {program.time}
                          </span>
                        </div>
                        <h3 className="mb-2 text-sm font-semibold text-white group-hover:text-red-500">
                          {program.title}
                        </h3>
                        <div className="flex items-center gap-2">
                          <div className={`h-6 w-6 rounded bg-gradient-to-br ${getChannelColor(program.channel)} flex items-center justify-center text-[10px] font-bold text-white`}>
                            {program.channel.substring(0, 2)}
                          </div>
                          <span className="text-xs text-zinc-400">{program.channel}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* View All */}
                <Link
                  href={`/programacion/${day.date.toLowerCase().replace(' ', '-')}`}
                  className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-700"
                >
                  Ver todos
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/programacion/hoy"
            className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600">
              <Tv className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold">Programación de Hoy</h3>
              <p className="text-sm text-zinc-400">Ver detalles completos</p>
            </div>
            <ChevronRight className="ml-auto h-5 w-5 text-zinc-400" />
          </Link>
          <Link
            href="/programacion/mes"
            className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-emerald-600">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold">Vista Mensual</h3>
              <p className="text-sm text-zinc-400">Ver calendario completo</p>
            </div>
            <ChevronRight className="ml-auto h-5 w-5 text-zinc-400" />
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
