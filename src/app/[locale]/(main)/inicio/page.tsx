'use client';

import React from 'react';
import Link from 'next/link';
import { Play, Grid, TrendingUp, Clock, Star, ChevronRight, Flame, Sparkles, Film, Tv, Radio, Calendar } from 'lucide-react';
import HeroCarousel from '@/components/features/carousel';
import Footer from '@/components/layout/Footer';
import { Hoy, Semanal } from '@/components/features/schedule';

export default function Inicio() {
  // Contenido destacado
  const featuredContent = [
    {
      id: 1,
      title: 'El Último Horizonte',
      category: 'Ciencia Ficción',
      type: 'movie',
      rating: 4.8,
      year: 2024,
      duration: '2h 15m',
      trending: true,
    },
    {
      id: 2,
      title: 'Misterio en la Sombra',
      category: 'Thriller',
      type: 'series',
      rating: 4.9,
      year: 2024,
      seasons: 3,
      trending: true,
    },
    {
      id: 3,
      title: 'Furia Nocturna',
      category: 'Acción',
      type: 'movie',
      rating: 4.6,
      year: 2024,
      duration: '1h 58m',
    },
    {
      id: 4,
      title: 'El Reino Olvidado',
      category: 'Fantasía',
      type: 'series',
      rating: 4.8,
      year: 2023,
      seasons: 5,
    },
    {
      id: 5,
      title: 'La Naturaleza Salvaje',
      category: 'Documental',
      type: 'series',
      rating: 4.7,
      year: 2024,
      episodes: 6,
    },
    {
      id: 6,
      title: 'Código Rojo',
      category: 'Suspenso',
      type: 'movie',
      rating: 4.5,
      year: 2024,
      duration: '2h 5m',
    },
  ];

  // Canales en vivo
  const liveChannels = [
    { id: 1, name: 'ANESMA TV', viewers: '45.2K', category: 'Entretenimiento' },
    { id: 2, name: 'Noticias 24/7', viewers: '38.5K', category: 'Noticias' },
    { id: 3, name: 'Deportes EN VIVO', viewers: '52.8K', category: 'Deportes' },
    { id: 4, name: 'Cine Clásico', viewers: '18.3K', category: 'Películas' },
  ];

  // Próximos estrenos
  const upcomingReleases = [
    { id: 1, title: 'Secretos del Pasado', date: '15 Enero', category: 'Drama' },
    { id: 2, title: 'Aventura Espacial', date: '22 Enero', category: 'Sci-Fi' },
    { id: 3, title: 'El Detective', date: '29 Enero', category: 'Misterio' },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a] text-white w-full">
      <main className="flex-grow w-full">
        {/* 1. CARRUSEL PRINCIPAL */}
        <div className="mb-8 sm:mb-10 md:mb-12">
          <HeroCarousel />
        </div>

        {/* Contenedor principal con padding responsive */}
        <div className="w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
          
          {/* 2. BOTONES DE ACCIÓN (CTAs) */}
          <div className="mb-12 sm:mb-16 md:mb-20">
            <div className="flex flex-col sm:flex-row items-stretch justify-center gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
              {/* Botón Azul: Explorar Contenido */}
              <Link href="/explorar" className="group relative flex-1">
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-blue-600 opacity-20 blur transition-opacity duration-300 group-hover:opacity-40" />
                <div className="relative flex w-full transform items-center justify-center gap-2 sm:gap-3 rounded-xl sm:rounded-2xl bg-[#0052cc] px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 font-bold text-white shadow-lg transition-all group-hover:-translate-y-1 hover:bg-[#0065ff] active:scale-95">
                  <Grid className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
                  <span className="text-base sm:text-lg md:text-xl">Explorar Contenido</span>
                </div>
              </Link>

              {/* Botón Naranja: Ver Transmisión (Con Badge) */}
              <Link href="/en-vivo" className="group relative flex-1">
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-orange-500 opacity-20 blur transition-opacity duration-300 group-hover:opacity-40" />
                <div className="relative flex w-full transform items-center justify-center gap-2 sm:gap-3 md:gap-4 rounded-xl sm:rounded-2xl bg-[#f7941d] px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 font-bold text-white shadow-lg transition-all group-hover:-translate-y-1 hover:bg-[#fffa2d] hover:text-orange-900 active:scale-95">
                  {/* Badge EN VIVO */}
                  <div className="flex animate-pulse items-center gap-1 rounded bg-red-600 px-2 py-1 text-xs font-black text-white shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-white" />
                    <span className="hidden xs:inline">EN VIVO</span>
                    <span className="xs:hidden">LIVE</span>
                  </div>
                  <span className="text-base sm:text-lg md:text-xl">Ver Transmisión</span>
                </div>
              </Link>
            </div>
          </div>

          {/* 3. CONTENIDO DESTACADO */}
          <section className="mb-12 sm:mb-16 md:mb-20">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-2 sm:p-2.5 rounded-lg">
                  <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Destacados</h2>
              </div>
              <Link 
                href="/explorar" 
                className="flex items-center gap-1 sm:gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm sm:text-base font-semibold"
              >
                <span className="hidden sm:inline">Ver todo</span>
                <span className="sm:hidden">Más</span>
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
              {featuredContent.map((item) => (
                <Link 
                  key={item.id} 
                  href={`/${item.type === 'movie' ? 'video' : 'video'}/${item.id}`}
                  className="group relative"
                >
                  <div className="relative aspect-[2/3] bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-lg sm:rounded-xl overflow-hidden border border-zinc-800 hover:border-purple-500/50 transition-all duration-300">
                    {/* Trending Badge */}
                    {item.trending && (
                      <div className="absolute top-2 left-2 z-20 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1">
                        <Flame className="w-3 h-3" />
                        <span className="hidden sm:inline">TOP</span>
                      </div>
                    )}
                    
                    {/* Rating */}
                    <div className="absolute top-2 right-2 z-20 bg-black/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      <span>{item.rating}</span>
                    </div>

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      <div className="bg-purple-600 rounded-full p-3 sm:p-4 transform scale-90 group-hover:scale-100 transition-transform">
                        <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-current" />
                      </div>
                    </div>

                    {/* Placeholder Icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-10">
                      {item.type === 'movie' ? (
                        <Film className="w-16 h-16 sm:w-20 sm:h-20" />
                      ) : (
                        <Tv className="w-16 h-16 sm:w-20 sm:h-20" />
                      )}
                    </div>
                  </div>
                  
                  <div className="mt-2 sm:mt-3">
                    <h3 className="font-bold text-sm sm:text-base line-clamp-2 group-hover:text-purple-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">{item.category}</p>
                    <div className="flex items-center gap-2 text-xs text-zinc-500 mt-1">
                      <span>{item.year}</span>
                      {'duration' in item && <span>• {item.duration}</span>}
                      {'seasons' in item && <span>• {item.seasons} temp.</span>}
                      {'episodes' in item && <span>• {item.episodes} ep.</span>}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* 4. CANALES EN VIVO */}
          <section className="mb-12 sm:mb-16 md:mb-20">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="bg-gradient-to-r from-red-600 to-orange-600 p-2 sm:p-2.5 rounded-lg">
                  <Radio className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">En Vivo Ahora</h2>
              </div>
              <Link 
                href="/en-vivo" 
                className="flex items-center gap-1 sm:gap-2 text-red-400 hover:text-red-300 transition-colors text-sm sm:text-base font-semibold"
              >
                <span className="hidden sm:inline">Ver todo</span>
                <span className="sm:hidden">Más</span>
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
              {liveChannels.map((channel) => (
                <Link 
                  key={channel.id} 
                  href={`/en-vivo/${channel.id}`}
                  className="group relative bg-zinc-900/50 border border-zinc-800 rounded-xl sm:rounded-2xl overflow-hidden hover:border-red-500/50 transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900 relative">
                    {/* Live Badge */}
                    <div className="absolute top-3 left-3 z-20 bg-red-600 text-white text-xs font-bold px-2 sm:px-2.5 py-1 rounded-lg flex items-center gap-1 animate-pulse">
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                      EN VIVO
                    </div>

                    {/* Viewers */}
                    <div className="absolute top-3 right-3 z-20 bg-black/80 backdrop-blur-sm text-white text-xs px-2 sm:px-2.5 py-1 rounded-lg flex items-center gap-1">
                      👁️ {channel.viewers}
                    </div>

                    {/* Play Overlay */}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="bg-red-600 rounded-full p-4 sm:p-5 group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white fill-current" />
                      </div>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-10">
                      <Radio className="w-20 h-20" />
                    </div>
                  </div>
                  
                  <div className="p-3 sm:p-4">
                    <h3 className="font-bold text-base sm:text-lg group-hover:text-red-400 transition-colors">
                      {channel.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">{channel.category}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* 5. PRÓXIMOS ESTRENOS */}
          <section className="mb-12 sm:mb-16 md:mb-20">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-2 sm:p-2.5 rounded-lg">
                  <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Próximos Estrenos</h2>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              {upcomingReleases.map((release) => (
                <div 
                  key={release.id}
                  className="group bg-zinc-900/50 border border-zinc-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-blue-500/50 transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="bg-blue-600/20 border-2 border-blue-600 rounded-xl p-3 sm:p-4 text-center min-w-[60px] sm:min-w-[80px]">
                      <div className="text-xl sm:text-2xl font-bold text-blue-400">{release.date.split(' ')[0]}</div>
                      <div className="text-xs sm:text-sm text-zinc-400">{release.date.split(' ')[1]}</div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-base sm:text-lg group-hover:text-blue-400 transition-colors mb-1 sm:mb-2">
                        {release.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400">{release.category}</p>
                      <button className="mt-3 sm:mt-4 text-xs sm:text-sm text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1">
                        Recordarme
                        <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 6. PROGRAMACIÓN */}
          <section className="mb-12 sm:mb-16 md:mb-20">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="bg-gradient-to-r from-orange-600 to-yellow-600 p-2 sm:p-2.5 rounded-lg">
                <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Programación de Hoy</h2>
            </div>
            <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8">
              <Hoy />
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
