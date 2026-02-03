'use client';

import Link from 'next/link';
import { Calendar, ChevronLeft, ChevronRight, Tv, Star, Loader2 } from 'lucide-react';
import { useState, useMemo } from 'react';
import Footer from '@/components/layout/Footer';
import { useCalendarEvents, useUpcomingEvents } from '@/hooks/useSchedule';

interface CalendarDay {
  date: number;
  month: number; // -1 = previous, 0 = current, 1 = next
  hasPrograms: boolean;
  isFeatured: boolean;
  isToday: boolean;
  programCount: number;
  dateSlug: string;
}

export default function ProgramacionMesPage() {
  const now = new Date();
  const [currentMonth, setCurrentMonth] = useState({ month: now.getMonth(), year: now.getFullYear() });

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
  ];

  const monthAbbr = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

  const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  // Calculate start and end dates for the calendar view
  const { startDate, endDate } = useMemo(() => {
    const firstDay = new Date(currentMonth.year, currentMonth.month, 1);
    const lastDay = new Date(currentMonth.year, currentMonth.month + 1, 0);

    // Start from the beginning of the week
    const startOfCalendar = new Date(firstDay);
    startOfCalendar.setDate(firstDay.getDate() - firstDay.getDay());
    startOfCalendar.setHours(0, 0, 0, 0);

    // End at the end of the last week shown
    const endOfCalendar = new Date(lastDay);
    const daysToAdd = 6 - lastDay.getDay();
    endOfCalendar.setDate(lastDay.getDate() + daysToAdd);
    endOfCalendar.setHours(23, 59, 59, 999);

    return {
      startDate: startOfCalendar.toISOString(),
      endDate: endOfCalendar.toISOString(),
    };
  }, [currentMonth]);

  // Fetch calendar events for the month
  const { data: calendarData, isLoading: calendarLoading } = useCalendarEvents({
    startDate,
    endDate,
  });

  // Fetch upcoming featured events
  const { data: upcomingEvents, isLoading: upcomingLoading } = useUpcomingEvents(10);

  const isLoading = calendarLoading || upcomingLoading;

  // Generate calendar days with event counts
  const calendarDays: CalendarDay[] = useMemo(() => {
    const days: CalendarDay[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const firstDay = new Date(currentMonth.year, currentMonth.month, 1);
    const lastDay = new Date(currentMonth.year, currentMonth.month + 1, 0);

    // Days from previous month
    const startDayOfWeek = firstDay.getDay();
    const prevMonthLastDay = new Date(currentMonth.year, currentMonth.month, 0).getDate();

    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const date = prevMonthLastDay - i;
      days.push({
        date,
        month: -1,
        hasPrograms: false,
        isFeatured: false,
        isToday: false,
        programCount: 0,
        dateSlug: '',
      });
    }

    // Days of current month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      const currentDate = new Date(currentMonth.year, currentMonth.month, i);
      const dateString = currentDate.toISOString().split('T')[0];
      const dateSlug = `${i}-${monthAbbr[currentMonth.month]}-${currentMonth.year}`;

      // Find events for this day
      let programCount = 0;
      let isFeatured = false;

      if (calendarData?.slots) {
        const slot = calendarData.slots.find((s) => s.date.startsWith(dateString));
        if (slot) {
          programCount = slot.eventsCount || slot.events?.length || 0;
          // Mark as featured if it has more than 5 events or specific event types
          isFeatured = programCount > 5;
        }
      }

      days.push({
        date: i,
        month: 0,
        hasPrograms: programCount > 0,
        isFeatured,
        isToday: currentDate.getTime() === today.getTime(),
        programCount,
        dateSlug,
      });
    }

    // Days from next month
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        date: i,
        month: 1,
        hasPrograms: false,
        isFeatured: false,
        isToday: false,
        programCount: 0,
        dateSlug: '',
      });
    }

    return days;
  }, [currentMonth, calendarData, monthAbbr]);

  // Transform upcoming events for display
  const featuredPrograms = useMemo(() => {
    if (!upcomingEvents) return [];

    return upcomingEvents.slice(0, 4).map((event) => {
      const eventDate = new Date(event.scheduledAt);
      return {
        id: event.id,
        date: eventDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }),
        title: event.title,
        channel: event.channelName || 'Canal',
        time: eventDate.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
      };
    });
  }, [upcomingEvents]);

  const previousMonth = () => {
    setCurrentMonth((prev) => ({
      month: prev.month === 0 ? 11 : prev.month - 1,
      year: prev.month === 0 ? prev.year - 1 : prev.year,
    }));
  };

  const nextMonth = () => {
    setCurrentMonth((prev) => ({
      month: prev.month === 11 ? 0 : prev.month + 1,
      year: prev.month === 11 ? prev.year + 1 : prev.year,
    }));
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentMonth({ month: today.getMonth(), year: today.getFullYear() });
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

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-red-500" />
          </div>
        ) : (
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
                  <div className="flex items-center gap-4">
                    <h2 className="text-2xl font-bold">
                      {monthNames[currentMonth.month]} {currentMonth.year}
                    </h2>
                    <button
                      onClick={goToToday}
                      className="rounded-lg bg-white/10 px-3 py-1 text-sm transition-colors hover:bg-white/20"
                    >
                      Hoy
                    </button>
                  </div>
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
                    <div key={day} className="p-4 text-center text-sm font-semibold text-zinc-400">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7">
                  {calendarDays.map((day, index) => (
                    <Link
                      key={index}
                      href={day.month === 0 && day.dateSlug ? `/programacion/${day.dateSlug}` : '#'}
                      className={`group relative aspect-square border-b border-r border-zinc-800 p-2 transition-all ${
                        day.month !== 0 ? 'bg-zinc-950/50 text-zinc-600 pointer-events-none' : 'hover:bg-zinc-800/50'
                      } ${day.isToday ? 'bg-gradient-to-br from-red-600/20 to-purple-600/20' : ''}`}
                    >
                      {day.isFeatured && (
                        <Star className="absolute right-1 top-1 h-3 w-3 fill-yellow-500 text-yellow-500" />
                      )}
                      <div className="flex h-full flex-col">
                        <span
                          className={`text-sm font-semibold ${
                            day.isToday ? 'text-red-500' : day.month === 0 ? 'text-white' : 'text-zinc-600'
                          }`}
                        >
                          {day.date}
                        </span>
                        {day.hasPrograms && day.month === 0 && (
                          <div className="mt-1">
                            <div className="text-xs text-zinc-400">{day.programCount} prog.</div>
                            {day.isFeatured && (
                              <div className="mt-1 text-xs font-semibold text-yellow-500">Destacado</div>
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
                  <span className="text-zinc-400">Día destacado</span>
                </div>
              </div>
            </div>

            {/* Featured Programs */}
            <div>
              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
                <div className="border-b border-zinc-800 bg-gradient-to-r from-purple-600 to-pink-600 p-4">
                  <h2 className="text-lg font-bold">Próximos Eventos</h2>
                </div>
                <div className="p-4">
                  {featuredPrograms.length > 0 ? (
                    <div className="space-y-4">
                      {featuredPrograms.map((program) => (
                        <div
                          key={program.id}
                          className="group rounded-lg border border-zinc-800 bg-zinc-900 p-4 transition-all hover:border-zinc-700"
                        >
                          <div className="mb-2 flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-red-500" />
                            <span className="text-sm font-semibold text-red-500">{program.date}</span>
                          </div>
                          <h3 className="font-semibold text-white group-hover:text-red-500 line-clamp-2">
                            {program.title}
                          </h3>
                          <div className="mt-2 flex items-center justify-between text-sm text-zinc-400">
                            <div className="flex items-center gap-2">
                              <Tv className="h-4 w-4" />
                              <span className="truncate">{program.channel}</span>
                            </div>
                            <span>{program.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-zinc-500">
                      <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>No hay eventos próximos</p>
                    </div>
                  )}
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
        )}
      </div>
      <Footer />
    </div>
  );
}
