'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  History,
  Loader2,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Code,
  ExternalLink,
} from 'lucide-react';
import { useWebhookDeliveries, useRetryDelivery, useWebhook } from '@/hooks/useWebhook';
import type { IWebhookDeliveryEntity } from '@/types/webhook.types';

export default function WebhookDeliveriesPage() {
  const params = useParams();
  const webhookId = params.id as string;

  const [page, setPage] = useState(1);
  const [successFilter, setSuccessFilter] = useState<boolean | ''>('');
  const [selectedDelivery, setSelectedDelivery] = useState<string | null>(null);

  const { data: webhook } = useWebhook(webhookId);
  const {
    data: deliveries,
    isLoading,
    refetch,
  } = useWebhookDeliveries(
    webhookId,
    {
      page,
      limit: 20,
      success: successFilter === '' ? undefined : successFilter,
    }
  );

  const retryMutation = useRetryDelivery();

  const handleRetry = async (deliveryId: string) => {
    try {
      await retryMutation.mutateAsync(deliveryId);
      refetch();
    } catch (error) {
      console.error('Error retrying delivery:', error);
    }
  };

  const formatDuration = (ms: number): string => {
    if (ms < 1000) return `${ms}ms`;
    return `${(ms / 1000).toFixed(2)}s`;
  };

  const selectedDeliveryData = deliveries?.data?.find((d: IWebhookDeliveryEntity) => d.id === selectedDelivery);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href={`/admin/webhooks/${webhookId}`}
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">Historial de Entregas</h1>
          <p className="text-zinc-400">{webhook?.name ?? 'Cargando...'}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <select
          value={String(successFilter)}
          onChange={(e) =>
            setSuccessFilter(e.target.value === '' ? '' : e.target.value === 'true')
          }
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white focus:border-purple-500 focus:outline-none"
        >
          <option value="">Todos los estados</option>
          <option value="true">Exitosas</option>
          <option value="false">Fallidas</option>
        </select>

        <button
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
        >
          <RefreshCw className="h-4 w-4" />
          Actualizar
        </button>

        <div className="ml-auto text-sm text-zinc-400">
          {deliveries?.meta.total ?? 0} entregas en total
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Deliveries List */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
            <div className="divide-y divide-zinc-800">
              {deliveries?.data?.map((delivery: IWebhookDeliveryEntity) => (
                <button
                  key={delivery.id}
                  onClick={() => setSelectedDelivery(delivery.id)}
                  className={`flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-zinc-800/50 ${
                    selectedDelivery === delivery.id ? 'bg-zinc-800/50' : ''
                  }`}
                >
                  <div
                    className={`rounded-full p-2 ${
                      delivery.success ? 'bg-green-500/20' : 'bg-red-500/20'
                    }`}
                  >
                    {delivery.success ? (
                      <CheckCircle className="h-5 w-5 text-green-400" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-400" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-purple-400">
                        {delivery.eventType}
                      </span>
                      {delivery.attempt > 1 && (
                        <span className="rounded-full bg-yellow-500/20 px-2 py-0.5 text-xs text-yellow-400">
                          Intento {delivery.attempt}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-sm text-zinc-400">
                      <span
                        className={
                          delivery.statusCode >= 200 && delivery.statusCode < 300
                            ? 'text-green-400'
                            : 'text-red-400'
                        }
                      >
                        {delivery.statusCode}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatDuration(delivery.durationMs)}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-zinc-400">
                      {new Date(delivery.deliveredAt).toLocaleTimeString()}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {new Date(delivery.deliveredAt).toLocaleDateString()}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {deliveries?.data?.length === 0 && (
              <div className="py-12 text-center text-zinc-500">
                <History className="mx-auto h-12 w-12 text-zinc-600" />
                <p className="mt-4">No hay entregas registradas</p>
              </div>
            )}

            {/* Pagination */}
            {deliveries && deliveries.meta.totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-3">
                <p className="text-sm text-zinc-400">
                  Página {deliveries.meta.page} de {deliveries.meta.totalPages}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setPage((p) => Math.min(deliveries.meta.totalPages, p + 1))}
                    disabled={page === deliveries.meta.totalPages}
                    className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Delivery Detail */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            {selectedDeliveryData ? (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">Detalle de Entrega</h3>
                  {!selectedDeliveryData.success && (
                    <button
                      onClick={() => handleRetry(selectedDeliveryData.id)}
                      disabled={retryMutation.isPending}
                      className="inline-flex items-center gap-2 rounded-lg border border-purple-500/30 bg-purple-500/10 px-3 py-1.5 text-sm text-purple-400 hover:bg-purple-500/20"
                    >
                      {retryMutation.isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <RotateCw className="h-4 w-4" />
                      )}
                      Reintentar
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-zinc-400">Estado</p>
                    <p
                      className={`font-medium ${
                        selectedDeliveryData.success ? 'text-green-400' : 'text-red-400'
                      }`}
                    >
                      {selectedDeliveryData.success ? 'Exitosa' : 'Fallida'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400">Status Code</p>
                    <p className="font-medium text-white">{selectedDeliveryData.statusCode}</p>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400">Duración</p>
                    <p className="font-medium text-white">
                      {formatDuration(selectedDeliveryData.durationMs)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400">Intento</p>
                    <p className="font-medium text-white">{selectedDeliveryData.attempt}</p>
                  </div>
                </div>

                {selectedDeliveryData.error && (
                  <div>
                    <p className="mb-1 text-sm text-zinc-400">Error</p>
                    <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                      {selectedDeliveryData.error}
                    </p>
                  </div>
                )}

                <div>
                  <p className="mb-2 text-sm text-zinc-400">Request Headers</p>
                  <pre className="max-h-32 overflow-auto rounded-lg bg-zinc-800 p-3 text-xs text-zinc-300">
                    {JSON.stringify(selectedDeliveryData.requestHeaders, null, 2)}
                  </pre>
                </div>

                <div>
                  <p className="mb-2 text-sm text-zinc-400">Payload</p>
                  <pre className="max-h-48 overflow-auto rounded-lg bg-zinc-800 p-3 text-xs text-zinc-300">
                    {JSON.stringify(selectedDeliveryData.payload, null, 2)}
                  </pre>
                </div>

                {selectedDeliveryData.response && (
                  <div>
                    <p className="mb-2 text-sm text-zinc-400">Respuesta</p>
                    <pre className="max-h-32 overflow-auto rounded-lg bg-zinc-800 p-3 text-xs text-zinc-300">
                      {selectedDeliveryData.response}
                    </pre>
                  </div>
                )}

                {selectedDeliveryData.responseHeaders && (
                  <div>
                    <p className="mb-2 text-sm text-zinc-400">Response Headers</p>
                    <pre className="max-h-32 overflow-auto rounded-lg bg-zinc-800 p-3 text-xs text-zinc-300">
                      {JSON.stringify(selectedDeliveryData.responseHeaders, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-12 text-center">
                <Code className="mx-auto h-12 w-12 text-zinc-600" />
                <p className="mt-4 text-zinc-400">
                  Selecciona una entrega para ver los detalles
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
