'use client';

import React, { useState } from 'react';
import { Calendar, Play, Bell, Tv, Clock } from 'lucide-react';

// --- Mock Data (Datos de prueba) ---
const DAYS = [
  { id: 1, name: 'Lunes', date: '4 dic' },
  { id: 2, name: 'Martes', date: '5 dic', active: true },
  { id: 3, name: 'Miércoles', date: '6 dic' },
  { id: 4, name: 'Jueves', date: '7 dic' },
  { id: 5, name: 'Viernes', date: '8 dic' },
  { id: 6, name: 'Sábado', date: '9 dic' },
  { id: 7, name: 'Domingo', date: '10 dic' },
];

const PROGRAMS = [
  {
    id: 1,
    time: '06:00',
    duration: '120 min',
    title: 'Noticias de la Mañana',
    channel: 'ANESMA Noticias',
    category: 'Noticias',
    status: 'live', // 'live' | 'upcoming' | 'past'
  },
  {
    id: 2,
    time: '09:00',
    duration: '180 min',
    title: 'Programas Infantiles',
    channel: 'Anesma Deportes',
    category: 'Deportes',
    status: 'upcoming',
  },
  {
    id: 3,
    time: '12:00',
    duration: '60 min',
    title: 'Hablemos de Tango',
    channel: 'ANESMA Entretenimiento',
    category: 'Entretenimiento',
    status: 'upcoming',
  },
];

export default function Semanal() {
  const [selectedDay, setSelectedDay] = useState(2); // Martes por defecto

  return (
    <section className="w-full bg-[#0a0a0a] px-4 py-10 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-3">
            <Calendar className="h-8 w-8 text-gray-200" />
            <h2 className="text-3xl font-bold">Programación</h2>
          </div>
          <p className="text-gray-400">
            Toda la programación semanal de ANESMA TV en un solo lugar
          </p>
        </div>

        {/* Selector de Días */}
        <div className="no-scrollbar mb-8 flex gap-3 overflow-x-auto pb-6">
          {DAYS.map((day) => (
            <button
              key={day.id}
              onClick={() => setSelectedDay(day.id)}
              className={`flex min-w-[100px] flex-col items-center justify-center rounded-xl border py-3 transition-all duration-200 ${
                selectedDay === day.id
                  ? 'border-violet-500 bg-violet-600 shadow-[0_0_15px_rgba(124,58,237,0.3)]'
                  : 'border-white/10 bg-[#16181c] text-gray-400 hover:bg-[#1f2128]'
              } `}
            >
              <span
                className={`text-sm font-semibold ${selectedDay === day.id ? 'text-white' : ''}`}
              >
                {day.name}
              </span>
              <span
                className={`text-xs ${selectedDay === day.id ? 'text-violet-200' : 'text-gray-500'}`}
              >
                {day.date}
              </span>
            </button>
          ))}
        </div>

        {/* Lista de Programas */}
        <div className="space-y-4">
          {PROGRAMS.map((program) => (
            <div
              key={program.id}
              className={`relative flex flex-col items-stretch gap-0 overflow-hidden rounded-2xl border md:flex-row md:gap-6 ${program.status === 'live' ? 'border-red-900/40 bg-[#16181c]' : 'border-white/5 bg-[#16181c]'} `}
            >
              {/* Columna Izquierda: Hora */}
              <div
                className={`flex shrink-0 flex-row items-center justify-between p-4 md:w-32 md:flex-col md:justify-center ${program.status === 'live' ? 'bg-red-600/10 md:bg-transparent' : 'bg-white/5 md:bg-transparent'} `}
              >
                <div
                  className={`flex min-w-[90px] flex-col items-center justify-center rounded-xl px-4 py-2 text-center ${program.status === 'live' ? 'bg-red-600 text-white shadow-lg shadow-red-900/30' : ''} ${program.status === 'upcoming' ? 'bg-yellow-400 text-black' : ''} `}
                >
                  <span className="text-xl leading-none font-bold md:text-2xl">{program.time}</span>
                </div>
                <span className="mt-0 text-xs font-medium text-gray-400 md:mt-2">
                  {program.duration}
                </span>
              </div>

              {/* Columna Central: Info */}
              <div className="flex flex-1 flex-col justify-center space-y-3 p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-lg font-bold text-white md:text-xl">{program.title}</h3>

                  {program.status === 'live' && (
                    <span className="flex animate-pulse items-center gap-1.5 rounded border border-red-500/30 bg-red-500/20 px-2 py-0.5 text-[10px] font-bold text-red-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                      EN VIVO
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <Tv className="h-4 w-4 text-gray-500" />
                    <span>{program.channel}</span>
                  </div>

                  <span
                    className={`rounded px-2 py-0.5 text-[11px] font-medium tracking-wide uppercase ${program.status === 'live' ? 'border border-red-900/30 bg-red-900/20 text-red-400' : 'border border-white/10 bg-white/5 text-gray-400'}`}
                  >
                    {program.category}
                  </span>
                </div>
              </div>

              {/* Columna Derecha: Acción */}
              <div className="flex items-center justify-center border-t border-white/5 p-4 md:border-t-0 md:border-l md:pr-6">
                {program.status === 'live' ? (
                  <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white shadow-lg shadow-red-900/20 transition-all hover:bg-red-700 active:scale-95 md:w-auto">
                    <Play className="h-4 w-4 fill-current" />
                    Ver Ahora
                  </button>
                ) : (
                  <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/5 bg-[#2a2d36] px-6 py-3 font-medium text-white transition-all hover:bg-[#343842] active:scale-95 md:w-auto">
                    <Bell className="h-4 w-4" />
                    Recordar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
