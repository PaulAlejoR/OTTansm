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
import {
  Plus,
  Edit2,
  Trash2,
  Tv,
  BadgeCheck,
  CircleDollarSign,
  Users,
  Search,
  AlertCircle,
  User,
  MonitorX,
  CheckCircle2,
  DollarSign,
} from 'lucide-react';

export default function AdminChannelsPage() {
  const [search, setSearch] = useState('');
  const [filterVerified, setFilterVerified] = useState<boolean | undefined>(undefined);
  const [filterMonetized, setFilterMonetized] = useState<boolean | undefined>(undefined);

  // Queries
  const {
    data: channelsData,
    isLoading: isLoadingChannels,
    error: channelsError,
  } = useAdminChannels({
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
    if (
      !confirm(`¿Estás seguro de eliminar el canal "${name}"? Esta acción no se puede deshacer.`)
    ) {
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
    <div className="container mx-auto px-4">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold text-white">Gestión de Canales</h1>
            <p className="text-gray-400">Administra los canales del sistema</p>
          </div>
          <Link
            href="/admin/contenido/canales/crear"
            className="bg-primary-600 hover:bg-primary-700 flex items-center gap-2 rounded-lg border border-zinc-900 bg-indigo-500 px-4 py-2 font-medium text-white transition-colors hover:border-amber-50"
          >
            <Plus className="h-5 w-5" />
            Crear Canal
          </Link>
        </div>
      </header>

      {/* Stats */}
      <section className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-4">
        <div className="grid grid-cols-2 items-center rounded-lg bg-gray-800 p-4">
          <div>
            <p className="mb-1 text-sm text-gray-400">Total</p>
            <p className="text-2xl font-bold text-white">
              {isLoadingStats ? (
                <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-700" />
              ) : (
                (stats?.totalChannels ?? 0)
              )}
            </p>
          </div>
          <div className="flex justify-end">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-900/80 ring-1 ring-white/5">
              <Tv className="h-10 w-10 text-amber-50" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 items-center rounded-lg bg-gray-800 p-4">
          <div>
            <p className="mb-1 text-sm text-gray-400">Verificados</p>
            <p className="text-2xl font-bold text-blue-400">
              {isLoadingStats ? (
                <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-700" />
              ) : (
                (stats?.verifiedChannels ?? 0)
              )}
            </p>
          </div>
          <div className="flex justify-end">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-900/80 ring-1 ring-white/5">
              <BadgeCheck className="h-10 w-10 text-blue-500" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 items-center rounded-lg bg-gray-800 p-4">
          <div>
            <p className="mb-1 text-sm text-gray-400">Monetizados</p>
            <p className="text-2xl font-bold text-green-400">
              {isLoadingStats ? (
                <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-700" />
              ) : (
                (stats?.monetizedChannels ?? 0)
              )}
            </p>
          </div>
          <div className="flex justify-end">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-900/80 ring-1 ring-white/5">
              <CircleDollarSign className="h-10 w-10 text-green-500" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 items-center rounded-lg bg-gray-800 p-4">
          <div>
            <p className="mb-1 text-sm text-gray-400">Suscriptores Totales</p>
            <p className="text-primary-400 text-2xl font-bold">
              {isLoadingStats ? (
                <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-700" />
              ) : (
                (stats?.totalSubscriptions ?? 0)
              )}
            </p>
          </div>
          <div className="flex justify-end">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-900/80 ring-1 ring-white/5">
              <Users className="h-10 w-10 text-indigo-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="mb-8 rounded-2xl border border-zinc-800 bg-[#09090b] p-3 md:flex md:items-center md:justify-between md:gap-4">
        <div className="relative flex-1 md:max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-zinc-500" />
          </div>

          <input
            type="text"
            placeholder="Buscar canales..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 py-2.5 pr-4 pl-10 text-sm text-white placeholder-zinc-500 transition-all focus:border-b-indigo-600/50 focus:ring-2 focus:ring-purple-500/20 focus:outline-none"
          />
        </div>

        <div className="mt-3 flex flex-col gap-3 md:mt-0 md:flex-row">
          <select
            value={filterVerified === undefined ? '' : filterVerified ? 'true' : 'false'}
            onChange={(e) =>
              setFilterVerified(e.target.value === '' ? undefined : e.target.value === 'true')
            }
            className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-300 transition-all focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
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
            className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-300 transition-all focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20 focus:outline-none"
          >
            <option value="">Todos (Monetización)</option>
            <option value="true">Monetizados</option>
            <option value="false">No monetizados</option>
          </select>
        </div>
      </section>

      {/* Content */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-zinc-800 border-t-purple-500" />
        </div>
      ) : channelsError ? (
        <div className="rounded-xl border border-red-900/50 bg-red-900/10 p-6 text-center text-red-400">
          <AlertCircle className="mx-auto mb-2 h-8 w-8 opacity-50" />
          Error al cargar canales: {channelsError.message}
        </div>
      ) : !channelsData?.data || channelsData.data.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-800 bg-[#09090b] p-12 text-center text-zinc-500">
          <MonitorX className="mb-4 h-12 w-12 text-zinc-800" />
          No se encontraron canales
        </div>
      ) : (
        <>
          {/* Table */}
          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090b] shadow-xl shadow-black/20">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-zinc-800 bg-zinc-900/30 text-sm tracking-wider text-zinc-500">
                  <tr>
                    <th className="px-6 py-4 font-medium">Canal</th>
                    <th className="px-6 py-4 font-medium">Propietario</th>
                    <th className="px-6 py-4 text-center font-medium">Suscriptores</th>
                    <th className="px-6 py-4 text-center font-medium">Videos</th>
                    <th className="px-6 py-4 text-center font-medium">Estado</th>
                    <th className="px-6 py-4 text-center font-medium">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/50 text-zinc-400">
                  {channelsData.data.map((channel: Channel) => (
                    <tr key={channel.id} className="group transition-colors hover:bg-zinc-900/40">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-zinc-700 bg-zinc-800 ring-1 ring-black">
                            {channel.avatarUrl ? (
                              <img
                                src={channel.avatarUrl}
                                alt={channel.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center bg-zinc-800 text-zinc-500">
                                <span className="font-bold">
                                  {channel.name.charAt(0).toUpperCase()}
                                </span>
                              </div>
                            )}
                            <div>
                              <p className="font-medium text-white transition-colors group-hover:text-purple-400">
                                {channel.name}
                              </p>
                              <p className="text-xs text-zinc-500">@{channel.slug || channel.id}</p>
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-zinc-300">
                            {channel.user?.username || 'Desconocido'}
                          </span>
                          <span className="max-w-[150px] truncate text-xs text-zinc-600">
                            {channel.user?.email}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-center">
                        <span className="font-mono text-white">
                          {channel.subscribersCount.toLocaleString()}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center rounded-md border-zinc-800 px-2 py-1 text-sm font-medium text-white">
                          {channel.videosCount}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-col items-center">
                          {channel.isVerified && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2 py-1 text-sm font-medium text-blue-400 ring-1 ring-blue-500/20 ring-inset">
                              <CheckCircle2 className="h-4 w-4" /> Verificado
                            </span>
                          )}
                          {channel.isMonetized && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 px-2 py-1 text-sm font-medium text-green-400 ring-1 ring-green-500/20 ring-inset">
                              <DollarSign className="h-4 w-4" /> Monetizado
                            </span>
                          )}
                          {!channel.isActive && (
                            <span className="inline-flex items-center rounded-full bg-red-500/10 px-2 py-1 text-sm font-medium text-red-400 ring-1 ring-red-500/20 ring-inset">
                              Inactivo
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="px-8 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            href={`/admin/contenido/canales/${channel.id}/editar`}
                            className="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-white"
                            title="Editar"
                          >
                            <Edit2 className="h-5 w-5" />
                          </Link>
                          <button
                            onClick={() => handleVerify(channel.id, !channel.isVerified)}
                            className={`group rounded-lg p-2 transition-all ${
                              channel.isVerified
                                ? 'border text-blue-400 hover:bg-blue-500/10 hover:text-blue-300'
                                : 'border text-blue-600 hover:bg-blue-500/10 hover:text-blue-400'
                            }`}
                            disabled={verifyMutation.isPending}
                          >
                            {channel.isVerified ? 'Quitar ✓' : 'Verificar'}
                          </button>
                          <button
                            onClick={() => handleMonetize(channel.id, !channel.isMonetized)}
                            className={`group rounded-lg p-2 text-xs transition-colors ${
                              channel.isMonetized
                                ? 'w-16 text-green-400 hover:bg-green-500/10 hover:text-green-300'
                                : 'w-16 bg-green-600 text-white hover:bg-green-700'
                            }`}
                            disabled={monetizeMutation.isPending}
                          >
                            {channel.isMonetized ? 'Quitar $' : 'Monetizar'}
                          </button>
                          <button
                            onClick={() => handleDelete(channel.id, channel.name)}
                            className="rounded-lg p-2 text-zinc-600 transition-colors hover:bg-red-500/10 hover:text-red-400"
                            disabled={deleteMutation.isPending}
                            title="Eliminar"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
