'use client';

import React from 'react';
import HeroCarousel from '@/components/features/carousel';
import {
  ActionButtons,
  FeaturedContent,
  LiveChannels,
  UpcomingReleases,
  ScheduleSection,
  InfiniteCarousel,
} from '@/components/features/home';

export default function Inicio() {

  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a] text-white w-full">
      <main className="flex-grow w-full">
        {/* 1. CARRUSEL PRINCIPAL */}
        <div className="mb-8 sm:mb-10 md:mb-12">
          <HeroCarousel />
        </div>

        {/* Contenedor principal con padding responsive */}
        <div className="w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
          
          {/* BOTONES DE ACCIÓN */}
          <ActionButtons />

          {/* CARRUSEL INFINITO - Videos y Contenido en Vivo */}
          <div className="mb-8 sm:mb-10 md:mb-12">
            <InfiniteCarousel />
          </div>

          {/* CONTENIDO DESTACADO */}
          <FeaturedContent />

          {/* CANALES EN VIVO */}
          <LiveChannels />

          {/* PRÓXIMOS ESTRENOS */}
          <UpcomingReleases />

          {/* PROGRAMACIÓN */}
          <ScheduleSection />

        </div>
      </main>
    </div>
  );
}
