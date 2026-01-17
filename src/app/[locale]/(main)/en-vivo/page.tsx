import Link from 'next/link';
import { ContentCard } from '@/components/ui/ContentCard';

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
    <main className="w-full min-h-full bg-[#0a0a0a] text-white">
      {/* Hero Section con gradiente */}
      <div className="relative overflow-hidden bg-gradient-to-br from-red-950 via-black to-black pt-20 sm:pt-24 pb-8 sm:pb-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(220,38,38,0.1),transparent_50%)]" />
        
        <div className="relative w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
          {/* Badge superior */}
          <div className="mb-4 sm:mb-6 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-red-600/20 border border-red-600/30 px-3 sm:px-4 py-1.5 sm:py-2 backdrop-blur-sm">
            <span className="flex h-1.5 w-1.5 sm:h-2 sm:w-2">
              <span className="animate-ping absolute inline-flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-red-500"></span>
            </span>
            <span className="text-xs sm:text-sm font-semibold text-red-400">EN VIVO AHORA</span>
          </div>

          <h1 className="mb-3 sm:mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Transmisiones <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">en Vivo</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl">Contenido en directo las 24 horas del día. No te pierdas ni un momento de acción.</p>
          
          {/* Estadísticas rápidas */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 max-w-2xl">
            <div className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-red-400">{liveStreams.length}</div>
              <div className="text-xs sm:text-sm text-gray-400">En vivo</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-400">45.2K</div>
              <div className="text-xs sm:text-sm text-gray-400">Espectadores</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-green-400">{scheduledStreams.length}</div>
              <div className="text-xs sm:text-sm text-gray-400">Programados</div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10">

        {/* Filtros */}
        <div className="mb-6 sm:mb-8 flex flex-wrap gap-2 sm:gap-3">
          <button className="rounded-full bg-red-600 px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white hover:bg-red-700">
            🔴 En vivo ahora
          </button>
          <Link 
            href="/en-vivo/programados"
            className="rounded-full bg-zinc-800 px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-gray-300 hover:bg-zinc-700"
          >
            📅 Programados
          </Link>
          <button className="rounded-full bg-zinc-800 px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-gray-300 hover:bg-zinc-700">
            🔥 Más vistos
          </button>
          <button className="rounded-full bg-zinc-800 px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-gray-300 hover:bg-zinc-700">
            ⭐ Destacados
          </button>
        </div>

        {/* Streams en vivo */}
        <section className="mb-8 sm:mb-10 md:mb-12">
          <h2 className="mb-4 sm:mb-6 text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 sm:h-3 sm:w-3">
              <span className="animate-ping absolute inline-flex h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-red-600"></span>
            </span>
            En vivo ahora ({liveStreams.length})
          </h2>

          <div className="grid gap-3 sm:gap-4 md:gap-5 lg:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {liveStreams.map((stream) => (
              <ContentCard
                key={stream.id}
                id={stream.id.toString()}
                title={stream.title}
                type="live"
                category={stream.category}
                views={stream.viewers}
                isLive={stream.isLive}
                customEmoji={stream.thumbnail}
                aspectRatio="video"
                showHoverInfo={true}
                showTypeIcon={false}
              />
            ))}
          </div>
        </section>

        {/* Próximas transmisiones */}
        <section>
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Próximas Transmisiones
            </h2>
            <Link 
              href="/en-vivo/programados"
              className="text-blue-500 hover:text-blue-400 text-xs sm:text-sm font-medium"
            >
              Ver todas →
            </Link>
          </div>

          <div className="grid gap-3 sm:gap-4 md:gap-5 lg:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {scheduledStreams.map((stream) => (
              <ContentCard
                key={stream.id}
                id={stream.id.toString()}
                title={stream.title}
                type="live"
                category={stream.category}
                customEmoji={stream.thumbnail}
                badge="PROGRAMADO"
                aspectRatio="video"
                showHoverInfo={true}
                showTypeIcon={false}
                description={stream.scheduledTime}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
