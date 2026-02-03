'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import { Heart, Play, Clock, Loader2, ArrowLeft, ListVideo, Plus } from 'lucide-react';
import { useMyPlaylists } from '@/hooks/usePlaylist';
import type { IPlaylistResponse, IVideoInPlaylist } from '@/types/playlist.types';

// Formatear duración
const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) {
    return `${hours}h ${minutes}min`;
  }
  return `${minutes}min`;
};

// Formatear fecha relativa
const formatRelativeDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Hoy';
  if (diffDays === 1) return 'Hace 1 día';
  if (diffDays < 7) return `Hace ${diffDays} días`;
  if (diffDays < 30) return `Hace ${Math.floor(diffDays / 7)} semanas`;
  return `Hace ${Math.floor(diffDays / 30)} meses`;
};

export default function FavoritosPage() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  // Obtener playlists del usuario
  const { data: playlistsData, isLoading, error, refetch } = useMyPlaylists();

  // Buscar playlist de favoritos
  const favoritesPlaylist = useMemo(() => {
    const playlists = playlistsData?.data || [];
    // Buscar playlist que contenga "favorito" en el nombre
    return playlists.find((p: IPlaylistResponse) =>
      p.name.toLowerCase().includes('favorito') ||
      p.name.toLowerCase().includes('favorite')
    );
  }, [playlistsData]);

  // Videos de la playlist de favoritos
  const favoriteVideos = useMemo(() => {
    if (!favoritesPlaylist?.videos) return [];
    return favoritesPlaylist.videos;
  }, [favoritesPlaylist]);

  // Estadísticas
  const stats = useMemo(() => {
    const videos = favoriteVideos;
    return {
      total: videos.length,
      movies: videos.filter((v: IVideoInPlaylist) => v.video?.status === 'published').length,
    };
  }, [favoriteVideos]);

  const filters = [
    { id: 'all', label: 'Todo', icon: '📚', count: stats.total },
  ];

  // Estado de carga
  if (isLoading) {
    return (
      <div className="w-full min-h-full bg-[#0a0a0a] text-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-purple-500 mx-auto mb-4" />
          <p className="text-gray-400">Cargando favoritos...</p>
        </div>
      </div>
    );
  }

  // Estado de error
  if (error) {
    return (
      <div className="w-full min-h-full bg-[#0a0a0a] text-white flex items-center justify-center">
        <div className="text-center">
          <Heart className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <p className="text-red-400 mb-4">Error al cargar los favoritos</p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-full bg-[#0a0a0a] text-white">
      <div className="w-full max-w-[2000px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 pb-8 sm:pb-12 md:pb-16 lg:pb-20">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/perfil"
            className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/5 bg-[#16181c] px-4 py-2 text-sm text-gray-400 transition-all hover:border-white/20 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver al Perfil</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 mb-6">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-2">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">Mis Favoritos</h1>
                <p className="text-sm text-zinc-400">
                  {stats.total} elemento{stats.total !== 1 ? 's' : ''} guardado{stats.total !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            {!favoritesPlaylist && (
              <Link
                href="/playlists"
                className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 text-sm sm:text-base"
              >
                <Plus className="h-4 w-4" />
                Crear Playlist Favoritos
              </Link>
            )}
          </div>

          {/* Filters */}
          {favoriteVideos.length > 0 && (
            <>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setSelectedFilter(filter.id)}
                    className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold transition-all duration-300 ${
                      selectedFilter === filter.id
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50 scale-105'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                    }`}
                  >
                    <span className="text-base sm:text-lg">{filter.icon}</span>
                    <span>{filter.label}</span>
                    <span className="text-xs opacity-75">({filter.count})</span>
                  </button>
                ))}
              </div>

              {/* Sort */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="text-xs sm:text-sm text-zinc-400">Ordenar:</span>
                {['recent', 'title'].map((sort) => (
                  <button
                    key={sort}
                    onClick={() => setSortBy(sort)}
                    className={`text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-all duration-300 ${
                      sortBy === sort
                        ? 'bg-purple-600 text-white'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {sort === 'recent' && 'Más reciente'}
                    {sort === 'title' && 'Título'}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Favorites Grid */}
        {favoriteVideos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {favoriteVideos.map((item: IVideoInPlaylist) => (
              <Link
                key={item.id}
                href={`/videos/${item.video?.slug || item.videoId}`}
                className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video bg-zinc-800">
                  {item.video?.thumbnailUrl ? (
                    <Image
                      src={item.video.thumbnailUrl}
                      alt={item.video?.title || 'Video'}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900 to-blue-900">
                      <Play className="h-12 w-12 text-white/50" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity z-10" />

                  {/* Play Button */}
                  <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-purple-600 hover:bg-purple-500 rounded-full p-5 shadow-2xl transform group-hover:scale-110 transition-transform">
                      <Play className="h-6 w-6 text-white fill-current" />
                    </div>
                  </div>

                  {/* Duration Badge */}
                  {item.video?.duration && (
                    <div className="absolute bottom-2 right-2 z-20 bg-black/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatDuration(item.video.duration)}
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-3 sm:p-4">
                  <h3 className="font-bold text-white text-base sm:text-lg line-clamp-2 group-hover:text-purple-400 transition-colors mb-2">
                    {item.video?.title || 'Video sin título'}
                  </h3>

                  <div className="flex items-center flex-wrap gap-2 sm:gap-3 text-xs text-zinc-400 mb-3">
                    {item.video?.viewsCount !== undefined && (
                      <span>{item.video.viewsCount.toLocaleString()} vistas</span>
                    )}
                    {item.video?.channel?.name && (
                      <span className="text-zinc-500">• {item.video.channel.name}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-zinc-500">
                      Agregado {formatRelativeDate(item.createdAt.toString())}
                    </span>
                    <Heart className="h-4 w-4 text-red-500 fill-current" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-zinc-800">
              <Heart className="h-10 w-10 text-zinc-600" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {favoritesPlaylist ? 'Tu playlist de favoritos está vacía' : 'Aún no tienes una playlist de favoritos'}
            </h3>
            <p className="text-gray-400 mb-6 max-w-md mx-auto">
              {favoritesPlaylist
                ? 'Agrega videos a tu playlist de favoritos para verlos aquí'
                : 'Crea una playlist llamada "Favoritos" para guardar tu contenido preferido'}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/explorar"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
              >
                <Play className="h-5 w-5" />
                Explorar Contenido
              </Link>
              <Link
                href="/playlists"
                className="inline-flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
              >
                <ListVideo className="h-5 w-5" />
                Ver Playlists
              </Link>
            </div>
          </div>
        )}

        {/* Info Card */}
        <div className="mt-8 rounded-xl border border-purple-900/50 bg-purple-950/30 p-4">
          <div className="flex gap-3">
            <Heart className="h-5 w-5 text-purple-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-purple-400">Gestiona tus favoritos</h3>
              <p className="mt-1 text-sm text-purple-300/80">
                Tus favoritos se gestionan a través de playlists. Crea una playlist llamada &quot;Favoritos&quot;
                y agrega los videos que más te gusten para acceder a ellos fácilmente.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
