import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Channel {
  id: string;
  name: string;
  logo: string;
  cover: string;
  verified: boolean;
  subscribers: string;
  videos: number;
  description: string;
  joined: string;
  totalViews: string;
}

const channelsData: Record<string, Channel> = {
  'anesma': {
    id: 'anesma',
    name: 'ANESMA TV',
    logo: '🎬',
    cover: 'from-red-600 to-orange-600',
    verified: true,
    subscribers: '2.5M',
    videos: 1243,
    description: 'Canal oficial de ANESMA con contenido exclusivo de entretenimiento, noticias y más.',
    joined: 'Febrero 2020',
    totalViews: '458M',
  },
  'noticias-hoy': {
    id: 'noticias-hoy',
    name: 'Noticias Hoy',
    logo: '📰',
    cover: 'from-blue-600 to-cyan-600',
    verified: true,
    subscribers: '1.8M',
    videos: 3456,
    description: 'Las noticias más importantes del día con cobertura 24/7.',
    joined: 'Enero 2019',
    totalViews: '325M',
  },
  'deportes-total': {
    id: 'deportes-total',
    name: 'Deportes Total',
    logo: '⚽',
    cover: 'from-green-600 to-emerald-600',
    verified: true,
    subscribers: '3.2M',
    videos: 2187,
    description: 'Toda la acción deportiva en un solo lugar. Fútbol, básquet, tenis y más.',
    joined: 'Marzo 2019',
    totalViews: '672M',
  },
  'cultura-arte': {
    id: 'cultura-arte',
    name: 'Cultura y Arte',
    logo: '🎨',
    cover: 'from-purple-600 to-pink-600',
    verified: true,
    subscribers: '890K',
    videos: 567,
    description: 'Explora el mundo del arte y la cultura. Exposiciones, entrevistas y más.',
    joined: 'Junio 2020',
    totalViews: '145M',
  },
  'cocina-creativa': {
    id: 'cocina-creativa',
    name: 'Cocina Creativa',
    logo: '👨‍🍳',
    cover: 'from-yellow-600 to-orange-600',
    verified: true,
    subscribers: '1.5M',
    videos: 892,
    description: 'Las mejores recetas y técnicas culinarias de chefs profesionales.',
    joined: 'Agosto 2019',
    totalViews: '289M',
  },
  'tech-innovacion': {
    id: 'tech-innovacion',
    name: 'Tech e Innovación',
    logo: '💻',
    cover: 'from-indigo-600 to-blue-600',
    verified: true,
    subscribers: '2.1M',
    videos: 1654,
    description: 'Lo último en tecnología y gadgets. Reviews, tutoriales y noticias tech.',
    joined: 'Abril 2019',
    totalViews: '523M',
  },
  'naturaleza-vida': {
    id: 'naturaleza-vida',
    name: 'Naturaleza y Vida',
    logo: '🌿',
    cover: 'from-green-600 to-teal-600',
    verified: true,
    subscribers: '1.2M',
    videos: 432,
    description: 'Descubre las maravillas del mundo natural y la vida silvestre.',
    joined: 'Mayo 2020',
    totalViews: '234M',
  },
  'cine-clasico': {
    id: 'cine-clasico',
    name: 'Cine Clásico',
    logo: '🎞️',
    cover: 'from-amber-600 to-red-600',
    verified: true,
    subscribers: '950K',
    videos: 789,
    description: 'Las mejores películas de todos los tiempos. Cine de oro y clásicos.',
    joined: 'Noviembre 2019',
    totalViews: '198M',
  },
  'musica-latina': {
    id: 'musica-latina',
    name: 'Música Latina',
    logo: '🎵',
    cover: 'from-rose-600 to-pink-600',
    verified: true,
    subscribers: '2.8M',
    videos: 2341,
    description: 'Los mejores éxitos de la música latina. Videos, conciertos y más.',
    joined: 'Enero 2019',
    totalViews: '789M',
  },
  'kids-zone': {
    id: 'kids-zone',
    name: 'Kids Zone',
    logo: '🧸',
    cover: 'from-cyan-600 to-blue-600',
    verified: true,
    subscribers: '1.6M',
    videos: 1876,
    description: 'Contenido educativo y entretenido para niños de todas las edades.',
    joined: 'Julio 2020',
    totalViews: '412M',
  },
  'historia-mundo': {
    id: 'historia-mundo',
    name: 'Historia del Mundo',
    logo: '📚',
    cover: 'from-slate-600 to-zinc-600',
    verified: true,
    subscribers: '780K',
    videos: 345,
    description: 'Viaja a través del tiempo y descubre la historia de la humanidad.',
    joined: 'Septiembre 2020',
    totalViews: '156M',
  },
  'salud-bienestar': {
    id: 'salud-bienestar',
    name: 'Salud y Bienestar',
    logo: '💪',
    cover: 'from-lime-600 to-green-600',
    verified: false,
    subscribers: '1.3M',
    videos: 1123,
    description: 'Tips y consejos para una vida saludable. Fitness, nutrición y bienestar.',
    joined: 'Octubre 2020',
    totalViews: '267M',
  },
};

const recentVideos = [
  { id: 1, title: 'Video destacado del canal', views: '125K', duration: '12:34', thumbnail: '🎥' },
  { id: 2, title: 'Contenido exclusivo nuevo', views: '89K', duration: '8:21', thumbnail: '📹' },
  { id: 3, title: 'Transmisión especial', views: '234K', duration: '45:12', thumbnail: '🎬' },
  { id: 4, title: 'Entrevista exclusiva', views: '156K', duration: '23:45', thumbnail: '🎤' },
];

export default async function CanalPage({ params }: { params: Promise<{ canalId: string; locale: string }> }) {
  const { canalId } = await params;
  const channel = channelsData[canalId];

  if (!channel) {
    notFound();
  }

  return (
    <main className="w-full min-h-full bg-[#0a0a0a] text-white pt-16 sm:pt-20">
      {/* Cover Banner */}
      <div className={`relative h-40 sm:h-48 md:h-56 lg:h-64 bg-gradient-to-r ${channel.cover}`}>
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
        {/* Channel Header */}
        <div className="relative -mt-12 sm:-mt-14 md:-mt-16 lg:-mt-20 mb-6 sm:mb-8">
          <div className="flex flex-col md:flex-row gap-4 sm:gap-6 items-start md:items-end">
            {/* Channel Logo */}
            <div className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full bg-zinc-900 border-2 sm:border-3 md:border-4 border-[#0a0a0a] flex items-center justify-center text-4xl sm:text-5xl md:text-6xl shadow-2xl">
              {channel.logo}
            </div>

            {/* Channel Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">{channel.name}</h1>
                {channel.verified && (
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4 text-xs sm:text-sm md:text-base text-gray-400 mb-3 sm:mb-4">
                <span className="font-semibold text-white">{channel.subscribers} suscriptores</span>
                <span className="hidden sm:inline">•</span>
                <span>{channel.videos} videos</span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden md:inline">{channel.totalViews} visualizaciones</span>
                <span className="hidden lg:inline">•</span>
                <span className="hidden lg:inline">Se unió en {channel.joined}</span>
              </div>

              <p className="text-sm sm:text-base text-gray-300 mb-4 sm:mb-6 max-w-3xl">{channel.description}</p>

              <div className="flex flex-wrap gap-2 sm:gap-3">
                <button className="px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl bg-red-600 text-white text-sm sm:text-base font-semibold hover:bg-red-700 transition-all hover:scale-105 flex items-center gap-1.5 sm:gap-2 shadow-lg shadow-red-600/30">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                  Suscribirse
                </button>
                <button className="px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl bg-zinc-800 text-white text-sm sm:text-base font-semibold hover:bg-zinc-700 transition-all border border-zinc-700 flex items-center gap-1.5 sm:gap-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                  </svg>
                  <span className="hidden sm:inline">Notificar</span>
                </button>
                <button className="px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl bg-zinc-800 text-white text-sm sm:text-base font-semibold hover:bg-zinc-700 transition-all border border-zinc-700 flex items-center gap-1.5 sm:gap-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  <span className="hidden sm:inline">Compartir</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-zinc-800 mb-6 sm:mb-8">
          <nav className="flex gap-4 sm:gap-6 md:gap-8 overflow-x-auto scrollbar-hide">
            <Link href={`/canales/${canalId}`} className="pb-3 sm:pb-4 text-sm sm:text-base text-white border-b-2 border-red-600 font-semibold whitespace-nowrap">
              Inicio
            </Link>
            <Link href={`/canales/${canalId}/videos`} className="pb-3 sm:pb-4 text-sm sm:text-base text-gray-400 hover:text-white transition whitespace-nowrap">
              Videos
            </Link>
            <Link href={`/canales/${canalId}/playlists`} className="pb-3 sm:pb-4 text-sm sm:text-base text-gray-400 hover:text-white transition whitespace-nowrap">
              Listas
            </Link>
            <Link href={`/canales/${canalId}/en-vivo`} className="pb-3 sm:pb-4 text-sm sm:text-base text-gray-400 hover:text-white transition flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              En Vivo
              <span className="flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                <span className="animate-ping absolute inline-flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-red-500"></span>
              </span>
            </Link>
            <Link href={`/canales/${canalId}/acerca`} className="pb-3 sm:pb-4 text-sm sm:text-base text-gray-400 hover:text-white transition whitespace-nowrap">
              Acerca de
            </Link>
          </nav>
        </div>

        {/* Recent Videos */}
        <section className="pb-8 sm:pb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Videos recientes</h2>
          <div className="grid gap-3 sm:gap-4 md:gap-5 lg:gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
            {recentVideos.map((video) => (
              <div key={video.id} className="group cursor-pointer">
                <div className="relative aspect-video rounded-lg sm:rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden mb-2 sm:mb-3">
                  <div className="absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl md:text-5xl">
                    {video.thumbnail}
                  </div>
                  <div className="absolute bottom-1.5 sm:bottom-2 right-1.5 sm:right-2 bg-black/90 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-[10px] sm:text-xs font-semibold">
                    {video.duration}
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-white/90 rounded-full p-2 sm:p-3">
                      <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <h3 className="font-semibold text-xs sm:text-sm md:text-base text-white group-hover:text-blue-400 transition line-clamp-2 mb-1">
                  {video.title}
                </h3>
                <p className="text-[10px] sm:text-xs text-gray-400">{video.views} visualizaciones</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
