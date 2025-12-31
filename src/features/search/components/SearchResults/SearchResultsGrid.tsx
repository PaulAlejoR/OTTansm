'use client';

import React from 'react';
import { PosterCard } from './PosterCard'; // Importamos la tarjeta local

// Definimos la interfaz de los datos que recibirá la grilla
interface SearchResultItem {
  id: string;
  title: string;
  image: string;
}

interface SearchResultsGridProps {
  results: SearchResultItem[];
  title?: string;
}

export const SearchResultsGrid = ({ results, title }: SearchResultsGridProps) => {
  return (
    <div className="w-full">
      {title && (
        <h2 className="pl-1 mb-6 text-lg font-semibold text-white sm:mb-8 sm:text-xl animate-fade-in">
          {title}
        </h2>
      )}

      {/* Grid Responsivo: 2 cols móvil, 3 cols tablet/desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        {results.map((item) => (
          <div key={item.id} className="flex justify-center">
            <PosterCard id={item.id} title={item.title} posterUrl={item.image} />
          </div>
        ))}
      </div>
    </div>
  );
};
