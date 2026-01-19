'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ContentCard } from '@/components/ui/ContentCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getVideoPlaceholder } from '@/lib/utils';

interface CarouselItem {
  id: string;
  title: string;
  type: 'movie' | 'series' | 'live' | 'video' | 'documentary';
  thumbnailUrl: string;
  category: string;
  rating?: number;
  views?: string;
  duration?: string;
  year?: number;
  isLive?: boolean;
  isNew?: boolean;
}

// Datos de ejemplo - esto debería venir de una API
const initialItems: CarouselItem[] = [
  {
    id: '1',
    title: 'El Último Horizonte',
    type: 'movie',
    thumbnailUrl: getVideoPlaceholder(400, 600),
    category: 'Ciencia Ficción',
    rating: 4.8,
    views: '2.5M',
    duration: '2h 15m',
    year: 2024,
    isNew: true,
  },
  {
    id: '2',
    title: 'Transmisión en Vivo - Deportes',
    type: 'live',
    thumbnailUrl: getVideoPlaceholder(400, 600),
    category: 'Deportes',
    views: '12.5K',
    isLive: true,
  },
  {
    id: '3',
    title: 'Misterio en la Sombra',
    type: 'series',
    thumbnailUrl: getVideoPlaceholder(400, 600),
    category: 'Thriller',
    rating: 4.9,
    views: '3.2M',
    duration: '3 temporadas',
    year: 2024,
  },
  {
    id: '4',
    title: 'Noticias en Vivo 24/7',
    type: 'live',
    thumbnailUrl: getVideoPlaceholder(400, 600),
    category: 'Noticias',
    views: '8.3K',
    isLive: true,
  },
  {
    id: '5',
    title: 'Furia Nocturna',
    type: 'movie',
    thumbnailUrl: getVideoPlaceholder(400, 600),
    category: 'Acción',
    rating: 4.6,
    views: '4.1M',
    duration: '1h 58m',
    year: 2024,
  },
  {
    id: '6',
    title: 'Concierto en Vivo',
    type: 'live',
    thumbnailUrl: getVideoPlaceholder(400, 600),
    category: 'Música',
    views: '5.7K',
    isLive: true,
  },
  {
    id: '7',
    title: 'La Naturaleza Salvaje',
    type: 'documentary',
    thumbnailUrl: getVideoPlaceholder(400, 600),
    category: 'Documental',
    rating: 4.7,
    views: '950K',
    duration: '6 episodios',
    year: 2024,
  },
  {
    id: '8',
    title: 'Gaming Stream',
    type: 'live',
    thumbnailUrl: getVideoPlaceholder(400, 600),
    category: 'Gaming',
    views: '3.2K',
    isLive: true,
  },
];

export function InfiniteCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<CarouselItem[]>(initialItems);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const autoScrollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Función para duplicar items y crear efecto infinito
  useEffect(() => {
    // Duplicamos los items 3 veces para el scroll infinito
    setItems([...initialItems, ...initialItems, ...initialItems]);
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (!isAutoScrolling || !scrollContainerRef.current) return;

    autoScrollIntervalRef.current = setInterval(() => {
      if (scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        const itemWidth = container.children[0]?.clientWidth || 0;
        const gap = 16; // gap-4 = 16px
        const scrollAmount = itemWidth + gap;

        container.scrollBy({
          left: scrollAmount,
          behavior: 'smooth',
        });

        // Reset cuando llegamos al final del primer set
        if (container.scrollLeft >= (itemWidth + gap) * initialItems.length) {
          setTimeout(() => {
            container.scrollTo({
              left: 0,
              behavior: 'auto',
            });
          }, 300);
        }
      }
    }, 3000); // Cambia cada 3 segundos

    return () => {
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current);
      }
    };
  }, [isAutoScrolling]);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const itemWidth = container.children[0]?.clientWidth || 0;
    const gap = 16;
    const scrollAmount = (itemWidth + gap) * 3; // Scroll 3 items

    setIsAutoScrolling(false);

    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });

    // Reanudar auto-scroll después de 5 segundos
    setTimeout(() => setIsAutoScrolling(true), 5000);
  };

  const handleMouseEnter = () => {
    setIsAutoScrolling(false);
  };

  const handleMouseLeave = () => {
    setIsAutoScrolling(true);
  };

  return (
    <section className="relative mb-8 sm:mb-10 md:mb-12">
      <div className="mb-4 flex items-center justify-between sm:mb-6">
        <h2 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
          <span className="text-2xl">🔥</span>
          Destacados y En Vivo
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-white transition-colors hover:bg-zinc-700 sm:h-10 sm:w-10"
            aria-label="Anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-white transition-colors hover:bg-zinc-700 sm:h-10 sm:w-10"
            aria-label="Siguiente"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="scrollbar-hide flex gap-4 overflow-x-auto scroll-smooth"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {items.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="flex-shrink-0"
            style={{ width: 'clamp(200px, 25vw, 280px)' }}
          >
            <ContentCard
              id={item.id}
              title={item.title}
              type={item.type}
              thumbnailUrl={item.thumbnailUrl}
              category={item.category}
              rating={item.rating}
              views={item.views}
              duration={item.duration}
              year={item.year}
              isLive={item.isLive}
              isNew={item.isNew}
              aspectRatio="poster"
              showHoverInfo={true}
            />
          </div>
        ))}
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}

export default InfiniteCarousel;
