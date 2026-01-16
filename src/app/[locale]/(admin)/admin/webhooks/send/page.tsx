'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Send,
  Loader2,
  CheckCircle,
  XCircle,
  Code,
  Zap,
} from 'lucide-react';
import { useAdminSendEvent, useAvailableEvents } from '@/hooks/useWebhook';
import {
  VIDEO_EVENTS,
  USER_EVENTS,
  CHANNEL_EVENTS,
  COMMENT_EVENTS,
  PAYMENT_EVENTS,
  STREAM_EVENTS,
  ALL_WEBHOOK_EVENTS,
} from '@/types/webhook.types';

const DEFAULT_PAYLOADS: Record<string, object> = {
  'video.created': {
    videoId: 'video-123',
    title: 'Mi Video de Prueba',
    channelId: 'channel-456',
    uploadedAt: new Date().toISOString(),
  },
  'video.processing.completed': {
    videoId: 'video-123',
    status: 'completed',
    qualities: ['1080p', '720p', '480p'],
    duration: 600,
    processingTime: 120,
  },
  'user.created': {
    userId: 'user-789',
    username: 'testuser',
    email: 'test@example.com',
    createdAt: new Date().toISOString(),
  },
  'payment.completed': {
    paymentId: 'pay-123',
    amount: 9.99,
    currency: 'USD',
    userId: 'user-789',
    completedAt: new Date().toISOString(),
  },
};

export default function SendEventPage() {
  const [eventType, setEventType] = useState<string>('video.created');
  const [payload, setPayload] = useState<string>(
    JSON.stringify(DEFAULT_PAYLOADS['video.created'], null, 2)
  );
  const [result, setResult] = useState<{
    success: boolean;
    data?: Record<string, unknown>;
    error?: string;
  } | null>(null);
  const [jsonError, setJsonError] = useState<string | null>(null);

  const sendMutation = useAdminSendEvent();

  const handleEventChange = (event: string) => {
    setEventType(event);
    const defaultPayload = DEFAULT_PAYLOADS[event] || { eventData: {} };
    setPayload(JSON.stringify(defaultPayload, null, 2));
    setResult(null);
  };

  const validateJson = (value: string): boolean => {
    try {
      JSON.parse(value);
      setJsonError(null);
      return true;
    } catch (e) {
      setJsonError('JSON inválido');
      return false;
    }
  };

  const handlePayloadChange = (value: string) => {
    setPayload(value);
    validateJson(value);
  };

  const handleSend = async () => {
    if (!validateJson(payload)) return;

    try {
      const parsedPayload = JSON.parse(payload);
      const data = await sendMutation.mutateAsync({
        eventType,
        payload: parsedPayload,
      });
      setResult({ success: true, data: data as unknown as Record<string, unknown> });
    } catch (error) {
      setResult({
        success: false,
        error: error instanceof Error ? error.message : 'Error desconocido',
      });
    }
  };

  const formatPayload = () => {
    try {
      const parsed = JSON.parse(payload);
      setPayload(JSON.stringify(parsed, null, 2));
      setJsonError(null);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/webhooks"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">Enviar Evento</h1>
          <p className="text-zinc-400">Dispara un evento manualmente a todos los webhooks suscritos</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Event Form */}
        <div className="space-y-6">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <Zap className="h-5 w-5" />
              Tipo de Evento
            </h2>

            <select
              value={eventType}
              onChange={(e) => handleEventChange(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white focus:border-purple-500 focus:outline-none"
            >
              <optgroup label="Video">
                {VIDEO_EVENTS.map((event) => (
                  <option key={event} value={event}>
                    {event}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Usuario">
                {USER_EVENTS.map((event) => (
                  <option key={event} value={event}>
                    {event}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Canal">
                {CHANNEL_EVENTS.map((event) => (
                  <option key={event} value={event}>
                    {event}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Comentario">
                {COMMENT_EVENTS.map((event) => (
                  <option key={event} value={event}>
                    {event}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Pago">
                {PAYMENT_EVENTS.map((event) => (
                  <option key={event} value={event}>
                    {event}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Stream">
                {STREAM_EVENTS.map((event) => (
                  <option key={event} value={event}>
                    {event}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
                <Code className="h-5 w-5" />
                Payload
              </h2>
              <button
                onClick={formatPayload}
                className="text-sm text-purple-400 hover:text-purple-300"
              >
                Formatear JSON
              </button>
            </div>

            <textarea
              value={payload}
              onChange={(e) => handlePayloadChange(e.target.value)}
              rows={15}
              className={`w-full rounded-lg border ${
                jsonError ? 'border-red-500' : 'border-zinc-700'
              } bg-zinc-800 px-4 py-3 font-mono text-sm text-white placeholder-zinc-400 focus:border-purple-500 focus:outline-none`}
              placeholder='{"key": "value"}'
            />
            {jsonError && <p className="mt-2 text-sm text-red-400">{jsonError}</p>}
          </div>

          <button
            onClick={handleSend}
            disabled={sendMutation.isPending || !!jsonError}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 px-6 py-3 text-white hover:bg-purple-500 disabled:opacity-50"
          >
            {sendMutation.isPending ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className="h-5 w-5" />
            )}
            Enviar Evento
          </button>
        </div>

        {/* Result */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">Resultado</h2>

            {result ? (
              <div className="space-y-4">
                <div
                  className={`flex items-center gap-3 rounded-lg p-4 ${
                    result.success ? 'bg-green-500/20' : 'bg-red-500/20'
                  }`}
                >
                  {result.success ? (
                    <CheckCircle className="h-6 w-6 text-green-400" />
                  ) : (
                    <XCircle className="h-6 w-6 text-red-400" />
                  )}
                  <div>
                    <p
                      className={`font-medium ${
                        result.success ? 'text-green-400' : 'text-red-400'
                      }`}
                    >
                      {result.success ? 'Evento enviado exitosamente' : 'Error al enviar evento'}
                    </p>
                    {result.error && (
                      <p className="text-sm text-red-300">{result.error}</p>
                    )}
                  </div>
                </div>

                {result.success && result.data && (
                  <div>
                    <p className="mb-2 text-sm text-zinc-400">Respuesta</p>
                    <pre className="max-h-64 overflow-auto rounded-lg bg-zinc-800 p-4 text-sm text-zinc-300">
                      {JSON.stringify(result.data, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-12 text-center text-zinc-500">
                <Send className="mx-auto h-12 w-12 text-zinc-600" />
                <p className="mt-4">Envía un evento para ver el resultado</p>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <h3 className="mb-2 text-sm font-medium text-white">Información</h3>
            <ul className="space-y-1 text-sm text-zinc-400">
              <li>• El evento se enviará a todos los webhooks suscritos</li>
              <li>• Los webhooks inactivos serán omitidos</li>
              <li>• Las entregas se procesarán en cola</li>
              <li>• Revisa el historial de entregas para ver el estado</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
