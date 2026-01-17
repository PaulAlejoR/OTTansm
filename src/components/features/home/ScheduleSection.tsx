'use client';

import React from 'react';
import { Calendar } from 'lucide-react';
import { Hoy } from '@/components/features/schedule';

export function ScheduleSection() {
  return (
    <section className="mb-12 sm:mb-16 md:mb-20">
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <div className="bg-gradient-to-r from-orange-600 to-yellow-600 p-2 sm:p-2.5 rounded-lg">
          <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Programación de Hoy</h2>
      </div>
      <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8">
        <Hoy />
      </div>
    </section>
  );
}
