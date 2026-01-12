/**
 * Video Detail Page
 * Página de reproducción de video individual
 */

'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ThumbsUp,
  ThumbsDown,
  Share2,
  Bookmark,
  Flag,
  ChevronDown,
  ChevronUp,
  Eye,
  Calendar,
} from 'lucide-react';
import { VideoPlayer, VideoRecommendations } from '@/components/features/video';
import { useVideoPlayer, useRateVideo } from '@/hooks/useVideo';
import { videoService } from '@/services/video';
import { cn } from '@/lib/utils';

export default function VideoDetailPage() {
  const params = useParams();
  const router = useRouter();
  const videoId = params.videoId as string;

  const [showFullDescription, setShowFullDescription] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Obtener datos del video para reproducción
  const { data: video, isLoading, error } = useVideoPlayer(videoId);
  const rateMutation = useRateVideo();

  // Extraer datos
  const qualities = video?.qualities || [];
  const subtitles = video?.subtitles || [];

  // Manejar like/dislike
  const handleLike = () => {
    rateMutation.mutate({ id: videoId, rating: 1 });
  };

  const handleDislike = () => {
    rateMutation.mutate({ id: videoId, rating: -1 });
  };

  // Compartir
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: video?.title,
          text: video?.description ?? undefined,
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled share
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Enlace copiado al portapapeles');
    }
  };

  // Formatear fecha
  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="py-16 text-center">
          <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
            Video no encontrado
          </h2>
          <p className="mb-4 text-gray-500 dark:text-gray-400">
            El video que buscas no existe o ha sido eliminado.
          </p>
          <button
            onClick={() => router.push('/videos')}
            className="bg-primary rounded-lg px-4 py-2 text-white"
          >
            Volver a videos
          </button>
        </div>
      </div>
    );
  }

  if (isLoading || !video) {
    return (
      <div className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Video Skeleton */}
          <div className="lg:col-span-2">
            <div className="aspect-video animate-pulse rounded-xl bg-gray-200 dark:bg-gray-800" />
            <div className="mt-4 space-y-3">
              <div className="h-6 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
            </div>
          </div>
          {/* Sidebar Skeleton */}
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex animate-pulse gap-3">
                <div className="aspect-video w-40 rounded-lg bg-gray-200 dark:bg-gray-800" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-800" />
                  <div className="h-3 w-2/3 rounded bg-gray-200 dark:bg-gray-800" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-4">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-4 lg:col-span-2">
          {/* Video Player */}
          <VideoPlayer
            video={video}
            qualities={qualities}
            subtitles={subtitles}
            autoPlay
            className="overflow-hidden rounded-xl"
          />

          {/* Video Info */}
          <div>
            {/* Title */}
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">{video.title}</h1>

            {/* Meta & Actions */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4 dark:border-gray-700">
              {/* Stats */}
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {videoService.formatViews(video.views || 0)} vistas
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {video.publishedAt && formatDate(video.publishedAt)}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                {/* Like */}
                <button
                  onClick={handleLike}
                  className={cn(
                    'flex items-center gap-1 rounded-full px-4 py-2 transition-colors',
                    'bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700'
                  )}
                >
                  <ThumbsUp className="h-5 w-5" />
                  <span>{video.likes || 0}</span>
                </button>

                {/* Dislike */}
                <button
                  onClick={handleDislike}
                  className="flex items-center gap-1 rounded-full bg-gray-100 px-4 py-2 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
                >
                  <ThumbsDown className="h-5 w-5" />
                </button>

                {/* Share */}
                <button
                  onClick={handleShare}
                  className="flex items-center gap-1 rounded-full bg-gray-100 px-4 py-2 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
                >
                  <Share2 className="h-5 w-5" />
                  <span className="hidden sm:inline">Compartir</span>
                </button>

                {/* Save */}
                <button className="flex items-center gap-1 rounded-full bg-gray-100 px-4 py-2 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700">
                  <Bookmark className="h-5 w-5" />
                  <span className="hidden sm:inline">Guardar</span>
                </button>
              </div>
            </div>

            {/* Channel Info */}
            {video.channel && (
              <div className="flex items-start justify-between border-b border-gray-200 py-4 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  {/* Channel Avatar */}
                  <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-full bg-gray-300 dark:bg-gray-600">
                    {video.channel.avatarUrl ? (
                      <img
                        src={video.channel.avatarUrl}
                        alt={video.channel.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-lg font-bold text-gray-600 dark:text-gray-300">
                        {video.channel.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>

                  {/* Channel Info */}
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {video.channel.name}
                    </h3>
                    {video.channel.subscriberCount !== undefined && (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {videoService.formatViews(video.channel.subscriberCount)} suscriptores
                      </p>
                    )}
                  </div>
                </div>

                {/* Subscribe Button */}
                <button
                  onClick={() => setIsSubscribed(!isSubscribed)}
                  className={cn(
                    'rounded-full px-4 py-2 font-medium transition-colors',
                    isSubscribed
                      ? 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                      : 'bg-red-600 text-white hover:bg-red-700'
                  )}
                >
                  {isSubscribed ? 'Suscrito' : 'Suscribirse'}
                </button>
              </div>
            )}

            {/* Description */}
            <div className="mt-4 rounded-xl bg-gray-50 px-4 py-4 dark:bg-gray-800/50">
              <div
                className={cn(
                  'text-sm whitespace-pre-wrap text-gray-700 dark:text-gray-300',
                  !showFullDescription && 'line-clamp-3'
                )}
              >
                {video.description || 'Sin descripción'}
              </div>

              {video.description && video.description.length > 200 && (
                <button
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="mt-2 flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                >
                  {showFullDescription ? (
                    <>
                      Mostrar menos <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Mostrar más <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </button>
              )}

              {/* Tags */}
              {video.tags && video.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {video.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="rounded-full bg-gray-200 px-2 py-1 text-xs text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Comments Section (placeholder) */}
          <div className="py-4">
            <h3 className="mb-4 text-lg font-semibold">Comentarios</h3>
            <div className="py-8 text-center text-gray-500 dark:text-gray-400">
              Los comentarios estarán disponibles próximamente
            </div>
          </div>
        </div>

        {/* Sidebar - Related Videos */}
        <div className="lg:col-span-1">
          <VideoRecommendations
            videoId={videoId}
            title="Videos relacionados"
            limit={15}
            variant="horizontal"
          />
        </div>
      </div>
    </div>
  );
}
