'use client';

import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Clock, Tv, Globe, Users, Star, Radio } from 'lucide-react';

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

export function TVGuide({ 
  channels, 
  timeSlotMinutes = 30,
  visibleHours = 3 
}: TVGuideProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  // Actualizar la hora actual cada minuto
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Actualizar cada minuto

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
      time.setHours(startHour + Math.floor(i * timeSlotMinutes / 60));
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

  // Verificar si un programa está actualmente en vivo
  const isCurrentlyLive = (program: Program) => {
    const now = currentTime.getTime();
    return now >= program.startTime.getTime() && now <= program.endTime.getTime();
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

  return (
    <div className="w-full bg-[#0f0f0f] rounded-2xl overflow-hidden border border-zinc-800/50 shadow-2xl">
      {/* Header con controles */}
      <div className="flex items-center justify-between border-b border-zinc-800/50 bg-[#1a1a1a] px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="rounded-lg bg-blue-600/10 p-2 border border-blue-500/20">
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
          <div className="sticky left-0 z-30 w-64 shrink-0 border-b border-r border-zinc-800/50 bg-[#1a1a1a] p-3">
            <div className="flex items-center gap-2">
              <Tv className="h-4 w-4 text-blue-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-500">Canal / Transmisión</span>
            </div>
          </div>

          {/* Horas */}
          <div 
            ref={timelineRef}
            className="flex overflow-x-scroll scrollbar-hide"
            style={{ scrollBehavior: 'smooth' }}
          >
            {timeSlots.map((time, index) => (
              <div
                key={index}
                className="min-w-[280px] shrink-0 border-b border-r border-zinc-800/30 bg-[#0f0f0f] p-3 text-center"
              >
                <span className="text-sm font-semibold text-gray-300">
                  {formatTime(time)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Grid de canales y programas */}
        <div className="relative overflow-y-auto">
          {/* Línea de tiempo actual - GLOBAL (fuera del map) */}
          <div 
            className="absolute top-0 bottom-0 z-30 w-0.5 bg-red-500 pointer-events-none"
            style={{ 
              left: `calc(256px + ${currentTimePosition}px)`, // 256px = ancho del sidebar de canales (w-64)
              display: currentTimePosition >= 0 && currentTimePosition <= visibleHours * 2 * 280 ? 'block' : 'none'
            }}
          >
            <div className="absolute -top-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-red-500 border-2 border-red-300" />
            <div className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-red-500 border-2 border-red-300" />
          </div>

          {channels.map((channel) => (
            <div key={channel.id} className="flex border-b border-zinc-800/30 last:border-b-0 hover:bg-zinc-900/20 transition-colors">
              {/* Canal (sticky) - Información expandida */}
              <div className="sticky left-0 z-10 w-64 shrink-0 border-r border-zinc-800/50 bg-[#1a1a1a] p-3">
                <div className="flex items-start gap-2.5">
                  {/* Logo/Número del canal */}
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-red-700 border border-red-500/50 shadow-lg">
                    {channel.logo ? (
                      <img src={channel.logo} alt={channel.name} className="h-10 w-10 object-contain rounded" />
                    ) : (
                      <span className="text-sm font-black text-white">{channel.number.replace('IP-', '')}</span>
                    )}
                    {channel.isHD && (
                      <span className="absolute -top-1 -right-1 bg-blue-500 text-[8px] font-bold text-white px-1 rounded">HD</span>
                    )}
                  </div>
                  
                  {/* Información del canal */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <div className="truncate text-sm font-bold text-white">{channel.name}</div>
                      {/* Indicador en vivo */}
                      {channel.programs.some(p => {
                        const now = new Date();
                        return now >= p.startTime && now <= p.endTime;
                      }) && (
                        <span className="flex h-1.5 w-1.5 shrink-0">
                          <span className="absolute inline-flex h-1.5 w-1.5 animate-ping rounded-full bg-red-500 opacity-75"></span>
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500"></span>
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-gray-500 mb-1">{channel.number}</div>
                    
                    {/* Badges de información del canal */}
                    <div className="flex flex-wrap gap-1">
                      {channel.category && (
                        <span className="inline-flex items-center gap-0.5 bg-purple-600/20 border border-purple-500/30 text-purple-400 text-[9px] px-1.5 py-0.5 rounded-full">
                          <Tv className="h-2.5 w-2.5" />
                          {channel.category}
                        </span>
                      )}
                      {channel.language && (
                        <span className="inline-flex items-center gap-0.5 bg-blue-600/20 border border-blue-500/30 text-blue-400 text-[9px] px-1.5 py-0.5 rounded-full">
                          <Globe className="h-2.5 w-2.5" />
                          {channel.language}
                        </span>
                      )}
                    </div>
                    
                    {/* Viewers y Rating */}
                    <div className="flex items-center gap-2 mt-1">
                      {channel.viewers && (
                        <span className="inline-flex items-center gap-0.5 text-[9px] text-green-400">
                          <Users className="h-2.5 w-2.5" />
                          {channel.viewers}
                        </span>
                      )}
                      {channel.rating && (
                        <span className="inline-flex items-center gap-0.5 text-[9px] text-yellow-400">
                          <Star className="h-2.5 w-2.5" />
                          {channel.rating}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Programas */}
              <div 
                ref={scrollContainerRef}
                className="relative flex-1 overflow-x-scroll scrollbar-hide"
                style={{ 
                  height: '110px',
                  scrollBehavior: 'smooth'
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
                    width: `${visibleHours * 2 * 280}px`, // 280px por cada 30 min
                  }}
                >
                  {/* Grid de slots de tiempo */}
                  {timeSlots.map((_, index) => (
                    <div
                      key={index}
                      className="absolute h-full border-r border-zinc-800/30"
                      style={{
                        left: `${index * 280}px`,
                        width: '280px',
                      }}
                    />
                  ))}

                  {/* Programas */}
                  {channel.programs.map((program) => {
                    const position = getProgramPosition(program, timelineStartTime);
                    const isLive = isCurrentlyLive(program);

                    return (
                      <div
                        key={program.id}
                        className={`
                          group absolute top-1.5 bottom-1.5 cursor-pointer rounded-lg border transition-all hover:z-10
                          ${isLive 
                            ? 'border-transparent bg-gradient-to-r from-red-600 to-red-700 shadow-lg shadow-red-900/30' 
                            : 'border-zinc-700/50 bg-zinc-800/90 hover:bg-zinc-800 hover:border-zinc-600'
                          }
                        `}
                        style={{
                          left: `${position.left}px`,
                          width: `${position.width}px`,
                        }}
                        title={program.description || program.title}
                      >
                        <div className="flex h-full flex-col justify-between p-2.5 overflow-hidden">
                          <div className="min-w-0">
                            {isLive && (
                              <div className="mb-1 flex items-center gap-1.5">
                                <span className="flex h-1.5 w-1.5">
                                  <span className="absolute inline-flex h-1.5 w-1.5 animate-ping rounded-full bg-white opacity-75"></span>
                                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white"></span>
                                </span>
                                <span className="text-[10px] font-black uppercase tracking-wider text-white">EN VIVO</span>
                                <Radio className="h-2.5 w-2.5 text-white animate-pulse" />
                              </div>
                            )}
                            <div className="truncate text-sm font-bold text-white">
                              {program.title}
                            </div>
                            {/* Descripción del programa */}
                            {program.description && position.width > 200 && (
                              <div className="truncate text-[10px] text-gray-300 mt-0.5">
                                {program.description}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-medium text-gray-300 truncate">
                              {formatTime(program.startTime)} - {formatTime(program.endTime)}
                            </span>
                            <div className="flex items-center gap-1 shrink-0">
                              {/* Rating del programa */}
                              {program.rating && (
                                <span className={`text-[8px] font-bold px-1 py-0.5 rounded ${
                                  isLive ? 'bg-white/20 text-white' : 'bg-yellow-600/30 text-yellow-400'
                                }`}>
                                  {program.rating}
                                </span>
                              )}
                              {/* Género del programa */}
                              {program.genre && position.width > 180 && (
                                <span className={`text-[8px] px-1 py-0.5 rounded ${
                                  isLive ? 'bg-white/20 text-white' : 'bg-purple-600/30 text-purple-400'
                                }`}>
                                  {program.genre}
                                </span>
                              )}
                              {isLive && (
                                <Play className="h-3 w-3 fill-white text-white" />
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
