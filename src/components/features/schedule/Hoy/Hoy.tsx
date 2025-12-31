'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Clock, Tv, Play, Bell } from 'lucide-react';

// --- Mock Data ---
// Filtros disponibles
const FILTERS = ['Todos', 'Noticias', 'Deportes', 'Música', 'Entretenimiento'];

// Programas de ejemplo (mezclando "en vivo" y "próximo")
const PROGRAMS = [
  {
    id: 1,
    startTime: '18:00',
    endTime: '19:00',
    duration: '60 min',
    title: 'Anesma Noticias con Karla Pulido',
    channel: 'Anesma Noticias',
    category: 'Noticias',
    description: 'Resumen de las noticias más importantes del día con análisis en profundidad.',
    status: 'live', // 'live' or 'upcoming'
  },
  {
    id: 2,
    startTime: '19:00',
    endTime: '21:00',
    duration: '120 min',
    title: 'El Clasico Nacional: Chivas vs America',
    channel: 'Anesma Deportes',
    category: 'Deportes',
    description: 'Disfruta de lo mejor del futbol mexicano',
    status: 'upcoming',
  },
];

export default function Hoy() {
  const [activeFilter, setActiveFilter] = useState('Todos');

  // Lógica de filtrado
  const filteredPrograms =
    activeFilter === 'Todos'
      ? PROGRAMS
      : PROGRAMS.filter((program) => program.category === activeFilter);

  return (
    <section className="min-h-screen w-full bg-[#0a0a0a] px-4 py-8 text-white md:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* --- 1. Header y Botón de Volver --- */}
        <div>
          <Link
            href="/programacion" // Ajusta este enlace a tu ruta de programación principal
            className="mb-4 inline-flex items-center gap-2 text-gray-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-medium">Volver a Programación</span>
          </Link>
          <h1 className="mb-1 text-3xl font-bold md:text-4xl">Programación de Hoy</h1>
          <p className="text-gray-400">Jueves, 5 de diciembre de 2025</p>
        </div>

        {/* --- 2. Hero Section (Banner Rojo) --- */}
        <div className="flex flex-col items-center justify-between rounded-2xl bg-red-600 p-6 shadow-lg shadow-red-900/20 md:flex-row md:p-8">
          <div>
            <span className="font-medium text-red-200">Hora Actual</span>
            {/* Aquí podrías poner un reloj en tiempo real */}
            <div className="mt-1 text-5xl leading-none font-black md:text-6xl">18:30</div>
          </div>
          <div className="mt-4 text-center md:mt-0 md:text-right">
            <span className="block font-medium text-red-200">Programas en Vivo</span>
            <div className="mt-1 text-4xl leading-none font-black md:text-5xl">
              {PROGRAMS.filter((p) => p.status === 'live').length}
            </div>
          </div>
        </div>

        {/* --- 3. Filtros por Categoría --- */}
        <div>
          <h2 className="mb-4 text-lg font-bold">Filtrar por Categoría</h2>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  activeFilter === filter
                    ? 'bg-red-600 text-white shadow-md'
                    : 'border border-white/5 bg-[#16181c] text-gray-400 hover:bg-[#1f2128] hover:text-white'
                } `}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* --- 4. Lista de Programas --- */}
        <div className="space-y-4">
          {filteredPrograms.map((program) => (
            <div
              key={program.id}
              className={`flex flex-col gap-4 rounded-2xl border p-5 transition-all md:flex-row ${
                program.status === 'live'
                  ? 'border-red-900/50 bg-[#16181c] shadow-[0_0_15px_rgba(220,38,38,0.15)]'
                  : 'border-white/5 bg-[#16181c] hover:border-white/10'
              } `}
            >
              {/* Columna Izquierda: Hora */}
              <div className="flex shrink-0 flex-row items-center gap-3 md:w-32 md:flex-col md:items-start">
                <div>
                  <span
                    className={`text-3xl leading-none font-bold ${program.status === 'live' ? 'text-red-500' : 'text-white'}`}
                  >
                    {program.startTime}
                  </span>
                  <span className="mt-1 ml-0.5 block text-sm text-gray-500">{program.endTime}</span>
                </div>
                <div className="ml-auto flex items-center gap-1.5 text-xs font-medium text-gray-400 md:mt-2 md:ml-0">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{program.duration}</span>
                </div>
              </div>

              {/* Columna Central: Información */}
              <div className="flex flex-1 flex-col gap-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    {/* Badge de Categoría */}
                    <span
                      className={`mb-1 inline-block rounded px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${program.category === 'Noticias' ? 'border border-blue-900/50 bg-blue-900/30 text-blue-400' : ''} ${program.category === 'Deportes' ? 'border border-green-900/50 bg-green-900/30 text-green-400' : ''} ${!['Noticias', 'Deportes'].includes(program.category) ? 'border border-gray-700 bg-gray-800 text-gray-300' : ''} `}
                    >
                      {program.category}
                    </span>
                    <h3 className="text-xl font-bold">{program.title}</h3>
                  </div>

                  {/* Badge "EN VIVO" para móvil */}
                  {program.status === 'live' && (
                    <span className="flex animate-pulse items-center gap-1.5 rounded-full bg-red-600 px-2 py-1 text-[10px] font-bold text-white md:hidden">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      EN VIVO
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-sm font-medium text-gray-400">
                  <Tv className="h-4 w-4" />
                  <span>{program.channel}</span>
                </div>

                <p className="max-w-2xl text-sm leading-relaxed text-gray-400">
                  {program.description}
                </p>
              </div>

              {/* Columna Derecha: Acción y Estado */}
              <div className="mt-2 flex shrink-0 flex-row-reverse items-center justify-between gap-4 border-t border-white/5 pt-4 md:mt-0 md:flex-col md:items-end md:justify-center md:border-t-0 md:border-l md:pt-0 md:pl-6">
                {program.status === 'live' ? (
                  <>
                    <span className="mb-auto hidden animate-pulse items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white md:flex">
                      <span className="h-2 w-2 rounded-full bg-white" />
                      EN VIVO
                    </span>
                    <button className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-red-900/20 transition-colors hover:bg-red-700 active:scale-95">
                      <Play className="h-4 w-4 fill-current" />
                      <span>Ver Ahora</span>
                    </button>
                  </>
                ) : (
                  <button className="ml-auto flex items-center gap-2 rounded-lg border border-white/5 bg-[#2a2d36] px-5 py-2.5 font-medium text-white transition-colors hover:bg-[#343842] active:scale-95 md:ml-0">
                    <Bell className="h-4 w-4" />
                    <span>Recordar</span>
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
