'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface PosterCardProps {
  id: string;
  title: string;
  posterUrl: string;
  locale?: string;
}

export const PosterCard = ({ id, title, posterUrl, locale = 'es' }: PosterCardProps) => {
  return (
    <div className="flex flex-col items-center w-full">
      <Link href={`/${locale}/videos/${id}`} className="relative block cursor-pointer group w-full">
        {/* Contenedor Responsivo (Proporción 2:3) */}
        <div className="relative w-full aspect-[2/3] overflow-hidden rounded-lg bg-[#1a1a1a] transition-all duration-300 group-hover:ring-2 group-hover:ring-blue-500 group-hover:scale-105 shadow-lg flex-shrink-0">
          {/* Imagen optimizada */}
          {posterUrl.startsWith('/') ? (
            <img
              src={posterUrl}
              alt={title}
              className="absolute inset-0 object-cover w-full h-full transition-opacity duration-300 opacity-90 group-hover:opacity-100"
              onError={(e) => {
                const t = e.currentTarget as HTMLImageElement;
                if (t.src && !t.dataset.fallback) {
                  t.dataset.fallback = '1';
                  t.src = '/imagenes-anesma/Balconeo-anesma.png';
                }
              }}
            />
          ) : (
            <Image
              src={posterUrl}
              alt={title}
              fill
              className="object-cover transition-opacity duration-300 opacity-90 group-hover:opacity-100"
              sizes="100%"
            />
          )}

          {/* Puntos de menú small (top-right) */}
          <div className="absolute flex flex-col items-center gap-1 top-2 right-2 opacity-60 group-hover:opacity-100 transition-opacity">
            <span className="w-1 h-1 bg-white rounded-full" />
            <span className="w-1 h-1 bg-white rounded-full" />
            <span className="w-1 h-1 bg-white rounded-full" />
          </div>

          {/* Overlay oscuro sutil (gradiente) */}
          <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:opacity-100" />
        </div>
      </Link>

      {/* Título y tamaño abajo */}
      <div className="mt-3 text-center w-full px-1">
        <p className="mb-1 text-xs sm:text-sm font-medium text-gray-200 truncate line-clamp-2">
          {title}
        </p>
        <p className="text-xs text-gray-500">2:3</p>
      </div>
    </div>
  );
};
