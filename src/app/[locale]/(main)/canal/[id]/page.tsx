'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  Bell,
  BellOff,
  Share2,
  Play,
  Clock,
  Eye,
  ThumbsUp,
  MoreVertical,
  Grid,
  List,
  CheckCircle,
  Users,
  Video,
  Calendar,
  Loader2,
} from 'lucide-react';
import { useState, use, useMemo } from 'react';
import Footer from '@/components/layout/Footer';
import { useChannel, useSubscribeToChannel, useUnsubscribeFromChannel } from '@/hooks/useChannel';
import { useChannelVideos } from '@/hooks/useVideo';
import { useUserPlaylists } from '@/hooks/usePlaylist';

// Format views helper
const formatViews = (views: number): string => {
  if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
  if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
  return views.toString();
};

// Format duration helper
const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
};

// Format relative date helper
const formatRelativeDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Hoy';
  if (diffDays === 1) return 'Hace 1 día';
  if (diffDays < 7) return `Hace ${diffDays} días`;
  if (diffDays < 14) return 'Hace 1 semana';
  if (diffDays < 30) return `Hace ${Math.floor(diffDays / 7)} semanas`;
  if (diffDays < 60) return 'Hace 1 mes';
  if (diffDays < 365) return `Hace ${Math.floor(diffDays / 30)} meses`;
  return `Hace ${Math.floor(diffDays / 365)} años`;
};

// Format likes helper
const formatLikes = (likes: number): string => {
  if (likes >= 1000000) return `${(likes / 1000000).toFixed(1)}M`;
  if (likes >= 1000) return `${(likes / 1000).toFixed(1)}K`;
  return likes.toString();
};

export default function CanalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeTab, setActiveTab] = useState<'videos' | 'playlists' | 'sobre'>('videos');

  // Fetch channel data from backend
  const { data: channel, isLoading: channelLoading, error: channelError } = useChannel(id);

  // Fetch channel videos
  const { data: videosData, isLoading: videosLoading } = useChannelVideos(channel?.id || id, {
    limit: 20,
  });

  // Fetch user's public playlists
  const { data: playlistsData, isLoading: playlistsLoading } = useUserPlaylists(
    channel?.ownerId || '',
    { limit: 20 }
  );

  // Subscription mutations
  const subscribeMutation = useSubscribeToChannel();
  const unsubscribeMutation = useUnsubscribeFromChannel();

  // Check if user is subscribed (you would need to implement this based on your auth system)
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Transform videos data
  const videos = useMemo(() => {
    if (!videosData?.data) return [];
    return videosData.data.map((video) => ({
      id: video.id,
      title: video.title,
      thumbnailUrl: video.thumbnailUrl || video.posterUrl || '',
      duration: video.duration ? formatDuration(video.duration) : '0:00',
      views: video.views ? formatViews(video.views) : '0',
      uploadedAt: video.createdAt ? formatRelativeDate(video.createdAt) : '',
      likes: video.likeCount ? formatLikes(video.likeCount) : '0',
    }));
  }, [videosData]);

  // Transform playlists data
  const playlists = useMemo(() => {
    if (!playlistsData?.data) return [];
    return playlistsData.data.map((playlist) => ({
      id: playlist.id,
      name: playlist.title,
      videoCount: playlist.videoCount || 0,
      thumbnailUrl: playlist.thumbnailUrl || '',
      views: playlist.totalViews ? formatViews(playlist.totalViews) : '0',
    }));
  }, [playlistsData]);

  const handleSubscribe = () => {
    if (!channel) return;

    if (isSubscribed) {
      unsubscribeMutation.mutate(channel.id, {
        onSuccess: () => setIsSubscribed(false),
      });
    } else {
      subscribeMutation.mutate(
        { id: channel.id },
        {
          onSuccess: () => setIsSubscribed(true),
        }
      );
    }
  };

  const isLoading = channelLoading || videosLoading || playlistsLoading;
  const isSubscribing = subscribeMutation.isPending || unsubscribeMutation.isPending;

  if (channelLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] text-white">
        <Loader2 className="h-8 w-8 animate-spin text-red-500" />
      </div>
    );
  }

  if (channelError || !channel) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] text-white">
        <div className="text-center">
          <h1 className="mb-2 text-2xl font-bold">Canal no encontrado</h1>
          <p className="text-zinc-400">El canal que buscas no existe o ha sido eliminado.</p>
          <Link href="/" className="mt-4 inline-block text-red-500 hover:text-red-400">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  // Format channel data
  const channelData = {
    id: channel.id,
    name: channel.name,
    avatar: channel.avatarUrl || channel.name.substring(0, 2).toUpperCase(),
    hasAvatarUrl: !!channel.avatarUrl,
    banner: channel.bannerUrl || '',
    verified: channel.isVerified,
    subscribers: channel.subscribersCount ? formatViews(channel.subscribersCount) : '0',
    videoCount: videosData?.meta?.total || videos.length,
    description: channel.description || 'Sin descripción disponible.',
    joinedDate: channel.createdAt
      ? new Date(channel.createdAt).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })
      : '',
    links: channel.socialLinks
      ? Object.entries(channel.socialLinks)
          .filter(([, url]) => url)
          .map(([name, url]) => ({ name, url: url as string }))
      : [],
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Banner del Canal */}
      <div className="relative h-48 w-full overflow-hidden md:h-64">
        {channelData.banner ? (
          <Image
            src={channelData.banner}
            alt={`Banner de ${channelData.name}`}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-purple-900 to-pink-900" />
        )}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Información del Canal */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-16 sm:-mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
            {/* Avatar */}
            {channelData.hasAvatarUrl ? (
              <div className="relative h-32 w-32 overflow-hidden rounded-full ring-4 shadow-xl ring-[#0a0a0a] sm:h-40 sm:w-40">
                <Image
                  src={channelData.avatar}
                  alt={channelData.name}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-4xl font-bold text-white ring-4 shadow-xl ring-[#0a0a0a] sm:h-40 sm:w-40 sm:text-5xl">
                {channelData.avatar}
              </div>
            )}

            {/* Info y Acciones */}
            <div className="flex flex-1 flex-col gap-4 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold sm:text-3xl">{channelData.name}</h1>
                  {channelData.verified && (
                    <CheckCircle className="h-6 w-6 fill-blue-500 text-white" />
                  )}
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{channelData.subscribers} suscriptores</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Video className="h-4 w-4" />
                    <span>{channelData.videoCount} videos</span>
                  </div>
                </div>
              </div>

              {/* Botones de Acción */}
              <div className="flex gap-2">
                <button
                  onClick={handleSubscribe}
                  disabled={isSubscribing}
                  className={`flex items-center gap-2 rounded-full px-6 py-2.5 font-semibold transition-all ${
                    isSubscribed
                      ? 'bg-zinc-800 text-white hover:bg-zinc-700'
                      : 'bg-red-600 text-white hover:bg-red-500'
                  } disabled:opacity-50`}
                >
                  {isSubscribing ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : isSubscribed ? (
                    <>
                      <BellOff className="h-5 w-5" />
                      Suscrito
                    </>
                  ) : (
                    <>
                      <Bell className="h-5 w-5" />
                      Suscribirse
                    </>
                  )}
                </button>
                <button className="flex items-center gap-2 rounded-full bg-zinc-800 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-zinc-700">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs de Navegación */}
        <div className="mt-6 border-b border-zinc-800">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab('videos')}
              className={`border-b-2 pb-3 font-semibold transition-colors ${
                activeTab === 'videos'
                  ? 'border-red-600 text-white'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              Videos
            </button>
            <button
              onClick={() => setActiveTab('playlists')}
              className={`border-b-2 pb-3 font-semibold transition-colors ${
                activeTab === 'playlists'
                  ? 'border-red-600 text-white'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              Playlists
            </button>
            <button
              onClick={() => setActiveTab('sobre')}
              className={`border-b-2 pb-3 font-semibold transition-colors ${
                activeTab === 'sobre'
                  ? 'border-red-600 text-white'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              Sobre
            </button>
          </div>
        </div>

        {/* Contenido según Tab Activo */}
        <div className="py-8">
          {/* Tab de Videos */}
          {activeTab === 'videos' && (
            <div>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold">Videos Subidos</h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`rounded-lg p-2 transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-zinc-800 text-white'
                        : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                    }`}
                  >
                    <Grid className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`rounded-lg p-2 transition-colors ${
                      viewMode === 'list'
                        ? 'bg-zinc-800 text-white'
                        : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                    }`}
                  >
                    <List className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {videosLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-red-500" />
                </div>
              ) : videos.length === 0 ? (
                <div className="py-12 text-center text-zinc-400">
                  Este canal aún no tiene videos
                </div>
              ) : viewMode === 'grid' ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {videos.map((video) => (
                    <Link key={video.id} href={`/video/${video.id}`} className="group">
                      <div className="relative aspect-video overflow-hidden rounded-xl bg-zinc-900">
                        {video.thumbnailUrl ? (
                          <Image
                            src={video.thumbnailUrl}
                            alt={video.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900" />
                        )}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                          <div className="rounded-full bg-red-600 p-4">
                            <Play className="h-6 w-6 fill-white text-white" />
                          </div>
                        </div>
                        <div className="absolute right-2 bottom-2 rounded bg-black/80 px-2 py-1 text-xs font-semibold">
                          {video.duration}
                        </div>
                      </div>
                      <div className="mt-3">
                        <h3 className="line-clamp-2 font-semibold text-white group-hover:text-red-500">
                          {video.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap gap-1 text-xs text-zinc-400">
                          <div className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {video.views} visualizaciones
                          </div>
                          <span>•</span>
                          <span>{video.uploadedAt}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {videos.map((video) => (
                    <Link
                      key={video.id}
                      href={`/video/${video.id}`}
                      className="group flex gap-4 rounded-xl p-2 transition-colors hover:bg-zinc-900"
                    >
                      <div className="relative aspect-video w-64 flex-shrink-0 overflow-hidden rounded-lg bg-zinc-900">
                        {video.thumbnailUrl ? (
                          <Image
                            src={video.thumbnailUrl}
                            alt={video.title}
                            fill
                            className="object-cover"
                            sizes="256px"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900" />
                        )}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                          <div className="rounded-full bg-red-600 p-3">
                            <Play className="h-5 w-5 fill-white text-white" />
                          </div>
                        </div>
                        <div className="absolute right-2 bottom-2 rounded bg-black/80 px-2 py-1 text-xs font-semibold">
                          {video.duration}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white group-hover:text-red-500">
                          {video.title}
                        </h3>
                        <div className="mt-2 flex flex-wrap gap-3 text-sm text-zinc-400">
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            {video.views} visualizaciones
                          </div>
                          <div className="flex items-center gap-1">
                            <ThumbsUp className="h-4 w-4" />
                            {video.likes}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {video.uploadedAt}
                          </div>
                        </div>
                      </div>
                      <button className="self-start rounded-lg p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white">
                        <MoreVertical className="h-5 w-5" />
                      </button>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab de Playlists */}
          {activeTab === 'playlists' && (
            <div>
              <h2 className="mb-6 text-xl font-semibold">Playlists del Canal</h2>
              {playlistsLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-red-500" />
                </div>
              ) : playlists.length === 0 ? (
                <div className="py-12 text-center text-zinc-400">
                  Este canal aún no tiene playlists
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {playlists.map((playlist) => (
                    <Link key={playlist.id} href={`/playlists/${playlist.id}`} className="group">
                      <div className="relative aspect-video overflow-hidden rounded-xl bg-zinc-900">
                        {playlist.thumbnailUrl ? (
                          <Image
                            src={playlist.thumbnailUrl}
                            alt={playlist.name || 'Playlist'}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-br from-purple-800 to-blue-900" />
                        )}
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <div className="mb-2 text-4xl font-bold text-white">
                            {playlist.videoCount}
                          </div>
                          <div className="text-sm font-semibold text-white/80">Videos</div>
                        </div>
                        <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                          <div className="flex items-center gap-2 text-xs text-white/80">
                            <Eye className="h-3 w-3" />
                            {playlist.views} visualizaciones
                          </div>
                        </div>
                      </div>
                      <div className="mt-3">
                        <h3 className="font-semibold text-white group-hover:text-red-500">
                          {playlist.name}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-400">Ver playlist completa →</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab de Sobre */}
          {activeTab === 'sobre' && (
            <div className="max-w-3xl">
              <div className="rounded-xl bg-zinc-900/50 p-6">
                <h2 className="mb-4 text-xl font-semibold">Descripción</h2>
                <p className="text-zinc-300">{channelData.description}</p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className="mb-2 font-semibold text-zinc-400">Estadísticas</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-zinc-500" />
                        <span>{channelData.subscribers} suscriptores</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Video className="h-4 w-4 text-zinc-500" />
                        <span>{channelData.videoCount} videos</span>
                      </div>
                      {channelData.joinedDate && (
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-zinc-500" />
                          <span>Se unió en {channelData.joinedDate}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {channelData.links && channelData.links.length > 0 && (
                    <div>
                      <h3 className="mb-2 font-semibold text-zinc-400">Enlaces</h3>
                      <div className="space-y-2">
                        {channelData.links.map(
                          (link: { name?: string; url: string }, index: number) => (
                            <a
                              key={index}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block text-sm text-blue-400 hover:text-blue-300 hover:underline"
                            >
                              {link.name || link.url} →
                            </a>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
