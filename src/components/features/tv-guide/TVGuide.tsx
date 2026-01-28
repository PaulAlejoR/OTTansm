'use client';

import { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Clock,
  Tv,
  Globe,
  Users,
  Star,
  Radio,
} from 'lucide-react';

interface Program {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  description?: string;
  rating?: string;
  genre?: string;
  isLive?: boolean;
}

interface Channel {
  id: string;
  name: string;
  number: string;
  logo?: string;
  category?: string;
  description?: string;
  streamUrl?: string;
  isHD?: boolean;
  language?: string;
  country?: string;
  rating?: string;
  viewers?: string;
  programs: Program[];
}

interface TVGuideProps {
  channels: Channel[];
  timeSlotMinutes?: number; // Duración de cada slot en minutos (default: 30)
  visibleHours?: number; // Horas visibles en la guía (default: 3)
}

export function TVGuide({ channels, timeSlotMinutes = 30, visibleHours = 3 }: TVGuideProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  // Actualizar la hora actual cada 10 segundos para mejor precisión
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 10000); // Actualizar cada 10 segundos

    return () => clearInterval(interval);
  }, []);

  // Scroll automático al inicio para mostrar la hora actual
  useEffect(() => {
    if (scrollContainerRef.current) {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const startHour = Math.floor(currentHour / 3) * 3; // Redondear a la hora más cercana
      const pixelsPerMinute = 4; // 4 píxeles por minuto (ajustable)
      const minutesSinceStart = (currentHour - startHour) * 60 + currentMinute;
      const scrollPosition = minutesSinceStart * pixelsPerMinute;

      scrollContainerRef.current.scrollLeft = scrollPosition - 100; // -100 para centrar mejor
    }
  }, []);

  // Generar slots de tiempo
  const generateTimeSlots = () => {
    const slots = [];
    const now = new Date();
    const startHour = Math.floor(now.getHours() / 3) * 3; // Empezar en múltiplo de 3

    for (let i = 0; i < visibleHours * 2; i++) {
      const time = new Date();
      time.setHours(startHour + Math.floor((i * timeSlotMinutes) / 60));
      time.setMinutes((i * timeSlotMinutes) % 60);
      time.setSeconds(0);
      slots.push(time);
    }

    return slots;
  };

  const timeSlots = generateTimeSlots();

  // Calcular posición y ancho de un programa
  const getProgramPosition = (program: Program, startTime: Date) => {
    const programStart = program.startTime.getTime();
    const programEnd = program.endTime.getTime();
    const timelineStart = startTime.getTime();
    const pixelsPerMinute = 4;

    const minutesFromStart = (programStart - timelineStart) / 60000;
    const durationMinutes = (programEnd - programStart) / 60000;

    return {
      left: minutesFromStart * pixelsPerMinute,
      width: Math.max(durationMinutes * pixelsPerMinute, 120), // Mínimo 120px
    };
  };

  // Verificar si un programa está actualmente en vivo (cruzando la línea roja)
  const isCurrentlyLive = (program: Program) => {
    const now = currentTime.getTime();
    const start = program.startTime.getTime();
    const end = program.endTime.getTime();
    // El programa está en vivo si la hora actual está entre inicio y fin
    return now >= start && now < end;
  };

  // Verificar si un programa ya terminó (pasado - a la izquierda de la línea roja)
  const isPastProgram = (program: Program) => {
    const now = currentTime.getTime();
    const end = program.endTime.getTime();
    // El programa ya pasó si terminó antes de la hora actual
    return now >= end;
  };

  // Formatear hora
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  // Scroll manual
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 480; // 2 horas aprox
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const timelineStartTime = timeSlots[0];
  const currentTimePosition = ((currentTime.getTime() - timelineStartTime.getTime()) / 60000) * 4;

  // Calcular el progreso del programa en vivo
  const getProgramProgress = (program: Program) => {
    const now = currentTime.getTime();
    const start = program.startTime.getTime();
    const end = program.endTime.getTime();
    const total = end - start;
    const elapsed = now - start;
    return Math.min(Math.max((elapsed / total) * 100, 0), 100);
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-zinc-800/50 bg-[#0f0f0f] shadow-2xl">
      {/* Header con controles */}
      <div className="flex items-center justify-between border-b border-zinc-800/50 bg-[#1a1a1a] px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="rounded-lg border border-blue-500/20 bg-blue-600/10 p-2">
            <Clock className="h-5 w-5 text-blue-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Guía de Programación</h2>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-1.5 w-1.5 animate-ping rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500"></span>
              </span>
              {formatTime(currentTime)}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className="group rounded-lg bg-zinc-800/50 p-2 text-white transition-all hover:bg-zinc-700"
            aria-label="Anterior"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="group rounded-lg bg-zinc-800/50 p-2 text-white transition-all hover:bg-zinc-700"
            aria-label="Siguiente"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Timeline y contenido */}
      <div className="relative">
        {/* Línea de tiempo (header de horas) */}
        <div className="sticky top-0 z-20 flex bg-[#1a1a1a]">
          {/* Columna de canales (sticky) */}
          <div className="sticky left-0 z-30 w-32 shrink-0 border-r border-b border-zinc-800/50 bg-[#1a1a1a] p-3">
            <div className="flex items-center justify-center gap-2">
              <Tv className="h-4 w-4 text-blue-400" />
            </div>
          </div>

          {/* Horas */}
          <div
            ref={timelineRef}
            className="scrollbar-hide flex overflow-x-scroll"
            style={{ scrollBehavior: 'smooth' }}
          >
            {timeSlots.map((time, index) => (
              <div
                key={index}
                className="min-w-[380px] shrink-0 border-r border-b border-zinc-800/30 bg-[#0f0f0f] p-3 text-center"
              >
                <span className="text-sm font-semibold text-gray-300">{formatTime(time)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Grid de canales y programas */}
        <div className="relative overflow-y-auto">
          {/* Línea de tiempo actual - GLOBAL (fuera del map) */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 z-30 w-1 bg-red-500 shadow-lg shadow-red-500/50"
            style={{
              left: `calc(128px + ${currentTimePosition * 1.357}px)`, // 128px = ancho del sidebar, ajuste de escala
              display:
                currentTimePosition >= 0 && currentTimePosition <= visibleHours * 2 * 280
                  ? 'block'
                  : 'none',
            }}
          >
            <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-red-300 bg-red-500 shadow-lg shadow-red-500/50" />
          </div>

          {channels.map((channel) => (
            <div
              key={channel.id}
              className="flex border-b border-zinc-800/30 transition-colors last:border-b-0 hover:bg-zinc-900/10"
            >
              {/* Canal (sticky) - Logo compacto vertical */}
              <div className="sticky left-0 z-10 flex w-32 shrink-0 items-center justify-center border-r border-zinc-800/50 bg-[#1a1a1a] p-3">
                <div className="flex flex-col items-center gap-2">
                  {/* Logo del canal */}
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-xl border border-blue-500/50 bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg">
                    {channel.logo ? (
                      <img
                        src={channel.logo}
                        alt={channel.name}
                        className="h-14 w-14 rounded-lg object-contain"
                      />
                    ) : (
                      <span className="text-lg font-black text-white">
                        {channel.number.replace('CH-', '')}
                      </span>
                    )}
                    {channel.isHD && (
                      <span className="absolute -top-1 -right-1 rounded bg-blue-500 px-1.5 py-0.5 text-[8px] font-bold text-white">
                        HD
                      </span>
                    )}
                  </div>

                  {/* Nombre del canal */}
                  <div className="text-center">
                    <div className="max-w-[80px] truncate text-[10px] font-bold text-white">
                      {channel.name}
                    </div>
                    {channel.category && (
                      <div className="mt-0.5 text-[8px] text-gray-500 uppercase">
                        {channel.category}
                      </div>
                    )}
                  </div>

                  {/* Indicador en vivo */}
                  {channel.programs.some((p) => {
                    const now = new Date();
                    return now >= p.startTime && now <= p.endTime;
                  }) && (
                    <span className="flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-1.5 w-1.5 animate-ping rounded-full bg-red-500 opacity-75"></span>
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500"></span>
                    </span>
                  )}
                </div>
              </div>

              {/* Programas - Estilo Banner Gigante */}
              <div
                ref={scrollContainerRef}
                className="scrollbar-hide relative flex-1 overflow-x-scroll"
                style={{
                  height: '240px',
                  scrollBehavior: 'smooth',
                }}
                onScroll={(e) => {
                  // Sincronizar scroll con el timeline
                  if (timelineRef.current) {
                    timelineRef.current.scrollLeft = e.currentTarget.scrollLeft;
                  }
                }}
              >
                <div
                  className="relative h-full"
                  style={{
                    width: `${visibleHours * 2 * 380}px`, // 380px por cada 30 min
                  }}
                >
                  {/* Grid de slots de tiempo */}
                  {timeSlots.map((_, index) => (
                    <div
                      key={index}
                      className="absolute h-full border-r border-zinc-800/20"
                      style={{
                        left: `${index * 380}px`,
                        width: '380px',
                      }}
                    />
                  ))}

                  {/* Programas - Diseño tipo TVOS */}
                  {channel.programs.map((program) => {
                    const position = getProgramPosition(program, timelineStartTime);
                    const isLive = isCurrentlyLive(program);
                    const isPast = isPastProgram(program);
                    const progress = isLive ? getProgramProgress(program) : 0;
                    const adjustedWidth = position.width * 1.357; // Ajuste de escala para el nuevo diseño
                    const adjustedLeft = position.left * 1.357;
                    const cardGap = 20; // Gap a la derecha de cada tarjeta

                    return (
                      <div
                        key={program.id}
                        className={`group absolute cursor-pointer rounded-xl transition-all hover:z-20 hover:scale-[1.02] ${
                          isLive
                            ? 'top-4 bottom-4 border-2 border-red-600/80 shadow-lg shadow-red-500/30'
                            : isPast
                              ? 'top-6 bottom-6 border border-zinc-800/20 opacity-50'
                              : 'top-6 bottom-6 border border-zinc-700/30'
                        } `}
                        style={{
                          left: `${adjustedLeft}px`,
                          width: `${Math.max(adjustedWidth - cardGap, 160)}px`,
                        }}
                        title={program.description || program.title}
                      >
                        {/* Contenedor con imagen de fondo para programas en vivo */}
                        <div
                          className={`relative h-full overflow-hidden rounded-xl ${
                            isLive
                              ? 'border-l-4 border-red-500 bg-gradient-to-br from-red-950/90 via-zinc-900 to-zinc-900'
                              : isPast
                                ? 'border-l-2 border-zinc-800/30 bg-zinc-950/60'
                                : 'border-l-2 border-zinc-700 bg-zinc-900/70 hover:bg-zinc-800/80'
                          } `}
                        >
                          {/* Imagen de fondo decorativa para programa en vivo */}
                          {isLive && (
                            <div className="absolute inset-0 opacity-25">
                              <div className="absolute inset-0 bg-gradient-to-br from-red-600/40 via-orange-600/20 to-transparent" />
                              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,rgba(239,68,68,0.4),transparent_60%)]" />
                            </div>
                          )}

                          <div className="relative flex h-full flex-col p-5">
                            {/* Header del programa */}
                            <div className="mb-3 flex flex-wrap gap-2">
                              {/* Solo mostrar EN VIVO cuando está cruzando la línea roja */}
                              {isLive && (
                                <div className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-3 py-1.5 shadow-lg shadow-red-600/50">
                                  <span className="flex h-2 w-2">
                                    <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-white opacity-75"></span>
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white"></span>
                                  </span>
                                  <span className="text-[11px] font-black tracking-wider text-white uppercase">
                                    EN VIVO
                                  </span>
                                </div>
                              )}

                              {/* Género/Categoría */}
                              {program.genre && (
                                <div
                                  className={`inline-block rounded-lg px-3 py-1.5 text-[10px] font-bold tracking-wide uppercase ${
                                    isLive
                                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/40'
                                      : isPast
                                        ? 'border border-zinc-800 bg-zinc-900 text-gray-500'
                                        : 'border border-zinc-700 bg-zinc-800 text-gray-300'
                                  } `}
                                >
                                  {program.genre}
                                </div>
                              )}
                            </div>

                            {/* Título del programa - Más grande y prominente */}
                            <h3
                              className={`mb-3 line-clamp-2 leading-tight font-bold ${
                                isLive
                                  ? 'text-xl text-white drop-shadow-lg'
                                  : isPast
                                    ? 'text-base text-gray-500'
                                    : 'text-base text-gray-300'
                              } `}
                            >
                              {program.title}
                            </h3>

                            {/* Descripción */}
                            {program.description && adjustedWidth > 250 && (
                              <p
                                className={`mb-3 line-clamp-2 text-xs ${
                                  isLive
                                    ? 'text-gray-300'
                                    : isPast
                                      ? 'text-gray-600'
                                      : 'text-gray-500'
                                }`}
                              >
                                {program.description}
                              </p>
                            )}

                            {/* Spacer */}
                            <div className="flex-1" />

                            {/* Footer - Hora y badges */}
                            <div className="mt-auto space-y-2">
                              <div className="flex items-center justify-between gap-3">
                                <span
                                  className={`text-sm font-bold ${isLive ? 'text-white' : isPast ? 'text-gray-600' : 'text-gray-400'} `}
                                >
                                  {formatTime(program.startTime)}
                                </span>
                                <div className="flex items-center gap-2">
                                  {program.rating && (
                                    <span
                                      className={`rounded-md px-2.5 py-1 text-[10px] font-bold ${
                                        isLive
                                          ? 'bg-yellow-500 text-black shadow-md'
                                          : isPast
                                            ? 'border border-zinc-800 bg-zinc-900 text-gray-600'
                                            : 'border border-zinc-700 bg-zinc-800 text-yellow-400'
                                      } `}
                                    >
                                      {program.rating}
                                    </span>
                                  )}
                                  {/* Solo mostrar Play en programas EN VIVO */}
                                  {isLive && (
                                    <div className="rounded-lg bg-white/10 p-1.5 backdrop-blur-sm">
                                      <Play className="h-4 w-4 fill-white text-white" />
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Barra de progreso SOLO para programas EN VIVO */}
                              {isLive && (
                                <div className="relative h-2 w-full overflow-hidden rounded-full border border-zinc-700/50 bg-zinc-800/80">
                                  <div
                                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-500 via-orange-500 to-red-600 shadow-lg shadow-red-500/50 transition-all duration-1000"
                                    style={{ width: `${progress}%` }}
                                  />
                                  <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Estilos para ocultar scrollbar */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
