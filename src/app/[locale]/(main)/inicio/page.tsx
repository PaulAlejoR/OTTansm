'use client';

import React from 'react';
import Link from 'next/link';
import { Play, Grid } from 'lucide-react';
import HeroCarousel from '@/components/features/carousel';
import Footer from '@/components/layout/Footer';
import { Hoy, Semanal } from '@/components/features/schedule';

export default function Inicio() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a] text-white">
      <main className="flex-grow pb-12">
        {/* 1. CARRUSEL PRINCIPAL */}
        <div className="mb-10">
          <HeroCarousel></HeroCarousel>
        </div>

        {/* 2. BOTONES DE ACCIÓN (CTAs) */}
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-8">
            {/* Botón Azul: Explorar Contenido */}
            <Link href="/explorar" className="group relative w-full md:w-1/2">
              <div className="absolute inset-0 rounded-2xl bg-blue-600 opacity-20 blur transition-opacity duration-300 group-hover:opacity-40" />
              <button className="relative flex w-full transform items-center justify-center gap-3 rounded-2xl bg-[#0052cc] px-8 py-6 font-bold text-white shadow-lg transition-all group-hover:-translate-y-1 hover:bg-[#0065ff] active:scale-95">
                <Grid className="h-6 w-6" />
                <span className="text-xl">Explorar Contenido</span>
              </button>
            </Link>

            {/* Botón Naranja: Ver Transmisión (Con Badge) */}
            <Link href="/live" className="group relative w-full md:w-1/2">
              <div className="absolute inset-0 rounded-2xl bg-orange-500 opacity-20 blur transition-opacity duration-300 group-hover:opacity-40" />
              <button className="relative flex w-full transform items-center justify-center gap-4 rounded-2xl bg-[#f7941d] px-8 py-6 font-bold text-white shadow-lg transition-all group-hover:-translate-y-1 hover:bg-[#fffa2d] hover:text-orange-900 active:scale-95">
                {/* Badge EN VIVO */}
                <div className="flex animate-pulse items-center gap-1 rounded bg-red-600 px-2 py-1 text-xs font-black text-white shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-white" />
                  EN VIVO
                </div>

                <span className="text-xl">Ver Transmisión</span>
              </button>
            </Link>
          </div>
        </div>
      </main>
      <Footer></Footer>
    </div>
  );
}
