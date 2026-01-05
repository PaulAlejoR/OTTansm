'use client';

import Link from 'next/link';
import { useState } from 'react';

const channels = [
  {
    id: 'anesma',
    name: 'ANESMA TV',
    logo: '🎬',
    category: 'Entretenimiento',
    subscribers: '2.5M',
    videos: 1243,
    description: 'Canal oficial de ANESMA con contenido exclusivo',
    verified: true,
    live: true,
    cover: 'from-red-600 to-orange-600',
  },
  {
    id: 'noticias-hoy',
    name: 'Noticias Hoy',
    logo: '📰',
    category: 'Noticias',
    subscribers: '1.8M',
    videos: 3456,
    description: 'Las noticias más importantes del día',
    verified: true,
    live: true,
    cover: 'from-blue-600 to-cyan-600',
  },
  {
    id: 'deportes-total',
    name: 'Deportes Total',
    logo: '⚽',
    category: 'Deportes',
    subscribers: '3.2M',
    videos: 2187,
    description: 'Toda la acción deportiva en un solo lugar',
    verified: true,
    live: false,
    cover: 'from-green-600 to-emerald-600',
  },
  {
    id: 'cultura-arte',
    name: 'Cultura y Arte',
    logo: '🎨',
    category: 'Cultura',
    subscribers: '890K',
    videos: 567,
    description: 'Explora el mundo del arte y la cultura',
    verified: true,
    live: false,
    cover: 'from-purple-600 to-pink-600',
  },
  {
    id: 'cocina-creativa',
    name: 'Cocina Creativa',
    logo: '👨‍🍳',
    category: 'Variedades',
    subscribers: '1.5M',
    videos: 892,
    description: 'Las mejores recetas y técnicas culinarias',
    verified: true,
    live: true,
    cover: 'from-yellow-600 to-orange-600',
  },
  {
    id: 'tech-innovacion',
    name: 'Tech e Innovación',
    logo: '💻',
    category: 'Tecnología',
    subscribers: '2.1M',
    videos: 1654,
    description: 'Lo último en tecnología y gadgets',
    verified: true,
    live: false,
    cover: 'from-indigo-600 to-blue-600',
  },
  {
    id: 'naturaleza-vida',
    name: 'Naturaleza y Vida',
    logo: '🌿',
    category: 'Documentales',
    subscribers: '1.2M',
    videos: 432,
    description: 'Descubre las maravillas del mundo natural',
    verified: true,
    live: false,
    cover: 'from-green-600 to-teal-600',
  },
  {
    id: 'cine-clasico',
    name: 'Cine Clásico',
    logo: '🎞️',
    category: 'Películas',
    subscribers: '950K',
    videos: 789,
    description: 'Las mejores películas de todos los tiempos',
    verified: true,
    live: false,
    cover: 'from-amber-600 to-red-600',
  },
  {
    id: 'musica-latina',
    name: 'Música Latina',
    logo: '🎵',
    category: 'Música',
    subscribers: '2.8M',
    videos: 2341,
    description: 'Los mejores éxitos de la música latina',
    verified: true,
    live: true,
    cover: 'from-rose-600 to-pink-600',
  },
  {
    id: 'kids-zone',
    name: 'Kids Zone',
    logo: '🧸',
    category: 'Infantil',
    subscribers: '1.6M',
    videos: 1876,
    description: 'Contenido educativo y entretenido para niños',
    verified: true,
    live: false,
    cover: 'from-cyan-600 to-blue-600',
  },
  {
    id: 'historia-mundo',
    name: 'Historia del Mundo',
    logo: '📚',
    category: 'Educación',
    subscribers: '780K',
    videos: 345,
    description: 'Viaja a través del tiempo y descubre la historia',
    verified: true,
    live: false,
    cover: 'from-slate-600 to-zinc-600',
  },
  {
    id: 'salud-bienestar',
    name: 'Salud y Bienestar',
    logo: '💪',
    category: 'Salud',
    subscribers: '1.3M',
    videos: 1123,
    description: 'Tips y consejos para una vida saludable',
    verified: false,
    live: false,
    cover: 'from-lime-600 to-green-600',
  },
];

const categories = ['Todas', 'Entretenimiento', 'Noticias', 'Deportes', 'Cultura', 'Variedades', 'Tecnología', 'Documentales', 'Películas', 'Música', 'Infantil', 'Educación', 'Salud'];

export default function CanalesPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [showLiveOnly, setShowLiveOnly] = useState(false);

  const filteredChannels = channels.filter(channel => {
    const matchesCategory = selectedCategory === 'Todas' || channel.category === selectedCategory;
    const matchesSearch = channel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         channel.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLive = !showLiveOnly || channel.live;
    return matchesCategory && matchesSearch && matchesLive;
  });

  const totalSubscribers = channels.reduce((acc, ch) => {
    const value = parseFloat(ch.subscribers.replace('M', '').replace('K', '')) * 
                  (ch.subscribers.includes('M') ? 1000000 : 1000);
    return acc + value;
  }, 0);

  const liveChannels = channels.filter(ch => ch.live).length;

  return (
    <main className="w-full min-h-full bg-[#0a0a0a] text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-zinc-950 via-black to-black pt-20 sm:pt-24 pb-8 sm:pb-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(147,51,234,0.1),transparent_50%)]" />
        
        <div className="relative w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
          <div className="mb-4 sm:mb-6 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-blue-600/20 border border-blue-600/30 px-3 sm:px-4 py-1.5 sm:py-2 backdrop-blur-sm">
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
            </svg>
            <span className="text-xs sm:text-sm font-semibold text-blue-400">CANALES OFICIALES</span>
          </div>

          <h1 className="mb-3 sm:mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Descubre <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Canales</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl">Explora contenido exclusivo de tus creadores favoritos</p>
          
          {/* Estadísticas */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 max-w-2xl">
            <div className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-400">{channels.length}</div>
              <div className="text-xs sm:text-sm text-gray-400">Canales</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-green-400">{liveChannels}</div>
              <div className="text-xs sm:text-sm text-gray-400">En vivo</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-purple-400">{(totalSubscribers / 1000000).toFixed(1)}M</div>
              <div className="text-xs sm:text-sm text-gray-400">Suscriptores</div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10">
        {/* Search and Filters */}
        <div className="mb-6 sm:mb-8 space-y-3 sm:space-y-4">
          {/* Search bar */}
          <div className="relative">
            <svg className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Buscar canales..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-zinc-900 border border-zinc-800 text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 sm:gap-3 items-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
                }`}
              >
                {category}
              </button>
            ))}
            
            <button
              onClick={() => setShowLiveOnly(!showLiveOnly)}
              className={`ml-auto px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 sm:gap-2 ${
                showLiveOnly
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
              }`}
            >
              <span className="flex h-2 w-2">
                <span className={`${showLiveOnly ? 'animate-ping' : ''} absolute inline-flex h-2 w-2 rounded-full bg-red-500 opacity-75`}></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              Solo en vivo
            </button>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-4 sm:mb-6 text-sm sm:text-base text-gray-400">
          Mostrando {filteredChannels.length} de {channels.length} canales
        </div>

        {/* Channels Grid */}
        <div className="grid gap-3 sm:gap-4 md:gap-5 lg:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {filteredChannels.map((channel) => (
            <Link
              key={channel.id}
              href={`/canales/${channel.id}`}
              className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-zinc-900 border border-zinc-800 transition-all duration-300 hover:scale-[1.02] hover:border-blue-600/50 hover:shadow-xl hover:shadow-blue-600/10"
            >
              {/* Cover/Banner */}
              <div className={`relative h-24 sm:h-28 md:h-32 bg-gradient-to-br ${channel.cover} flex items-center justify-center overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20" />
                {channel.live && (
                  <div className="absolute top-2 sm:top-3 right-2 sm:right-3 flex items-center gap-1 sm:gap-1.5 rounded-full bg-red-600 px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-xs font-bold text-white shadow-lg">
                    <span className="flex h-1 w-1 sm:h-1.5 sm:w-1.5">
                      <span className="animate-ping absolute inline-flex h-1.5 w-1.5 rounded-full bg-white opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
                    </span>
                    EN VIVO
                  </div>
                )}
              </div>

              {/* Channel info */}
              <div className="p-3 sm:p-4 md:p-5 space-y-3 sm:space-y-4">
                {/* Logo and name */}
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-zinc-800 border-2 sm:border-3 md:border-4 border-zinc-900 flex items-center justify-center text-2xl sm:text-2xl md:text-3xl -mt-8 sm:-mt-9 md:-mt-10 shadow-xl">
                    {channel.logo}
                  </div>
                  <div className="flex-1 min-w-0 pt-0.5 sm:pt-1">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                        {channel.name}
                      </h3>
                      {channel.verified && (
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-400 line-clamp-2">{channel.description}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-zinc-800">
                  <div className="text-center">
                    <div className="text-sm sm:text-base md:text-lg font-bold text-white">{channel.subscribers}</div>
                    <div className="text-[10px] sm:text-xs text-gray-500">Suscriptores</div>
                  </div>
                  <div className="w-px h-6 sm:h-8 bg-zinc-800" />
                  <div className="text-center">
                    <div className="text-sm sm:text-base md:text-lg font-bold text-white">{channel.videos}</div>
                    <div className="text-[10px] sm:text-xs text-gray-500">Videos</div>
                  </div>
                  <div className="w-px h-6 sm:h-8 bg-zinc-800" />
                  <div className="text-center">
                    <span className="inline-flex items-center rounded-full bg-zinc-800 px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium text-gray-300">
                      {channel.category}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty state */}
        {filteredChannels.length === 0 && (
          <div className="text-center py-12 sm:py-16 md:py-20">
            <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4">🔍</div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">No se encontraron canales</h3>
            <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-6">Intenta con otra búsqueda o categoría</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Todas');
                setShowLiveOnly(false);
              }}
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl bg-blue-600 text-sm sm:text-base text-white font-semibold hover:bg-blue-700 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
