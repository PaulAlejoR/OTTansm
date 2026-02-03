'use client';

import Link from 'next/link';
import { Calendar, ChevronLeft, ChevronRight, Clock, Tv, Loader2 } from 'lucide-react';
import { useState, useMemo } from 'react';
import Footer from '@/components/layout/Footer';
import { useCalendarEvents } from '@/hooks/useSchedule';
import { ScheduleStatus } from '@/types/schedule.types';

interface DayProgram {
  date: string;
  dateSlug: string;
  dayName: string;
  fullDate: Date;
  programs: {
    id: string;
    time: string;
    title: string;
    channel: string;
    isLive: boolean;
  }[];
}

export default function ProgramacionSemanaPage() {
  const [weekOffset, setWeekOffset] = useState(0);

  // Calculate week start and end dates based on offset
  const { startDate, endDate, weekLabel } = useMemo(() => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const startOfWeek = new Date(now);
    // Adjust to start from Sunday (or Monday if preferred)
    startOfWeek.setDate(now.getDate() - dayOfWeek + weekOffset * 7);
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    const formatDateRange = () => {
      const startDay = startOfWeek.getDate();
      const endDay = endOfWeek.getDate();
      const startMonth = startOfWeek.toLocaleDateString('es-ES', { month: 'long' });
      const endMonth = endOfWeek.toLocaleDateString('es-ES', { month: 'long' });
      const year = startOfWeek.getFullYear();

      if (startMonth === endMonth) {
        return `Del ${startDay} al ${endDay} de ${startMonth} de ${year}`;
      }
      return `Del ${startDay} de ${startMonth} al ${endDay} de ${endMonth} de ${year}`;
    };

    return {
      startDate: startOfWeek.toISOString(),
      endDate: endOfWeek.toISOString(),
      weekLabel: formatDateRange(),
    };
  }, [weekOffset]);

  // Fetch calendar events for the week
  const { data: calendarData, isLoading, error } = useCalendarEvents({
    startDate,
    endDate,
  });

  // Transform calendar data into week structure
  const weekData: DayProgram[] = useMemo(() => {
    const days: DayProgram[] = [];
    const start = new Date(startDate);

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(start);
      currentDate.setDate(start.getDate() + i);

      const dayName = currentDate.toLocaleDateString('es-ES', { weekday: 'long' });
      const date = currentDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
      const dateSlug = `${currentDate.getDate()}-${currentDate
        .toLocaleDateString('es-ES', { month: 'short' })
        .toLowerCase()
        .replace('.', '')}-${currentDate.getFullYear()}`;

      // Find events for this day from calendar data
      const dayEvents: DayProgram['programs'] = [];

      if (calendarData?.slots) {
        const dateString = currentDate.toISOString().split('T')[0];
        const slot = calendarData.slots.find((s) => s.date.startsWith(dateString));

        if (slot && slot.events) {
          slot.events.forEach((event) => {
            const eventTime = new Date(event.scheduledAt);
            dayEvents.push({
              id: event.id,
              time: eventTime.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
              title: event.title,
              channel: event.channelName || 'Canal',
              isLive: event.status === ScheduleStatus.LIVE,
            });
          });
        }
      }

      // Sort events by time
      dayEvents.sort((a, b) => a.time.localeCompare(b.time));

      days.push({
        date,
        dateSlug,
        dayName: dayName.charAt(0).toUpperCase() + dayName.slice(1),
        fullDate: currentDate,
        programs: dayEvents.slice(0, 5), // Limit to 5 programs per day for display
      });
    }

    return days;
  }, [startDate, calendarData]);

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

  if (error) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/programacion"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
            Volver a programación
          </Link>
          <div className="text-center py-20">
            <h2 className="text-xl font-semibold">Error al cargar la programación semanal</h2>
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
              <h1 className="text-3xl font-bold">Programación Semanal</h1>
              <p className="mt-2 text-sm text-zinc-400">{weekLabel}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setWeekOffset(weekOffset - 1)}
                className="rounded-lg border border-zinc-700 bg-zinc-900/50 p-2 text-white transition-colors hover:bg-zinc-800"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setWeekOffset(0)}
                disabled={weekOffset === 0}
                className="rounded-lg border border-zinc-700 bg-zinc-900/50 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-50"
              >
                Hoy
              </button>
              <button
                onClick={() => setWeekOffset(weekOffset + 1)}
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
              key={day.dateSlug}
              className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50"
            >
              {/* Day Header */}
              <div className="border-b border-zinc-800 bg-gradient-to-r from-red-600 to-red-700 p-4">
                <h2 className="text-lg font-bold text-white">{day.dayName}</h2>
                <p className="text-sm text-red-100">{day.date}</p>
              </div>

              {/* Programs */}
              <div className="p-4">
                {day.programs.length > 0 ? (
                  <div className="space-y-3">
                    {day.programs.map((program) => (
                      <Link
                        key={program.id}
                        href={`/programacion/${day.dateSlug}`}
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
                          <h3 className="mb-2 text-sm font-semibold text-white group-hover:text-red-500 line-clamp-2">
                            {program.title}
                          </h3>
                          <div className="flex items-center gap-2">
                            <div
                              className={`h-6 w-6 rounded bg-gradient-to-br ${getChannelColor(program.channel)} flex items-center justify-center text-[10px] font-bold text-white`}
                            >
                              {program.channel.substring(0, 2)}
                            </div>
                            <span className="text-xs text-zinc-400 truncate">{program.channel}</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-zinc-500 text-sm">
                    Sin programación
                  </div>
                )}

                {/* View All */}
                <Link
                  href={`/programacion/${day.dateSlug}`}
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
