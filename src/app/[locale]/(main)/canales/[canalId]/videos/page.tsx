'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useChannel } from '@/hooks/useChannel';
import { useChannelVideos } from '@/hooks/useVideo';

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

export default function VideosPage() {
  const params = useParams();
  const canalId = params.canalId as string;
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'oldest'>('recent');

  // Fetch channel to get the actual channel ID
  const { data: channel, isLoading: channelLoading } = useChannel(canalId);

  // Fetch videos from backend
  const { data: videosData, isLoading: videosLoading } = useChannelVideos(
    channel?.id || canalId,
    { limit: 50 }
  );

  const isLoading = channelLoading || videosLoading;

  // Transform backend data to display format
  const videos = useMemo(() => {
    if (!videosData?.data) return [];
    return videosData.data.map((video) => ({
      id: video.id,
      title: video.title,
      views: video.views || 0,
      viewsFormatted: video.views ? formatViews(video.views) : '0',
      date: video.createdAt ? formatRelativeDate(video.createdAt) : '',
      duration: video.duration ? formatDuration(video.duration) : '0:00',
      thumbnailUrl: video.thumbnailUrl || video.posterUrl || '',
      likes: video.likeCount || 0,
      likesFormatted: video.likeCount ? formatLikes(video.likeCount) : '0',
      createdAt: video.createdAt ? new Date(video.createdAt).getTime() : 0,
    }));
  }, [videosData]);

  // Sort videos based on selection
  const sortedVideos = useMemo(() => {
    return [...videos].sort((a, b) => {
      if (sortBy === 'popular') {
        return b.views - a.views;
      }
      if (sortBy === 'oldest') return a.createdAt - b.createdAt;
      return b.createdAt - a.createdAt; // recent
    });
  }, [videos, sortBy]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-black text-white pt-20">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white pt-20">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Navigation back */}
        <Link
          href={`/canales/${canalId}`}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition mb-6"
        >
          ← Volver al canal
        </Link>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Videos del canal</h1>
            <p className="text-gray-400">{sortedVideos.length} videos disponibles</p>
          </div>

          {/* Sort dropdown */}
          <div className="flex gap-3">
            <button
              onClick={() => setSortBy('recent')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                sortBy === 'recent' ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
              }`}
            >
              Más recientes
            </button>
            <button
              onClick={() => setSortBy('popular')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                sortBy === 'popular' ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
              }`}
            >
              Más populares
            </button>
            <button
              onClick={() => setSortBy('oldest')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                sortBy === 'oldest' ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
              }`}
            >
              Más antiguos
            </button>
          </div>
        </div>

        {/* Videos Grid */}
        {sortedVideos.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            No hay videos disponibles en este canal
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedVideos.map((video) => (
              <Link key={video.id} href={`/video/${video.id}`} className="group cursor-pointer">
                <div className="relative aspect-video rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden mb-3">
                  {video.thumbnailUrl ? (
                    <Image
                      src={video.thumbnailUrl}
                      alt={video.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-5xl">
                      🎬
                    </div>
                  )}
                  <div className="absolute bottom-2 right-2 bg-black/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold">
                    {video.duration}
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-white/90 rounded-full p-3 transform scale-90 group-hover:scale-100 transition-transform">
                      <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <h3 className="font-semibold text-white group-hover:text-blue-400 transition line-clamp-2 mb-2">
                  {video.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <span>{video.viewsFormatted} vistas</span>
                  <span>•</span>
                  <span>{video.date}</span>
                </div>
                <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                  </svg>
                  {video.likesFormatted}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
