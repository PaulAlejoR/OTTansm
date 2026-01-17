'use client';

import React from 'react';
import { Calendar } from 'lucide-react';
import { SearchResultCard, type SearchResultCardProps } from '@/components/search';
import { getVideoPlaceholder } from '@/lib/utils';

const upcomingReleasesList: SearchResultCardProps[] = [
  {
    id: '11',
    title: 'Secretos del Pasado',
    type: 'movie',
    category: 'Drama',
    year: 2026,
    thumbnailUrl: getVideoPlaceholder(300, 450),
    description: 'Un drama emotivo sobre secretos familiares que salen a la luz.',
    badge: 'Próximamente: 15 Enero',
  },
  {
    id: '12',
    title: 'Aventura Espacial',
    type: 'movie',
    category: 'Sci-Fi',
    year: 2026,
    thumbnailUrl: getVideoPlaceholder(300, 450),
    description: 'Una emocionante exploración hacia lo desconocido del universo.',
    badge: 'Próximamente: 22 Enero',
  },
  {
    id: '13',
    title: 'El Detective',
    type: 'series',
    category: 'Misterio',
    year: 2026,
    thumbnailUrl: getVideoPlaceholder(300, 450),
    description: 'Un brillante detective resuelve los casos más complejos.',
    badge: 'Próximamente: 29 Enero',
  },
];

export function UpcomingReleases() {
  return (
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
        {upcomingReleasesList.map((release) => (
          <SearchResultCard key={release.id} {...release} />
        ))}
      </div>
    </section>
  );
}
