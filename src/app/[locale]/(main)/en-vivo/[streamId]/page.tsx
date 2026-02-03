'use client';

import { useState, use, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useScheduledEvent, useScheduledEvents } from '@/hooks/useSchedule';
import { ScheduleStatus, ScheduleType } from '@/types/schedule.types';

interface PageProps {
  params: Promise<{ streamId: string }>;
}

export default function StreamPage({ params }: PageProps) {
  const { streamId } = use(params);
  const [chatMessage, setChatMessage] = useState('');

  // Fetch stream details from backend
  const { data: stream, isLoading, error } = useScheduledEvent(streamId);

  // Fetch other live streams for related content
  const { data: allStreamsData } = useScheduledEvents({
    status: ScheduleStatus.LIVE,
    limit: 10,
  });

  // Format viewers count
  const formatViewers = (count?: number): string => {
    if (!count) return '0';
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  // Get type emoji
  const getTypeEmoji = (type?: ScheduleType): string => {
    if (!type) return '📺';
    const emojis: Record<ScheduleType, string> = {
      [ScheduleType.STREAM]: '📹',
      [ScheduleType.VIDEO]: '🎬',
      [ScheduleType.PREMIERE]: '🎥',
      [ScheduleType.EVENT]: '🎤',
    };
    return emojis[type] || '📺';
  };

  // Filter related streams (exclude current)
  const relatedStreams = useMemo(() => {
    if (!allStreamsData?.data) return [];
    return allStreamsData.data
      .filter((s) => s.id !== streamId)
      .slice(0, 5)
      .map((s) => ({
        id: s.id,
        title: s.title,
        category: s.type.charAt(0).toUpperCase() + s.type.slice(1),
        viewers: formatViewers(s.viewersCount),
        thumbnail: s.thumbnail,
        thumbnailEmoji: getTypeEmoji(s.type),
      }));
  }, [allStreamsData, streamId]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-black text-white pt-24">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-red-500" />
          </div>
        </div>
      </main>
    );
  }

  if (error || !stream) {
    notFound();
  }

  const streamData = {
    title: stream.title,
    category: stream.type.charAt(0).toUpperCase() + stream.type.slice(1),
    viewers: formatViewers(stream.viewersCount),
    description: stream.description || 'Sin descripción disponible',
    thumbnail: stream.thumbnail,
    thumbnailEmoji: getTypeEmoji(stream.type),
    channelName: stream.channelName,
    hostName: stream.hostName,
    hostAvatar: stream.hostAvatar,
    isLive: stream.status === ScheduleStatus.LIVE,
  };

  return (
    <main className="min-h-screen bg-black text-white pt-24">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Botón volver */}
        <Link
          href="/en-vivo"
          className="mb-4 inline-flex items-center text-blue-500 hover:text-blue-400"
        >
          ← Volver a transmisiones en vivo
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Columna principal - Video player */}
          <div className="lg:col-span-2">
            {/* Player placeholder */}
            <div className="relative aspect-video bg-gradient-to-br from-red-900 to-zinc-900 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
              {streamData.thumbnail ? (
                <Image
                  src={streamData.thumbnail}
                  alt={streamData.title}
                  fill
                  className="object-cover"
                />
              ) : (
                <span className="text-9xl">{streamData.thumbnailEmoji}</span>
              )}

              {/* Badge LIVE */}
              {streamData.isLive && (
                <div className="absolute top-4 left-4 flex items-center gap-2 rounded bg-red-600 px-3 py-2 text-sm font-bold text-white">
                  <span className="flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                  </span>
                  EN VIVO
                </div>
              )}

              {/* Controls placeholder */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4">
                <button className="rounded-full bg-black/80 p-3 hover:bg-black transition">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </button>
                <button className="rounded bg-black/80 px-4 py-2 text-sm font-medium hover:bg-black transition">
                  🔊 Audio
                </button>
                <button className="rounded bg-black/80 px-4 py-2 text-sm font-medium hover:bg-black transition">
                  ⚙️ Calidad
                </button>
                <button className="ml-auto rounded bg-black/80 px-4 py-2 text-sm font-medium hover:bg-black transition">
                  ⛶ Pantalla completa
                </button>
              </div>
            </div>

            {/* Información del stream */}
            <div className="bg-zinc-900 rounded-lg p-6 mb-4">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-white mb-2">{streamData.title}</h1>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">👁️ {streamData.viewers} espectadores</span>
                    <span className="flex items-center gap-1">📁 {streamData.category}</span>
                    {streamData.channelName && (
                      <span className="flex items-center gap-1">📺 {streamData.channelName}</span>
                    )}
                  </div>
                </div>
                <button className="rounded-lg bg-red-600 px-6 py-2 text-sm font-medium text-white hover:bg-red-700 transition">
                  ❤️ Me gusta
                </button>
              </div>

              {/* Host info */}
              {streamData.hostName && (
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-zinc-800">
                  {streamData.hostAvatar ? (
                    <div className="relative w-10 h-10 rounded-full overflow-hidden">
                      <Image
                        src={streamData.hostAvatar}
                        alt={streamData.hostName}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-sm font-bold">
                      {streamData.hostName.substring(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-white">{streamData.hostName}</p>
                    <p className="text-sm text-gray-400">Anfitrión</p>
                  </div>
                </div>
              )}

              <p className="text-gray-300">{streamData.description}</p>
            </div>

            {/* Chat/Comentarios placeholder */}
            <div className="bg-zinc-900 rounded-lg p-6">
              <h2 className="text-xl font-bold text-white mb-4">Chat en vivo</h2>
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm">U1</div>
                  <div>
                    <p className="text-sm font-medium text-white">Usuario1</p>
                    <p className="text-sm text-gray-400">¡Excelente transmisión! 🔥</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-sm">U2</div>
                  <div>
                    <p className="text-sm font-medium text-white">Usuario2</p>
                    <p className="text-sm text-gray-400">Saludos desde México 🇲🇽</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Escribe un mensaje..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && chatMessage.trim()) {
                      setChatMessage('');
                    }
                  }}
                  className="flex-1 rounded-lg bg-zinc-800 px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={() => {
                    if (chatMessage.trim()) {
                      setChatMessage('');
                    }
                  }}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Enviar
                </button>
              </div>
            </div>
          </div>

          {/* Columna lateral - Streams relacionados */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold text-white mb-4">Otras transmisiones en vivo</h2>
            {relatedStreams.length > 0 ? (
              <div className="space-y-4">
                {relatedStreams.map((relatedStream) => (
                  <Link key={relatedStream.id} href={`/en-vivo/${relatedStream.id}`} className="flex gap-3 group">
                    <div className="relative w-40 aspect-video bg-gradient-to-br from-red-900 to-zinc-900 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                      {relatedStream.thumbnail ? (
                        <Image
                          src={relatedStream.thumbnail}
                          alt={relatedStream.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <span className="text-3xl">{relatedStream.thumbnailEmoji}</span>
                      )}
                      <div className="absolute top-1 left-1 rounded bg-red-600 px-1.5 py-0.5 text-xs font-bold text-white flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                        LIVE
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-white group-hover:text-red-400 line-clamp-2 text-sm mb-1">
                        {relatedStream.title}
                      </h3>
                      <p className="text-xs text-gray-400">{relatedStream.category}</p>
                      <p className="text-xs text-gray-500 mt-1">👁️ {relatedStream.viewers}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-zinc-500">
                <p>No hay otras transmisiones en vivo</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
