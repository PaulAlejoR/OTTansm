/**
 * CategoryNav Component
 * Navegación horizontal de categorías con scroll
 */

'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { CategorySummary, PopularCategory } from '@/types/category.types';

// ============================================================================
// TIPOS
// ============================================================================

export interface CategoryNavProps {
  categories: (CategorySummary | PopularCategory)[];
  selectedSlug?: string;
  variant?: 'default' | 'pills' | 'underline';
  showIcons?: boolean;
  showAll?: boolean;
  allLabel?: string;
  className?: string;
  onCategoryClick?: (category: CategorySummary | PopularCategory | null) => void;
}

// ============================================================================
// ICONS
// ============================================================================

function ChevronLeftIcon({ className }: { className?: string }) {
  return (
    <svg className={cn('h-5 w-5', className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={cn('h-5 w-5', className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}

// ============================================================================
// COMPONENTE
// ============================================================================

export function CategoryNav({
  categories,
  selectedSlug,
  variant = 'default',
  showIcons = false,
  showAll = true,
  allLabel = 'Todas',
  className,
  onCategoryClick,
}: CategoryNavProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  // Detectar scroll overflow
  useEffect(() => {
    const checkOverflow = () => {
      const el = scrollRef.current;
      if (!el) return;

      setShowLeftArrow(el.scrollLeft > 0);
      setShowRightArrow(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
    };

    checkOverflow();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkOverflow);
      window.addEventListener('resize', checkOverflow);
    }

    return () => {
      if (el) {
        el.removeEventListener('scroll', checkOverflow);
      }
      window.removeEventListener('resize', checkOverflow);
    };
  }, [categories]);

  // Scroll handlers
  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;

    const scrollAmount = el.clientWidth * 0.75;
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  // Estilos por variante
  const getItemStyles = (isSelected: boolean) => {
    const base = 'flex items-center gap-2 px-4 py-2 whitespace-nowrap transition-all duration-200';

    switch (variant) {
      case 'pills':
        return cn(
          base,
          'rounded-full text-sm font-medium',
          isSelected ? 'bg-primary-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
        );

      case 'underline':
        return cn(
          base,
          'border-b-2 text-sm font-medium',
          isSelected
            ? 'border-primary-500 text-primary-400'
            : 'border-transparent text-gray-400 hover:text-white hover:border-gray-600'
        );

      default:
        return cn(
          base,
          'rounded-lg text-sm font-medium',
          isSelected ? 'bg-gray-700 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
        );
    }
  };

  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <nav className={cn('relative', className)}>
      {/* Botón scroll izquierda */}
      {showLeftArrow && (
        <button
          type="button"
          onClick={() => scroll('left')}
          className={cn(
            'absolute top-1/2 left-0 z-10 -translate-y-1/2',
            'h-8 w-8 rounded-full bg-gray-900/90 shadow-lg',
            'flex items-center justify-center',
            'text-white transition-colors hover:bg-gray-800'
          )}
          aria-label="Desplazar izquierda"
        >
          <ChevronLeftIcon />
        </button>
      )}

      {/* Contenedor scrolleable */}
      <div
        ref={scrollRef}
        className={cn(
          'scrollbar-hide flex gap-2 overflow-x-auto',
          showLeftArrow && 'pl-10',
          showRightArrow && 'pr-10'
        )}
      >
        {/* Opción "Todas" */}
        {showAll && (
          <Link
            href="/categories"
            onClick={() => onCategoryClick?.(null)}
            className={getItemStyles(!selectedSlug)}
          >
            {allLabel}
          </Link>
        )}

        {/* Categorías */}
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            onClick={() => onCategoryClick?.(category)}
            className={getItemStyles(selectedSlug === category.slug)}
          >
            {showIcons && category.iconUrl && (
              <Image
                src={category.iconUrl}
                alt=""
                width={16}
                height={16}
                className="flex-shrink-0"
              />
            )}
            <span>{category.name}</span>
          </Link>
        ))}
      </div>

      {/* Botón scroll derecha */}
      {showRightArrow && (
        <button
          type="button"
          onClick={() => scroll('right')}
          className={cn(
            'absolute top-1/2 right-0 z-10 -translate-y-1/2',
            'h-8 w-8 rounded-full bg-gray-900/90 shadow-lg',
            'flex items-center justify-center',
            'text-white transition-colors hover:bg-gray-800'
          )}
          aria-label="Desplazar derecha"
        >
          <ChevronRightIcon />
        </button>
      )}
    </nav>
  );
}

// ============================================================================
// SKELETON
// ============================================================================

const SKELETON_WIDTHS = [100, 80, 120, 90, 110, 85];

export function CategoryNavSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="flex gap-2 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="h-9 animate-pulse rounded-lg bg-gray-800"
          style={{ width: `${SKELETON_WIDTHS[i % SKELETON_WIDTHS.length]}px` }}
        />
      ))}
    </div>
  );
}

export default CategoryNav;
