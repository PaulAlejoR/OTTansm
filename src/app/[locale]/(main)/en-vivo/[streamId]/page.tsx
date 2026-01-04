import Link from 'next/link';
import { notFound } from 'next/navigation';

const liveStreams: Record<string, any> = {
  '1': {
    id: '1',
    title: 'Noticias en Vivo 24/7',
    category: 'Noticias',
    viewers: '12.5K',
    description: 'Mantente informado con nuestra cobertura continua de noticias nacionales e internacionales.',
    thumbnail: '📰',
  },
  '2': {
    id: '2',
    title: 'Deportes - Partido en Vivo',
    category: 'Deportes',
    viewers: '8.3K',
    description: 'Disfruta de la transmisión en vivo del partido más esperado de la temporada.',
    thumbnail: '⚽',
  },
  '3': {
    id: '3',
    title: 'Show de Entretenimiento',
    category: 'Entretenimiento',
    viewers: '5.7K',
    description: 'El mejor entretenimiento con invitados especiales y sorpresas.',
    thumbnail: '🎭',
  },
  '4': {
    id: '4',
    title: 'Canal Musical en Vivo',
    category: 'Música',
    viewers: '4.2K',
    description: 'Los mejores éxitos musicales sin parar, las 24 horas del día.',
    thumbnail: '🎵',
  },
  '5': {
    id: '5',
    title: 'Programa de Cocina',
    category: 'Variedades',
    viewers: '3.8K',
    description: 'Aprende las mejores recetas con nuestros chefs profesionales.',
    thumbnail: '👨‍🍳',
  },
  '6': {
    id: '6',
    title: 'Cobertura Especial',
    category: 'Especiales',
    viewers: '6.1K',
    description: 'Evento especial con cobertura exclusiva en vivo.',
    thumbnail: '⭐',
  },
  '7': {
    id: '7',
    title: 'Talk Show Nocturno',
    category: 'Entretenimiento',
    viewers: '2.9K',
    description: 'Conversaciones nocturnas con los mejores invitados del momento.',
    thumbnail: '🎤',
  },
  '8': {
    id: '8',
    title: 'Documental en Vivo',
    category: 'Documentales',
    viewers: '1.8K',
    description: 'Explora el mundo con nuestros documentales en tiempo real.',
    thumbnail: '📚',
  },
};

const relatedStreams = [
  { id: 2, title: 'Deportes - Partido en Vivo', viewers: '8.3K', thumbnail: '⚽' },
  { id: 3, title: 'Show de Entretenimiento', viewers: '5.7K', thumbnail: '🎭' },
  { id: 6, title: 'Cobertura Especial', viewers: '6.1K', thumbnail: '⭐' },
];

export default async function StreamPage({ params }: { params: Promise<{ streamId: string; locale: string }> }) {
  const { streamId } = await params;
  const stream = liveStreams[streamId];

  if (!stream) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-950 to-black text-white pt-20">
      <div className="mx-auto max-w-[1800px] px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* Video Player y detalles */}
          <div>
            {/* Video Player */}
            <div className="relative mb-4 aspect-video overflow-hidden rounded-2xl bg-gradient-to-br from-red-950 via-zinc-900 to-black border border-zinc-800 shadow-2xl">
              {/* Animated background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(239,68,68,0.15),transparent_60%)] animate-pulse" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-red-600/20 rounded-full blur-3xl animate-pulse" />
                  <span className="relative text-9xl drop-shadow-2xl transform hover:scale-110 transition-transform duration-300">{stream.thumbnail}</span>
                </div>
              </div>

              {/* Badge LIVE mejorado */}
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 via-red-500 to-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-2xl shadow-red-600/50 border border-red-400/20 backdrop-blur-sm">
                <span className="flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-2.5 w-2.5 rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
                </span>
                EN VIVO
              </div>

              {/* Viewers mejorado */}
              <div className="absolute top-4 right-4 rounded-xl bg-black/80 backdrop-blur-md px-4 py-2.5 text-sm font-medium text-white flex items-center gap-2 border border-white/10 shadow-xl">
                <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold">{stream.viewers}</span>
                <span className="text-gray-400">espectadores</span>
              </div>

              {/* Controls overlay mejorado */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6 opacity-0 hover:opacity-100 transition-opacity duration-300">
                {/* Progress bar */}
                <div className="mb-4">
                  <div className="h-1.5 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
                    <div className="h-full bg-gradient-to-r from-red-600 to-red-400 w-3/5 rounded-full shadow-lg shadow-red-600/50" />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button className="group relative text-white hover:text-red-400 transition transform hover:scale-110">
                      <div className="absolute inset-0 bg-red-600/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                      <svg className="relative w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </button>
                    
                    <button className="text-white hover:text-red-400 transition transform hover:scale-110">
                      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                      </svg>
                    </button>

                    <span className="text-sm font-medium text-white/90">EN VIVO</span>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <button className="text-white hover:text-red-400 transition transform hover:scale-110" title="Calidad">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                      </svg>
                    </button>
                    
                    <button className="text-white hover:text-red-400 transition transform hover:scale-110" title="Subtítulos">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </button>
                    
                    <button className="text-white hover:text-red-400 transition transform hover:scale-110" title="Pantalla completa">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Stream Info mejorado */}
            <div className="rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-950 p-6 mb-4 border border-zinc-800 shadow-xl">
              <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
                <div className="flex-1 min-w-0">
                  <h1 className="mb-3 text-3xl font-bold text-white leading-tight">{stream.title}</h1>
                  <div className="flex items-center gap-4 text-gray-400 flex-wrap">
                    <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-zinc-800 to-zinc-700 px-4 py-2 text-sm font-medium text-white border border-zinc-600">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      {stream.category}
                    </span>
                    <span className="flex items-center gap-2 text-sm">
                      <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                      <span className="font-semibold">{stream.viewers}</span>
                      <span className="text-gray-500">viendo ahora</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-sm">
                      <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-green-400 font-medium">En directo</span>
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <button className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-red-600 to-red-500 px-5 py-2.5 text-sm font-semibold text-white hover:from-red-700 hover:to-red-600 transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:scale-105">
                    <span className="relative z-10 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                      </svg>
                      Seguir
                    </span>
                  </button>
                  <button className="rounded-xl bg-zinc-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-700 transition-all border border-zinc-700 hover:border-zinc-600 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                    </svg>
                    Notificar
                  </button>
                  <button className="rounded-xl bg-zinc-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-700 transition-all border border-zinc-700 hover:border-zinc-600 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    Compartir
                  </button>
                </div>
              </div>

              <div className="border-t border-zinc-800 pt-4">
                <p className="text-gray-300 leading-relaxed">{stream.description}</p>
              </div>
            </div>

            {/* Chat Section (visible en móvil) */}
            <div className="lg:hidden rounded-lg bg-zinc-900 p-4 mb-4">
              <h3 className="mb-4 text-lg font-bold text-white">Chat en Vivo</h3>
              <div className="space-y-3 mb-4 h-64 overflow-y-auto">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="flex gap-2">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-purple-500 flex items-center justify-center text-xs font-bold">
                      U{i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-white">Usuario{i + 1}</span>
                        <span className="text-xs text-gray-500">Hace {i + 1}min</span>
                      </div>
                      <p className="text-sm text-gray-300">¡Excelente contenido! 🔥</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Escribe un mensaje..."
                  className="flex-1 rounded-lg bg-zinc-800 border border-zinc-700 px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
                />
                <button className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition">
                  Enviar
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar - Chat y streams relacionados */}
          <div className="hidden lg:block space-y-6">
            {/* Chat en vivo */}
            <div className="rounded-lg bg-zinc-900 p-4 sticky top-24">
              <h3 className="mb-4 text-lg font-bold text-white flex items-center justify-between">
                Chat en Vivo
                <span className="text-xs font-normal text-gray-400">{stream.viewers} activos</span>
              </h3>

              <div className="space-y-3 mb-4 h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-zinc-800">
                {[...Array(15)].map((_, i) => (
                  <div key={i} className="flex gap-2 group hover:bg-zinc-800 p-2 rounded transition">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-purple-500 flex items-center justify-center text-xs font-bold">
                      U{i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-white truncate">Usuario{i + 1}</span>
                        <span className="text-xs text-gray-500 flex-shrink-0">Hace {i + 1}min</span>
                      </div>
                      <p className="text-sm text-gray-300 break-words">
                        {i % 3 === 0 ? '¡Excelente contenido! 🔥' : i % 3 === 1 ? 'Me encanta este stream 👏' : '¡Saludos a todos! 👋'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Escribe un mensaje..."
                  className="flex-1 rounded-lg bg-zinc-800 border border-zinc-700 px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
                />
                <button className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition">
                  💬
                </button>
              </div>
            </div>

            {/* Streams relacionados */}
            <div className="rounded-lg bg-zinc-900 p-4">
              <h3 className="mb-4 text-lg font-bold text-white">También en vivo</h3>
              <div className="space-y-3">
                {relatedStreams.filter(s => s.id.toString() !== streamId).map((related) => (
                  <Link
                    key={related.id}
                    href={`/en-vivo/${related.id}`}
                    className="flex gap-3 group hover:bg-zinc-800 p-2 rounded transition"
                  >
                    <div className="relative flex-shrink-0 w-32 h-20 rounded overflow-hidden bg-gradient-to-br from-red-900 to-zinc-900">
                      <div className="absolute inset-0 flex items-center justify-center text-3xl">
                        {related.thumbnail}
                      </div>
                      <div className="absolute top-1 left-1 flex items-center gap-1 rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        <span className="flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-1.5 w-1.5 rounded-full bg-white opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
                        </span>
                        LIVE
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-white group-hover:text-red-400 line-clamp-2 mb-1">
                        {related.title}
                      </h4>
                      <p className="text-xs text-gray-400 flex items-center gap-1">
                        👁️ {related.viewers}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Volver */}
        <div className="mt-6">
          <Link
            href="/en-vivo"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition"
          >
            ← Volver a transmisiones en vivo
          </Link>
        </div>
      </div>
    </main>
  );
}
