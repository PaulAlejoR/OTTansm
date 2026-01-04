'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useParams } from 'next/navigation';

const videos = [
  { id: 1, title: 'Video destacado del canal - Episodio 1', views: '125K', date: 'Hace 2 días', duration: '12:34', thumbnail: '🎬', likes: '4.5K' },
  { id: 2, title: 'Contenido exclusivo nuevo', views: '89K', date: 'Hace 5 días', duration: '8:21', thumbnail: '📹', likes: '3.2K' },
  { id: 3, title: 'Transmisión especial completa', views: '234K', date: 'Hace 1 semana', duration: '45:12', thumbnail: '🎬', likes: '8.1K' },
  { id: 4, title: 'Entrevista exclusiva con invitado especial', views: '156K', date: 'Hace 2 semanas', duration: '23:45', thumbnail: '🎤', likes: '5.7K' },
  { id: 5, title: 'Tutorial completo paso a paso', views: '78K', date: 'Hace 3 semanas', duration: '15:30', thumbnail: '🎬', likes: '2.9K' },
  { id: 6, title: 'Detrás de cámaras - Making Of', views: '92K', date: 'Hace 1 mes', duration: '18:45', thumbnail: '🎬', likes: '3.8K' },
  { id: 7, title: 'Resumen semanal de eventos', views: '165K', date: 'Hace 1 mes', duration: '32:15', thumbnail: '📰', likes: '6.2K' },
  { id: 8, title: 'Análisis y opiniones', views: '143K', date: 'Hace 1 mes', duration: '28:50', thumbnail: '📊', likes: '5.1K' },
  { id: 9, title: 'Especial 1 millón de suscriptores', views: '512K', date: 'Hace 2 meses', duration: '52:30', thumbnail: '🎉', likes: '21.5K' },
  { id: 10, title: 'Cobertura en vivo del evento', views: '287K', date: 'Hace 2 meses', duration: '1:15:20', thumbnail: '📹', likes: '12.3K' },
  { id: 11, title: 'Preguntas y respuestas con la audiencia', views: '198K', date: 'Hace 2 meses', duration: '42:10', thumbnail: '❓', likes: '8.7K' },
  { id: 12, title: 'Top 10 momentos del año', views: '425K', date: 'Hace 3 meses', duration: '38:25', thumbnail: '🏆', likes: '18.2K' },
];

export default function VideosPage() {
  const params = useParams();
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'oldest'>('recent');

  const sortedVideos = [...videos].sort((a, b) => {
    if (sortBy === 'popular') {
      const viewsA = parseInt(a.views.replace('K', '000').replace('M', '000000'));
      const viewsB = parseInt(b.views.replace('K', '000').replace('M', '000000'));
      return viewsB - viewsA;
    }
    if (sortBy === 'oldest') return a.id - b.id;
    return b.id - a.id; // recent
  });

  return (
    <main className="min-h-screen bg-black text-white pt-20">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Navigation back */}
        <Link
          href={`/canales/${params.canalId}`}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition mb-6"
        >
          ← Volver al canal
        </Link>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Videos del canal</h1>
            <p className="text-gray-400">{videos.length} videos disponibles</p>
          </div>

          {/* Sort dropdown */}
          <div className="flex gap-3">
            <button
              onClick={() => setSortBy('recent')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                sortBy === 'recent' ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
              }`}
            >
              Más recientes
            </button>
            <button
              onClick={() => setSortBy('popular')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                sortBy === 'popular' ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
              }`}
            >
              Más populares
            </button>
            <button
              onClick={() => setSortBy('oldest')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                sortBy === 'oldest' ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
              }`}
            >
              Más antiguos
            </button>
          </div>
        </div>

        {/* Videos Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sortedVideos.map((video) => (
            <div key={video.id} className="group cursor-pointer">
              <div className="relative aspect-video rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden mb-3">
                <div className="absolute inset-0 flex items-center justify-center text-5xl">
                  {video.thumbnail}
                </div>
                <div className="absolute bottom-2 right-2 bg-black/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold">
                  {video.duration}
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/90 rounded-full p-3 transform scale-90 group-hover:scale-100 transition-transform">
                    <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                </div>
              </div>
              <h3 className="font-semibold text-white group-hover:text-blue-400 transition line-clamp-2 mb-2">
                {video.title}
              </h3>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>{video.views} vistas</span>
                <span>•</span>
                <span>{video.date}</span>
              </div>
              <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                </svg>
                {video.likes}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
