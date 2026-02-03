'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import {
  Library,
  Clock,
  Heart,
  ListVideo,
  Play,
  ChevronRight,
  Loader2,
  History,
  Bookmark,
} from 'lucide-react';
import { useContinueWatching, useWatchHistory } from '@/hooks/api/useAnalytics';
import { useMyPlaylists } from '@/hooks/usePlaylist';
import { useAuth } from '@/hooks/useAuth';
import type { IWatchHistory } from '@/types/analytics.types';
import type { IPlaylistResponse } from '@/types/playlist.types';

// Formatear duración
const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${minutes}:${String(secs).padStart(2, '0')}`;
};

// Sección de contenido horizontal
interface ContentSectionProps {
  title: string;
  icon: React.ReactNode;
  href: string;
  children: React.ReactNode;
  isEmpty?: boolean;
  emptyMessage?: string;
}

function ContentSection({
  title,
  icon,
  href,
  children,
  isEmpty,
  emptyMessage,
}: ContentSectionProps) {
  return (
    <div className="mb-8">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {icon}
          <h2 className="text-xl font-bold text-white">{title}</h2>
        </div>
        <Link
          href={href}
          className="flex items-center gap-1 text-sm text-zinc-400 transition-colors hover:text-white"
        >
          Ver todo
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
      {isEmpty ? (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 py-8 text-center">
          <p className="text-sm text-zinc-500">{emptyMessage}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {children}
        </div>
      )}
    </div>
  );
}

// Card de video en progreso
interface ContinueWatchingCardProps {
  item: IWatchHistory;
}

function ContinueWatchingCard({ item }: ContinueWatchingCardProps) {
  const duration = item.durationSeconds ?? 1;
  const progressPercent = Math.round((item.progressSeconds / duration) * 100);

  return (
    <Link
      href={`/videos/${item.video?.slug || item.videoId}`}
      className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-zinc-700 hover:shadow-lg"
    >
      <div className="relative aspect-video">
        {item.video?.thumbnailUrl ? (
          <Image
            src={item.video.thumbnailUrl}
            alt={item.video?.title || 'Video'}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-900 to-violet-600">
            <Play className="h-8 w-8 text-white/50" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/20" />

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
          <div className="rounded-full bg-white p-3">
            <Play className="h-5 w-5 fill-current text-black" />
          </div>
        </div>

        {/* Duration badge */}
        <span className="absolute right-2 bottom-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-bold text-white">
          {formatDuration(duration - item.progressSeconds)}
        </span>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gray-700">
          <div
            className="h-full rounded-r-full bg-red-600"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="p-3">
        <h3 className="line-clamp-2 text-sm font-semibold text-white transition-colors group-hover:text-violet-400">
          {item.video?.title || 'Video sin título'}
        </h3>
        <p className="mt-1 text-xs text-zinc-500">{progressPercent}% visto</p>
      </div>
    </Link>
  );
}

// Card de playlist
interface PlaylistCardProps {
  playlist: IPlaylistResponse;
}

function PlaylistCard({ playlist }: PlaylistCardProps) {
  return (
    <Link
      href={`/playlists/${playlist.id}`}
      className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-zinc-700 hover:shadow-lg"
    >
      <div className="relative aspect-video bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-white">{playlist.videosCount}</div>
            <div className="flex items-center gap-1 text-xs text-white/80">
              <ListVideo className="h-3 w-3" />
              Videos
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:bg-black/40" />

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
          <div className="rounded-full bg-white p-3">
            <Play className="h-5 w-5 fill-current text-black" />
          </div>
        </div>
      </div>

      <div className="p-3">
        <h3 className="line-clamp-1 text-sm font-semibold text-white transition-colors group-hover:text-purple-400">
          {playlist.name}
        </h3>
        <p className="mt-1 text-xs text-zinc-500">
          {playlist.videosCount} video{playlist.videosCount !== 1 ? 's' : ''}
        </p>
      </div>
    </Link>
  );
}

export default function BibliotecaPage() {
  const { token, isAuthenticated } = useAuth();

  // Queries
  const { data: continueWatchingData, isLoading: isContinueLoading } = useContinueWatching(
    { limit: 12 },
    token || '',
    isAuthenticated
  );

  const { data: historyData, isLoading: isHistoryLoading } = useWatchHistory(
    { limit: 12 },
    token || '',
    isAuthenticated
  );

  const { data: playlistsData, isLoading: isPlaylistsLoading } = useMyPlaylists();

  // Datos procesados
  const continueWatching = continueWatchingData || [];
  const recentHistory = historyData?.history?.slice(0, 6) || [];
  const playlists = playlistsData?.data?.slice(0, 6) || [];

  // Stats
  const stats = useMemo(() => {
    return [
      {
        label: 'Continuar Viendo',
        value: continueWatching.length,
        icon: <Play className="h-5 w-5 text-violet-400" />,
        href: '/perfil/historial',
      },
      {
        label: 'Historial',
        value: historyData?.history?.length || 0,
        icon: <History className="h-5 w-5 text-blue-400" />,
        href: '/perfil/historial',
      },
      {
        label: 'Playlists',
        value: playlists.length,
        icon: <ListVideo className="h-5 w-5 text-purple-400" />,
        href: '/playlists',
      },
    ];
  }, [continueWatching.length, historyData?.history?.length, playlists.length]);

  const isLoading = isContinueLoading && isHistoryLoading && isPlaylistsLoading;

  // Estado de carga inicial
  if (isLoading && !isAuthenticated) {
    return (
      <div className="flex min-h-full w-full items-center justify-center bg-[#0a0a0a] text-white">
        <div className="text-center">
          <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-violet-500" />
          <p className="text-gray-400">Cargando biblioteca...</p>
        </div>
      </div>
    );
  }

  // Si no está autenticado
  if (!isAuthenticated) {
    return (
      <div className="min-h-full w-full bg-[#0a0a0a] text-white">
        <div className="mx-auto max-w-[2000px] px-3 pt-20 pb-8 sm:px-4 sm:pt-24 sm:pb-12 md:px-6 md:pb-16 lg:px-8 lg:pb-20 xl:px-12">
          <div className="py-16 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-zinc-800">
              <Library className="h-10 w-10 text-zinc-600" />
            </div>
            <h1 className="mb-2 text-2xl font-bold text-white">Tu Biblioteca</h1>
            <p className="mx-auto mb-6 max-w-md text-gray-400">
              Inicia sesión para ver tu historial, continuar viendo y tus playlists
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-violet-500"
            >
              Iniciar Sesión
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full w-full bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-[2000px] px-3 pt-20 pb-8 sm:px-4 sm:pt-24 sm:pb-12 md:px-6 md:pb-16 lg:px-8 lg:pb-20 xl:px-12">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-3">
            <div className="rounded-full bg-violet-600 p-2">
              <Library className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold sm:text-3xl">Mi Biblioteca</h1>
          </div>
          <p className="ml-12 text-sm text-zinc-400">Todo tu contenido en un solo lugar</p>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid grid-cols-3 gap-4">
          {stats.map((stat, idx) => (
            <Link
              key={idx}
              href={stat.href}
              className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-zinc-700"
            >
              <div className="rounded-full bg-zinc-800 p-3">{stat.icon}</div>
              <div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-zinc-500">{stat.label}</div>
              </div>
            </Link>
          ))}
        </div>

        {/* Continuar Viendo */}
        <ContentSection
          title="Continuar Viendo"
          icon={<Play className="h-5 w-5 text-red-500" />}
          href="/perfil/historial"
          isEmpty={continueWatching.length === 0}
          emptyMessage="No tienes videos en progreso"
        >
          {continueWatching.slice(0, 6).map((item: IWatchHistory) => (
            <ContinueWatchingCard key={item.id} item={item} />
          ))}
        </ContentSection>

        {/* Historial Reciente */}
        <ContentSection
          title="Visto Recientemente"
          icon={<Clock className="h-5 w-5 text-blue-400" />}
          href="/perfil/historial"
          isEmpty={recentHistory.length === 0}
          emptyMessage="No hay historial reciente"
        >
          {recentHistory.map((item: IWatchHistory) => (
            <ContinueWatchingCard key={item.id} item={item} />
          ))}
        </ContentSection>

        {/* Mis Playlists */}
        <ContentSection
          title="Mis Playlists"
          icon={<ListVideo className="h-5 w-5 text-purple-400" />}
          href="/playlists"
          isEmpty={playlists.length === 0}
          emptyMessage="No tienes playlists creadas"
        >
          {playlists.map((playlist: IPlaylistResponse) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </ContentSection>

        {/* Links rápidos */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/perfil/favoritos"
            className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-all hover:border-red-500/50 hover:bg-red-900/10"
          >
            <div className="rounded-full bg-red-500/20 p-3 transition-colors group-hover:bg-red-500/30">
              <Heart className="h-5 w-5 text-red-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white transition-colors group-hover:text-red-400">
                Mis Favoritos
              </h3>
              <p className="text-xs text-zinc-500">Contenido que te encanta</p>
            </div>
            <ChevronRight className="ml-auto h-5 w-5 text-zinc-600 transition-colors group-hover:text-red-400" />
          </Link>

          <Link
            href="/perfil/historial"
            className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-all hover:border-violet-500/50 hover:bg-violet-900/10"
          >
            <div className="rounded-full bg-violet-500/20 p-3 transition-colors group-hover:bg-violet-500/30">
              <History className="h-5 w-5 text-violet-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white transition-colors group-hover:text-violet-400">
                Historial Completo
              </h3>
              <p className="text-xs text-zinc-500">Todo lo que has visto</p>
            </div>
            <ChevronRight className="ml-auto h-5 w-5 text-zinc-600 transition-colors group-hover:text-violet-400" />
          </Link>

          <Link
            href="/playlists"
            className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-all hover:border-purple-500/50 hover:bg-purple-900/10"
          >
            <div className="rounded-full bg-purple-500/20 p-3 transition-colors group-hover:bg-purple-500/30">
              <Bookmark className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white transition-colors group-hover:text-purple-400">
                Gestionar Playlists
              </h3>
              <p className="text-xs text-zinc-500">Organiza tu contenido</p>
            </div>
            <ChevronRight className="ml-auto h-5 w-5 text-zinc-600 transition-colors group-hover:text-purple-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}
