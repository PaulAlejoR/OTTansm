'use client';

import { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const liveStreams = {
  '1': { 
    title: 'Noticias en Vivo 24/7', 
    category: 'Noticias',
    viewers: '12.5K',
    description: 'Cobertura de noticias en tiempo real con análisis y reportes desde diferentes partes del mundo.',
    thumbnail: '📰'
  },
  '2': { 
    title: 'Deportes - Partido en Vivo', 
    category: 'Deportes',
    viewers: '8.3K',
    description: 'Transmisión en vivo del partido con comentarios y análisis experto.',
    thumbnail: '⚽'
  },
  '3': { 
    title: 'Show de Entretenimiento', 
    category: 'Entretenimiento',
    viewers: '5.7K',
    description: 'Programa de entretenimiento con invitados especiales, música y diversión.',
    thumbnail: '🎭'
  },
  '4': { 
    title: 'Canal Musical en Vivo', 
    category: 'Música',
    viewers: '4.2K',
    description: 'Los mejores éxitos musicales las 24 horas del día.',
    thumbnail: '🎵'
  },
  '5': { 
    title: 'Programa de Cocina', 
    category: 'Variedades',
    viewers: '3.8K',
    description: 'Recetas deliciosas y tips de cocina con chefs profesionales.',
    thumbnail: '👨‍🍳'
  },
  '6': { 
    title: 'Cobertura Especial', 
    category: 'Especiales',
    viewers: '6.1K',
    description: 'Transmisión especial de eventos importantes.',
    thumbnail: '⭐'
  },
  '7': { 
    title: 'Talk Show Nocturno', 
    category: 'Entretenimiento',
    viewers: '2.9K',
    description: 'Conversaciones interesantes con personalidades destacadas.',
    thumbnail: '🎤'
  },
  '8': { 
    title: 'Documental en Vivo', 
    category: 'Documentales',
    viewers: '1.8K',
    description: 'Exploración de temas fascinantes en tiempo real.',
    thumbnail: '📚'
  },
};

export default function StreamPage({ params }: { params: { streamId: string } }) {
  const [chatMessage, setChatMessage] = useState('');
  const { streamId } = params;
  const stream = liveStreams[streamId as keyof typeof liveStreams];

  if (!stream) {
    notFound();
  }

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
              <span className="text-9xl">{stream.thumbnail}</span>
              
              {/* Badge LIVE */}
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded bg-red-600 px-3 py-2 text-sm font-bold text-white">
                <span className="flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                </span>
                EN VIVO
              </div>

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
                  <h1 className="text-2xl font-bold text-white mb-2">{stream.title}</h1>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      👁️ {stream.viewers} espectadores
                    </span>
                    <span className="flex items-center gap-1">
                      📁 {stream.category}
                    </span>
                  </div>
                </div>
                <button className="rounded-lg bg-red-600 px-6 py-2 text-sm font-medium text-white hover:bg-red-700 transition">
                  ❤️ Me gusta
                </button>
              </div>
              
              <p className="text-gray-300">{stream.description}</p>
            </div>

            {/* Chat/Comentarios placeholder */}
            <div className="bg-zinc-900 rounded-lg p-6">
              <h2 className="text-xl font-bold text-white mb-4">Chat en vivo</h2>
              <div className="space-y-3 mb-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm">
                    U1
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Usuario1</p>
                    <p className="text-sm text-gray-400">¡Excelente transmisión! 🔥</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-sm">
                    U2
                  </div>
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
                      // Aquí iría la lógica para enviar el mensaje
                      setChatMessage('');
                    }
                  }}
                  className="flex-1 rounded-lg bg-zinc-800 px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button 
                  onClick={() => {
                    if (chatMessage.trim()) {
                      // Aquí iría la lógica para enviar el mensaje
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
            <div className="space-y-4">
              {Object.entries(liveStreams)
                .filter(([id]) => id !== streamId)
                .slice(0, 5)
                .map(([id, relatedStream]) => (
                  <Link
                    key={id}
                    href={`/en-vivo/${id}`}
                    className="flex gap-3 group"
                  >
                    <div className="relative w-40 aspect-video bg-gradient-to-br from-red-900 to-zinc-900 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-3xl">{relatedStream.thumbnail}</span>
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
          </div>
        </div>
      </div>
    </main>
  );
}
