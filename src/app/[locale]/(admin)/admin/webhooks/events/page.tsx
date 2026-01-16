'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Zap,
  Search,
  Loader2,
  ChevronRight,
  Video,
  User,
  Radio,
  MessageSquare,
  CreditCard,
  Tv,
} from 'lucide-react';
import { useAvailableEvents, useEventSchema } from '@/hooks/useWebhook';
import {
  VIDEO_EVENTS,
  USER_EVENTS,
  CHANNEL_EVENTS,
  COMMENT_EVENTS,
  PAYMENT_EVENTS,
  STREAM_EVENTS,
} from '@/types/webhook.types';

const CATEGORY_CONFIG = {
  video: { icon: Video, color: 'from-blue-600 to-cyan-600', label: 'Video', events: VIDEO_EVENTS },
  user: { icon: User, color: 'from-green-600 to-emerald-600', label: 'Usuario', events: USER_EVENTS },
  channel: { icon: Radio, color: 'from-purple-600 to-pink-600', label: 'Canal', events: CHANNEL_EVENTS },
  comment: { icon: MessageSquare, color: 'from-yellow-600 to-orange-600', label: 'Comentario', events: COMMENT_EVENTS },
  payment: { icon: CreditCard, color: 'from-orange-600 to-red-600', label: 'Pago', events: PAYMENT_EVENTS },
  stream: { icon: Tv, color: 'from-red-600 to-pink-600', label: 'Stream', events: STREAM_EVENTS },
};

export default function WebhookEventsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  const { data: eventsData, isLoading } = useAvailableEvents();
  const { data: schema, isLoading: schemaLoading } = useEventSchema(
    selectedEvent ?? ''
  );

  const filteredCategories = Object.entries(CATEGORY_CONFIG).map(([key, config]) => ({
    ...config,
    key,
    filteredEvents: config.events.filter((event) =>
      event.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((cat) => cat.filteredEvents.length > 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/webhooks"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">Eventos de Webhook</h1>
          <p className="text-zinc-400">Explora todos los eventos disponibles para suscripción</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar eventos..."
          className="w-full rounded-xl border border-zinc-700 bg-zinc-800 py-3 pl-12 pr-4 text-white placeholder-zinc-400 focus:border-purple-500 focus:outline-none"
        />
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Events List */}
          <div className="space-y-4">
            {filteredCategories.map((category) => {
              const CategoryIcon = category.icon;

              return (
                <div
                  key={category.key}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden"
                >
                  <div
                    className={`flex items-center gap-3 bg-gradient-to-r ${category.color} p-4`}
                  >
                    <CategoryIcon className="h-6 w-6 text-white" />
                    <div>
                      <h3 className="font-semibold text-white">{category.label}</h3>
                      <p className="text-sm text-white/70">
                        {category.filteredEvents.length} eventos
                      </p>
                    </div>
                  </div>
                  <div className="divide-y divide-zinc-800">
                    {category.filteredEvents.map((event) => (
                      <button
                        key={event}
                        onClick={() => setSelectedEvent(event)}
                        className={`flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-zinc-800/50 ${
                          selectedEvent === event ? 'bg-zinc-800/50' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Zap className="h-4 w-4 text-zinc-400" />
                          <span className="font-mono text-sm text-white">{event}</span>
                        </div>
                        <ChevronRight
                          className={`h-4 w-4 transition-colors ${
                            selectedEvent === event ? 'text-purple-400' : 'text-zinc-500'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}

            {filteredCategories.length === 0 && (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
                <Zap className="mx-auto h-12 w-12 text-zinc-600" />
                <p className="mt-4 text-zinc-400">No se encontraron eventos</p>
              </div>
            )}
          </div>

          {/* Event Schema */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            {selectedEvent ? (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
                <h3 className="mb-4 text-lg font-semibold text-white">
                  Schema del Evento
                </h3>

                {schemaLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
                  </div>
                ) : schema ? (
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-zinc-400">Evento</p>
                      <p className="font-mono text-purple-400">{schema.event}</p>
                    </div>

                    <div>
                      <p className="text-sm text-zinc-400">Descripción</p>
                      <p className="text-white">{schema.description}</p>
                    </div>

                    <div>
                      <p className="mb-2 text-sm text-zinc-400">Ejemplo de Payload</p>
                      <pre className="max-h-96 overflow-auto rounded-lg bg-zinc-800 p-4 text-sm text-zinc-300">
                        {JSON.stringify(schema.example, null, 2)}
                      </pre>
                    </div>

                    <div>
                      <p className="mb-2 text-sm text-zinc-400">Schema</p>
                      <pre className="max-h-64 overflow-auto rounded-lg bg-zinc-800 p-4 text-sm text-zinc-300">
                        {JSON.stringify(schema.schema, null, 2)}
                      </pre>
                    </div>
                  </div>
                ) : (
                  <div className="py-8 text-center text-zinc-500">
                    No se pudo cargar el schema
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
                <Zap className="mx-auto h-12 w-12 text-zinc-600" />
                <p className="mt-4 text-zinc-400">
                  Selecciona un evento para ver su schema
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
