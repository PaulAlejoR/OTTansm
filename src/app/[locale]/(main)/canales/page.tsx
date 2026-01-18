/**
 * Channels Page - Lista pública de canales
 * Route: /canales
 */

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useChannels, usePopularChannels, useChannelStats } from '@/hooks/useChannel';
import { ChannelSortBy, type Channel } from '@/types/channel.types';
import { Search, TrendingUp, CheckCircle } from 'lucide-react';

export default function ChannelsPage() {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<ChannelSortBy>(ChannelSortBy.SUBSCRIBERS);
  const [page, setPage] = useState(1);

  // Queries
  const {
    data: channelsData,
    isLoading: isLoadingChannels,
    error: channelsError,
  } = useChannels({
    page,
    limit: 12,
    search: search || undefined,
    sortBy,
    sortOrder: 'desc',
    isActive: true,
  });

  const { data: popularChannels, isLoading: isLoadingPopular } = usePopularChannels({
    limit: 100,
  });

  const { data: stats, isLoading: isLoadingStats } = useChannelStats();

  const isLoading = isLoadingChannels || isLoadingStats;

  // Generar color de gradiente basado en el ID
  const getGradient = (id: string) => {
    const gradients = [
      'from-red-600 to-orange-600',
      'from-blue-600 to-cyan-600',
      'from-green-600 to-emerald-600',
      'from-purple-600 to-pink-600',
      'from-yellow-600 to-orange-600',
      'from-indigo-600 to-blue-600',
      'from-rose-600 to-pink-600',
      'from-teal-600 to-cyan-600',
    ];
    const index = id.charCodeAt(0) % gradients.length;
    return gradients[index];
  };

  // Formatear número de suscriptores
  const formatSubscribers = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <main className="min-h-screen w-full bg-[#0a0a0a] text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-zinc-950 via-black to-black pb-8 pt-20 sm:pb-12 sm:pt-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(147,51,234,0.1),transparent_50%)]" />

        <div className="relative mx-auto w-full max-w-[2000px] px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-blue-600/30 bg-blue-600/20 px-3 py-1.5 backdrop-blur-sm sm:mb-6 sm:gap-2 sm:px-4 sm:py-2">
            <svg
              className="h-3.5 w-3.5 text-blue-400 sm:h-4 sm:w-4"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
            </svg>
            <span className="text-xs font-semibold text-blue-400 sm:text-sm">CANALES OFICIALES</span>
          </div>

          <h1 className="mb-3 text-3xl font-bold leading-tight text-white sm:mb-4 sm:text-4xl md:text-5xl lg:text-6xl">
            Descubre{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Canales
            </span>
          </h1>
          <p className="mb-6 max-w-2xl text-base text-gray-300 sm:mb-8 sm:text-lg md:text-xl">
            Explora contenido exclusivo de tus creadores favoritos
          </p>

          {/* Estadísticas */}
          <div className="grid max-w-2xl grid-cols-3 gap-2 sm:gap-3 md:gap-4">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3 backdrop-blur-sm sm:rounded-xl sm:p-4">
              <div className="text-xl font-bold text-blue-400 sm:text-2xl md:text-3xl">
                {isLoadingStats ? '...' : stats?.totalChannels ?? 0}
              </div>
              <div className="text-xs text-gray-400 sm:text-sm">Canales</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3 backdrop-blur-sm sm:rounded-xl sm:p-4">
              <div className="text-xl font-bold text-green-400 sm:text-2xl md:text-3xl">
                {isLoadingStats ? '...' : stats?.verifiedChannels ?? 0}
              </div>
              <div className="text-xs text-gray-400 sm:text-sm">Verificados</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3 backdrop-blur-sm sm:rounded-xl sm:p-4">
              <div className="text-xl font-bold text-purple-400 sm:text-2xl md:text-3xl">
                {isLoadingStats ? '...' : formatSubscribers(stats?.totalSubscriptions ?? 0)}
              </div>
              <div className="text-xs text-gray-400 sm:text-sm">Suscriptores</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[2000px] px-3 py-6 sm:px-4 sm:py-8 md:px-6 md:py-10 lg:px-8 xl:px-12">
        {/* Search and Filters */}
        <div className="mb-6 space-y-3 sm:mb-8 sm:space-y-4">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 sm:left-4 sm:h-5 sm:w-5" />
            <input
              type="text"
              placeholder="Buscar canales..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 py-2.5 pl-10 pr-3 text-sm text-white placeholder-gray-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:rounded-xl sm:py-3 sm:pl-12 sm:pr-4 sm:text-base"
            />
          </div>

          {/* Sort controls */}
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-400 sm:text-base">
              {isLoading
                ? 'Cargando...'
                : `Mostrando ${channelsData?.data?.length ?? 0} de ${channelsData?.meta?.total ?? 0} canales`}
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as ChannelSortBy)}
              className="rounded-lg bg-zinc-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary-500 sm:px-4 sm:text-base"
            >
              <option value={ChannelSortBy.SUBSCRIBERS}>Más suscriptores</option>
              <option value={ChannelSortBy.VIDEOS}>Más videos</option>
              <option value={ChannelSortBy.VIEWS}>Más vistas</option>
              <option value={ChannelSortBy.CREATED_AT}>Más recientes</option>
              <option value={ChannelSortBy.NAME}>Nombre</option>
            </select>
          </div>
        </div>

        {/* Popular Channels */}
        {!isLoadingPopular && popularChannels && popularChannels.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-white sm:text-xl">
              <TrendingUp className="h-5 w-5 text-primary-500" />
              Canales Populares
            </h2>
            <div className="flex gap-3 overflow-x-auto pb-4 sm:gap-4">
              {popularChannels.map((channel) => (
                <Link key={channel.id} href={`/canales/${channel.slug || channel.id}`} className="group flex-shrink-0">
                  <div className="relative h-28 w-40 overflow-hidden rounded-xl sm:h-32 sm:w-48">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${getGradient(channel.id)} opacity-80 transition-opacity group-hover:opacity-100`}
                    />
                    <div className="relative flex h-full flex-col items-center justify-center p-3 text-center sm:p-4">
                      {channel.avatarUrl ? (
                        <img
                          src={channel.avatarUrl}
                          alt={channel.name}
                          className="mb-2 h-10 w-10 rounded-full object-cover sm:h-12 sm:w-12"
                        />
                      ) : (
                        <span className="mb-2 text-2xl sm:text-3xl">📺</span>
                      )}
                      <p className="flex items-center gap-1 text-sm font-semibold text-white sm:text-base">
                        {channel.name}
                        {channel.isVerified && <CheckCircle className="h-3 w-3 text-blue-400 sm:h-4 sm:w-4" />}
                      </p>
                      <p className="text-xs text-white/80 sm:text-sm">
                        {formatSubscribers(channel.subscribersCount)} suscriptores
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Channels Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4 xl:gap-6 2xl:grid-cols-5">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="h-64 animate-pulse rounded-xl bg-zinc-800 sm:rounded-2xl" />
            ))}
          </div>
        ) : channelsError ? (
          <div className="rounded-lg bg-red-900/20 p-8 text-center text-red-400">
            Error al cargar canales: {channelsError.message}
          </div>
        ) : !channelsData?.data || channelsData.data.length === 0 ? (
          <div className="py-12 text-center sm:py-16 md:py-20">
            <div className="mb-3 text-4xl sm:mb-4 sm:text-5xl md:text-6xl">🔍</div>
            <h3 className="mb-2 text-xl font-bold text-white sm:text-2xl">No se encontraron canales</h3>
            <p className="mb-4 text-sm text-gray-400 sm:mb-6 sm:text-base">
              Intenta con otra búsqueda
            </p>
            {search && (
              <button
                onClick={() => setSearch('')}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 sm:rounded-xl sm:px-6 sm:py-3 sm:text-base"
              >
                Limpiar búsqueda
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4 xl:gap-6 2xl:grid-cols-5">
              {channelsData.data.map((channel: Channel) => (
                <Link
                  key={channel.id}
                  href={`/canales/${channel.slug || channel.id}`}
                  className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition-all duration-300 hover:scale-[1.02] hover:border-blue-600/50 hover:shadow-xl hover:shadow-blue-600/10 sm:rounded-2xl"
                >
                  {/* Cover/Banner */}
                  <div
                    className={`relative flex h-24 items-center justify-center overflow-hidden bg-gradient-to-br ${getGradient(channel.id)} sm:h-28 md:h-32`}
                  >
                    {channel.bannerUrl && (
                      <img
                        src={channel.bannerUrl}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/20" />
                  </div>

                  {/* Channel info */}
                  <div className="space-y-3 p-3 sm:space-y-4 sm:p-4 md:p-5">
                    {/* Logo and name */}
                    <div className="flex items-start gap-2 sm:gap-3">
                      <div className="-mt-8 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-zinc-900 bg-zinc-800 text-2xl shadow-xl sm:-mt-9 sm:h-14 sm:w-14 sm:text-2xl md:-mt-10 md:h-16 md:w-16 md:text-3xl">
                        {channel.avatarUrl ? (
                          <img
                            src={channel.avatarUrl}
                            alt={channel.name}
                            className="h-full w-full rounded-full object-cover"
                          />
                        ) : (
                          '📺'
                        )}
                      </div>
                      <div className="min-w-0 flex-1 pt-0.5 sm:pt-1">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <h3 className="line-clamp-1 text-sm font-bold text-white transition-colors group-hover:text-blue-400 sm:text-base">
                            {channel.name}
                          </h3>
                          {channel.isVerified && (
                            <CheckCircle className="h-4 w-4 flex-shrink-0 text-blue-500 sm:h-5 sm:w-5" />
                          )}
                        </div>
                        <p className="line-clamp-2 text-xs text-gray-400 sm:text-sm">
                          {channel.description || channel.bio || 'Sin descripción'}
                        </p>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-between border-t border-zinc-800 pt-2 sm:pt-3">
                      <div className="text-center">
                        <div className="text-sm font-bold text-white sm:text-base md:text-lg">
                          {formatSubscribers(channel.subscribersCount)}
                        </div>
                        <div className="text-[10px] text-gray-500 sm:text-xs">Suscriptores</div>
                      </div>
                      <div className="h-6 w-px bg-zinc-800 sm:h-8" />
                      <div className="text-center">
                        <div className="text-sm font-bold text-white sm:text-base md:text-lg">
                          {channel.videosCount}
                        </div>
                        <div className="text-[10px] text-gray-500 sm:text-xs">Videos</div>
                      </div>
                      <div className="h-6 w-px bg-zinc-800 sm:h-8" />
                      <div className="text-center">
                        <div className="text-sm font-bold text-white sm:text-base md:text-lg">
                          {formatSubscribers(channel.totalViews)}
                        </div>
                        <div className="text-[10px] text-gray-500 sm:text-xs">Vistas</div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {channelsData.meta && channelsData.meta.totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="rounded-lg bg-zinc-800 px-4 py-2 text-white transition-colors hover:bg-zinc-700 disabled:opacity-50"
                >
                  Anterior
                </button>
                <span className="text-gray-400">
                  Página {page} de {channelsData.meta.totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(channelsData.meta.totalPages, p + 1))}
                  disabled={page === channelsData.meta.totalPages}
                  className="rounded-lg bg-zinc-800 px-4 py-2 text-white transition-colors hover:bg-zinc-700 disabled:opacity-50"
                >
                  Siguiente
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
