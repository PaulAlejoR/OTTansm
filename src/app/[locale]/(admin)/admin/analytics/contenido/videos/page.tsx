'use client';

import { useState } from 'react';
import { Video, Eye, Clock, ThumbsUp, TrendingUp, CheckCircle2 } from 'lucide-react';

export default function VideosAnalyticsPage() {
  const [selectedId, setSelectedId] = useState<number>(1);

  const topVideos = [
    {
      id: 1,
      title: 'Tutorial de React 2024',
      views: 125000,
      likes: 8200,
      avgTime: '15:30',
      completion: 85,
      engagement: 92,
    },
    {
      id: 2,
      title: 'JavaScript ES2024',
      views: 98000,
      likes: 6500,
      avgTime: '18:20',
      completion: 92,
      engagement: 88,
    },
    {
      id: 3,
      title: 'Next.js Avanzado',
      views: 87000,
      likes: 5800,
      avgTime: '12:45',
      completion: 78,
      engagement: 85,
    },
    {
      id: 4,
      title: 'CSS Grid Layout',
      views: 76000,
      likes: 4900,
      avgTime: '10:15',
      completion: 71,
      engagement: 81,
    },
    {
      id: 5,
      title: 'TypeScript Basics',
      views: 65000,
      likes: 4200,
      avgTime: '14:30',
      completion: 80,
      engagement: 79,
    },
    {
      id: 6,
      title: 'Introducción a Figma',
      views: 55000,
      likes: 3200,
      avgTime: '11:00',
      completion: 65,
      engagement: 75,
    },
  ];

  const categories = [
    { name: 'Tecnología', videos: 89, views: 456000 },
    { name: 'Educación', videos: 56, views: 234000 },
    { name: 'Entretenimiento', videos: 45, views: 189000 },
    { name: 'Gaming', videos: 34, views: 156000 },
  ];

  return (
    // AJUSTE 1: Reduje el padding de la página (p-6 -> p-4) para ganar espacio en los bordes
    <div className="min-h-screen w-full space-y-6 p-4 text-zinc-100">
      {/* Header */}
      <div className="px-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Análisis de Videos</h1>
        <p className="mt-1 text-zinc-400">Rendimiento detallado de contenido</p>
      </div>

      {/* Top Videos Section */}
      {/* AJUSTE 2: "Cuadro de Fondo" optimizado. 
          - w-full: Ocupa todo el ancho posible.
          - p-4: Reduje el padding interno (antes era p-6) para que el contenido se expanda más.
      */}
      <div className="w-full rounded-3xl border border-zinc-800 bg-zinc-900/30 p-4 backdrop-blur-sm">
        <div className="mb-5 flex items-center justify-between px-1">
          <h2 className="text-xl font-bold text-white">Videos Más Exitosos</h2>
          <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-500">
            Admin Selecciona para ver detalles
          </span>
        </div>

        {/* AJUSTE 3: Grid Compacto.
            - Mantengo xl:grid-cols-6 (tus 6 columnas).
            - gap-4: Reduje la separación (antes gap-6) para regalarle ese espacio al ancho de las tarjetas.
        */}
        <div className="grid grid-cols-1 gap-4 pb-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {topVideos.map((video, index) => {
            const isActive = selectedId === video.id;

            return (
              <div
                key={video.id}
                onClick={() => setSelectedId(video.id)}
                className={`group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl p-4 transition-all duration-300 ${
                  isActive
                    ? 'z-10 scale-[1.02] border-2 border-indigo-400 bg-gradient-to-br from-indigo-800 to-blue-900 opacity-100 shadow-[0_0_30px_-5px_rgba(79,70,229,0.6)]'
                    : 'border border-zinc-800 bg-zinc-900 opacity-80 hover:z-10 hover:scale-[1.02] hover:border-indigo-400 hover:bg-gradient-to-br hover:from-blue-800 hover:to-blue-900 hover:opacity-100 hover:shadow-[0_0_30px_-5px_rgba(79,70,229,0.6)]'
                }`}
              >
                {/* 1. FOTO DE PERFIL / THUMBNAIL */}
                <div
                  className={`relative mb-3 h-36 w-full overflow-hidden rounded-xl shadow-inner transition-colors duration-300 ${
                    isActive ? 'bg-black/20' : 'bg-zinc-800 group-hover:bg-black/20'
                  }`}
                >
                  <div className="flex h-full w-full items-center justify-center">
                    <Video
                      className={`h-10 w-10 transition-colors duration-300 ${isActive ? 'text-white drop-shadow-lg' : 'text-zinc-600 group-hover:text-white group-hover:drop-shadow-lg'}`}
                    />
                  </div>

                  <div
                    className={`absolute top-2 left-2 flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold shadow-sm transition-colors duration-300 ${isActive ? 'bg-indigo-500 text-white shadow-lg' : 'bg-black/40 text-zinc-400 group-hover:bg-indigo-500 group-hover:text-white group-hover:shadow-lg'}`}
                  >
                    #{index + 1}
                  </div>
                </div>

                {/* 2. TÍTULO */}
                <h3
                  className={`mb-3 truncate text-base font-bold transition-colors duration-300 ${isActive ? 'text-white' : 'text-zinc-300 group-hover:text-white'}`}
                >
                  {video.title}
                </h3>

                {/* GRID DE DATOS */}
                <div
                  className={`mb-3 grid grid-cols-2 gap-x-2 gap-y-3 border-b pb-3 transition-colors duration-300 ${isActive ? 'border-indigo-400/30' : 'border-zinc-800 group-hover:border-indigo-400/30'}`}
                >
                  {/* 3. VISTAS */}
                  <div className="flex flex-col">
                    <span
                      className={`mb-0.5 text-[9px] font-semibold tracking-wider uppercase transition-colors duration-300 ${isActive ? 'text-indigo-200' : 'text-zinc-500 group-hover:text-indigo-200'}`}
                    >
                      Vistas
                    </span>
                    <div
                      className={`flex items-center gap-1.5 text-sm font-bold transition-colors duration-300 ${isActive ? 'text-white' : 'text-zinc-200 group-hover:text-white'}`}
                    >
                      <Eye
                        className={`h-3 w-3 transition-colors duration-300 ${isActive ? 'text-indigo-200' : 'text-zinc-600 group-hover:text-indigo-200'}`}
                      />
                      <span>{(video.views / 1000).toFixed(1)}K</span>
                    </div>
                  </div>

                  {/* 4. LIKES */}
                  <div className="flex flex-col">
                    <span
                      className={`mb-0.5 text-[9px] font-semibold tracking-wider uppercase transition-colors duration-300 ${isActive ? 'text-indigo-200' : 'text-zinc-500 group-hover:text-indigo-200'}`}
                    >
                      Likes
                    </span>
                    <div
                      className={`flex items-center gap-1.5 text-sm font-bold transition-colors duration-300 ${isActive ? 'text-white' : 'text-zinc-200 group-hover:text-white'}`}
                    >
                      <ThumbsUp
                        className={`h-3 w-3 transition-colors duration-300 ${isActive ? 'text-green-300' : 'text-zinc-600 group-hover:text-green-300'}`}
                      />
                      <span>{(video.likes / 1000).toFixed(1)}K</span>
                    </div>
                  </div>

                  {/* 5. TIEMPO PROMEDIO */}
                  <div className="flex flex-col">
                    <span
                      className={`mb-0.5 text-[9px] font-semibold tracking-wider uppercase transition-colors duration-300 ${isActive ? 'text-indigo-200' : 'text-zinc-500 group-hover:text-indigo-200'}`}
                    >
                      Tiempo
                    </span>
                    <div
                      className={`flex items-center gap-1.5 text-sm font-bold transition-colors duration-300 ${isActive ? 'text-white' : 'text-zinc-200 group-hover:text-white'}`}
                    >
                      <Clock
                        className={`h-3 w-3 transition-colors duration-300 ${isActive ? 'text-yellow-300' : 'text-zinc-600 group-hover:text-yellow-300'}`}
                      />
                      <span>{video.avgTime}</span>
                    </div>
                  </div>

                  {/* 6. COMPLETADO */}
                  <div className="flex flex-col">
                    <span
                      className={`mb-0.5 text-[9px] font-semibold tracking-wider uppercase transition-colors duration-300 ${isActive ? 'text-indigo-200' : 'text-zinc-500 group-hover:text-indigo-200'}`}
                    >
                      Completado
                    </span>
                    <div
                      className={`flex items-center gap-1.5 text-sm font-bold transition-colors duration-300 ${isActive ? 'text-white' : 'text-zinc-200 group-hover:text-white'}`}
                    >
                      <CheckCircle2
                        className={`h-3 w-3 transition-colors duration-300 ${isActive ? 'text-blue-300' : 'text-zinc-600 group-hover:text-blue-300'}`}
                      />
                      <span>{video.completion}%</span>
                    </div>
                  </div>
                </div>

                {/* 7. ENGAGEMENT */}
                <div
                  className={`mt-auto flex items-center justify-between rounded-lg border p-2.5 transition-colors duration-300 ${
                    isActive
                      ? 'border-indigo-400/30 bg-black/30 text-white'
                      : 'border-transparent bg-zinc-800/30 text-zinc-400 group-hover:border-indigo-400/30 group-hover:bg-black/30 group-hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span className="text-[10px] font-medium uppercase opacity-90">Engag.</span>
                  </div>
                  <span className="text-sm font-bold">{video.engagement}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Categories */}
      <div className="rounded-3xl border border-zinc-800 bg-zinc-900/30 p-4 backdrop-blur-sm">
        <h2 className="mb-5 px-1 text-xl font-bold text-white">Rendimiento por Categoría</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <div
              key={category.name}
              className="group flex cursor-default items-center justify-between rounded-xl border border-white/5 bg-white/5 p-5 transition-colors hover:border-white/10 hover:bg-white/10"
            >
              <div>
                <p className="font-semibold text-zinc-200 group-hover:text-white">
                  {category.name}
                </p>
                <p className="text-sm text-zinc-500">{category.videos} videos</p>
              </div>
              <div className="text-right">
                <Video className="mb-1 ml-auto h-5 w-5 text-zinc-600 transition-colors group-hover:text-purple-400" />
                <p className="text-lg font-bold text-white">
                  {(category.views / 1000).toFixed(0)}K
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
