'use client';

import { use, useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  ThumbsUp,
  ThumbsDown,
  Share2,
  Flag,
  Download,
  Plus,
  Check,
  Eye,
  Calendar,
  MessageSquare,
  MoreVertical,
  ChevronDown,
  ChevronUp,
  Send,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useVideo, useRelatedVideos, useRateVideo, useRecordView } from '@/hooks/useVideo';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

interface PageProps {
  params: Promise<{
    id: string;
    locale: string;
  }>;
}

interface Comment {
  id: number;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  likes: number;
  replies: number;
}

interface RelatedVideoUI {
  id: string;
  title: string;
  channel: string;
  views: string;
  duration: string;
  thumbnail: string;
}

export default function VideoPage({ params }: PageProps) {
  const { id } = use(params);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isInPlaylist, setIsInPlaylist] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [sortComments, setSortComments] = useState<'top' | 'newest'>('top');

  // Obtener datos del video desde el backend
  const { data: video, isLoading, error } = useVideo(id);
  const { data: relatedVideosData } = useRelatedVideos(id, 6);
  const rateMutation = useRateVideo();
  const recordViewMutation = useRecordView();

  // Registrar vista al cargar
  useEffect(() => {
    if (id) {
      recordViewMutation.mutate({ id, unique: true });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Formatear número de vistas
  const formatViews = (views: number): string => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
  };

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

  // Preparar datos del video
  const videoData = useMemo(() => {
    if (!video) {
      return {
        title: 'Cargando...',
        channel: '',
        channelAvatar: '',
        subscribers: '0',
        isSubscribed: false,
        views: '0',
        uploadDate: '',
        likes: 0,
        dislikes: 0,
        description: '',
        category: '',
        tags: [] as string[],
        duration: 0,
        thumbnailUrl: '',
        videoUrl: '',
      };
    }
    return {
      title: video.title,
      channel: video.channel?.name || 'Canal desconocido',
      channelAvatar: video.channel?.avatarUrl || video.channel?.name?.substring(0, 2).toUpperCase() || 'CH',
      subscribers: formatViews(video.channel?.subscribersCount || 0),
      isSubscribed: false,
      views: formatViews(video.views || 0),
      uploadDate: video.createdAt ? formatDistanceToNow(new Date(video.createdAt), { locale: es }) : '',
      likes: video.likeCount || 0,
      dislikes: video.dislikeCount || 0,
      description: video.description || '',
      category: video.category?.name || '',
      tags: video.tags || [],
      duration: video.duration || 0,
      thumbnailUrl: video.thumbnailUrl || video.posterUrl || '',
      videoUrl: video.url || '',
    };
  }, [video]);

  // Preparar videos relacionados
  const relatedVideos: RelatedVideoUI[] = useMemo(() => {
    if (!relatedVideosData) return [];
    return relatedVideosData.map((v) => ({
      id: v.id,
      title: v.title,
      channel: v.channel?.name || 'Canal',
      views: formatViews(v.views || 0),
      duration: formatDuration(v.duration || 0),
      thumbnail: v.thumbnailUrl || v.posterUrl || v.title.substring(0, 2).toUpperCase(),
    }));
  }, [relatedVideosData]);

  // Manejar like/dislike
  const handleLike = () => {
    rateMutation.mutate({ id, rating: 1 });
  };

  const handleDislike = () => {
    rateMutation.mutate({ id, rating: -1 });
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
        <Loader2 className="h-8 w-8 animate-spin text-red-500" />
        <span className="ml-3 text-zinc-400">Cargando video...</span>
      </div>
    );
  }

  // Error state
  if (error || !video) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] text-white">
        <AlertCircle className="h-16 w-16 text-red-500" />
        <h2 className="mt-4 text-xl font-semibold">Video no encontrado</h2>
        <p className="mt-2 text-zinc-400">El video que buscas no existe o fue eliminado.</p>
        <Link href="/videos" className="mt-4 rounded-lg bg-red-600 px-6 py-2 font-medium hover:bg-red-500">
          Ver otros videos
        </Link>
      </div>
    );
  }

  // Comentarios placeholder (en el futuro vendrán del backend)
  const comments: Comment[] = [];

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      console.log('Comentario:', commentText);
      setCommentText('');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-[1920px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
          {/* Main Content */}
          <div>
            {/* Video Player */}
            <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
              {/* Video with thumbnail fallback */}
              {videoData.videoUrl && isPlaying ? (
                <video
                  src={videoData.videoUrl}
                  poster={videoData.thumbnailUrl}
                  className="h-full w-full object-contain"
                  autoPlay
                  controls={false}
                />
              ) : (
                <div className="relative flex h-full items-center justify-center">
                  {videoData.thumbnailUrl ? (
                    <img
                      src={videoData.thumbnailUrl}
                      alt={videoData.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-950 to-purple-950">
                      <div className="text-6xl font-bold text-white/20">VIDEO</div>
                    </div>
                  )}
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="absolute flex items-center gap-3 rounded-full bg-red-600 px-8 py-4 text-lg font-semibold text-white transition-all hover:scale-105 hover:bg-red-500"
                  >
                    <Play className="h-6 w-6" />
                    Reproducir
                  </button>
                </div>
              )}

              {/* Video Controls */}
              <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                <div className="mb-2 h-1 w-full rounded-full bg-zinc-700">
                  <div className="h-full w-1/3 rounded-full bg-red-600" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button className="text-white transition-colors hover:text-red-500">
                      {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    </button>
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="text-white transition-colors hover:text-red-500"
                    >
                      {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                    </button>
                    <span className="text-sm text-white">0:00 / {formatDuration(videoData.duration)}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="text-white transition-colors hover:text-red-500">
                      <Settings className="h-5 w-5" />
                    </button>
                    <button className="text-white transition-colors hover:text-red-500">
                      <Maximize className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Video Info */}
            <div className="mt-6">
              <h1 className="text-2xl font-bold sm:text-3xl">{videoData.title}</h1>

              {/* Stats and Actions */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-sm text-zinc-400">
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {videoData.views} vistas
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    hace {videoData.uploadDate}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center overflow-hidden rounded-full border border-zinc-700 bg-zinc-900">
                    <button
                      onClick={handleLike}
                      disabled={rateMutation.isPending}
                      className="flex items-center gap-2 border-r border-zinc-700 px-4 py-2 transition-colors hover:bg-zinc-800 disabled:opacity-50"
                    >
                      <ThumbsUp className="h-4 w-4" />
                      <span className="text-sm font-semibold">
                        {videoData.likes >= 1000 ? `${(videoData.likes / 1000).toFixed(1)}K` : videoData.likes}
                      </span>
                    </button>
                    <button
                      onClick={handleDislike}
                      disabled={rateMutation.isPending}
                      className="flex items-center gap-2 px-4 py-2 transition-colors hover:bg-zinc-800 disabled:opacity-50"
                    >
                      <ThumbsDown className="h-4 w-4" />
                    </button>
                  </div>
                  <button className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 transition-colors hover:bg-zinc-800">
                    <Share2 className="h-4 w-4" />
                    <span className="text-sm font-semibold">Compartir</span>
                  </button>
                  <button
                    onClick={() => setIsInPlaylist(!isInPlaylist)}
                    className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 transition-colors hover:bg-zinc-800"
                  >
                    {isInPlaylist ? (
                      <Check className="h-4 w-4 text-red-500" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                    <span className="text-sm font-semibold">Guardar</span>
                  </button>
                  <button className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 transition-colors hover:bg-zinc-800">
                    <Download className="h-4 w-4" />
                  </button>
                  <button className="rounded-full border border-zinc-700 bg-zinc-900 p-2 transition-colors hover:bg-zinc-800">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Channel Info */}
              <div className="mt-6 flex items-start justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
                <div className="flex gap-4">
                  <Link
                    href={`/canal/${id}`}
                    className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-lg font-bold text-white"
                  >
                    {videoData.channelAvatar}
                  </Link>
                  <div>
                    <Link href={`/canal/${id}`} className="font-semibold hover:text-red-500">
                      {videoData.channel}
                    </Link>
                    <p className="text-sm text-zinc-400">{videoData.subscribers} suscriptores</p>
                  </div>
                </div>
                <button className="rounded-full bg-red-600 px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-500">
                  Suscribirse
                </button>
              </div>

              {/* Description */}
              <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
                <div className="flex flex-wrap gap-2">
                  {videoData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-semibold text-red-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <div
                  className={`mt-4 text-sm text-zinc-300 ${!showDescription ? 'line-clamp-3' : ''}`}
                >
                  {videoData.description.split('\n').map((line, i) => (
                    <p key={i} className="mb-2">
                      {line}
                    </p>
                  ))}
                </div>
                <button
                  onClick={() => setShowDescription(!showDescription)}
                  className="mt-2 flex items-center gap-1 text-sm font-semibold text-zinc-400 hover:text-white"
                >
                  {showDescription ? (
                    <>
                      Mostrar menos
                      <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Mostrar más
                      <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>

              {/* Comments Section */}
              <div className="mt-8">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-xl font-bold">{comments.length} comentarios</h2>
                  <select
                    value={sortComments}
                    onChange={(e) => setSortComments(e.target.value as 'top' | 'newest')}
                    className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1 text-sm focus:border-red-500 focus:ring-2 focus:ring-red-500/20 focus:outline-none"
                  >
                    <option value="top">Principales</option>
                    <option value="newest">Más recientes</option>
                  </select>
                </div>

                {/* Add Comment */}
                <form onSubmit={handleComment} className="mb-6 flex gap-3">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-purple-600 text-sm font-bold text-white">
                    TU
                  </div>
                  <div className="flex-1">
                    <input
                      type="text"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Añade un comentario..."
                      className="w-full border-b border-zinc-700 bg-transparent px-1 py-2 text-sm focus:border-red-500 focus:outline-none"
                    />
                    {commentText && (
                      <div className="mt-2 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setCommentText('')}
                          className="rounded-full px-4 py-2 text-sm font-semibold text-zinc-400 transition-colors hover:bg-zinc-800"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          className="flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-500"
                        >
                          <Send className="h-4 w-4" />
                          Comentar
                        </button>
                      </div>
                    )}
                  </div>
                </form>

                {/* Comments List */}
                <div className="space-y-6">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-sm font-bold text-white">
                        {comment.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{comment.author}</span>
                          <span className="text-xs text-zinc-500">{comment.timestamp}</span>
                        </div>
                        <p className="mt-1 text-sm text-zinc-300">{comment.content}</p>
                        <div className="mt-2 flex items-center gap-4">
                          <button className="flex items-center gap-1 text-sm text-zinc-400 transition-colors hover:text-white">
                            <ThumbsUp className="h-4 w-4" />
                            {comment.likes}
                          </button>
                          <button className="flex items-center gap-1 text-sm text-zinc-400 transition-colors hover:text-white">
                            <ThumbsDown className="h-4 w-4" />
                          </button>
                          <button className="flex items-center gap-1 text-sm text-zinc-400 transition-colors hover:text-white">
                            <MessageSquare className="h-4 w-4" />
                            Responder
                          </button>
                          {comment.replies > 0 && (
                            <button className="text-sm font-semibold text-blue-400 hover:text-blue-300">
                              Ver {comment.replies} respuestas
                            </button>
                          )}
                        </div>
                      </div>
                      <button className="text-zinc-400 transition-colors hover:text-white">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Related Videos */}
          <div>
            <h2 className="mb-4 text-lg font-bold">Videos relacionados</h2>
            <div className="space-y-3">
              {relatedVideos.map((relVideo) => (
                <Link
                  key={relVideo.id}
                  href={`/video/${relVideo.id}`}
                  className="group -m-2 flex gap-3 rounded-lg p-2 transition-all hover:bg-zinc-900/50"
                >
                  <div className="relative h-24 w-40 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-blue-600 to-purple-600">
                    {relVideo.thumbnail.startsWith('http') ? (
                      <img
                        src={relVideo.thumbnail}
                        alt={relVideo.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-2xl font-bold text-white/50">
                        {relVideo.thumbnail}
                      </div>
                    )}
                    <div className="absolute right-1 bottom-1 rounded bg-black/80 px-1 py-0.5 text-xs font-semibold text-white">
                      {relVideo.duration}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1 line-clamp-2 text-sm font-semibold group-hover:text-red-500">
                      {relVideo.title}
                    </h3>
                    <p className="text-xs text-zinc-400">{relVideo.channel}</p>
                    <p className="mt-1 text-xs text-zinc-500">{relVideo.views} vistas</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Report Card */}
            <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
              <button className="flex w-full items-center gap-3 text-left transition-colors hover:text-red-500">
                <Flag className="h-5 w-5" />
                <div>
                  <div className="font-semibold">Reportar contenido</div>
                  <div className="text-xs text-zinc-400">Si encuentras algo inapropiado</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
