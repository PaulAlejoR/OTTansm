/**
 * CategoryBreadcrumb Component
 * Migas de pan para navegación de categorías
 */

'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { CategoryBreadcrumb as BreadcrumbItem } from '@/types/category.types';

// ============================================================================
// TIPOS
// ============================================================================

export interface CategoryBreadcrumbProps {
  items: BreadcrumbItem[];
  showHome?: boolean;
  homeLabel?: string;
  homeHref?: string;
  separator?: React.ReactNode;
  className?: string;
}

// ============================================================================
// ICONS
// ============================================================================

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg className={cn('h-4 w-4', className)} fill="currentColor" viewBox="0 0 20 20">
      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
    </svg>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={cn('h-4 w-4', className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}

// ============================================================================
// COMPONENTE
// ============================================================================

export function CategoryBreadcrumb({
  items,
  showHome = true,
  homeLabel = 'Inicio',
  homeHref = '/',
  separator,
  className,
}: CategoryBreadcrumbProps) {
  const defaultSeparator = <ChevronRightIcon className="text-gray-600" />;
  const sep = separator ?? defaultSeparator;

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center', className)}>
      <ol className="flex flex-wrap items-center gap-1 text-sm">
        {/* Home */}
        {showHome && (
          <>
            <li>
              <Link
                href={homeHref}
                className="flex items-center gap-1 text-gray-400 transition-colors hover:text-white"
              >
                <HomeIcon />
                <span className="sr-only md:not-sr-only">{homeLabel}</span>
              </Link>
            </li>
            <li className="flex items-center" aria-hidden="true">
              {sep}
            </li>
          </>
        )}

        {/* Categorías link */}
        <li>
          <Link href="/categories" className="text-gray-400 transition-colors hover:text-white">
            Categorías
          </Link>
        </li>

        {/* Items de breadcrumb */}
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <React.Fragment key={item.id}>
              <li className="flex items-center" aria-hidden="true">
                {sep}
              </li>
              <li>
                {isLast ? (
                  <span className="font-medium text-white" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={`/categories/${item.slug}`}
                    className="text-gray-400 transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

// ============================================================================
// SKELETON
// ============================================================================

const BREADCRUMB_SKELETON_WIDTHS = [60, 50, 70];

export function CategoryBreadcrumbSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: count }).map((_, i) => (
        <React.Fragment key={i}>
          {i > 0 && <div className="h-4 w-4 animate-pulse rounded bg-gray-700" />}
          <div
            className="h-4 animate-pulse rounded bg-gray-700"
            style={{
              width: `${BREADCRUMB_SKELETON_WIDTHS[i % BREADCRUMB_SKELETON_WIDTHS.length]}px`,
            }}
          />
        </React.Fragment>
      ))}
    </div>
  );
}

export default CategoryBreadcrumb;
