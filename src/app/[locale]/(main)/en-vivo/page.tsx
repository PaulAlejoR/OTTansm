'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useChannels, usePopularChannels, useChannelStats } from '@/hooks/useChannel';
import { TVGuide } from '@/components/features/tv-guide/TVGuide';
import type { Channel, PopularChannel } from '@/types/channel.types';
import { Tv, Users, Radio, TrendingUp, AlertCircle, RefreshCw } from 'lucide-react';

// Interfaz para programa en la guía de TV
interface TVProgram {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  description?: string;
  rating?: string;
  genre?: string;
  isLive: boolean;
}

// Interfaz para canal en la guía de TV
interface TVChannel {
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
  isVerified?: boolean;
  programs: TVProgram[];
}

// Función para generar programación simulada basada en el canal
const generateProgramsForChannel = (channel: Channel | PopularChannel, index: number): TVProgram[] => {
  const now = new Date();
  const programs: TVProgram[] = [];
  let currentTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 6, 0);

  const programTemplates = [
    { title: `${channel.name} - En Vivo`, duration: 60, genre: 'En Vivo' },
    { title: 'Programa Especial', duration: 30, genre: 'Entretenimiento' },
    { title: 'Noticias del Día', duration: 30, genre: 'Noticias' },
    { title: 'Magazine Matutino', duration: 60, genre: 'Magazine' },
    { title: 'Documental', duration: 45, genre: 'Documental' },
    { title: 'Show en Vivo', duration: 90, genre: 'Show' },
    { title: 'Contenido Exclusivo', duration: 30, genre: 'Exclusivo' },
    { title: 'Lo Mejor del Canal', duration: 60, genre: 'Recopilación' },
    { title: 'Programa Nocturno', duration: 120, genre: 'Nocturno' },
    { title: 'Cierre del Día', duration: 30, genre: 'Cierre' },
  ];

  let programIndex = 0;
  while (currentTime.getHours() < 24 || (currentTime.getHours() === 0 && currentTime.getMinutes() === 0)) {
    const template = programTemplates[programIndex % programTemplates.length];
    const endTime = new Date(currentTime.getTime() + template.duration * 60000);
    const isLive = now >= currentTime && now < endTime;
    
    programs.push({
      id: `${channel.id}-p${programs.length}`,
      title: template.title,
      startTime: new Date(currentTime),
      endTime: new Date(endTime),
      description: `Transmisión de ${channel.name}`,
      rating: 'TV-G',
      genre: template.genre,
      isLive,
    });
    
    currentTime = endTime;
    programIndex++;
    if (programs.length >= 15) break;
  }
  
  return programs;
};

// Función para transformar canales de la API al formato de TVGuide
const transformChannelsForTVGuide = (
  channels: (Channel | PopularChannel)[],
  popularChannels?: PopularChannel[]
): TVChannel[] => {
  return channels.map((channel, index) => {
    const popularInfo = popularChannels?.find(p => p.id === channel.id);
    
    return {
      id: channel.id,
      name: channel.name,
      number: `CH-${(index + 1).toString().padStart(3, '0')}`,
      logo: channel.avatarUrl,
      category: 'isVerified' in channel && channel.isVerified ? 'Verificado' : 'General',
      description: 'description' in channel ? channel.description : undefined,
      streamUrl: `/watch/${channel.slug || channel.id}`,
      isHD: true,
      language: 'Español',
      country: 'Internacional',
      rating: 'TV-G',
      viewers: popularInfo 
        ? `${(popularInfo.subscribersCount / 1000).toFixed(1)}K`
        : `${((channel.subscribersCount || 0) / 1000).toFixed(1)}K`,
      isVerified: 'isVerified' in channel ? channel.isVerified : false,
      programs: generateProgramsForChannel(channel, index),
    };
  });
};

export default function EnVivoPage() {
  const { 
    data: channelsData, 
    isLoading: isLoadingChannels, 
    error: channelsError,
    refetch: refetchChannels 
  } = useChannels({ 
    limit: 20,
    isActive: true,
  });

  const { 
    data: popularChannels, 
    isLoading: isLoadingPopular 
  } = usePopularChannels({ limit: 10 });

  const { data: stats } = useChannelStats();

  const tvGuideChannels = useMemo(() => {
    if (!channelsData?.data) return [];
    return transformChannelsForTVGuide(channelsData.data, popularChannels || []);
  }, [channelsData, popularChannels]);

  const isLoading = isLoadingChannels || isLoadingPopular;

  if (isLoading) {
    return (
      <main className="w-full min-h-screen bg-[#0a0a0a] text-white">
        <div className="relative overflow-hidden bg-gradient-to-br from-red-950 via-black to-black pt-20 sm:pt-24 pb-8 sm:pb-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.15),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(220,38,38,0.1),transparent_50%)]" />
          
          <div className="relative w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
            <div className="mb-4 sm:mb-6 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-red-600/20 border border-red-600/30 px-3 sm:px-4 py-1.5 sm:py-2 backdrop-blur-sm">
              <span className="flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                <span className="animate-ping absolute inline-flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-red-500"></span>
              </span>
              <span className="text-xs sm:text-sm font-semibold text-red-400">EN VIVO AHORA</span>
            </div>

            <h1 className="mb-3 sm:mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Guía de <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">Programación</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl">
              Consulta la programación en vivo de todos tus canales favoritos en tiempo real.
            </p>
          </div>
        </div>

        <div className="w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10">
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
            <div className="text-gray-400">Cargando canales en vivo...</div>
          </div>
        </div>
      </main>
    );
  }

  if (channelsError) {
    return (
      <main className="w-full min-h-screen bg-[#0a0a0a] text-white">
        <div className="relative overflow-hidden bg-gradient-to-br from-red-950 via-black to-black pt-20 sm:pt-24 pb-8 sm:pb-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.15),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(220,38,38,0.1),transparent_50%)]" />
          
          <div className="relative w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
            <h1 className="mb-3 sm:mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Guía de <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">Programación</span>
            </h1>
          </div>
        </div>

        <div className="w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10">
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <AlertCircle className="h-16 w-16 text-red-500" />
            <div className="text-xl text-white font-semibold">Error al cargar los canales</div>
            <p className="text-gray-400 text-center max-w-md">
              No pudimos conectar con el servidor. Por favor, verifica tu conexión e intenta de nuevo.
            </p>
            <button
              onClick={() => refetchChannels()}
              className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              Reintentar
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!tvGuideChannels.length) {
    return (
      <main className="w-full min-h-screen bg-[#0a0a0a] text-white">
        <div className="relative overflow-hidden bg-gradient-to-br from-red-950 via-black to-black pt-20 sm:pt-24 pb-8 sm:pb-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.15),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(220,38,38,0.1),transparent_50%)]" />
          
          <div className="relative w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
            <h1 className="mb-3 sm:mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Guía de <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">Programación</span>
            </h1>
          </div>
        </div>

        <div className="w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10">
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Tv className="h-16 w-16 text-gray-500" />
            <div className="text-xl text-white font-semibold">No hay canales disponibles</div>
            <p className="text-gray-400 text-center max-w-md">
              Actualmente no hay canales transmitiendo en vivo. Vuelve más tarde.
            </p>
            <Link
              href="/canales"
              className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              Ver todos los canales
            </Link>
          </div>
        </div>
      </main>
    );
  }
  
  return (
    <main className="w-full min-h-screen bg-[#0a0a0a] text-white">
      <div className="relative overflow-hidden bg-gradient-to-br from-red-950 via-black to-black pt-20 sm:pt-24 pb-8 sm:pb-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(220,38,38,0.1),transparent_50%)]" />
        
        <div className="relative w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
          <div className="mb-4 sm:mb-6 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-red-600/20 border border-red-600/30 px-3 sm:px-4 py-1.5 sm:py-2 backdrop-blur-sm">
            <span className="flex h-1.5 w-1.5 sm:h-2 sm:w-2">
              <span className="animate-ping absolute inline-flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-red-500"></span>
            </span>
            <span className="text-xs sm:text-sm font-semibold text-red-400">EN VIVO AHORA</span>
          </div>

          <h1 className="mb-3 sm:mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Guía de <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">Programación</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl">
            Consulta la programación en vivo de todos tus canales favoritos en tiempo real.
          </p>

          <div className="flex flex-wrap gap-4 sm:gap-6">
            <div className="flex items-center gap-2 bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2">
              <Tv className="h-5 w-5 text-red-400" />
              <div>
                <div className="text-lg font-bold text-white">{tvGuideChannels.length}</div>
                <div className="text-xs text-gray-400">Canales en vivo</div>
              </div>
            </div>
            {stats && (
              <>
                <div className="flex items-center gap-2 bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2">
                  <Users className="h-5 w-5 text-green-400" />
                  <div>
                    <div className="text-lg font-bold text-white">{stats.totalSubscriptions?.toLocaleString() || 0}</div>
                    <div className="text-xs text-gray-400">Suscriptores totales</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2">
                  <TrendingUp className="h-5 w-5 text-blue-400" />
                  <div>
                    <div className="text-lg font-bold text-white">{stats.verifiedChannels || 0}</div>
                    <div className="text-xs text-gray-400">Canales verificados</div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 md:py-10">
        <TVGuide channels={tvGuideChannels} visibleHours={6} timeSlotMinutes={30} />

        {popularChannels && popularChannels.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-red-500" />
              Canales Populares
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {popularChannels.slice(0, 10).map((channel) => (
                <Link
                  key={channel.id}
                  href={`/canales/${channel.slug || channel.id}`}
                  className="group bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 hover:border-red-500/50 hover:bg-zinc-800/50 transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    {channel.avatarUrl ? (
                      <img 
                        src={channel.avatarUrl} 
                        alt={channel.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">
                          {channel.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold text-white group-hover:text-red-400 transition-colors">
                        {channel.name}
                      </div>
                      {channel.isVerified && (
                        <span className="inline-flex items-center gap-1 text-xs text-blue-400">
                          <svg className="h-3 w-3 fill-current" viewBox="0 0 20 20">
                            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                          </svg>
                          Verificado
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {channel.subscribersCount?.toLocaleString() || 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <Radio className="h-3 w-3 text-red-500" />
                      En vivo
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            href="/canales"
            className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors border border-zinc-700"
          >
            <Tv className="h-5 w-5" />
            Ver todos los canales
          </Link>
        </div>
      </div>
    </main>
  );
}
