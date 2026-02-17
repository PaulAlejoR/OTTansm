'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useMemo } from 'react';
import {
  Video,
  Upload,
  Eye,
  Heart,
  Clock,
  FileVideo,
  FolderOpen,
  Plus,
  ChevronRight,
  Loader2,
  BarChart3,
  Play,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useMyVideos } from '@/hooks/useVideo';
import { VideoStatus } from '@/types/video.types';

// Helper to format numbers
function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

// Helper to format duration
function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

// Helper to format relative time
function formatRelativeTime(date: string | Date): string {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `Hace ${diffMins} min`;
  if (diffHours < 24) return `Hace ${diffHours}h`;
  if (diffDays < 7) return `Hace ${diffDays}d`;
  return then.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
}

export default function MiContenidoPage() {
  const { user, isLoading: authLoading } = useAuth();

  // Fetch all user videos
  const { data: allVideosData, isLoading: videosLoading } = useMyVideos({ limit: 100 });

  // Fetch published videos
  const { data: publishedData } = useMyVideos({
    status: VideoStatus.PUBLISHED,
    limit: 5,
  });

  // Fetch draft videos
  const { data: draftsData } = useMyVideos({
    status: VideoStatus.DRAFT,
    limit: 5,
  });

  const isLoading = authLoading || videosLoading;

  // Calculate stats
  const stats = useMemo(() => {
    const videos = allVideosData?.data || [];
    const totalVideos = videos.length;
    const publishedVideos = videos.filter((v) => v.status === VideoStatus.PUBLISHED).length;
    const draftVideos = videos.filter((v) => v.status === VideoStatus.DRAFT).length;
    const totalViews = videos.reduce((acc, v) => acc + (v.viewsCount || v.views || 0), 0);
    const totalLikes = videos.reduce(
      (acc, v) => acc + (v.likeCount || v.likesCount || v.likes || 0),
      0
    );

    return {
      totalVideos,
      publishedVideos,
      draftVideos,
      totalViews,
      totalLikes,
    };
  }, [allVideosData]);

  // Recent videos
  const recentVideos = useMemo(() => {
    return (publishedData?.data || []).slice(0, 4);
  }, [publishedData]);

  // Draft videos
  const draftVideos = useMemo(() => {
    return (draftsData?.data || []).slice(0, 3);
  }, [draftsData]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] pt-20 pb-12 text-white">
        <div className="text-center">
          <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-purple-500" />
          <p className="text-gray-400">Cargando tu contenido...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20 pb-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold">Mi Contenido</h1>
          <p className="text-gray-400">
            Bienvenido, {user?.firstName || user?.username || 'Creador'}. Gestiona tus videos y
            contenido.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="mb-2 flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/20 p-2">
                <Video className="h-5 w-5 text-blue-400" />
              </div>
              <span className="text-sm text-gray-400">Total Videos</span>
            </div>
            <p className="text-2xl font-bold">{stats.totalVideos}</p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="mb-2 flex items-center gap-3">
              <div className="rounded-lg bg-green-500/20 p-2">
                <Eye className="h-5 w-5 text-green-400" />
              </div>
              <span className="text-sm text-gray-400">Vistas Totales</span>
            </div>
            <p className="text-2xl font-bold">{formatNumber(stats.totalViews)}</p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="mb-2 flex items-center gap-3">
              <div className="rounded-lg bg-red-500/20 p-2">
                <Heart className="h-5 w-5 text-red-400" />
              </div>
              <span className="text-sm text-gray-400">Me gusta</span>
            </div>
            <p className="text-2xl font-bold">{formatNumber(stats.totalLikes)}</p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="mb-2 flex items-center gap-3">
              <div className="rounded-lg bg-yellow-500/20 p-2">
                <FileVideo className="h-5 w-5 text-yellow-400" />
              </div>
              <span className="text-sm text-gray-400">Borradores</span>
            </div>
            <p className="text-2xl font-bold">{stats.draftVideos}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link
            href="/mi-contenido/subir"
            className="flex items-center gap-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 p-5 transition-opacity hover:opacity-90"
          >
            <div className="rounded-lg bg-white/20 p-3">
              <Upload className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Subir Video</h3>
              <p className="text-sm text-white/70">Comparte nuevo contenido</p>
            </div>
          </Link>

          <Link
            href="/mi-contenido/subidos"
            className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition-colors hover:border-zinc-700"
          >
            <div className="rounded-lg bg-blue-500/20 p-3">
              <FolderOpen className="h-6 w-6 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Mis Videos</h3>
              <p className="text-sm text-gray-400">{stats.publishedVideos} publicados</p>
            </div>
          </Link>

          <Link
            href="/mi-contenido/borradores"
            className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition-colors hover:border-zinc-700"
          >
            <div className="rounded-lg bg-yellow-500/20 p-3">
              <Clock className="h-6 w-6 text-yellow-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Borradores</h3>
              <p className="text-sm text-gray-400">{stats.draftVideos} pendientes</p>
            </div>
          </Link>
        </div>

        {/* Recent Videos */}
        <div className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Play className="h-5 w-5 text-purple-400" />
              Videos Recientes
            </h2>
            <Link
              href="/mi-contenido/subidos"
              className="flex items-center gap-1 text-sm text-purple-400 hover:text-purple-300"
            >
              Ver todos <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {recentVideos.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {recentVideos.map((video) => (
                <Link
                  key={video.id}
                  href={`/videos/${video.slug || video.id}`}
                  className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition-colors hover:border-zinc-700"
                >
                  <div className="relative aspect-video">
                    {video.thumbnailUrl ? (
                      <Image
                        src={video.thumbnailUrl}
                        alt={video.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-800 to-blue-900">
                        <Video className="h-8 w-8 text-white/50" />
                      </div>
                    )}
                    {video.durationSeconds && (
                      <span className="absolute right-2 bottom-2 rounded bg-black/80 px-1.5 py-0.5 text-xs">
                        {formatDuration(video.durationSeconds)}
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="line-clamp-2 text-sm font-medium transition-colors group-hover:text-purple-400">
                      {video.title}
                    </h3>
                    <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {formatNumber(video.viewsCount || video.views || 0)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="h-3 w-3" />
                        {formatNumber(video.likeCount || video.likesCount || 0)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-8 text-center">
              <Video className="mx-auto mb-3 h-12 w-12 text-gray-600" />
              <p className="mb-4 text-gray-400">No tienes videos publicados aún</p>
              <Link
                href="/mi-contenido/subir"
                className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 transition-colors hover:bg-purple-700"
              >
                <Plus className="h-4 w-4" />
                Subir tu primer video
              </Link>
            </div>
          )}
        </div>

        {/* Drafts */}
        {draftVideos.length > 0 && (
          <div className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-xl font-bold">
                <Clock className="h-5 w-5 text-yellow-400" />
                Borradores Pendientes
              </h2>
              <Link
                href="/mi-contenido/borradores"
                className="flex items-center gap-1 text-sm text-yellow-400 hover:text-yellow-300"
              >
                Ver todos <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {draftVideos.map((video) => (
                <Link
                  key={video.id}
                  href={`/mi-contenido/editar/${video.id}`}
                  className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition-colors hover:border-zinc-700"
                >
                  <div className="relative h-14 w-24 flex-shrink-0 overflow-hidden rounded-lg">
                    {video.thumbnailUrl ? (
                      <Image
                        src={video.thumbnailUrl}
                        alt={video.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-yellow-800 to-orange-900">
                        <FileVideo className="h-5 w-5 text-white/50" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-medium">{video.title || 'Sin título'}</h3>
                    <p className="text-sm text-gray-400">
                      Creado {formatRelativeTime(video.createdAt)}
                    </p>
                  </div>
                  <span className="rounded-full bg-yellow-500/20 px-3 py-1 text-xs font-medium text-yellow-400">
                    Borrador
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Analytics Link */}
        <div className="rounded-xl border border-zinc-700 bg-gradient-to-r from-zinc-900 to-zinc-800 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-purple-500/20 p-3">
                <BarChart3 className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Analíticas de tu Canal</h3>
                <p className="text-sm text-gray-400">
                  Revisa el rendimiento de tus videos y tu audiencia
                </p>
              </div>
            </div>
            <Link
              href="/mi-contenido/analytics"
              className="hidden items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 transition-colors hover:bg-purple-700 sm:flex"
            >
              Ver Analíticas
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
