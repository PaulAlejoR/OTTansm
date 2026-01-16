'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  Search,
  Loader2,
  RefreshCw,
  FileQuestion,
  AlertTriangle,
  TrendingUp,
  Plus,
  ExternalLink,
} from 'lucide-react';
import Link from 'next/link';
import { useAdminNoResultsQueries } from '@/hooks/useSearch';
import { TrendingPeriod } from '@/types/search.types';

const PERIOD_OPTIONS = [
  { value: TrendingPeriod.HOUR, label: 'Última hora' },
  { value: TrendingPeriod.DAY, label: 'Hoy' },
  { value: TrendingPeriod.WEEK, label: 'Esta semana' },
  { value: TrendingPeriod.MONTH, label: 'Este mes' },
];

// Mock admin token - replace with actual auth
const ADMIN_TOKEN = 'admin-token';

export default function NoResultsQueriesPage() {
  const [period, setPeriod] = useState<TrendingPeriod>(TrendingPeriod.WEEK);
  const [limit, setLimit] = useState(50);
  const [searchFilter, setSearchFilter] = useState('');

  const {
    data: noResults,
    isLoading,
    refetch,
  } = useAdminNoResultsQueries({ period, limit }, ADMIN_TOKEN);

  const filteredData = noResults?.data?.filter((item) =>
    item.query.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getPriorityColor = (count: number): string => {
    if (count >= 50) return 'text-red-400 bg-red-500/20 border-red-500/30';
    if (count >= 20) return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
    if (count >= 10) return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
    return 'text-zinc-400 bg-zinc-500/20 border-zinc-500/30';
  };

  const getPriorityLabel = (count: number): string => {
    if (count >= 50) return 'Alta';
    if (count >= 20) return 'Media';
    if (count >= 10) return 'Baja';
    return 'Mínima';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/search"
          className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-white transition-colors hover:bg-zinc-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white">Búsquedas sin Resultados</h1>
          <p className="text-zinc-400">
            Identifica y soluciona las búsquedas que no devuelven contenido
          </p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-red-500/20 p-2">
              <FileQuestion className="h-5 w-5 text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{noResults?.total ?? 0}</p>
              <p className="text-sm text-zinc-400">Queries únicos</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-orange-500/20 p-2">
              <AlertTriangle className="h-5 w-5 text-orange-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {noResults?.data?.filter((d) => d.count >= 20).length ?? 0}
              </p>
              <p className="text-sm text-zinc-400">Prioridad media+</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-purple-500/20 p-2">
              <TrendingUp className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {noResults?.data?.reduce((sum, d) => sum + d.count, 0) ?? 0}
              </p>
              <p className="text-sm text-zinc-400">Búsquedas totales</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Filtrar queries..."
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 py-2 pl-10 pr-4 text-white placeholder-zinc-400 focus:border-purple-500 focus:outline-none"
          />
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value as TrendingPeriod)}
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white focus:border-purple-500 focus:outline-none"
        >
          {PERIOD_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <select
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white focus:border-purple-500 focus:outline-none"
        >
          <option value={25}>25 resultados</option>
          <option value={50}>50 resultados</option>
          <option value={100}>100 resultados</option>
        </select>

        <button
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
        >
          <RefreshCw className="h-4 w-4" />
          Actualizar
        </button>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        </div>
      )}

      {/* Results Table */}
      {!isLoading && (
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-800/50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Query</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                  Búsquedas
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                  Prioridad
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                  Última búsqueda
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData?.map((item, index) => (
                <tr
                  key={item.query}
                  className={`border-b border-zinc-800/50 transition-colors hover:bg-zinc-800/30 ${
                    index % 2 === 0 ? 'bg-zinc-900/30' : ''
                  }`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Search className="h-4 w-4 text-zinc-500" />
                      <span className="font-medium text-white">{item.query}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-lg font-bold text-white">{item.count}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${getPriorityColor(item.count)}`}
                    >
                      {getPriorityLabel(item.count)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-zinc-400">
                    {formatDate(item.lastSearchedAt)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        className="rounded-lg border border-purple-500/30 bg-purple-500/10 p-2 text-purple-400 transition-colors hover:bg-purple-500/20"
                        title="Crear contenido"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                      <a
                        href={`/buscar?q=${encodeURIComponent(item.query)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-white"
                        title="Ver búsqueda"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredData?.length === 0 && (
            <div className="py-12 text-center text-zinc-500">
              {searchFilter
                ? 'No se encontraron queries que coincidan con el filtro'
                : '¡Genial! No hay búsquedas sin resultados'}
            </div>
          )}
        </div>
      )}

      {/* Actions Panel */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h3 className="mb-4 text-lg font-semibold text-white">Acciones Recomendadas</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-4 rounded-lg bg-zinc-800/50 p-4">
            <div className="rounded-lg bg-blue-500/20 p-2">
              <Plus className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <h4 className="font-medium text-white">Agregar contenido faltante</h4>
              <p className="text-sm text-zinc-400">
                Revisa las queries de alta prioridad y considera agregar contenido relevante al
                catálogo.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-lg bg-zinc-800/50 p-4">
            <div className="rounded-lg bg-green-500/20 p-2">
              <Search className="h-5 w-5 text-green-400" />
            </div>
            <div>
              <h4 className="font-medium text-white">Mejorar sinónimos</h4>
              <p className="text-sm text-zinc-400">
                Configura sinónimos en el índice de búsqueda para capturar variantes de
                términos populares.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-lg bg-zinc-800/50 p-4">
            <div className="rounded-lg bg-yellow-500/20 p-2">
              <AlertTriangle className="h-5 w-5 text-yellow-400" />
            </div>
            <div>
              <h4 className="font-medium text-white">Revisar errores de ortografía</h4>
              <p className="text-sm text-zinc-400">
                Algunas queries pueden ser errores tipográficos. Considera implementar
                corrección automática de ortografía.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
