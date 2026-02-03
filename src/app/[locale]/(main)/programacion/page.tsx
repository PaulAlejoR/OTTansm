'use client';

import Link from 'next/link';
import { Calendar, Tv, Clock, ChevronRight, Play, Bell, Loader2 } from 'lucide-react';
import { useMemo } from 'react';
import Footer from '@/components/layout/Footer';
import { useTodayEvents } from '@/hooks/useSchedule';
import { ScheduleStatus, ScheduleType } from '@/types/schedule.types';

export default function ProgramacionPage() {
  const quickLinks = [
    {
      title: 'Hoy',
      description: 'Ver la programación de hoy',
      href: '/programacion/hoy',
      icon: Clock,
      color: 'from-blue-600 to-cyan-600',
    },
    {
      title: 'Esta Semana',
      description: 'Programación de los próximos 7 días',
      href: '/programacion/semana',
      icon: Calendar,
      color: 'from-purple-600 to-pink-600',
    },
    {
      title: 'Este Mes',
      description: 'Vista mensual completa',
      href: '/programacion/mes',
      icon: Calendar,
      color: 'from-green-600 to-emerald-600',
    },
  ];

  // Fetch today's events from backend
  const { data: todayData, isLoading, error } = useTodayEvents();

  // Transform today's events for display
  const featuredToday = useMemo(() => {
    if (!todayData?.events) return [];

    return todayData.events.slice(0, 6).map((event) => {
      const eventTime = new Date(event.scheduledAt);
      const duration = event.duration ? `${event.duration} min` : '';

      return {
        id: event.id,
        title: event.title,
        channel: event.channelName || 'Canal',
        time: eventTime.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
        duration,
        category: event.type.charAt(0).toUpperCase() + event.type.slice(1),
        live: event.status === ScheduleStatus.LIVE,
      };
    });
  }, [todayData]);

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white">
      <div className="max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 pb-8 sm:pb-12 md:pb-16 lg:pb-20">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">Programación</h1>
          <p className="mt-2 text-base sm:text-lg text-zinc-400">
            Descubre qué ver en nuestros canales
          </p>
        </div>

        {/* Quick Links */}
        <div className="mb-8 sm:mb-10 md:mb-12 grid gap-4 sm:gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700 hover:shadow-lg"
              >
                <div
                  className={`absolute right-0 top-0 h-32 w-32 bg-gradient-to-br ${link.color} opacity-10 blur-2xl transition-opacity group-hover:opacity-20`}
                />
                <div className="relative">
                  <div className={`inline-flex rounded-lg bg-gradient-to-br ${link.color} p-3`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="mt-4 text-xl font-bold">{link.title}</h2>
                  <p className="mt-2 text-sm text-zinc-400">{link.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-red-500">
                    Ver programación
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Featured Today */}
        <div className="mb-8 sm:mb-10 md:mb-12">
          <div className="mb-4 sm:mb-6 flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold">Destacados de Hoy</h2>
            <Link
              href="/programacion/hoy"
              className="flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-400"
            >
              Ver todo
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-red-500" />
            </div>
          ) : featuredToday.length > 0 ? (
            <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredToday.map((program) => (
                <div
                  key={program.id}
                  className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700"
                >
                  {program.live && (
                    <div className="absolute right-4 top-4">
                      <div className="flex items-center gap-1 rounded-full bg-red-600 px-2 py-1 text-xs font-bold text-white">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                        EN VIVO
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600">
                      <Tv className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white group-hover:text-red-500 line-clamp-2">
                        {program.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-400">{program.channel}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Clock className="h-4 w-4" />
                      {program.time}
                      {program.duration && ` - ${program.duration}`}
                    </div>
                    <span className="rounded-full bg-zinc-800 px-2 py-1 text-xs font-medium">
                      {program.category}
                    </span>
                  </div>
                  <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-500">
                    {program.live ? (
                      <>
                        <Play className="h-4 w-4" />
                        Ver ahora
                      </>
                    ) : (
                      <>
                        <Bell className="h-4 w-4" />
                        Recordar
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 rounded-xl border border-zinc-800 bg-zinc-900/50">
              <Tv className="mx-auto h-12 w-12 text-zinc-600 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Sin programación destacada</h3>
              <p className="text-sm text-zinc-400">
                No hay eventos programados para hoy. Revisa la programación semanal.
              </p>
            </div>
          )}
        </div>

        {/* Info Card */}
        <div className="rounded-xl border border-blue-900/50 bg-blue-950/30 p-6">
          <div className="flex gap-4">
            <Calendar className="h-6 w-6 text-blue-400 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-blue-400">Planifica tu entretenimiento</h3>
              <p className="mt-2 text-sm text-blue-300/80">
                Explora nuestra programación completa y configura recordatorios para no perderte tus
                programas favoritos. Puedes ver la programación por día, semana o mes.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
