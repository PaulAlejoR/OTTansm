/**
 * Channel Detail Page - Página de detalle de canal
 * Route: /canales/[canalId]
 */

'use client';

import Link from 'next/link';
import { use, useState, useMemo } from 'react';
import { useChannelBySlug, useSubscribeToChannel, useUnsubscribeFromChannel } from '@/hooks/useChannel';
import { useChannelVideos } from '@/hooks/useVideo';
import { CheckCircle, Bell, Share2, Users, Video, Eye, Calendar, Loader2, Settings, Play } from 'lucide-react';

export default function CanalPage({ params }: { params: Promise<{ canalId: string; locale: string }> }) {
  const { canalId } = use(params);
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Query
  const {
    data: channel,
    isLoading,
    error,
  } = useChannelBySlug(canalId);

  // Mutations
  const subscribeMutation = useSubscribeToChannel();
  const unsubscribeMutation = useUnsubscribeFromChannel();

  // Videos del canal
  const { data: channelVideosData, isLoading: videosLoading } = useChannelVideos(
    channel?.id || '',
    { limit: 6 }
  );

  // Formatear duración
  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${minutes}:${String(secs).padStart(2, '0')}`;
  };

  // Preparar videos para mostrar
  const recentVideos = useMemo(() => {
    if (!channelVideosData?.data) return [];
    return channelVideosData.data.map((video) => ({
      id: video.id,
      title: video.title,
      thumbnail: video.thumbnailUrl || video.posterUrl || '',
      duration: formatDuration(video.duration || 0),
      views: video.views || 0,
    }));
  }, [channelVideosData]);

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
  const formatNumber = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  // Formatear fecha
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es', { month: 'long', year: 'numeric' });
  };

  // Handle subscription toggle
  const handleSubscription = async () => {
    if (!channel) return;

    if (isSubscribed) {
      unsubscribeMutation.mutate(channel.id, {
        onSuccess: () => setIsSubscribed(false),
      });
    } else {
      subscribeMutation.mutate({ id: channel.id }, {
        onSuccess: () => setIsSubscribed(true),
      });
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <main className="flex min-h-screen w-full items-center justify-center bg-[#0a0a0a] text-white">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
          <p className="text-gray-400">Cargando canal...</p>
        </div>
      </main>
    );
  }

  // Error or not found state
  if (error || !channel) {
    return (
      <main className="flex min-h-screen w-full items-center justify-center bg-[#0a0a0a] text-white">
        <div className="text-center">
          <div className="mb-4 text-6xl">📺</div>
          <h1 className="mb-2 text-2xl font-bold">Canal no encontrado</h1>
          <p className="mb-6 text-gray-400">El canal que buscas no existe o ha sido eliminado</p>
          <Link
            href="/canales"
            className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white transition hover:bg-primary-700"
          >
            Ver todos los canales
          </Link>
        </div>
      </main>
    );
  }

  const cover = getGradient(channel.id);

  return (
    <main className="min-h-full w-full bg-[#0a0a0a] pt-16 text-white sm:pt-20">
      {/* Cover Banner */}
      <div className={`relative h-40 sm:h-48 md:h-56 lg:h-64 bg-gradient-to-r ${cover}`}>
        {channel.bannerUrl && (
          <img
            src={channel.bannerUrl}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="mx-auto w-full max-w-[2000px] px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
        {/* Channel Header */}
        <div className="relative -mt-12 mb-6 sm:-mt-14 sm:mb-8 md:-mt-16 lg:-mt-20">
          <div className="flex flex-col items-start gap-4 sm:gap-6 md:flex-row md:items-end">
            {/* Channel Logo */}
            <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full border-2 border-[#0a0a0a] bg-zinc-900 text-4xl shadow-2xl sm:h-24 sm:w-24 sm:border-3 sm:text-5xl md:h-28 md:w-28 md:border-4 md:text-6xl lg:h-32 lg:w-32">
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

            {/* Channel Info */}
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex items-center gap-2 sm:mb-2 sm:gap-3">
                <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">{channel.name}</h1>
                {channel.isVerified && (
                  <CheckCircle className="h-6 w-6 text-blue-500 sm:h-7 sm:w-7 md:h-8 md:w-8" />
                )}
              </div>

              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-gray-400 sm:mb-4 sm:gap-3 sm:text-sm md:gap-4 md:text-base">
                <span className="flex items-center gap-1 font-semibold text-white">
                  <Users className="h-4 w-4" />
                  {formatNumber(channel.subscribersCount)} suscriptores
                </span>
                <span className="hidden sm:inline">•</span>
                <span className="flex items-center gap-1">
                  <Video className="h-4 w-4" />
                  {channel.videosCount} videos
                </span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden items-center gap-1 md:flex">
                  <Eye className="h-4 w-4" />
                  {formatNumber(channel.totalViews)} visualizaciones
                </span>
                <span className="hidden lg:inline">•</span>
                <span className="hidden items-center gap-1 lg:flex">
                  <Calendar className="h-4 w-4" />
                  Se unió en {formatDate(channel.createdAt)}
                </span>
              </div>

              <p className="mb-4 max-w-3xl text-sm text-gray-300 sm:mb-6 sm:text-base">
                {channel.description || channel.bio || 'Sin descripción'}
              </p>

              <div className="flex flex-wrap gap-2 sm:gap-3">
                <button
                  onClick={handleSubscription}
                  disabled={subscribeMutation.isPending || unsubscribeMutation.isPending}
                  className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-all hover:scale-105 disabled:opacity-50 sm:gap-2 sm:rounded-xl sm:px-6 sm:py-3 sm:text-base ${
                    isSubscribed
                      ? 'border border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700'
                      : 'bg-red-600 text-white shadow-lg shadow-red-600/30 hover:bg-red-700'
                  }`}
                >
                  {subscribeMutation.isPending || unsubscribeMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin sm:h-5 sm:w-5" />
                  ) : (
                    <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                  )}
                  {isSubscribed ? 'Suscrito' : 'Suscribirse'}
                </button>
                <button className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-zinc-700 sm:gap-2 sm:rounded-xl sm:px-6 sm:py-3 sm:text-base">
                  <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">Notificar</span>
                </button>
                <button className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-zinc-700 sm:gap-2 sm:rounded-xl sm:px-6 sm:py-3 sm:text-base">
                  <Share2 className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">Compartir</span>
                </button>
                <Link
                  href={`/canales/${canalId}/editar`}
                  className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-zinc-700 sm:gap-2 sm:rounded-xl sm:px-6 sm:py-3 sm:text-base"
                >
                  <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">Editar</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6 border-b border-zinc-800 sm:mb-8">
          <nav className="scrollbar-hide flex gap-4 overflow-x-auto sm:gap-6 md:gap-8">
            <Link
              href={`/canales/${canalId}`}
              className="whitespace-nowrap border-b-2 border-red-600 pb-3 text-sm font-semibold text-white sm:pb-4 sm:text-base"
            >
              Inicio
            </Link>
            <Link
              href={`/canales/${canalId}/videos`}
              className="whitespace-nowrap pb-3 text-sm text-gray-400 transition hover:text-white sm:pb-4 sm:text-base"
            >
              Videos
            </Link>
            <Link
              href={`/canales/${canalId}/playlists`}
              className="whitespace-nowrap pb-3 text-sm text-gray-400 transition hover:text-white sm:pb-4 sm:text-base"
            >
              Listas
            </Link>
            <Link
              href={`/canales/${canalId}/en-vivo`}
              className="flex items-center gap-1.5 whitespace-nowrap pb-3 text-sm text-gray-400 transition hover:text-white sm:gap-2 sm:pb-4 sm:text-base"
            >
              En Vivo
              <span className="flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                <span className="absolute inline-flex h-1.5 w-1.5 animate-ping rounded-full bg-red-500 opacity-75 sm:h-2 sm:w-2"></span>
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500 sm:h-2 sm:w-2"></span>
              </span>
            </Link>
            <Link
              href={`/canales/${canalId}/acerca`}
              className="whitespace-nowrap pb-3 text-sm text-gray-400 transition hover:text-white sm:pb-4 sm:text-base"
            >
              Acerca de
            </Link>
          </nav>
        </div>

        {/* Recent Videos Section */}
        <section className="pb-8 sm:pb-12">
          <h2 className="mb-4 text-xl font-bold text-white sm:mb-6 sm:text-2xl">Videos recientes</h2>

          {videosLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary-500" />
              <span className="ml-2 text-gray-400">Cargando videos...</span>
            </div>
          ) : recentVideos.length === 0 ? (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
              <Video className="mx-auto h-12 w-12 text-zinc-600" />
              <p className="mt-4 text-zinc-400">Este canal aún no tiene videos.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:gap-5 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5 2xl:grid-cols-6">
              {recentVideos.map((video) => (
                <Link key={video.id} href={`/video/${video.id}`} className="group cursor-pointer">
                  <div className="relative mb-2 aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-zinc-800 to-zinc-900 sm:mb-3 sm:rounded-xl">
                    {video.thumbnail ? (
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-3xl sm:text-4xl md:text-5xl">
                        🎬
                      </div>
                    )}
                    <div className="absolute bottom-1.5 right-1.5 rounded bg-black/90 px-1.5 py-0.5 text-[10px] font-semibold sm:bottom-2 sm:right-2 sm:px-2 sm:py-1 sm:text-xs">
                      {video.duration}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="rounded-full bg-white/90 p-2 sm:p-3">
                        <Play className="h-6 w-6 text-black sm:h-7 sm:w-7 md:h-8 md:w-8" fill="currentColor" />
                      </div>
                    </div>
                  </div>
                  <h3 className="mb-1 line-clamp-2 text-xs font-semibold text-white transition group-hover:text-blue-400 sm:text-sm md:text-base">
                    {video.title}
                  </h3>
                  <p className="text-[10px] text-gray-400 sm:text-xs">
                    {formatNumber(video.views)} visualizaciones
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Channel Info Section */}
        {(channel.bio || channel.website || channel.socialLinks) && (
          <section className="pb-8 sm:pb-12">
            <h2 className="mb-4 text-xl font-bold text-white sm:mb-6 sm:text-2xl">Acerca del canal</h2>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 sm:p-6">
              {channel.bio && <p className="mb-4 text-sm text-gray-300 sm:text-base">{channel.bio}</p>}
              {channel.website && (
                <a
                  href={channel.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-400 hover:underline sm:text-base"
                >
                  {channel.website}
                </a>
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
