'use client';

import Link from 'next/link';
import { useState } from 'react';

const scheduledStreams = [
  {
    id: 101,
    title: 'Evento Deportivo Especial - Final de Copa',
    category: 'Deportes',
    date: '2026-01-05',
    time: '20:00',
    duration: '3 horas',
    description: 'Transmisión en vivo de la gran final de copa con análisis pre y post partido.',
    thumbnail: '🏆',
    estimatedViewers: '15K+',
  },
  {
    id: 102,
    title: 'Estreno de Serie - Episodio Piloto',
    category: 'Series',
    date: '2026-01-06',
    time: '21:00',
    duration: '1.5 horas',
    description: 'No te pierdas el estreno mundial de la serie más esperada del año.',
    thumbnail: '📺',
    estimatedViewers: '10K+',
  },
  {
    id: 103,
    title: 'Concierto en Vivo - Banda Internacional',
    category: 'Música',
    date: '2026-01-08',
    time: '22:00',
    duration: '2 horas',
    description: 'Concierto exclusivo con los mejores éxitos en vivo.',
    thumbnail: '🎸',
    estimatedViewers: '8K+',
  },
  {
    id: 104,
    title: 'Debate Político Nacional',
    category: 'Noticias',
    date: '2026-01-09',
    time: '19:00',
    duration: '2.5 horas',
    description: 'Debate en vivo con los principales líderes políticos.',
    thumbnail: '🎙️',
    estimatedViewers: '12K+',
  },
  {
    id: 105,
    title: 'Show de Comedia Stand-up',
    category: 'Entretenimiento',
    date: '2026-01-10',
    time: '21:30',
    duration: '1 hora',
    description: 'Los mejores comediantes en un show exclusivo.',
    thumbnail: '😂',
    estimatedViewers: '6K+',
  },
  {
    id: 106,
    title: 'Documental: Vida Salvaje en África',
    category: 'Documentales',
    date: '2026-01-11',
    time: '20:00',
    duration: '1.5 horas',
    description: 'Explora la vida salvaje africana con imágenes en 4K.',
    thumbnail: '🦁',
    estimatedViewers: '4K+',
  },
  {
    id: 107,
    title: 'Maratón de Películas Clásicas',
    category: 'Películas',
    date: '2026-01-12',
    time: '18:00',
    duration: '6 horas',
    description: 'Disfruta de las mejores películas clásicas sin interrupciones.',
    thumbnail: '🎬',
    estimatedViewers: '7K+',
  },
  {
    id: 108,
    title: 'Festival de Cultura y Arte',
    category: 'Cultura',
    date: '2026-01-13',
    time: '16:00',
    duration: '4 horas',
    description: 'Celebración de arte, música y cultura tradicional.',
    thumbnail: '🎨',
    estimatedViewers: '5K+',
  },
];

export default function ProgramadosPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [reminderIds, setReminderIds] = useState<number[]>([]);

  const categories = ['Todas', 'Deportes', 'Series', 'Música', 'Noticias', 'Entretenimiento', 'Documentales', 'Películas', 'Cultura'];

  const filteredStreams = selectedCategory === 'Todas'
    ? scheduledStreams
    : scheduledStreams.filter(stream => stream.category === selectedCategory);

  const toggleReminder = (id: number) => {
    setReminderIds(prev =>
      prev.includes(id)
        ? prev.filter(rid => rid !== id)
        : [...prev, id]
    );
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return 'Hoy';
    if (date.toDateString() === tomorrow.toDateString()) return 'Mañana';

    return date.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  return (
    <main className="min-h-screen bg-black text-white px-4 py-8 pt-24">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/en-vivo"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition mb-4"
          >
            ← Volver a En Vivo
          </Link>
          <h1 className="mb-2 text-4xl font-bold text-white">Transmisiones Programadas</h1>
          <p className="text-lg text-gray-400">Próximos eventos y transmisiones especiales</p>
        </div>

        {/* Filtros de categoría */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-6 py-2 text-sm font-medium transition ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Estadísticas */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-gradient-to-br from-blue-900/50 to-zinc-900 p-6 border border-blue-800">
            <div className="text-3xl font-bold text-white mb-1">{filteredStreams.length}</div>
            <div className="text-sm text-gray-400">Eventos Programados</div>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-purple-900/50 to-zinc-900 p-6 border border-purple-800">
            <div className="text-3xl font-bold text-white mb-1">{reminderIds.length}</div>
            <div className="text-sm text-gray-400">Recordatorios Activos</div>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-green-900/50 to-zinc-900 p-6 border border-green-800">
            <div className="text-3xl font-bold text-white mb-1">En breve</div>
            <div className="text-sm text-gray-400">Próximo: Hoy a las {scheduledStreams[0].time}</div>
          </div>
        </div>

        {/* Lista de streams programados */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">
              {selectedCategory === 'Todas' ? 'Todos los eventos' : selectedCategory} ({filteredStreams.length})
            </h2>
            <div className="flex gap-2">
              <button className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 transition">
                📅 Vista calendario
              </button>
              <button className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 transition">
                ⚙️ Filtros
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredStreams.map((stream) => (
              <div
                key={stream.id}
                className="group overflow-hidden rounded-lg bg-zinc-900 border border-zinc-800 hover:border-blue-700 transition-all"
              >
                <div className="flex flex-col sm:flex-row gap-4 p-4">
                  {/* Thumbnail */}
                  <div className="relative flex-shrink-0 w-full sm:w-64 aspect-video rounded-lg bg-gradient-to-br from-blue-900 to-zinc-900 flex items-center justify-center overflow-hidden">
                    <span className="text-6xl">{stream.thumbnail}</span>

                    {/* Badge Programado */}
                    <div className="absolute top-2 left-2 rounded bg-blue-600 px-2 py-1 text-xs font-bold text-white flex items-center gap-1">
                      <span>📅</span> PROGRAMADO
                    </div>

                    {/* Estimación de viewers */}
                    <div className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs font-medium text-white">
                      ~{stream.estimatedViewers} esperados
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition line-clamp-2">
                          {stream.title}
                        </h3>
                        <button
                          onClick={() => toggleReminder(stream.id)}
                          className={`flex-shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition ${
                            reminderIds.includes(stream.id)
                              ? 'bg-green-600 text-white hover:bg-green-700'
                              : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
                          }`}
                        >
                          {reminderIds.includes(stream.id) ? '✓ Recordatorio activado' : '🔔 Recordar'}
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="rounded-full bg-blue-900/50 border border-blue-700 px-3 py-1 text-xs font-medium text-blue-300">
                          {stream.category}
                        </span>
                        <span className="text-sm text-gray-400 flex items-center gap-1">
                          📅 {formatDate(stream.date)}
                        </span>
                        <span className="text-sm text-gray-400 flex items-center gap-1">
                          🕐 {stream.time}
                        </span>
                        <span className="text-sm text-gray-400 flex items-center gap-1">
                          ⏱️ {stream.duration}
                        </span>
                      </div>

                      <p className="text-sm text-gray-300 line-clamp-2">{stream.description}</p>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <button className="flex-1 sm:flex-initial rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700 transition">
                        Ver detalles
                      </button>
                      <button className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 transition">
                        📤 Compartir
                      </button>
                      <button className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 transition">
                        ➕ Añadir a calendario
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Calendario visual (próximamente) */}
        <section className="rounded-lg bg-zinc-900 border border-zinc-800 p-8 text-center">
          <div className="text-5xl mb-4">📅</div>
          <h3 className="text-xl font-bold text-white mb-2">Vista de Calendario</h3>
          <p className="text-gray-400 mb-4">Visualiza todos los eventos programados en un calendario interactivo</p>
          <button className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700 transition">
            Próximamente
          </button>
        </section>
      </div>
    </main>
  );
}
