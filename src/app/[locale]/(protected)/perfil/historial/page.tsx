'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Clock, Film, CheckCircle2, Calendar, Search, Trash2, Play } from 'lucide-react';

// --- Mock Data: Estadísticas ---
const STATS = [
  { label: 'Videos Vistos', value: '8', icon: Film, color: 'text-gray-200' },
  { label: 'Completados', value: '3', icon: CheckCircle2, color: 'text-white' },
  { label: 'Horas Totales', value: '156', icon: Clock, color: 'text-white' },
  { label: 'Esta Semana', value: '12', icon: Calendar, color: 'text-red-500' },
];

// --- Mock Data: Lista de Historial ---
const HISTORY_ITEMS = [
  {
    id: 1,
    title: 'Anesma Noticias: Con Karla Pulido',
    channel: 'Anesma Noticias',
    date: '15 ene',
    category: 'Noticias',
    progress: 85,
    timeLeft: '45:32',
    image:
      'https://anesma.net/wp-content/uploads/2025/02/Captura-de-pantalla-2025-02-13-a-las-7.59.40%E2%80%AFp.m.png',
  },
  {
    id: 2,
    title: 'ASISTENTES VIRTUALES',
    channel: 'Anesma Digital',
    date: '14 ene',
    category: 'Digital',
    progress: 30,
    timeLeft: '12:15',
    image: 'https://img.youtube.com/vi/WrIonxVLUZY/0.jpg',
  },
];

const FILTERS = ['Todos', 'Hoy', 'Esta Semana', 'Este Mes'];

export default function HistoryPage() {
  const [activeFilter, setActiveFilter] = useState('Todos');

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 pb-8 sm:pb-12 md:pb-16 text-white">
      <div className="mx-auto max-w-[2000px] space-y-6 sm:space-y-8">
        {/* 1. Header y Botón Volver */}
        <div>
          <Link
            href="#" // Ruta para el perfil
            className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/5 bg-[#16181c] px-4 py-2 text-sm text-gray-400 transition-all hover:border-white/20 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver al Perfil</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="rounded-full bg-white p-1.5 sm:p-2 text-black">
              <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold">Historial de Visualización</h1>
          </div>
          <p className="mt-2 ml-0 sm:ml-14 text-sm sm:text-base text-gray-400">Todo el contenido que has visto</p>
        </div>

        {/* 2. Tarjetas de Estadísticas */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="flex h-32 flex-col justify-between rounded-2xl border border-white/5 bg-[#111317] p-6"
            >
              <div className="flex items-start gap-3">
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
                <span className="text-sm font-medium text-white">{stat.label}</span>
              </div>
              <span className="text-4xl font-bold text-white">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* 3. Barra de Búsqueda y Filtros */}
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/5 bg-[#111317] p-4 md:flex-row">
          <div className="flex w-full flex-col items-center gap-4 md:w-auto md:flex-row">
            {/* Input Buscador */}
            <div className="relative w-full md:w-64">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Buscar en el historial..."
                className="w-full rounded-lg border border-white/10 bg-[#0a0a0a] py-2 pr-4 pl-10 text-sm text-white placeholder-gray-500 transition-colors focus:border-violet-500 focus:outline-none"
              />
            </div>

            {/* Filtros */}
            <div className="no-scrollbar flex w-full items-center gap-2 overflow-x-auto pb-2 md:w-auto md:pb-0">
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-all ${
                    activeFilter === filter
                      ? 'bg-violet-600 text-white'
                      : 'border border-white/10 bg-[#0a0a0a] text-gray-400 hover:border-white/30 hover:text-white'
                  } `}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-500/20 bg-red-900/20 px-4 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-900/40 md:w-auto">
            <Trash2 className="h-4 w-4" />
            Borrar Todo
          </button>
        </div>

        {/* 4. Lista de Videos */}
        <div className="space-y-4">
          {HISTORY_ITEMS.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col gap-6 rounded-2xl border border-white/5 bg-[#111317] p-4 transition-all hover:border-white/10 md:flex-row"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl md:w-64">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20" />

                <span className="absolute right-2 bottom-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-bold text-white">
                  {item.timeLeft}
                </span>

                <div className="absolute bottom-0 left-0 h-1 w-full bg-gray-700">
                  <div
                    className="h-full rounded-r-full bg-red-600"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>

              {/* Información */}
              <div className="flex flex-1 flex-col justify-between py-1">
                <div>
                  <h3 className="mb-1 text-lg font-bold text-white transition-colors group-hover:text-violet-400">
                    {item.title}
                  </h3>
                  <p className="mb-3 text-sm text-gray-400">{item.channel}</p>

                  <div className="flex items-center gap-3 text-xs font-medium">
                    <span className="rounded border border-violet-500/30 bg-violet-500/20 px-2 py-1 text-violet-300">
                      {item.category}
                    </span>
                    <span className="text-gray-500">{item.date}</span>
                    <span className="text-gray-500">{item.progress}% visto</span>
                  </div>
                </div>

                {/* Acciones */}
                <div className="mt-4 flex items-center gap-3 md:mt-0">
                  <button className="flex items-center gap-2 rounded-lg bg-[#006fee] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition-colors hover:bg-[#005bc4]">
                    <Play className="h-4 w-4 fill-current" />
                    Continuar viendo
                  </button>
                  <button className="flex items-center gap-2 rounded-lg border border-red-500/10 bg-red-900/10 px-4 py-2 text-sm font-medium text-red-500 transition-colors hover:border-red-500/30 hover:bg-red-900/30">
                    <Trash2 className="h-4 w-4" />
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
