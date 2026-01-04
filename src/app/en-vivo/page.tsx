import Link from 'next/link';

const liveStreams = [
  { 
    id: 1, 
    title: 'Noticias en Vivo 24/7', 
    category: 'Noticias',
    viewers: '12.5K',
    thumbnail: '📰',
    isLive: true
  },
  { 
    id: 2, 
    title: 'Deportes - Partido en Vivo', 
    category: 'Deportes',
    viewers: '8.3K',
    thumbnail: '⚽',
    isLive: true
  },
  { 
    id: 3, 
    title: 'Show de Entretenimiento', 
    category: 'Entretenimiento',
    viewers: '5.7K',
    thumbnail: '🎭',
    isLive: true
  },
  { 
    id: 4, 
    title: 'Canal Musical en Vivo', 
    category: 'Música',
    viewers: '4.2K',
    thumbnail: '🎵',
    isLive: true
  },
  { 
    id: 5, 
    title: 'Programa de Cocina', 
    category: 'Variedades',
    viewers: '3.8K',
    thumbnail: '👨‍🍳',
    isLive: true
  },
  { 
    id: 6, 
    title: 'Cobertura Especial', 
    category: 'Especiales',
    viewers: '6.1K',
    thumbnail: '⭐',
    isLive: true
  },
  { 
    id: 7, 
    title: 'Talk Show Nocturno', 
    category: 'Entretenimiento',
    viewers: '2.9K',
    thumbnail: '🎤',
    isLive: true
  },
  { 
    id: 8, 
    title: 'Documental en Vivo', 
    category: 'Documentales',
    viewers: '1.8K',
    thumbnail: '📚',
    isLive: true
  },
];

const scheduledStreams = [
  { 
    id: 101, 
    title: 'Evento Deportivo Especial', 
    category: 'Deportes',
    scheduledTime: 'Hoy a las 20:00',
    thumbnail: '🏆'
  },
  { 
    id: 102, 
    title: 'Estreno de Serie', 
    category: 'Series',
    scheduledTime: 'Mañana a las 21:00',
    thumbnail: '📺'
  },
  { 
    id: 103, 
    title: 'Concierto en Vivo', 
    category: 'Música',
    scheduledTime: 'Vie a las 22:00',
    thumbnail: '🎸'
  },
];

export default function EnVivoPage() {
  return (
    <main className="min-h-screen bg-black text-white px-4 py-8 pt-24">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-white">Transmisiones en Vivo</h1>
          <p className="text-lg text-gray-400">Contenido en directo las 24 horas</p>
        </div>

        {/* Filtros */}
        <div className="mb-8 flex flex-wrap gap-3">
          <button className="rounded-full bg-red-600 px-6 py-2 text-sm font-medium text-white hover:bg-red-700">
            🔴 En vivo ahora
          </button>
          <Link 
            href="/en-vivo/programados"
            className="rounded-full bg-zinc-800 px-6 py-2 text-sm font-medium text-gray-300 hover:bg-zinc-700"
          >
            📅 Programados
          </Link>
          <button className="rounded-full bg-zinc-800 px-6 py-2 text-sm font-medium text-gray-300 hover:bg-zinc-700">
            🔥 Más vistos
          </button>
          <button className="rounded-full bg-zinc-800 px-6 py-2 text-sm font-medium text-gray-300 hover:bg-zinc-700">
            ⭐ Destacados
          </button>
        </div>

        {/* Streams en vivo */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-white flex items-center gap-2">
            <span className="flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
            </span>
            En vivo ahora ({liveStreams.length})
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {liveStreams.map((stream) => (
              <Link
                key={stream.id}
                href={`/en-vivo/${stream.id}`}
                className="group overflow-hidden rounded-lg bg-zinc-900 transition-all hover:scale-105 hover:bg-zinc-800"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video bg-gradient-to-br from-red-900 to-zinc-900 flex items-center justify-center">
                  <span className="text-6xl">{stream.thumbnail}</span>
                  
                  {/* Badge LIVE */}
                  <div className="absolute top-2 left-2 flex items-center gap-1 rounded bg-red-600 px-2 py-1 text-xs font-bold text-white">
                    <span className="flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-white opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                    </span>
                    EN VIVO
                  </div>

                  {/* Viewers */}
                  <div className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs font-medium text-white flex items-center gap-1">
                    👁️ {stream.viewers}
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="mb-2 font-semibold text-white group-hover:text-red-400 line-clamp-2">
                    {stream.title}
                  </h3>
                  <p className="text-sm text-gray-400">{stream.category}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Próximas transmisiones */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">
              Próximas Transmisiones
            </h2>
            <Link 
              href="/en-vivo/programados"
              className="text-blue-500 hover:text-blue-400 text-sm font-medium"
            >
              Ver todas →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {scheduledStreams.map((stream) => (
              <div
                key={stream.id}
                className="overflow-hidden rounded-lg bg-zinc-900 border border-zinc-800"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video bg-gradient-to-br from-blue-900 to-zinc-900 flex items-center justify-center">
                  <span className="text-6xl">{stream.thumbnail}</span>
                  
                  {/* Badge Programado */}
                  <div className="absolute top-2 left-2 rounded bg-blue-600 px-2 py-1 text-xs font-bold text-white">
                    📅 PROGRAMADO
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="mb-2 font-semibold text-white line-clamp-2">
                    {stream.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-2">{stream.category}</p>
                  <p className="text-sm text-blue-400 font-medium">🕐 {stream.scheduledTime}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
