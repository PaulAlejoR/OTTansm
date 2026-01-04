'use client';

import Link from 'next/link';
import { Calendar, ChevronLeft, ChevronRight, Tv, Star } from 'lucide-react';
import { useState } from 'react';
import Footer from '@/components/layout/Footer';

interface CalendarDay {
  date: number;
  month: number;
  hasPrograms: boolean;
  isFeatured: boolean;
  isToday: boolean;
  programCount: number;
}

export default function ProgramacionMesPage() {
  const [currentMonth, setCurrentMonth] = useState({ month: 0, year: 2026 }); // 0 = Enero

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  // Generate calendar days for January 2026
  const calendarDays: CalendarDay[] = [];
  
  // Add padding days from previous month
  for (let i = 0; i < 4; i++) { // January 1, 2026 is Thursday
    calendarDays.push({
      date: 28 + i,
      month: -1,
      hasPrograms: false,
      isFeatured: false,
      isToday: false,
      programCount: 0,
    });
  }

  // Add days of current month
  for (let i = 1; i <= 31; i++) {
    calendarDays.push({
      date: i,
      month: 0,
      hasPrograms: true,
      isFeatured: [4, 10, 15, 20, 25, 31].includes(i), // Featured days
      isToday: i === 4,
      programCount: Math.floor(Math.random() * 15) + 8,
    });
  }

  // Add padding days for next month
  const remainingDays = 42 - calendarDays.length; // 6 weeks * 7 days
  for (let i = 1; i <= remainingDays; i++) {
    calendarDays.push({
      date: i,
      month: 1,
      hasPrograms: false,
      isFeatured: false,
      isToday: false,
      programCount: 0,
    });
  }

  const featuredPrograms = [
    {
      id: 1,
      date: '10 Ene',
      title: 'Final Copa del Mundo',
      channel: 'Deportes TV',
      time: '16:00',
    },
    {
      id: 2,
      date: '15 Ene',
      title: 'Estreno: Serie Épica',
      channel: 'Cinema HD',
      time: '21:00',
    },
    {
      id: 3,
      date: '20 Ene',
      title: 'Grammy Awards 2026',
      channel: 'Music TV',
      time: '20:00',
    },
    {
      id: 4,
      date: '25 Ene',
      title: 'Documental Especial',
      channel: 'Canal Nature',
      time: '22:00',
    },
  ];

  const previousMonth = () => {
    setCurrentMonth(prev => ({
      month: prev.month === 0 ? 11 : prev.month - 1,
      year: prev.month === 0 ? prev.year - 1 : prev.year,
    }));
  };

  const nextMonth = () => {
    setCurrentMonth(prev => ({
      month: prev.month === 11 ? 0 : prev.month + 1,
      year: prev.month === 11 ? prev.year + 1 : prev.year,
    }));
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
              <h1 className="text-3xl font-bold">Programación Mensual</h1>
              <p className="mt-2 text-sm text-zinc-400">
                Encuentra eventos especiales y estrenos del mes
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
              {/* Calendar Header */}
              <div className="flex items-center justify-between border-b border-zinc-800 bg-gradient-to-r from-red-600 to-red-700 p-6">
                <button
                  onClick={previousMonth}
                  className="rounded-lg bg-white/10 p-2 transition-colors hover:bg-white/20"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <h2 className="text-2xl font-bold">
                  {monthNames[currentMonth.month]} {currentMonth.year}
                </h2>
                <button
                  onClick={nextMonth}
                  className="rounded-lg bg-white/10 p-2 transition-colors hover:bg-white/20"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Week Days */}
              <div className="grid grid-cols-7 border-b border-zinc-800 bg-zinc-900">
                {weekDays.map((day) => (
                  <div
                    key={day}
                    className="p-4 text-center text-sm font-semibold text-zinc-400"
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7">
                {calendarDays.map((day, index) => (
                  <Link
                    key={index}
                    href={day.month === 0 ? `/programacion/${day.date}-ene` : '#'}
                    className={`group relative aspect-square border-b border-r border-zinc-800 p-2 transition-all ${
                      day.month !== 0
                        ? 'bg-zinc-950/50 text-zinc-600'
                        : 'hover:bg-zinc-800/50'
                    } ${
                      day.isToday
                        ? 'bg-gradient-to-br from-red-600/20 to-purple-600/20'
                        : ''
                    }`}
                  >
                    {day.isFeatured && (
                      <Star className="absolute right-1 top-1 h-3 w-3 fill-yellow-500 text-yellow-500" />
                    )}
                    <div className="flex h-full flex-col">
                      <span
                        className={`text-sm font-semibold ${
                          day.isToday
                            ? 'text-red-500'
                            : day.month === 0
                            ? 'text-white'
                            : 'text-zinc-600'
                        }`}
                      >
                        {day.date}
                      </span>
                      {day.hasPrograms && day.month === 0 && (
                        <div className="mt-1">
                          <div className="text-xs text-zinc-400">
                            {day.programCount} prog.
                          </div>
                          {day.isFeatured && (
                            <div className="mt-1 text-xs font-semibold text-yellow-500">
                              Destacado
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <span className="text-zinc-400">Hoy</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                <span className="text-zinc-400">Evento destacado</span>
              </div>
            </div>
          </div>

          {/* Featured Programs */}
          <div>
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
              <div className="border-b border-zinc-800 bg-gradient-to-r from-purple-600 to-pink-600 p-4">
                <h2 className="text-lg font-bold">Eventos Destacados</h2>
              </div>
              <div className="p-4">
                <div className="space-y-4">
                  {featuredPrograms.map((program) => (
                    <div
                      key={program.id}
                      className="group rounded-lg border border-zinc-800 bg-zinc-900 p-4 transition-all hover:border-zinc-700"
                    >
                      <div className="mb-2 flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-red-500" />
                        <span className="text-sm font-semibold text-red-500">
                          {program.date}
                        </span>
                      </div>
                      <h3 className="font-semibold text-white group-hover:text-red-500">
                        {program.title}
                      </h3>
                      <div className="mt-2 flex items-center justify-between text-sm text-zinc-400">
                        <div className="flex items-center gap-2">
                          <Tv className="h-4 w-4" />
                          {program.channel}
                        </div>
                        <span>{program.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="mt-4 space-y-2">
              <Link
                href="/programacion/hoy"
                className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 transition-all hover:border-zinc-700"
              >
                <Tv className="h-5 w-5 text-red-500" />
                <span className="font-semibold">Ver programación de hoy</span>
                <ChevronRight className="ml-auto h-5 w-5 text-zinc-400" />
              </Link>
              <Link
                href="/programacion/semana"
                className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 transition-all hover:border-zinc-700"
              >
                <Calendar className="h-5 w-5 text-red-500" />
                <span className="font-semibold">Ver programación semanal</span>
                <ChevronRight className="ml-auto h-5 w-5 text-zinc-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
