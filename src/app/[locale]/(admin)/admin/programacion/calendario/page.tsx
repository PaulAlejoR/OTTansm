'use client';

import { ArrowLeft, Calendar, ChevronLeft, ChevronRight, Video, Users, Clock, MapPin, Plus } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 0)); // Enero 2026
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // Mock data de eventos programados
  const programas = [
    { id: 1, title: 'Live Stream: Tutorial de Next.js', date: '2026-01-10', time: '18:00', duration: 120, type: 'live', category: 'Desarrollo Web', host: 'Juan Pérez' },
    { id: 2, title: 'Gaming Night: Fortnite Tournament', date: '2026-01-10', time: '20:00', duration: 180, type: 'live', category: 'Gaming', host: 'GamerPro123' },
    { id: 3, title: 'Premiere: Documental Naturaleza', date: '2026-01-12', time: '19:00', duration: 60, type: 'premiere', category: 'Documentales', host: 'Nature Channel' },
    { id: 4, title: 'Clase de Yoga en Vivo', date: '2026-01-15', time: '07:00', duration: 45, type: 'live', category: 'Salud', host: 'Yoga Master' },
    { id: 5, title: 'Live Stream: Música Indie', date: '2026-01-15', time: '21:00', duration: 90, type: 'live', category: 'Música', host: 'Indie Band' },
    { id: 6, title: 'Webinar: Marketing Digital', date: '2026-01-18', time: '15:00', duration: 120, type: 'scheduled', category: 'Educación', host: 'Marketing Expert' },
    { id: 7, title: 'Torneo de Ajedrez Online', date: '2026-01-20', time: '16:00', duration: 240, type: 'live', category: 'Deportes', host: 'Chess Master' },
    { id: 8, title: 'Cocina en Vivo: Recetas Italianas', date: '2026-01-22', time: '12:00', duration: 60, type: 'live', category: 'Cocina', host: 'Chef Mario' },
    { id: 9, title: 'Live Stream: Python Avanzado', date: '2026-01-25', time: '18:00', duration: 120, type: 'live', category: 'Desarrollo Web', host: 'Python Expert' },
    { id: 10, title: 'Concierto Virtual: Rock en Español', date: '2026-01-28', time: '22:00', duration: 150, type: 'live', category: 'Música', host: 'Rock Band' },
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const formatDate = (day: number) => {
    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    return `${year}-${month}-${dayStr}`;
  };

  const getProgramasForDate = (day: number) => {
    const dateStr = formatDate(day);
    return programas.filter(p => p.date === dateStr);
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'live': return 'bg-red-500/20 text-red-400 border-red-700';
      case 'premiere': return 'bg-purple-500/20 text-purple-400 border-purple-700';
      case 'scheduled': return 'bg-blue-500/20 text-blue-400 border-blue-700';
      default: return 'bg-zinc-700 text-zinc-400 border-zinc-600';
    }
  };

  const selectedDateProgramas = selectedDate ? programas.filter(p => p.date === selectedDate) : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/programacion"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">Calendario de Programación</h1>
          <p className="mt-1 text-zinc-400">Vista mensual de eventos y transmisiones</p>
        </div>
        <Link
          href="/admin/programacion/nuevo"
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-purple-500"
        >
          <Plus className="h-5 w-5" />
          Nuevo Programa
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="h-5 w-5 text-blue-400" />
            <p className="text-sm text-zinc-400">Este Mes</p>
          </div>
          <p className="text-2xl font-bold text-white">{programas.length}</p>
        </div>
        <div className="rounded-xl border border-red-800 bg-red-900/20 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Video className="h-5 w-5 text-red-400" />
            <p className="text-sm text-red-400">Live Streams</p>
          </div>
          <p className="text-2xl font-bold text-white">{programas.filter(p => p.type === 'live').length}</p>
        </div>
        <div className="rounded-xl border border-purple-800 bg-purple-900/20 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Video className="h-5 w-5 text-purple-400" />
            <p className="text-sm text-purple-400">Premieres</p>
          </div>
          <p className="text-2xl font-bold text-white">{programas.filter(p => p.type === 'premiere').length}</p>
        </div>
        <div className="rounded-xl border border-green-800 bg-green-900/20 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users className="h-5 w-5 text-green-400" />
            <p className="text-sm text-green-400">Categorías</p>
          </div>
          <p className="text-2xl font-bold text-white">{new Set(programas.map(p => p.category)).size}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={previousMonth}
                  className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextMonth}
                  className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Day Names */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {dayNames.map((day) => (
                <div key={day} className="text-center text-sm font-medium text-zinc-400 py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {/* Empty cells for days before month starts */}
              {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                <div key={`empty-${index}`} className="aspect-square" />
              ))}

              {/* Days of the month */}
              {Array.from({ length: daysInMonth }).map((_, index) => {
                const day = index + 1;
                const dateStr = formatDate(day);
                const dayProgramas = getProgramasForDate(day);
                const isSelected = selectedDate === dateStr;
                const isToday = dateStr === '2026-01-04';

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(dateStr)}
                    className={`aspect-square rounded-lg border p-2 transition-all hover:border-purple-500 ${
                      isSelected
                        ? 'border-purple-500 bg-purple-600/20'
                        : isToday
                        ? 'border-blue-500 bg-blue-600/10'
                        : dayProgramas.length > 0
                        ? 'border-zinc-600 bg-zinc-800/50'
                        : 'border-zinc-800 bg-zinc-900/30'
                    }`}
                  >
                    <div className="flex flex-col h-full">
                      <span className={`text-sm font-medium ${
                        isToday ? 'text-blue-400' : 'text-white'
                      }`}>
                        {day}
                      </span>
                      {dayProgramas.length > 0 && (
                        <div className="mt-auto flex items-center justify-center">
                          <span className="rounded-full bg-purple-600 px-1.5 py-0.5 text-xs font-bold text-white">
                            {dayProgramas.length}
                          </span>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar - Selected Date Events */}
        <div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-bold text-white mb-4">
              {selectedDate ? `Eventos - ${selectedDate}` : 'Selecciona una fecha'}
            </h3>
            
            {selectedDate ? (
              selectedDateProgramas.length > 0 ? (
                <div className="space-y-3">
                  {selectedDateProgramas.map((programa) => (
                    <Link
                      key={programa.id}
                      href={`/admin/programacion/${programa.id}`}
                      className="block rounded-lg border border-zinc-700 bg-zinc-800/50 p-4 transition-colors hover:border-zinc-600"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`rounded-lg border p-2 ${getTypeColor(programa.type)}`}>
                          <Video className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-white truncate">{programa.title}</p>
                          <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400">
                            <Clock className="h-3 w-3" />
                            <span>{programa.time}</span>
                            <span>•</span>
                            <span>{programa.duration}min</span>
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400">
                            <MapPin className="h-3 w-3" />
                            <span>{programa.category}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-400 text-center py-8">No hay eventos programados para esta fecha</p>
              )
            ) : (
              <p className="text-sm text-zinc-400 text-center py-8">Selecciona una fecha en el calendario para ver los eventos</p>
            )}
          </div>

          {/* Legend */}
          <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Leyenda</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-blue-500" />
                <span className="text-sm text-zinc-300">Día actual</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-purple-600" />
                <span className="text-sm text-zinc-300">Fecha seleccionada</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-zinc-600" />
                <span className="text-sm text-zinc-300">Días con eventos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
