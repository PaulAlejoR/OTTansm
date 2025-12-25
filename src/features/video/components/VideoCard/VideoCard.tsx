'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

type VideoCardProps = {
  id: string;
  title: string;
  subtitle?: string;
  category?: string;
  thumbnail: string;
  badge?: string;
  locale?: string;
  onAddToList?: (id: string) => void;
  onMoreInfo?: (id: string) => void;
};

export const VideoCard = ({
  id,
  title,
  subtitle,
  category,
  thumbnail,
  badge,
  locale = 'es',
  onAddToList,
  onMoreInfo,
}: VideoCardProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const isLive = (badge ?? '').toLowerCase().includes('vivo');

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div
      ref={menuRef}
      className="group relative flex w-[280px] flex-col overflow-hidden rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 shadow-2xl ring-1 shadow-blue-950/20 ring-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/30 hover:ring-blue-400/30"
    >
      {/* IMAGEN CON OVERLAY */}
      <Link href={`/${locale}/videos/${id}`} className="relative block overflow-hidden">
        <div
          className="relative w-full shrink-0 bg-gradient-to-br from-slate-800 to-slate-900"
          style={{ aspectRatio: '280/160' }}
        >
          <Image
            src={thumbnail}
            alt={title}
            width={280}
            height={160}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-125"
          />

          {/* Overlay gradiente mejorado */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

          {/* Efecto de brillo en hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-white/0 to-blue-500/0 opacity-0 transition-opacity duration-300 group-hover:opacity-20" />
        </div>

        {/* BADGE MEJORADO */}
        {badge && (
          <div className="absolute top-3 left-3 z-10 flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600/90 to-blue-700/80 px-3 py-1.5 shadow-lg ring-1 ring-white/20 backdrop-blur-md transition-all duration-300 group-hover:from-blue-500 group-hover:to-blue-600">
            {isLive && (
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
              </span>
            )}
            <span className="text-[11px] font-bold tracking-widest text-white uppercase">
              {badge}
            </span>
          </div>
        )}

        {/* HORA ELEGANTE */}
        <div className="absolute bottom-3 left-3 rounded-md bg-black/30 px-2 py-1 text-xs font-semibold text-white/90 backdrop-blur-sm">
          {new Date().toLocaleString('es-ES', { hour: '2-digit', minute: '2-digit' })} p.m.
        </div>
      </Link>

      {/* BOTÓN MENÚ MEJORADO */}
      <div className="absolute top-3 right-3 z-20">
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsMenuOpen(!isMenuOpen);
          }}
          className={`flex h-9 w-9 items-center justify-center rounded-full ring-1 backdrop-blur-md transition-all duration-200 ${
            isMenuOpen
              ? 'bg-blue-600 shadow-lg shadow-blue-500/50 ring-blue-300'
              : 'bg-white/10 opacity-0 ring-white/20 group-hover:opacity-100 hover:bg-white/20'
          }`}
          aria-label="Más opciones"
          aria-expanded={isMenuOpen}
          title="Más opciones"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-white transition-transform duration-200"
          >
            <circle cx="12" cy="5" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="12" cy="19" r="2" />
          </svg>
        </button>

        {/* MENÚ DESPLEGABLE ELEGANTE */}
        {isMenuOpen && (
          <div className="animate-in fade-in slide-in-from-top-2 absolute top-12 right-0 z-50 mt-1 w-56 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-slate-900/95 to-slate-950/95 text-white shadow-2xl shadow-black/60 backdrop-blur-xl duration-200">
            <div className="space-y-1 py-2">
              <button
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-200 transition-all duration-200 hover:translate-x-1 hover:bg-blue-600/30 hover:text-white active:bg-blue-600/50"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onMoreInfo) onMoreInfo(id);
                  setIsMenuOpen(false);
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="flex-shrink-0"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                <span className="font-medium">Más información</span>
              </button>

              <div className="my-1 border-t border-white/10" />

              <button
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-200 transition-all duration-200 hover:translate-x-1 hover:bg-blue-600/30 hover:text-white active:bg-blue-600/50"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onAddToList) onAddToList(id);
                  setIsMenuOpen(false);
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="flex-shrink-0"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                <span className="font-medium">Agregar a Mi lista</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* CONTENIDO: TÍTULO Y CATEGORÍA */}
      <div className="flex flex-1 flex-col justify-between gap-3 px-4 py-3">
        <div>
          <h3 className="line-clamp-2 text-sm leading-tight font-bold text-white transition-colors duration-200 group-hover:text-blue-300">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-1.5 text-xs font-medium text-gray-400 group-hover:text-gray-300">
              Jornada <span className="font-semibold text-blue-400">{subtitle}</span>
            </p>
          )}
        </div>

        {category && (
          <span className="inline-block text-xs font-bold tracking-widest text-gray-500 uppercase transition-colors duration-200 group-hover:text-blue-400">
            {category}
          </span>
        )}
      </div>
    </div>
  );
};
