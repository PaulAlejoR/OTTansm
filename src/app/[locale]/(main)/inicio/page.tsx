'use client';

import React from 'react';
import Link from 'next/link';
import { Grid, ChevronRight, Sparkles, Radio, Calendar } from 'lucide-react';
import HeroCarousel from '@/components/features/carousel';
import { Hoy } from '@/components/features/schedule';
import { SearchResultCard, type SearchResultCardProps } from '@/components/search';

export default function Inicio() {
  // Contenido destacado
  const featuredContent: SearchResultCardProps[] = [
    {
      id: '1',
      title: 'El Último Horizonte',
      category: 'Ciencia Ficción',
      type: 'movie',
      rating: 4.8,
      year: 2024,
      duration: '2h 15m',
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Una épica aventura espacial que desafía los límites de la humanidad.',
      views: '2.5M',
    },
    {
      id: '2',
      title: 'Misterio en la Sombra',
      category: 'Thriller',
      type: 'series',
      rating: 4.9,
      year: 2024,
      duration: '3 temporadas',
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Un thriller psicológico que mantiene en suspenso hasta el final.',
      views: '3.2M',
    },
    {
      id: '3',
      title: 'Furia Nocturna',
      category: 'Acción',
      type: 'movie',
      rating: 4.6,
      year: 2024,
      duration: '1h 58m',
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Acción trepidante en una misión imposible.',
      views: '4.1M',
    },
    {
      id: '4',
      title: 'El Reino Olvidado',
      category: 'Fantasía',
      type: 'series',
      rating: 4.8,
      year: 2023,
      duration: '5 temporadas',
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Una aventura épica en un mundo de fantasía y magia.',
      views: '3.8M',
    },
    {
      id: '5',
      title: 'La Naturaleza Salvaje',
      category: 'Documental',
      type: 'documentary',
      rating: 4.7,
      year: 2024,
      duration: '6 episodios',
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Descubre los secretos más fascinantes del reino animal.',
      views: '950K',
    },
    {
      id: '6',
      title: 'Código Rojo',
      category: 'Suspenso',
      type: 'movie',
      rating: 4.5,
      year: 2024,
      duration: '2h 5m',
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Una carrera contrarreloj para evitar una catástrofe global.',
      views: '2.1M',
    },
  ];

  // Canales en vivo
  const liveChannels: SearchResultCardProps[] = [
    {
      id: '7',
      title: 'ANESMA TV',
      type: 'live',
      views: '45.2K',
      category: 'Entretenimiento',
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Canal oficial de ANESMA con contenido exclusivo de entretenimiento.',
    },
    {
      id: '8',
      title: 'Noticias 24/7',
      type: 'live',
      views: '38.5K',
      category: 'Noticias',
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Cobertura continua de las noticias más importantes.',
    },
    {
      id: '9',
      title: 'Deportes EN VIVO',
      type: 'live',
      views: '52.8K',
      category: 'Deportes',
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Transmisión en directo de los mejores eventos deportivos.',
    },
    {
      id: '10',
      title: 'Cine Clásico',
      type: 'live',
      views: '18.3K',
      category: 'Películas',
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Las mejores películas clásicas en transmisión continua.',
    },
  ];

  // Próximos estrenos
  const upcomingReleases: SearchResultCardProps[] = [
    {
      id: '11',
      title: 'Secretos del Pasado',
      type: 'movie',
      category: 'Drama',
      year: 2026,
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Un drama emotivo sobre secretos familiares que salen a la luz.',
      badge: 'Próximamente: 15 Enero',
    },
    {
      id: '12',
      title: 'Aventura Espacial',
      type: 'movie',
      category: 'Sci-Fi',
      year: 2026,
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Una emocionante exploración hacia lo desconocido del universo.',
      badge: 'Próximamente: 22 Enero',
    },
    {
      id: '13',
      title: 'El Detective',
      type: 'series',
      category: 'Misterio',
      year: 2026,
      thumbnailUrl: '/api/placeholder/300/450',
      description: 'Un brillante detective resuelve los casos más complejos.',
      badge: 'Próximamente: 29 Enero',
    },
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
                <SearchResultCard key={item.id} {...item} />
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
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
              {liveChannels.map((channel) => (
                <SearchResultCard key={channel.id} {...channel} />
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
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
              {upcomingReleases.map((release) => (
                <SearchResultCard key={release.id} {...release} />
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
