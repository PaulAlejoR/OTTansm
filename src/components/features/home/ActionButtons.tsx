'use client';

import React from 'react';
import Link from 'next/link';
import { Grid } from 'lucide-react';

export function ActionButtons() {
  return (
    <div className="mb-12 sm:mb-16 md:mb-20">
      <div className="flex flex-col sm:flex-row items-stretch justify-center gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
        {/* Botón Azul: Explorar Contenido */}
        <Link href="/explorar" className="group relative flex-1">
          <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-blue-600 opacity-20 blur transition-opacity duration-300 group-hover:opacity-40" />
          <div className="relative flex w-full transform items-center justify-center gap-2 sm:gap-3 rounded-xl sm:rounded-2xl bg-[#0052cc] px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 font-bold text-white shadow-lg transition-all group-hover:-translate-y-1 hover:bg-[#0065ff] active:scale-95">
            <Grid className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
            <span className="text-base sm:text-lg md:text-xl">Explorar Contenido</span>
          </div>
        </Link>

        {/* Botón Naranja: Ver Transmisión (Con Badge) */}
        <Link href="/en-vivo" className="group relative flex-1">
          <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-orange-500 opacity-20 blur transition-opacity duration-300 group-hover:opacity-40" />
          <div className="relative flex w-full transform items-center justify-center gap-2 sm:gap-3 md:gap-4 rounded-xl sm:rounded-2xl bg-[#f7941d] px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 font-bold text-white shadow-lg transition-all group-hover:-translate-y-1 hover:bg-[#fffa2d] hover:text-orange-900 active:scale-95">
            {/* Badge EN VIVO */}
            <div className="flex animate-pulse items-center gap-1 rounded bg-red-600 px-2 py-1 text-xs font-black text-white shadow-sm">
              <span className="h-2 w-2 rounded-full bg-white" />
              <span className="hidden xs:inline">EN VIVO</span>
              <span className="xs:hidden">LIVE</span>
            </div>
            <span className="text-base sm:text-lg md:text-xl">Ver Transmisión</span>
          </div>
        </Link>
      </div>
    </div>
  );
}
