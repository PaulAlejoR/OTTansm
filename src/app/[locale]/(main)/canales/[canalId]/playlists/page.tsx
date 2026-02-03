'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useMemo } from 'react';
import { useParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useChannel } from '@/hooks/useChannel';
import { useUserPlaylists } from '@/hooks/usePlaylist';

// Format views helper
const formatViews = (views: number): string => {
  if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
  if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
  return views.toString();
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

export default function PlaylistsPage() {
  const params = useParams();
  const canalId = params.canalId as string;

  // Fetch channel to get the owner's user ID
  const { data: channel, isLoading: channelLoading } = useChannel(canalId);

  // Fetch user's public playlists
  const { data: playlistsData, isLoading: playlistsLoading } = useUserPlaylists(
    channel?.ownerId || '',
    { limit: 50 }
  );

  const isLoading = channelLoading || playlistsLoading;

  // Transform backend data to display format
  const playlists = useMemo(() => {
    if (!playlistsData?.data) return [];
    return playlistsData.data.map((playlist) => ({
      id: playlist.id,
      name: playlist.title,
      videos: playlist.videoCount || 0,
      thumbnailUrl: playlist.thumbnailUrl || '',
      lastUpdate: playlist.updatedAt ? formatRelativeDate(String(playlist.updatedAt)) : '',
      totalViews: playlist.totalViews ? formatViews(playlist.totalViews) : '0',
    }));
  }, [playlistsData]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-black pt-20 text-white">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black pt-20 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Navigation back */}
        <Link
          href={`/canales/${canalId}`}
          className="mb-6 inline-flex items-center gap-2 text-gray-400 transition hover:text-white"
        >
          ← Volver al canal
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-white">Listas de reproducción</h1>
          <p className="text-gray-400">{playlists.length} listas disponibles</p>
        </div>

        {/* Playlists Grid */}
        {playlists.length === 0 ? (
          <div className="py-12 text-center text-gray-400">
            No hay listas de reproducción disponibles
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {playlists.map((playlist) => (
              <Link
                key={playlist.id}
                href={`/playlists/${playlist.id}`}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition-all duration-300 hover:scale-[1.02] hover:border-blue-600/50"
              >
                {/* Playlist thumbnail */}
                <div className="relative aspect-video bg-gradient-to-br from-zinc-800 to-zinc-900">
                  {playlist.thumbnailUrl ? (
                    <Image
                      src={playlist.thumbnailUrl}
                      alt={playlist.name || 'Playlist'}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-6xl">
                      🎬
                    </div>
                  )}

                  {/* Overlay con contador */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="text-center">
                      <div className="mb-2 text-4xl font-bold text-white">{playlist.videos}</div>
                      <div className="text-sm text-gray-300">Videos</div>
                    </div>
                  </div>

                  {/* Videos count badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-2 rounded-lg bg-black/90 px-3 py-1 text-sm font-semibold backdrop-blur-sm">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                    </svg>
                    {playlist.videos}
                  </div>
                </div>

                {/* Playlist info */}
                <div className="space-y-3 p-5">
                  <h3 className="line-clamp-2 font-bold text-white transition group-hover:text-blue-400">
                    {playlist.name}
                  </h3>

                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path
                          fillRule="evenodd"
                          d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {playlist.totalViews}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {playlist.lastUpdate}
                    </span>
                  </div>

                  <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-800 py-2.5 font-medium text-white transition-colors hover:bg-zinc-700">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                    Reproducir todo
                  </button>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
