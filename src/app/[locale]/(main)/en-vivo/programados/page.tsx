import Link from 'next/link';

const scheduledStreams = [
  {
    id: 101,
    title: 'Evento Deportivo Especial',
    category: 'Deportes',
    scheduledTime: 'Hoy a las 20:00',
    duration: '2 horas',
    description: 'Transmisión especial del gran evento deportivo del año',
    thumbnail: '🏆',
    date: '04 Ene 2026',
  },
  {
    id: 102,
    title: 'Estreno de Serie',
    category: 'Series',
    scheduledTime: 'Mañana a las 21:00',
    duration: '1 hora',
    description: 'Estreno exclusivo del primer episodio de la nueva temporada',
    thumbnail: '📺',
    date: '05 Ene 2026',
  },
  {
    id: 103,
    title: 'Concierto en Vivo',
    category: 'Música',
    scheduledTime: 'Vie a las 22:00',
    duration: '3 horas',
    description: 'Concierto especial con artistas internacionales',
    thumbnail: '🎸',
    date: '10 Ene 2026',
  },
  {
    id: 104,
    title: 'Conferencia de Prensa',
    category: 'Noticias',
    scheduledTime: 'Lun a las 10:00',
    duration: '1.5 horas',
    description: 'Conferencia de prensa con anuncios importantes',
    thumbnail: '📰',
    date: '06 Ene 2026',
  },
  {
    id: 105,
    title: 'Show de Comedia',
    category: 'Entretenimiento',
    scheduledTime: 'Sáb a las 21:00',
    duration: '2 horas',
    description: 'Stand-up comedy con los mejores comediantes',
    thumbnail: '😂',
    date: '11 Ene 2026',
  },
  {
    id: 106,
    title: 'Documental Especial',
    category: 'Documentales',
    scheduledTime: 'Dom a las 19:00',
    duration: '1 hora',
    description: 'Documental sobre naturaleza y vida salvaje',
    thumbnail: '🌍',
    date: '12 Ene 2026',
  },
  {
    id: 107,
    title: 'Programa Infantil',
    category: 'Infantil',
    scheduledTime: 'Sáb a las 10:00',
    duration: '1 hora',
    description: 'Programa educativo y entretenido para niños',
    thumbnail: '👶',
    date: '11 Ene 2026',
  },
  {
    id: 108,
    title: 'Debate Político',
    category: 'Noticias',
    scheduledTime: 'Mié a las 20:00',
    duration: '2.5 horas',
    description: 'Debate sobre temas de actualidad política',
    thumbnail: '🗣️',
    date: '08 Ene 2026',
  },
];

export default function ProgramadosPage() {
  return (
    <main className="min-h-screen bg-black px-4 py-8 pt-24 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/en-vivo"
            className="mb-4 inline-flex items-center text-blue-500 hover:text-blue-400"
          >
            ← Volver a transmisiones en vivo
          </Link>
          <h1 className="mb-2 text-4xl font-bold text-white">Transmisiones Programadas</h1>
          <p className="text-lg text-gray-400">Próximos eventos y transmisiones en directo</p>
        </div>

        {/* Filtros */}
        <div className="mb-8 flex flex-wrap gap-3">
          <button className="rounded-full bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700">
            📅 Todas
          </button>
          <button className="rounded-full bg-zinc-800 px-6 py-2 text-sm font-medium text-gray-300 hover:bg-zinc-700">
            Hoy
          </button>
          <button className="rounded-full bg-zinc-800 px-6 py-2 text-sm font-medium text-gray-300 hover:bg-zinc-700">
            Esta semana
          </button>
          <button className="rounded-full bg-zinc-800 px-6 py-2 text-sm font-medium text-gray-300 hover:bg-zinc-700">
            Este mes
          </button>
        </div>

        {/* Grid de transmisiones programadas */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {scheduledStreams.map((stream) => (
            <div
              key={stream.id}
              className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 transition-colors hover:border-blue-600"
            >
              {/* Thumbnail */}
              <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-blue-900 to-zinc-900">
                <span className="text-6xl">{stream.thumbnail}</span>

                {/* Badge Programado */}
                <div className="absolute top-2 left-2 flex items-center gap-1 rounded bg-blue-600 px-2 py-1 text-xs font-bold text-white">
                  📅 PROGRAMADO
                </div>

                {/* Fecha */}
                <div className="absolute top-2 right-2 rounded bg-black/80 px-2 py-1 text-xs font-medium text-white">
                  {stream.date}
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="mb-2 line-clamp-2 font-semibold text-white">{stream.title}</h3>
                <p className="mb-3 text-sm text-gray-400">{stream.category}</p>

                <div className="mb-4 space-y-2">
                  <p className="flex items-center gap-1 text-sm font-medium text-blue-400">
                    🕐 {stream.scheduledTime}
                  </p>
                  <p className="flex items-center gap-1 text-sm text-gray-500">
                    ⏱️ Duración: {stream.duration}
                  </p>
                </div>

                <p className="mb-4 line-clamp-2 text-xs text-gray-500">{stream.description}</p>

                <button className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700">
                  🔔 Recordar
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Sección de calendario */}
        <section className="mt-12 rounded-lg bg-zinc-900 p-6">
          <h2 className="mb-4 text-2xl font-bold text-white">Calendario de Transmisiones</h2>
          <p className="mb-4 text-gray-400">
            Activa las notificaciones para recibir recordatorios de tus transmisiones favoritas
          </p>
          <button className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-700">
            🔔 Activar Notificaciones
          </button>
        </section>
      </div>
    </main>
  );
}
