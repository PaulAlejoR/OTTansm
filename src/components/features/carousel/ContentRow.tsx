'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Folder } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ContentItem {
  id: string;
  title: string;
  posterUrl?: string;
  thumbnailUrl?: string;
  slug?: string;
  badge?: string;
  description?: string;
}

export interface ContentRowProps {
  title: string;
  items: ContentItem[];
  href?: string;
  variant?: 'poster' | 'category';
  /** 'carousel' = scroll horizontal, 'grid' = grid responsivo sin scroll */
  layout?: 'carousel' | 'grid';
  /** Límite de items a mostrar (solo para layout='grid') */
  limit?: number;
  className?: string;
}

export function ContentRow({
  title,
  items,
  href,
  variant = 'poster',
  layout = 'carousel',
  limit,
  className,
}: ContentRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkArrows = () => {
    const el = scrollRef.current;
    if (!el) return;
    setShowLeftArrow(el.scrollLeft > 0);
    setShowRightArrow(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth * 0.8;
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  if (!items || items.length === 0) return null;

  const displayItems = limit ? items.slice(0, limit) : items;

  // Helper para generar href seguro
  const getItemHref = (item: ContentItem) => {
    const identifier = item.slug || item.id;
    if (!identifier) return '#';
    return variant === 'category' ? `/videos/categoria/${identifier}` : `/videos/${identifier}`;
  };

  const renderCard = (item: ContentItem) => (
    <Link
      key={item.id}
      href={getItemHref(item)}
      className={cn(
        'group/card relative transition-transform duration-300 hover:z-10 hover:scale-105',
        layout === 'carousel' && 'flex-shrink-0'
      )}
    >
      {variant === 'category' ? (
        // Category Card - con gradiente y nombre
        <div className="relative flex h-32 w-full items-end overflow-hidden rounded-lg bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 p-4 md:h-36">
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute top-3 right-3">
            <Folder className="h-6 w-6 text-white/50" />
          </div>
          <div className="relative z-10">
            <h3 className="text-lg font-bold text-white">{item.title}</h3>
            {item.description && (
              <p className="mt-1 line-clamp-2 text-xs text-white/70">{item.description}</p>
            )}
          </div>
        </div>
      ) : (
        // Poster Card
        <div
          className={cn(
            'relative aspect-[2/3] overflow-hidden rounded-md',
            layout === 'carousel' ? 'w-32 md:w-40 lg:w-44' : 'w-full'
          )}
        >
          {item.posterUrl || item.thumbnailUrl ? (
            <Image
              src={item.posterUrl || item.thumbnailUrl || '/placeholder-poster.jpg'}
              alt={item.title}
              fill
              className="object-cover"
              sizes={
                layout === 'carousel'
                  ? '(max-width: 768px) 128px, (max-width: 1024px) 160px, 176px'
                  : '(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw'
              }
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900 p-2">
              <Folder className="mb-2 h-8 w-8 text-gray-500" />
              <span className="text-center text-xs text-gray-400">{item.title}</span>
            </div>
          )}

          {/* Badge */}
          {item.badge && (
            <div className="absolute top-2 left-2 rounded bg-blue-600 px-2 py-0.5 text-xs font-medium text-white">
              {item.badge}
            </div>
          )}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/0 transition-colors group-hover/card:bg-black/20" />

          {/* Title on hover for grid layout */}
          {layout === 'grid' && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-2 pt-8 opacity-0 transition-opacity group-hover/card:opacity-100">
              <p className="line-clamp-2 text-xs font-medium text-white">{item.title}</p>
            </div>
          )}
        </div>
      )}
    </Link>
  );

  return (
    <section className={cn('relative py-4', className)}>
      {/* Title */}
      <div className="mb-3 flex items-center justify-between px-4 md:px-12">
        {href ? (
          <Link href={href} className="group flex items-center gap-2">
            <h2 className="text-lg font-semibold text-white md:text-xl">{title}</h2>
            <ChevronRight className="h-5 w-5 text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-white" />
          </Link>
        ) : (
          <h2 className="text-lg font-semibold text-white md:text-xl">{title}</h2>
        )}
      </div>

      {layout === 'grid' ? (
        /* Grid Layout - sin scroll */
        <div className="px-4 md:px-12">
          <div
            className={cn(
              'grid gap-3 md:gap-4',
              variant === 'category'
                ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6'
                : 'grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8'
            )}
          >
            {displayItems.map(renderCard)}
          </div>
        </div>
      ) : (
        /* Carousel Layout - con scroll horizontal */
        <div className="group relative">
          {/* Left Arrow */}
          {showLeftArrow && (
            <button
              onClick={() => scroll('left')}
              className="absolute top-0 left-0 z-10 flex h-full w-12 items-center justify-center bg-gradient-to-r from-black/80 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-8 w-8 text-white" />
            </button>
          )}

          {/* Items */}
          <div
            ref={scrollRef}
            onScroll={checkArrows}
            className="scrollbar-hide flex gap-3 overflow-x-auto scroll-smooth px-4 md:px-12"
          >
            {displayItems.map(renderCard)}
          </div>

          {/* Right Arrow */}
          {showRightArrow && (
            <button
              onClick={() => scroll('right')}
              className="absolute top-0 right-0 z-10 flex h-full w-12 items-center justify-center bg-gradient-to-l from-black/80 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-8 w-8 text-white" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default ContentRow;
