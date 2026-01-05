'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { use } from 'react';
import { ChevronLeft, SlidersHorizontal, Search, Play, Clock, Eye, Star, Filter, Grid3x3, List } from 'lucide-react';
import { useState } from 'react';

const categories = {
  noticias: { name: 'Noticias', description: 'Las últimas noticias y acontecimientos', icon: '📰', gradient: 'from-red-600 to-orange-600' },
  deportes: { name: 'Deportes', description: 'Lo mejor del mundo deportivo', icon: '⚽', gradient: 'from-green-600 to-emerald-600' },
  entretenimiento: { name: 'Entretenimiento', description: 'Diversión y espectáculos', icon: '🎭', gradient: 'from-purple-600 to-pink-600' },
  novelas: { name: 'Novelas', description: 'Las mejores telenovelas y series dramáticas', icon: '💕', gradient: 'from-pink-600 to-rose-600' },
  series: { name: 'Series', description: 'Series completas y episodios', icon: '📺', gradient: 'from-blue-600 to-cyan-600' },
  peliculas: { name: 'Películas', description: 'El mejor cine en un solo lugar', icon: '🎬', gradient: 'from-indigo-600 to-purple-600' },
  programas: { name: 'Programas', description: 'Programas de televisión variados', icon: '🎪', gradient: 'from-yellow-600 to-orange-600' },
  infantil: { name: 'Infantil', description: 'Contenido para los más pequeños', icon: '🧸', gradient: 'from-cyan-600 to-blue-600' },
  documentales: { name: 'Documentales', description: 'Documentales educativos y fascinantes', icon: '🎥', gradient: 'from-teal-600 to-green-600' },
  especiales: { name: 'Especiales', description: 'Contenido especial y exclusivo', icon: '⭐', gradient: 'from-orange-600 to-red-600' },
  variedades: { name: 'Variedades', description: 'Shows de variedades y entretenimiento', icon: '🎨', gradient: 'from-violet-600 to-purple-600' },
  cultura: { name: 'Cultura', description: 'Arte, cultura y conocimiento', icon: '🏛️', gradient: 'from-amber-600 to-yellow-600' },
};

const mockVideos = [
  { id: 1, title: 'El Último Horizonte', duration: '2:15:34', views: '1.2M', rating: 4.8, year: 2024, thumbnail: '🎬' },
  { id: 2, title: 'Misterio en la Sombra', duration: '1:48:45', views: '856K', rating: 4.9, year: 2024, thumbnail: '🎥' },
  { id: 3, title: 'Aventura Espacial', duration: '2:05:20', views: '632K', rating: 4.7, year: 2024, thumbnail: '📹' },
  { id: 4, title: 'Código Secreto', duration: '1:56:12', views: '524K', rating: 4.6, year: 2023, thumbnail: '🎞️' },
  { id: 5, title: 'La Verdad Oculta', duration: '1:40:55', views: '421K', rating: 4.5, year: 2024, thumbnail: '🎬' },
  { id: 6, title: 'Furia Nocturna', duration: '1:58:30', views: '389K', rating: 4.8, year: 2024, thumbnail: '🎥' },
  { id: 7, title: 'El Reino Perdido', duration: '2:09:18', views: '267K', rating: 4.7, year: 2023, thumbnail: '📹' },
  { id: 8, title: 'Destino Final', duration: '1:51:42', views: '198K', rating: 4.4, year: 2024, thumbnail: '🎞️' },
  { id: 9, title: 'La Conspiración', duration: '2:12:15', views: '345K', rating: 4.6, year: 2024, thumbnail: '🎬' },
  { id: 10, title: 'Secretos del Pasado', duration: '1:44:28', views: '289K', rating: 4.5, year: 2023, thumbnail: '🎥' },
  { id: 11, title: 'Alma Perdida', duration: '1:55:33', views: '412K', rating: 4.7, year: 2024, thumbnail: '📹' },
  { id: 12, title: 'El Detective', duration: '2:01:47', views: '523K', rating: 4.9, year: 2024, thumbnail: '🎞️' },
];

export default function CategoriaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const category = categories[slug as keyof typeof categories];

  if (!category) {
    notFound();
  }

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white">
      <main className="w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 pb-8 sm:pb-12 md:pb-16 lg:pb-20">
        
        {/* Breadcrumb y Header */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/videos/categoria"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-4 sm:mb-6 text-sm sm:text-base group"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform" />
            Volver a categorías
          </Link>
          
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 sm:gap-4 mb-3">
                <div className={`bg-gradient-to-r ${category.gradient} p-3 sm:p-4 rounded-xl text-3xl sm:text-4xl`}>
                  {category.icon}
                </div>
                <div>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1 sm:mb-2">
                    {category.name}
                  </h1>
                  <p className="text-sm sm:text-base md:text-lg text-zinc-400">{category.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-500">
                <span>{mockVideos.length} videos disponibles</span>
                <span>•</span>
                <span>Actualizado recientemente</span>
              </div>
            </div>
          </div>
        </div>

        {/* Videos Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6 mb-8">
            {mockVideos.map((video) => (
              <Link
                key={video.id}
                href={`/video/${video.id}`}
                className="group relative"
              >
                <div className="relative aspect-[2/3] bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-lg sm:rounded-xl overflow-hidden border border-zinc-800 hover:border-purple-500/50 transition-all duration-300">
                  {/* Rating Badge */}
                  <div className="absolute top-2 right-2 z-20 bg-black/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                    <span>{video.rating}</span>
                  </div>

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <div className="bg-purple-600 rounded-full p-3 sm:p-4 transform scale-90 group-hover:scale-100 transition-transform">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-current" />
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="absolute bottom-2 right-2 z-20 bg-black/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{video.duration}</span>
                  </div>

                  {/* Placeholder Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-10 text-6xl sm:text-7xl">
                    {video.thumbnail}
                  </div>
                </div>
                
                <div className="mt-2 sm:mt-3">
                  <h3 className="font-bold text-sm sm:text-base line-clamp-2 group-hover:text-purple-400 transition-colors mb-1">
                    {video.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {video.views}
                    </span>
                    <span>•</span>
                    <span>{video.year}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="space-y-4 mb-8">
            {mockVideos.map((video) => (
              <Link
                key={video.id}
                href={`/video/${video.id}`}
                className="group flex gap-4 bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 p-3 sm:p-4"
              >
                <div className="relative w-32 sm:w-48 md:w-64 aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-lg flex-shrink-0 overflow-hidden">
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-purple-600 rounded-full p-3">
                      <Play className="w-5 h-5 text-white fill-current" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {video.duration}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-10 text-5xl">
                    {video.thumbnail}
                  </div>
                </div>
                
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <h3 className="font-bold text-base sm:text-lg md:text-xl group-hover:text-purple-400 transition-colors mb-2">
                      {video.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-400 mb-2">
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                        {video.rating}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {video.views} vistas
                      </span>
                      <span>{video.year}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}



      </main>
    </div>
  );
}
