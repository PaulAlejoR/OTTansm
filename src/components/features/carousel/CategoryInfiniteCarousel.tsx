'use client';

import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ContentCard } from '@/components/ui/ContentCard';

interface CarouselItem {
  id: string;
  title: string;
  posterUrl?: string;
  thumbnailUrl?: string;
  slug?: string;
  type?: 'movie' | 'series' | 'live' | 'video';
  category?: string;
  rating?: number;
  views?: number;
  duration?: string;
  year?: number;
  isLive?: boolean;
  isNew?: boolean;
}

interface CategoryInfiniteCarouselProps {
  title: string;
  items: CarouselItem[];
  categorySlug?: string;
}

export function CategoryInfiniteCarousel({
  title,
  items,
  categorySlug,
}: CategoryInfiniteCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [tripleItems, setTripleItems] = useState<CarouselItem[]>([]);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const autoScrollIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastManualScrollRef = useRef<number>(0);

  // Triplicar los items para crear el efecto infinito
  useEffect(() => {
    if (items.length > 0) {
      // Si hay pocos items, duplicarlos más veces para llenar el carrusel
      const minItems = 20;
      const multiplier = Math.max(3, Math.ceil(minItems / items.length));
      const repeated = Array(multiplier).fill(items).flat();
      setTripleItems(repeated);
    }
  }, [items]);

  // Auto-scroll
  useEffect(() => {
    if (!isAutoScrolling || tripleItems.length === 0) return;

    autoScrollIntervalRef.current = setInterval(() => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const itemWidth = 224; // w-56 = 14rem = 224px
      const gap = 16; // gap-4 = 1rem = 16px
      const scrollAmount = itemWidth + gap;

      // Scroll suavemente
      container.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });

      // Verificar si llegamos al final del primer conjunto de items
      const firstSetWidth = items.length * (itemWidth + gap);
      if (container.scrollLeft >= firstSetWidth * 2) {
        // Resetear al inicio del segundo conjunto
        setTimeout(() => {
          container.scrollLeft = firstSetWidth;
        }, 50);
      }
    }, 3000); // Auto-scroll cada 3 segundos

    return () => {
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current);
      }
    };
  }, [isAutoScrolling, tripleItems, items.length]);

  // Manejar scroll manual
  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const itemWidth = 224;
    const gap = 16;
    const scrollAmount = (itemWidth + gap) * 3; // Scroll 3 items a la vez

    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });

    // Pausar auto-scroll cuando el usuario interactúa
    setIsAutoScrolling(false);
    lastManualScrollRef.current = Date.now();

    // Reanudar auto-scroll después de 5 segundos de inactividad
    setTimeout(() => {
      if (Date.now() - lastManualScrollRef.current >= 5000) {
        setIsAutoScrolling(true);
      }
    }, 5000);
  };

  // Pausar en hover
  const handleMouseEnter = () => {
    setIsAutoScrolling(false);
  };

  const handleMouseLeave = () => {
    setIsAutoScrolling(true);
  };

  if (items.length === 0) return null;

  return (
    <section className="relative mb-8 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white sm:text-2xl">{title}</h2>
        {categorySlug && (
          <a
            href={`/videos/categoria/${categorySlug}`}
            className="text-sm text-gray-400 transition-colors hover:text-white"
          >
            Ver todo →
          </a>
        )}
      </div>

      {/* Carousel Container */}
      <div
        className="relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Left Button */}
        <button
          onClick={() => scroll('left')}
          className="absolute -left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/70 p-2 text-white opacity-0 backdrop-blur-sm transition-all hover:scale-110 hover:bg-black/90 group-hover:opacity-100 sm:opacity-100"
          aria-label="Anterior"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Scrollable Content */}
        <div
          ref={scrollContainerRef}
          className="scrollbar-hide flex gap-4 overflow-x-scroll scroll-smooth"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {tripleItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="flex-shrink-0"
              style={{
                width: 'clamp(180px, 20vw, 224px)',
              }}
            >
              <ContentCard
                id={item.id}
                title={item.title}
                type={item.type || 'video'}
                thumbnailUrl={item.posterUrl || item.thumbnailUrl || ''}
                aspectRatio="poster"
                category={item.category}
                rating={item.rating}
                views={item.views}
                duration={item.duration}
                year={item.year}
                isLive={item.isLive}
                isNew={item.isNew}
                showHoverInfo={true}
                href={item.slug || item.id ? `/videos/${item.slug || item.id}` : '#'}
              />
            </div>
          ))}
        </div>

        {/* Right Button */}
        <button
          onClick={() => scroll('right')}
          className="absolute -right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/70 p-2 text-white opacity-0 backdrop-blur-sm transition-all hover:scale-110 hover:bg-black/90 group-hover:opacity-100 sm:opacity-100"
          aria-label="Siguiente"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Hide scrollbar CSS */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
