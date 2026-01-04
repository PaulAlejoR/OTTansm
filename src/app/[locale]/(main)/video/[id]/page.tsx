'use client';

import { use, useState } from 'react';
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
  Clock,
  Calendar,
  User,
  MessageSquare,
  MoreVertical,
  ChevronDown,
  ChevronUp,
  Send,
} from 'lucide-react';
import Footer from '@/components/layout/Footer';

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

interface RelatedVideo {
  id: number;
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

  const videoData = {
    title: 'Documental: Los Secretos del Océano Profundo',
    channel: 'Canal Nature HD',
    channelAvatar: 'CN',
    subscribers: '2.5M',
    isSubscribed: false,
    views: '1,234,567',
    uploadDate: '2 días',
    likes: 45000,
    dislikes: 320,
    description:
      'Sumérgete en las profundidades del océano y descubre las criaturas más extraordinarias que habitan en las zonas abisales. Este documental te llevará en un viaje fascinante a través de los ecosistemas marinos más desconocidos del planeta.\n\nEn este episodio exploraremos:\n- Las fosas oceánicas más profundas\n- Criaturas bioluminiscentes únicas\n- Los efectos de la presión extrema\n- Nuevos descubrimientos científicos\n\nProducido por Canal Nature HD con la colaboración de instituciones científicas de todo el mundo.\n\n#Documental #Océano #Naturaleza #Ciencia',
    category: 'Documental',
    tags: ['Naturaleza', 'Ciencia', 'Océano', 'Vida Marina'],
  };

  const comments: Comment[] = [
    {
      id: 1,
      author: 'María González',
      avatar: 'MG',
      content:
        '¡Increíble documental! La fotografía submarina es espectacular. Me encantó la parte sobre las criaturas bioluminiscentes.',
      timestamp: 'hace 2 horas',
      likes: 234,
      replies: 12,
    },
    {
      id: 2,
      author: 'Carlos Rodríguez',
      avatar: 'CR',
      content:
        'La calidad de producción es excepcional. Se nota el trabajo de investigación detrás de cada escena.',
      timestamp: 'hace 5 horas',
      likes: 189,
      replies: 8,
    },
    {
      id: 3,
      author: 'Ana Martínez',
      avatar: 'AM',
      content:
        'Como bióloga marina, puedo confirmar que la información presentada es muy precisa. Excelente trabajo de divulgación científica.',
      timestamp: 'hace 1 día',
      likes: 567,
      replies: 23,
    },
    {
      id: 4,
      author: 'Juan López',
      avatar: 'JL',
      content:
        '¿Cuándo subirán la segunda parte? Quedé fascinado con este episodio.',
      timestamp: 'hace 1 día',
      likes: 92,
      replies: 5,
    },
    {
      id: 5,
      author: 'Laura Fernández',
      avatar: 'LF',
      content:
        'La narración es perfecta, las imágenes son impresionantes. Uno de los mejores documentales que he visto este año.',
      timestamp: 'hace 2 días',
      likes: 421,
      replies: 15,
    },
  ];

  const relatedVideos: RelatedVideo[] = [
    {
      id: 1,
      title: 'Documental: Vida en el Ártico',
      channel: 'Canal Nature HD',
      views: '890K',
      duration: '52:30',
      thumbnail: 'AR',
    },
    {
      id: 2,
      title: 'Los Misterios de la Selva Amazónica',
      channel: 'Canal Nature HD',
      views: '1.2M',
      duration: '48:15',
      thumbnail: 'SA',
    },
    {
      id: 3,
      title: 'Grandes Migraciones Animales',
      channel: 'Documentales HD',
      views: '2.1M',
      duration: '55:20',
      thumbnail: 'GM',
    },
    {
      id: 4,
      title: 'El Universo: Agujeros Negros',
      channel: 'Ciencia TV',
      views: '1.5M',
      duration: '45:00',
      thumbnail: 'UN',
    },
    {
      id: 5,
      title: 'Documental: Volcanes del Mundo',
      channel: 'Canal Nature HD',
      views: '750K',
      duration: '50:10',
      thumbnail: 'VO',
    },
    {
      id: 6,
      title: 'Vida Microscópica: Un Mundo Invisible',
      channel: 'Ciencia TV',
      views: '920K',
      duration: '42:30',
      thumbnail: 'VM',
    },
  ];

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
              {/* Video placeholder */}
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-blue-950 to-purple-950">
                <div className="text-center">
                  <div className="mb-4 text-6xl font-bold text-white/20">VIDEO #{id}</div>
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex items-center gap-3 rounded-full bg-red-600 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-red-500 hover:scale-105"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-6 w-6" />
                        Pausar
                      </>
                    ) : (
                      <>
                        <Play className="h-6 w-6" />
                        Reproducir
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Video Controls */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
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
                    <span className="text-sm text-white">20:15 / 52:30</span>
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
                    <button className="flex items-center gap-2 border-r border-zinc-700 px-4 py-2 transition-colors hover:bg-zinc-800">
                      <ThumbsUp className="h-4 w-4" />
                      <span className="text-sm font-semibold">
                        {(videoData.likes / 1000).toFixed(1)}K
                      </span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 transition-colors hover:bg-zinc-800">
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
                    <Link
                      href={`/canal/${id}`}
                      className="font-semibold hover:text-red-500"
                    >
                      {videoData.channel}
                    </Link>
                    <p className="text-sm text-zinc-400">
                      {videoData.subscribers} suscriptores
                    </p>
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
                    className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1 text-sm focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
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
              {relatedVideos.map((video) => (
                <Link
                  key={video.id}
                  href={`/video/${video.id}`}
                  className="group flex gap-3 rounded-lg transition-all hover:bg-zinc-900/50 p-2 -m-2"
                >
                  <div className="relative h-24 w-40 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-blue-600 to-purple-600">
                    <div className="flex h-full items-center justify-center text-2xl font-bold text-white/50">
                      {video.thumbnail}
                    </div>
                    <div className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 text-xs font-semibold text-white">
                      {video.duration}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1 line-clamp-2 text-sm font-semibold group-hover:text-red-500">
                      {video.title}
                    </h3>
                    <p className="text-xs text-zinc-400">{video.channel}</p>
                    <p className="mt-1 text-xs text-zinc-500">{video.views} vistas</p>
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
                  <div className="text-xs text-zinc-400">
                    Si encuentras algo inapropiado
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
