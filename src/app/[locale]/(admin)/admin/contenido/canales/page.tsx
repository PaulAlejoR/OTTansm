/**
 * Admin Channels Page - Gestión de canales
 * Route: /admin/contenido/canales
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  useAdminChannels,
  useChannelStats,
  useVerifyChannel,
  useMonetizeChannel,
  useDeleteChannelAdmin,
} from '@/hooks/useChannel';
import type { Channel } from '@/types/channel.types';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function AdminChannelsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [filterVerified, setFilterVerified] = useState<boolean | undefined>(undefined);
  const [filterMonetized, setFilterMonetized] = useState<boolean | undefined>(undefined);

  // Queries
  const {
    data: channelsData,
    isLoading: isLoadingChannels,
    error: channelsError,
  } = useAdminChannels({
    page,
    limit: 20,
    search: search || undefined,
    isVerified: filterVerified,
    isMonetized: filterMonetized,
    includeUser: true,
  });

  const { data: stats, isLoading: isLoadingStats } = useChannelStats();

  // Mutations
  const verifyMutation = useVerifyChannel();
  const monetizeMutation = useMonetizeChannel();
  const deleteMutation = useDeleteChannelAdmin();

  const handleVerify = async (id: string, isVerified: boolean) => {
    if (!confirm(`¿Deseas ${isVerified ? 'verificar' : 'desverificar'} este canal?`)) {
      return;
    }

    try {
      await verifyMutation.mutateAsync({
        id,
        data: { isVerified, reason: isVerified ? 'Aprobado por admin' : 'Revocado por admin' },
      });
      alert('Estado de verificación actualizado exitosamente');
    } catch (error: unknown) {
      console.error('Error updating verification:', error);
      const errorMessage =
        error instanceof Error ? error.message : 'Error al actualizar verificación';
      alert(errorMessage);
    }
  };

  const handleMonetize = async (id: string, isMonetized: boolean) => {
    if (!confirm(`¿Deseas ${isMonetized ? 'monetizar' : 'desmonetizar'} este canal?`)) {
      return;
    }

    try {
      await monetizeMutation.mutateAsync({
        id,
        data: {
          isMonetized,
          reason: isMonetized ? 'Aprobado para monetización' : 'Monetización revocada',
        },
      });
      alert('Estado de monetización actualizado exitosamente');
    } catch (error: unknown) {
      console.error('Error updating monetization:', error);
      const errorMessage =
        error instanceof Error ? error.message : 'Error al actualizar monetización';
      alert(errorMessage);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`¿Estás seguro de eliminar el canal "${name}"? Esta acción no se puede deshacer.`)) {
      return;
    }

    try {
      await deleteMutation.mutateAsync(id);
      alert('Canal eliminado exitosamente');
    } catch (error: unknown) {
      console.error('Error deleting channel:', error);
      const errorMessage = error instanceof Error ? error.message : 'Error al eliminar canal';
      alert(errorMessage);
    }
  };

  const isLoading = isLoadingChannels || isLoadingStats;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold text-white">Gestión de Canales</h1>
            <p className="text-gray-400">Administra los canales del sistema</p>
          </div>
          <Link
            href="/admin/contenido/canales/crear"
            className="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 font-medium text-white transition-colors hover:bg-primary-700"
          >
            <Plus className="h-5 w-5" />
            Crear Canal
          </Link>
        </div>
      </header>

      {/* Stats */}
      <section className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-4">
        <div className="rounded-lg bg-gray-800 p-4">
          <p className="mb-1 text-sm text-gray-400">Total</p>
          <p className="text-2xl font-bold text-white">
            {isLoadingStats ? (
              <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-700" />
            ) : (
              stats?.totalChannels ?? 0
            )}
          </p>
        </div>
        <div className="rounded-lg bg-gray-800 p-4">
          <p className="mb-1 text-sm text-gray-400">Verificados</p>
          <p className="text-2xl font-bold text-blue-400">
            {isLoadingStats ? (
              <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-700" />
            ) : (
              stats?.verifiedChannels ?? 0
            )}
          </p>
        </div>
        <div className="rounded-lg bg-gray-800 p-4">
          <p className="mb-1 text-sm text-gray-400">Monetizados</p>
          <p className="text-2xl font-bold text-green-400">
            {isLoadingStats ? (
              <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-700" />
            ) : (
              stats?.monetizedChannels ?? 0
            )}
          </p>
        </div>
        <div className="rounded-lg bg-gray-800 p-4">
          <p className="mb-1 text-sm text-gray-400">Suscriptores Totales</p>
          <p className="text-2xl font-bold text-primary-400">
            {isLoadingStats ? (
              <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-700" />
            ) : (
              stats?.totalSubscriptions ?? 0
            )}
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="mb-6 flex flex-wrap items-center gap-4">
        <input
          type="text"
          placeholder="Buscar canales..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-lg bg-gray-800 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
        />

        <select
          value={filterVerified === undefined ? '' : filterVerified ? 'true' : 'false'}
          onChange={(e) =>
            setFilterVerified(e.target.value === '' ? undefined : e.target.value === 'true')
          }
          className="rounded-lg bg-gray-800 px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="">Todos (Verificación)</option>
          <option value="true">Verificados</option>
          <option value="false">No verificados</option>
        </select>

        <select
          value={filterMonetized === undefined ? '' : filterMonetized ? 'true' : 'false'}
          onChange={(e) =>
            setFilterMonetized(e.target.value === '' ? undefined : e.target.value === 'true')
          }
          className="rounded-lg bg-gray-800 px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="">Todos (Monetización)</option>
          <option value="true">Monetizados</option>
          <option value="false">No monetizados</option>
        </select>
      </section>

      {/* Content */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-primary-500" />
        </div>
      ) : channelsError ? (
        <div className="rounded-lg bg-red-900/20 p-4 text-red-400">
          Error al cargar canales: {channelsError.message}
        </div>
      ) : !channelsData?.data || channelsData.data.length === 0 ? (
        <div className="rounded-lg bg-gray-800 p-8 text-center text-gray-400">
          No se encontraron canales
        </div>
      ) : (
        <>
          {/* Table */}
          <div className="overflow-x-auto rounded-lg bg-gray-800">
            <table className="w-full">
              <thead className="border-b border-gray-700 bg-gray-900">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">Canal</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                    Propietario
                  </th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-300">
                    Suscriptores
                  </th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-300">
                    Videos
                  </th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-300">
                    Estado
                  </th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-300">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {channelsData.data.map((channel: Channel) => (
                  <tr key={channel.id} className="hover:bg-gray-700/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {channel.avatarUrl ? (
                          <img
                            src={channel.avatarUrl}
                            alt={channel.name}
                            className="h-10 w-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-700">
                            <span className="text-sm font-bold text-gray-400">
                              {channel.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-white">{channel.name}</p>
                          <p className="text-xs text-gray-400">@{channel.slug || channel.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-gray-300">
                        {channel.user?.username || 'Desconocido'}
                      </p>
                      <p className="text-xs text-gray-500">{channel.user?.email}</p>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-sm font-medium text-gray-300">
                        {channel.subscribersCount.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-sm font-medium text-gray-300">
                        {channel.videosCount}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col items-center gap-1">
                        {channel.isVerified && (
                          <span className="rounded-full bg-blue-900/50 px-2 py-1 text-xs text-blue-400">
                            ✓ Verificado
                          </span>
                        )}
                        {channel.isMonetized && (
                          <span className="rounded-full bg-green-900/50 px-2 py-1 text-xs text-green-400">
                            $ Monetizado
                          </span>
                        )}
                        {!channel.isActive && (
                          <span className="rounded-full bg-red-900/50 px-2 py-1 text-xs text-red-400">
                            Inactivo
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <Link
                          href={`/admin/contenido/canales/${channel.id}/editar`}
                          className="rounded bg-primary-600 px-2 py-1 text-xs text-white transition-colors hover:bg-primary-700"
                          title="Editar"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => handleVerify(channel.id, !channel.isVerified)}
                          className={`rounded px-2 py-1 text-xs transition-colors ${
                            channel.isVerified
                              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                              : 'bg-blue-600 text-white hover:bg-blue-700'
                          }`}
                          disabled={verifyMutation.isPending}
                        >
                          {channel.isVerified ? 'Quitar ✓' : 'Verificar'}
                        </button>
                        <button
                          onClick={() => handleMonetize(channel.id, !channel.isMonetized)}
                          className={`rounded px-2 py-1 text-xs transition-colors ${
                            channel.isMonetized
                              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                              : 'bg-green-600 text-white hover:bg-green-700'
                          }`}
                          disabled={monetizeMutation.isPending}
                        >
                          {channel.isMonetized ? 'Quitar $' : 'Monetizar'}
                        </button>
                        <button
                          onClick={() => handleDelete(channel.id, channel.name)}
                          className="rounded bg-red-600 px-2 py-1 text-xs text-white transition-colors hover:bg-red-700"
                          disabled={deleteMutation.isPending}
                          title="Eliminar"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {channelsData.meta && channelsData.meta.totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-lg bg-gray-800 px-4 py-2 text-white transition-colors hover:bg-gray-700 disabled:opacity-50"
              >
                Anterior
              </button>
              <span className="text-gray-400">
                Página {page} de {channelsData.meta.totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(channelsData.meta.totalPages, p + 1))}
                disabled={page === channelsData.meta.totalPages}
                className="rounded-lg bg-gray-800 px-4 py-2 text-white transition-colors hover:bg-gray-700 disabled:opacity-50"
              >
                Siguiente
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
