'use client';

import React from 'react';
import Link from 'next/link';
import { Radio, ChevronRight } from 'lucide-react';
import { SearchResultCard, type SearchResultCardProps } from '@/components/search';
import { getVideoPlaceholder } from '@/lib/utils';

const liveChannelsList: SearchResultCardProps[] = [
  {
    id: '7',
    title: 'ANESMA TV',
    type: 'live',
    views: '45.2K',
    category: 'Entretenimiento',
    thumbnailUrl: getVideoPlaceholder(300, 450),
    description: 'Canal oficial de ANESMA con contenido exclusivo de entretenimiento.',
  },
  {
    id: '8',
    title: 'Noticias 24/7',
    type: 'live',
    views: '38.5K',
    category: 'Noticias',
    thumbnailUrl: getVideoPlaceholder(300, 450),
    description: 'Cobertura continua de las noticias más importantes.',
  },
  {
    id: '9',
    title: 'Deportes EN VIVO',
    type: 'live',
    views: '52.8K',
    category: 'Deportes',
    thumbnailUrl: getVideoPlaceholder(300, 450),
    description: 'Transmisión en directo de los mejores eventos deportivos.',
  },
  {
    id: '10',
    title: 'Cine Clásico',
    type: 'live',
    views: '18.3K',
    category: 'Películas',
    thumbnailUrl: getVideoPlaceholder(300, 450),
    description: 'Las mejores películas clásicas en transmisión continua.',
  },
];

export function LiveChannels() {
  return (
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
        {liveChannelsList.map((channel) => (
          <SearchResultCard key={channel.id} {...channel} />
        ))}
      </div>
    </section>
  );
}
