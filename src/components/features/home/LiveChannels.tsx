'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { Radio, ChevronRight, Loader2 } from 'lucide-react';
import { SearchResultCard, type SearchResultCardProps } from '@/components/search';
import { usePopularChannels } from '@/hooks/useChannel';

export function LiveChannels() {
  // Fetch popular/live channels from backend
  const { data: channels, isLoading, error } = usePopularChannels({ limit: 4 });

  // Transform backend data to SearchResultCard format
  const liveChannelsList: SearchResultCardProps[] = useMemo(() => {
    if (!channels) return [];
    return channels.map((channel) => ({
      id: channel.id,
      title: channel.name,
      type: 'live' as const,
      views: channel.subscribersCount
        ? channel.subscribersCount >= 1000000
          ? `${(channel.subscribersCount / 1000000).toFixed(1)}M`
          : channel.subscribersCount >= 1000
            ? `${(channel.subscribersCount / 1000).toFixed(1)}K`
            : channel.subscribersCount.toString()
        : undefined,
      category: channel.isVerified ? 'Verificado' : 'Canal',
      thumbnailUrl: channel.avatarUrl || undefined,
      description: channel.description || `Canal oficial de ${channel.name}`,
    }));
  }, [channels]);

  if (error) {
    return null;
  }

  return (
    <section className="mb-12 sm:mb-16 md:mb-20">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="bg-gradient-to-r from-red-600 to-orange-600 p-2 sm:p-2.5 rounded-lg">
            <Radio className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">En Vivo Ahora</h2>
        </div>
        <Link
          href="/en-vivo"
          className="flex items-center gap-1 sm:gap-2 text-red-400 hover:text-red-300 transition-colors text-sm sm:text-base font-semibold"
        >
          <span className="hidden sm:inline">Ver todo</span>
          <span className="sm:hidden">Más</span>
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </Link>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-red-500" />
        </div>
      ) : liveChannelsList.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          No hay canales en vivo disponibles
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {liveChannelsList.map((channel) => (
            <SearchResultCard key={channel.id} {...channel} />
          ))}
        </div>
      )}
    </section>
  );
}
