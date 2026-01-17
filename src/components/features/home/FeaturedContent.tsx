'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ChevronRight } from 'lucide-react';
import { SearchResultCard, type SearchResultCardProps } from '@/components/search';
import { getVideoPlaceholder } from '@/lib/utils';

const featuredItems: SearchResultCardProps[] = [
  {
    id: '1',
    title: 'El Último Horizonte',
    category: 'Ciencia Ficción',
    type: 'movie',
    rating: 4.8,
    year: 2024,
    duration: '2h 15m',
    thumbnailUrl: getVideoPlaceholder(300, 450),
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
    thumbnailUrl: getVideoPlaceholder(300, 450),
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
    thumbnailUrl: getVideoPlaceholder(300, 450),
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
    thumbnailUrl: getVideoPlaceholder(300, 450),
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
    thumbnailUrl: getVideoPlaceholder(300, 450),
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
    thumbnailUrl: getVideoPlaceholder(300, 450),
    description: 'Una carrera contrarreloj para evitar una catástrofe global.',
    views: '2.1M',
  },
];

export function FeaturedContent() {
  return (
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
        {featuredItems.map((item) => (
          <SearchResultCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}
