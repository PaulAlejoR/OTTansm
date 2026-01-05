'use client';

import Link from 'next/link';
import { Film, TrendingUp, Play, ChevronRight, Sparkles, Star, ChevronLeft } from 'lucide-react';
import Footer from '@/components/layout/Footer';
import { useState, useEffect } from 'react';

// Videos por categoría
const videosByGenre = {
  terror: [
    { id: 1, title: 'El Conjuro 4', slug: 'peliculas', rating: 4.8, year: 2024 },
    { id: 2, title: '12 Horas Para Sobrevivir', slug: 'peliculas', rating: 4.5, year: 2024 },
    { id: 3, title: 'Life: Vida Inteligente', slug: 'peliculas', rating: 4.6, year: 2023 },
    { id: 4, title: 'Exterminio: La Evolución', slug: 'peliculas', rating: 4.7, year: 2024 },
    { id: 5, title: 'No Hables con Extraños', slug: 'peliculas', rating: 4.4, year: 2024 },
    { id: 6, title: 'IT', slug: 'peliculas', rating: 4.9, year: 2017 },
    { id: 7, title: 'Us (Nosotros)', slug: 'peliculas', rating: 4.7, year: 2019 },
    { id: 8, title: 'Haz Que Regrese', slug: 'peliculas', rating: 4.3, year: 2024 },
  ],
  accion: [
    { id: 9, title: 'El Caballero de la Noche', slug: 'peliculas', rating: 4.9, year: 2008 },
    { id: 10, title: 'Horizon Capítulo 1', slug: 'series', rating: 4.6, year: 2024 },
    { id: 11, title: 'El Hotel Wonderstone', slug: 'peliculas', rating: 4.5, year: 2024 },
    { id: 12, title: 'El Imperio del Sol', slug: 'peliculas', rating: 4.8, year: 1987 },
    { id: 13, title: 'Contagion', slug: 'peliculas', rating: 4.7, year: 2011 },
    { id: 14, title: 'Two and a Half Men', slug: 'series', rating: 4.8, year: 2003 },
    { id: 15, title: 'La Comunidad del Anillo', slug: 'peliculas', rating: 4.9, year: 2001 },
    { id: 16, title: 'Sueño de Fuga', slug: 'peliculas', rating: 4.9, year: 1994 },
  ],
  drama: [
    { id: 17, title: 'Historia de un Matrimonio', slug: 'peliculas', rating: 4.7, year: 2019 },
    { id: 18, title: 'El Padrino', slug: 'peliculas', rating: 4.9, year: 1972 },
    { id: 19, title: 'Forrest Gump', slug: 'peliculas', rating: 4.8, year: 1994 },
    { id: 20, title: 'La Lista de Schindler', slug: 'peliculas', rating: 4.9, year: 1993 },
    { id: 21, title: 'Cadena Perpetua', slug: 'peliculas', rating: 4.9, year: 1994 },
    { id: 22, title: 'El Pianista', slug: 'peliculas', rating: 4.8, year: 2002 },
  ],
  comedia: [
    { id: 23, title: 'Superbad', slug: 'peliculas', rating: 4.5, year: 2007 },
    { id: 24, title: 'The Office', slug: 'series', rating: 4.8, year: 2005 },
    { id: 25, title: 'Friends', slug: 'series', rating: 4.9, year: 1994 },
    { id: 26, title: 'Modern Family', slug: 'series', rating: 4.7, year: 2009 },
    { id: 27, title: 'Brooklyn Nine-Nine', slug: 'series', rating: 4.8, year: 2013 },
    { id: 28, title: 'Parks and Recreation', slug: 'series', rating: 4.7, year: 2009 },
  ],
  'ciencia-ficcion': [
    { id: 29, title: 'Interstellar', slug: 'peliculas', rating: 4.9, year: 2014 },
    { id: 30, title: 'Blade Runner 2049', slug: 'peliculas', rating: 4.7, year: 2017 },
    { id: 31, title: 'Matrix', slug: 'peliculas', rating: 4.8, year: 1999 },
    { id: 32, title: 'Inception', slug: 'peliculas', rating: 4.9, year: 2010 },
    { id: 33, title: 'Arrival', slug: 'peliculas', rating: 4.7, year: 2016 },
    { id: 34, title: 'Ex Machina', slug: 'peliculas', rating: 4.6, year: 2014 },
  ],
  animacion: [
    { id: 35, title: 'Toy Story', slug: 'peliculas', rating: 4.8, year: 1995 },
    { id: 36, title: 'Spider-Man: Un Nuevo Universo', slug: 'peliculas', rating: 4.9, year: 2018 },
    { id: 37, title: 'Coco', slug: 'peliculas', rating: 4.8, year: 2017 },
    { id: 38, title: 'Wall-E', slug: 'peliculas', rating: 4.8, year: 2008 },
    { id: 39, title: 'Inside Out', slug: 'peliculas', rating: 4.7, year: 2015 },
    { id: 40, title: 'Ratatouille', slug: 'peliculas', rating: 4.7, year: 2007 },
  ],
};

// Géneros con metadata
const genres = [
  { 
    id: 'terror',
    name: 'Un Buen Susto Asegurado',
    slug: 'terror',
    gradient: 'from-red-900 to-black',
    icon: '😱',
  },
  { 
    id: 'accion',
    name: 'La Magia de Warner Bros. en Acción',
    slug: 'accion',
    gradient: 'from-orange-600 to-red-600',
    icon: '💥',
  },
  { 
    id: 'drama',
    name: 'Grandes Éxitos',
    slug: 'drama',
    gradient: 'from-blue-900 to-purple-900',
    icon: '🎭',
  },
  { 
    id: 'comedia',
    name: 'Para Reír Sin Parar',
    slug: 'comedia',
    gradient: 'from-yellow-600 to-orange-600',
    icon: '😂',
  },
  { 
    id: 'ciencia-ficcion',
    name: 'Viajes al Futuro',
    slug: 'ciencia-ficcion',
    gradient: 'from-cyan-600 to-blue-600',
    icon: '🚀',
  },
  { 
    id: 'animacion',
    name: 'Magia Animada',
    slug: 'animacion',
    gradient: 'from-pink-600 to-purple-600',
    icon: '🎨',
  },
];

const categories = [
  { 
    slug: 'noticias', 
    name: 'Noticias', 
    count: 245, 
    gradient: 'from-red-600 to-orange-600',
    icon: '📰',
    trending: true,
    description: 'Últimas noticias y actualidad'
  },
  { 
    slug: 'deportes', 
    name: 'Deportes', 
    count: 189, 
    gradient: 'from-green-600 to-emerald-600',
    icon: '⚽',
    trending: true,
    description: 'Lo mejor del deporte'
  },
  { 
    slug: 'entretenimiento', 
    name: 'Entretenimiento', 
    count: 312, 
    gradient: 'from-purple-600 to-pink-600',
    icon: '🎭',
    trending: false,
    description: 'Shows y variedades'
  },
  { 
    slug: 'novelas', 
    name: 'Novelas', 
    count: 156, 
    gradient: 'from-pink-600 to-rose-600',
    icon: '💕',
    trending: false,
    description: 'Telenovelas y dramas'
  },
  { 
    slug: 'series', 
    name: 'Series', 
    count: 428, 
    gradient: 'from-blue-600 to-cyan-600',
    icon: '📺',
    trending: true,
    description: 'Series completas'
  },
  { 
    slug: 'peliculas', 
    name: 'Películas', 
    count: 567, 
    gradient: 'from-indigo-600 to-purple-600',
    icon: '🎬',
    trending: true,
    description: 'El mejor cine'
  },
  { 
    slug: 'programas', 
    name: 'Programas', 
    count: 234, 
    gradient: 'from-yellow-600 to-orange-600',
    icon: '🎪',
    trending: false,
    description: 'Programas de TV'
  },
  { 
    slug: 'infantil', 
    name: 'Infantil', 
    count: 178, 
    gradient: 'from-cyan-600 to-blue-600',
    icon: '🧸',
    trending: false,
    description: 'Contenido para niños'
  },
  { 
    slug: 'documentales', 
    name: 'Documentales', 
    count: 145, 
    gradient: 'from-teal-600 to-green-600',
    icon: '🎥',
    trending: false,
    description: 'Educación y cultura'
  },
  { 
    slug: 'especiales', 
    name: 'Especiales', 
    count: 89, 
    gradient: 'from-orange-600 to-red-600',
    icon: '⭐',
    trending: false,
    description: 'Contenido exclusivo'
  },
  { 
    slug: 'variedades', 
    name: 'Variedades', 
    count: 167, 
    gradient: 'from-violet-600 to-purple-600',
    icon: '🎨',
    trending: false,
    description: 'Shows variados'
  },
  { 
    slug: 'cultura', 
    name: 'Cultura', 
    count: 123, 
    gradient: 'from-amber-600 to-yellow-600',
    icon: '🏛️',
    trending: false,
    description: 'Arte y conocimiento'
  },
];

export default function CategoriasPage() {
  // Estado para controlar el índice de inicio de cada carrusel
  const [carouselIndexes, setCarouselIndexes] = useState<Record<string, number>>({});
  
  const trendingCategories = categories.filter(cat => cat.trending);
  const allCategories = categories;
  
  // Número de items visibles por vez (responsive)
  const getItemsPerView = () => {
    if (typeof window === 'undefined') return 6;
    if (window.innerWidth < 640) return 2;
    if (window.innerWidth < 768) return 3;
    if (window.innerWidth < 1024) return 4;
    if (window.innerWidth < 1280) return 5;
    return 6;
  };
  
  const [itemsPerView, setItemsPerView] = useState(6);
  
  useEffect(() => {
    const handleResize = () => setItemsPerView(getItemsPerView());
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const handleNext = (genreId: string, totalItems: number) => {
    setCarouselIndexes(prev => {
      const currentIndex = prev[genreId] || 0;
      const maxIndex = Math.max(0, totalItems - itemsPerView);
      return {
        ...prev,
        [genreId]: Math.min(currentIndex + itemsPerView, maxIndex)
      };
    });
  };
  
  const handlePrev = (genreId: string) => {
    setCarouselIndexes(prev => {
      const currentIndex = prev[genreId] || 0;
      return {
        ...prev,
        [genreId]: Math.max(0, currentIndex - itemsPerView)
      };
    });
  };

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white">
      <main className="w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 pb-8 sm:pb-12 md:pb-16 lg:pb-20">
        
        {/* Header */}
        <div className="mb-8 sm:mb-12 md:mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 sm:mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 sm:mb-3">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                  Explora por Género
                </span>
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-zinc-400">
                Descubre contenido organizado por género y categoría
              </p>
            </div>
            <div className="flex items-center gap-2 bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-2">
              <Film className="w-5 h-5 text-purple-400" />
              <span className="text-sm font-semibold">{categories.length} categorías</span>
            </div>
          </div>
        </div>

        {/* Secciones por Género con Carruseles */}
        {genres.map((genre) => (
          <section key={genre.id} className="mb-8 sm:mb-12 md:mb-16">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-2xl sm:text-3xl">{genre.icon}</span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">{genre.name}</h2>
              </div>
              <Link 
                href={`/videos/categoria/${genre.slug}`} 
                className="flex items-center gap-1 sm:gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm sm:text-base font-semibold group"
              >
                <span className="hidden sm:inline">Ver todo</span>
                <span className="sm:hidden">Más</span>
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            {/* Carrusel con Flechas de Navegación */}
            <div className="relative group/carousel">
              {/* Botón Anterior */}
              {(carouselIndexes[genre.id] || 0) > 0 && (
                <button
                  onClick={() => handlePrev(genre.id)}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-black/80 hover:bg-black/95 text-white p-2 sm:p-3 rounded-full transition-all duration-300 opacity-0 group-hover/carousel:opacity-100 hover:scale-110"
                  aria-label="Anterior"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              )}
              
              {/* Contenedor de Items */}
              <div className="overflow-hidden">
                <div 
                  className="flex gap-3 sm:gap-4 md:gap-5 lg:gap-6 transition-transform duration-500 ease-in-out pb-4"
                  style={{
                    transform: `translateX(-${(carouselIndexes[genre.id] || 0) * (100 / itemsPerView)}%)`
                  }}
                >
                  {videosByGenre[genre.id as keyof typeof videosByGenre]?.map((video) => (
                    <Link
                      key={video.id}
                      href={`/video/${video.id}`}
                      className="group relative flex-shrink-0"
                      style={{ width: `calc((100% - ${(itemsPerView - 1) * (itemsPerView >= 5 ? 1.5 : itemsPerView >= 3 ? 1.25 : 0.75)}rem) / ${itemsPerView})` }}
                    >
                      <div className="relative aspect-[2/3] bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-lg sm:rounded-xl overflow-hidden border border-zinc-800 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
                        {/* Rating Badge */}
                        <div className="absolute top-2 right-2 z-20 bg-black/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                          <span>{video.rating}</span>
                        </div>

                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                          <div className="bg-purple-600 rounded-full p-2 sm:p-3 transform scale-90 group-hover:scale-100 transition-transform">
                            <Play className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-current" />
                          </div>
                        </div>

                        {/* Placeholder Icon */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-10">
                          <Film className="w-12 h-12 sm:w-16 sm:h-16" />
                        </div>
                      </div>
                      
                      <div className="mt-2 sm:mt-3">
                        <h3 className="font-bold text-xs sm:text-sm line-clamp-2 group-hover:text-purple-400 transition-colors">
                          {video.title}
                        </h3>
                        <p className="text-xs text-zinc-500 mt-1">{video.year}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              
              {/* Botón Siguiente */}
              {(carouselIndexes[genre.id] || 0) < (videosByGenre[genre.id as keyof typeof videosByGenre]?.length || 0) - itemsPerView && (
                <button
                  onClick={() => handleNext(genre.id, videosByGenre[genre.id as keyof typeof videosByGenre]?.length || 0)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-black/80 hover:bg-black/95 text-white p-2 sm:p-3 rounded-full transition-all duration-300 opacity-0 group-hover/carousel:opacity-100 hover:scale-110"
                  aria-label="Siguiente"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              )}
            </div>
          </section>
        ))}

        {/* Separador */}
        <div className="border-t border-zinc-800 my-12 sm:my-16 md:my-20"></div>

        {/* Categorías en Tendencia */}
        {trendingCategories.length > 0 && (
          <section className="mb-12 sm:mb-16 md:mb-20">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="bg-gradient-to-r from-orange-600 to-red-600 p-2 sm:p-2.5 rounded-lg">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Categorías en Tendencia</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
              {trendingCategories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/videos/categoria/${category.slug}`}
                  className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-purple-500/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20"
                >
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-10 group-hover:opacity-20 transition-opacity`} />
                  
                  {/* Trending Badge */}
                  <div className="absolute top-3 right-3 z-10 bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    <span className="hidden sm:inline">HOT</span>
                  </div>

                  <div className="relative p-6 sm:p-8">
                    {/* Icon */}
                    <div className="text-5xl sm:text-6xl md:text-7xl mb-4">{category.icon}</div>
                    
                    {/* Content */}
                    <h3 className="text-xl sm:text-2xl font-bold mb-2 group-hover:text-purple-400 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mb-3">{category.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm sm:text-base font-semibold text-purple-400">
                        {category.count} videos
                      </span>
                      <div className="bg-purple-600/20 p-2 rounded-lg group-hover:bg-purple-600 transition-colors">
                        <Play className="w-4 h-4 text-purple-400 group-hover:text-white" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Todas las Categorías */}
        <section>
          <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 sm:p-2.5 rounded-lg">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Explora por Categoría</h2>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {allCategories.map((category) => (
              <Link
                key={category.slug}
                href={`/videos/categoria/${category.slug}`}
                className="group relative overflow-hidden rounded-lg sm:rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-blue-500/50 transition-all duration-300 hover:scale-[1.02]"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-5 group-hover:opacity-15 transition-opacity`} />
                
                <div className="relative p-4 sm:p-6 text-center">
                  {/* Icon */}
                  <div className="text-4xl sm:text-5xl mb-3">{category.icon}</div>
                  
                  {/* Content */}
                  <h3 className="text-sm sm:text-base md:text-lg font-bold mb-1 group-hover:text-blue-400 transition-colors line-clamp-1">
                    {category.name}
                  </h3>
                  <p className="text-xs text-zinc-500">{category.count} videos</p>
                  
                  {/* Arrow on hover */}
                  <div className="mt-3 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
