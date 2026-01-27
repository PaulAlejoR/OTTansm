'use client';

import {
  Radio,
  Users,
  Clock,
  TrendingUp,
  Heart,
  Earth,
  Lock,
  Search,
  Filter,
  Globe,
  Tag,
  MapPin,
} from 'lucide-react';
import { useState } from 'react';
//import { BsFillChatSquareHeartFill } from "react-icons/bs";

export default function StreamsAnalyticsPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const topStreams = [
    {
      id: 1,
      title: 'Gaming Tournament Finals',
      peakViewers: 2300,
      avgViewers: 1800,
      duration: '3h 25m',
      engagement: 88,
      category: 'Gaming',
      region: 'NA',
    },
    {
      id: 2,
      title: 'Music Concert Live',
      peakViewers: 1900,
      avgViewers: 1500,
      duration: '2h 15m',
      engagement: 92,
      category: 'Música',
      region: 'EU',
    },
    {
      id: 3,
      title: 'Tech Talk Discussion',
      peakViewers: 1200,
      avgViewers: 950,
      duration: '1h 30m',
      engagement: 75,
      category: 'Tecnología',
      region: 'NA',
    },
    {
      id: 4,
      title: 'Cooking Show',
      peakViewers: 980,
      avgViewers: 750,
      duration: '1h 45m',
      engagement: 82,
      category: 'Entretenimiento',
      region: 'LATAM',
    },
    {
      id: 5,
      title: 'Art Workshop',
      peakViewers: 850,
      avgViewers: 600,
      duration: '2h 00m',
      engagement: 78,
      category: 'Educación',
      region: 'EU',
    },
  ];

  const streamMetrics = [
    { metric: 'Streams Totales', value: 156, change: '+23' },
    { metric: 'Horas Transmitidas', value: '450', change: '+35' },
    { metric: 'Espectadores Únicos', value: '23.8K', change: '+18%' },
    { metric: 'Engagement Promedio', value: '84%', change: '+5%' },
  ];

  const allStreams = [
    {
      id: 101,
      title: 'Curso de React Avanzado',
      category: 'Educación',
      date: '23 Ene 2026',
      views: 1250,
      likes: '98%',
      visibility: 'Publico',
    },
    {
      id: 102,
      title: 'Noche de Terror Indie',
      category: 'Drama',
      date: '22 Ene 2026',
      views: 3400,
      likes: '95%',
      visibility: 'Publico',
    },
    {
      id: 103,
      title: 'Speedrun Minecraft',
      category: 'Acción',
      date: '20 Ene 2026',
      views: 8900,
      likes: '99%',
      visibility: 'Publico',
    },
    {
      id: 104,
      title: 'Debate Tech: AI vs Humanos',
      category: 'Tecnología',
      date: '18 Ene 2026',
      views: 560,
      likes: '88%',
      visibility: 'Privado',
    },
    {
      id: 105,
      title: 'Clase de Cocina Italiana',
      category: 'Educación',
      date: '15 Ene 2026',
      views: 2100,
      likes: '96%',
      visibility: 'Publico',
    },
    {
      id: 106,
      title: 'Final de Temporada RPG',
      category: 'Acción',
      date: '12 Ene 2026',
      views: 4500,
      likes: '97%',
      visibility: 'Publico',
    },
    {
      id: 107,
      title: 'Podcast: Historias de Vida',
      category: 'Drama',
      date: '10 Ene 2026',
      views: 800,
      likes: '92%',
      visibility: 'Miembros',
    },
  ];

  const categories = ['Todos', 'Gaming', 'Música', 'Educación', 'Entretenimiento'];

  const filteredStreams =
    selectedCategory === 'Todos'
      ? allStreams
      : allStreams.filter((stream) => stream.category === selectedCategory);

  return (
    <div className="min-h-screen bg-black p-8 text-zinc-100">
      {' '}
      {/* Contenedor base añadido para fondo negro completo */}
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header Principal */}
        <div>
          <h1 className="text-3xl font-bold text-white">Análisis de Streams</h1>
          <p className="mt-1 text-zinc-400">Rendimiento de transmisiones en vivo</p>
        </div>

        {/* Metrics - Sección Superior */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {streamMetrics.map((metric) => (
            <div
              key={metric.metric}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors duration-300 hover:border-orange-500"
            >
              <p className="text-sm text-zinc-400">{metric.metric}</p>
              <p className="mt-2 text-2xl font-bold text-white">{metric.value}</p>
              <p className="mt-1 text-sm font-medium text-green-400">{metric.change}</p>
            </div>
          ))}
        </div>

        {/* Top Streams Section */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-6 text-xl font-bold text-white">Streams Más Exitosos</h2>
          {/* Eliminé 'space-y-3' porque rompe el grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {topStreams.map((stream, index) => (
              <div
                key={stream.id}
                className="flex flex-col rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-all duration-300 hover:scale-[1.02] hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/10"
              >
                {/* Header de la Card */}
                <div className="mb-4 flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-600/20 text-sm font-bold text-red-400">
                    {index + 1}
                  </div>
                  <p className="leading-tight font-semibold text-white">{stream.title}</p>
                </div>

                {/* Grid de Información (2 columnas para aprovechar el espacio vertical) */}
                <div className="grid grid-cols-2 gap-x-2 gap-y-4">
                  {/* Categoria */}
                  <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-pink-400" />
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase">Cat.</p>
                      <p className="text-sm font-medium text-white">{stream.category}</p>
                    </div>
                  </div>

                  {/* Región */}
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-cyan-400" />
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase">Región</p>
                      <p className="text-sm font-medium text-white">{stream.region}</p>
                    </div>
                  </div>

                  {/* Métricas Numéricas */}
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-blue-400" />
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase">Pico</p>
                      <p className="text-sm font-medium text-white">
                        {stream.peakViewers.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-400" />
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase">Prom.</p>
                      <p className="text-sm font-medium text-white">
                        {stream.avgViewers.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-400" />
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase">Duración</p>
                      <p className="text-sm font-medium text-white">{stream.duration}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Heart className="h-4 w-4 text-purple-400" />
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase">Eng.</p>
                      <p className="text-sm font-medium text-purple-400">{stream.engagement}%</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- NUEVA SECCIÓN: Catálogo Estilo YouTube Studio --- */}
        <div className="flex flex-col gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          {/* Header de la sección */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Contenido del canal</h2>
            {/* Barra de Búsqueda simple */}
            <div className="relative w-64">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Buscar streams..."
                className="w-full rounded-md border border-zinc-700 bg-zinc-900 py-2 pr-4 pl-10 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Filtros de Categoría */}
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-4">
            <Filter className="mr-2 h-4 w-4 text-zinc-400" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-zinc-100 text-zinc-900' // Estilo activo (blanco)
                    : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white' // Estilo inactivo
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Tabla de Contenido */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-400">
              <thead className="border-b border-zinc-800 text-xs text-zinc-500 uppercase">
                <tr>
                  <th className="w-10 px-4 py-3">
                    <input type="checkbox" className="rounded border-zinc-700 bg-zinc-800" />
                  </th>
                  <th className="px-4 py-3">Video / Stream</th>
                  <th className="px-4 py-3">Categoría</th>
                  <th className="px-4 py-3">Visibilidad</th>
                  <th className="px-4 py-3">Fecha</th>
                  <th className="px-4 py-3 text-right">Vistas</th>
                  <th className="px-4 py-3 text-right">Me gusta (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {filteredStreams.map((stream) => (
                  <tr key={stream.id} className="group hover:bg-zinc-800/40">
                    <td className="px-4 py-4">
                      <input type="checkbox" className="rounded border-zinc-700 bg-zinc-800" />
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-4">
                        {/* Placeholder de Thumbnail */}
                        <div className="flex h-16 w-28 shrink-0 items-center justify-center rounded bg-zinc-800 text-zinc-600">
                          <Radio className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="font-medium text-white group-hover:text-blue-400">
                            {stream.title}
                          </p>
                          <p className="mt-1 line-clamp-1 text-xs text-zinc-500">
                            Descripción corta del stream...
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center rounded-full bg-zinc-800 px-2.5 py-0.5 text-xs font-medium text-zinc-300">
                        {stream.category}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        {stream.visibility === 'Publico' ? (
                          <Globe className="h-4 w-4 text-green-500" />
                        ) : (
                          <Lock className="h-4 w-4 text-zinc-500" />
                        )}
                        <span>{stream.visibility}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col">
                        <span>{stream.date}</span>
                        <span className="text-xs text-zinc-600">Publicado</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right font-medium text-white">
                      {stream.views.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 text-right">{stream.likes}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mensaje si no hay resultados */}
            {filteredStreams.length === 0 && (
              <div className="flex h-40 flex-col items-center justify-center text-zinc-500">
                <Search className="mb-2 h-8 w-8 opacity-20" />
                <p>No se encontraron streams en esta categoría.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
