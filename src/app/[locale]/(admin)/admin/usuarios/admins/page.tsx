'use client';

import Link from 'next/link';
import { 
  Shield, 
  Search, 
  UserPlus, 
  Edit, 
  Trash2, 
  MoreVertical, 
  Loader2, 
  RefreshCw,
  Crown,
  UserMinus,
  Mail,
  Calendar
} from 'lucide-react';
import { useState, useMemo } from 'react';
import { useAdminsList, useCreateAdmin, useDemoteAdmin } from '@/hooks/useAdmin';
import { 
  getAdminFullName, 
  getRoleBadgeColor, 
  getStatusBadgeColor, 
  getStatusText, 
  getRoleText,
  formatRelativeDate 
} from '@/services/admin';
import type { AdminQueryDto, AdminRole } from '@/types/admin.types';

export default function AdminsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState<AdminRole | ''>('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const itemsPerPage = 20;

  const queryParams: AdminQueryDto = {
    page: currentPage,
    limit: itemsPerPage,
    search: searchQuery || undefined,
    role: filterRole || undefined,
  };

  const { data: adminsData, isLoading, error, refetch } = useAdminsList(queryParams);
  const demoteAdminMutation = useDemoteAdmin();

  const admins = adminsData?.data ?? [];
  const totalItems = adminsData?.meta?.total ?? 0;
  const totalPages = adminsData?.meta?.totalPages ?? 1;

  // Stats calculados
  const stats = useMemo(() => ({
    total: totalItems,
    superadmins: admins.filter(a => a.role === 'superadmin').length,
    admins: admins.filter(a => a.role === 'admin').length,
    moderators: admins.filter(a => a.role === 'moderator').length,
  }), [admins, totalItems]);

  // Handler para degradar admin
  const handleDemoteAdmin = async (userId: string, username: string) => {
    const reason = prompt(`¿Por qué deseas degradar a "${username}"?`);
    if (reason) {
      try {
        await demoteAdminMutation.mutateAsync({ userId, reason });
      } catch (err) {
        console.error('Error al degradar admin:', err);
        alert('Error al degradar administrador');
      }
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        <span className="ml-3 text-zinc-400">Cargando administradores...</span>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="py-12 text-center">
        <Shield className="mx-auto h-12 w-12 text-red-500" />
        <h3 className="mt-4 text-lg font-medium text-white">Error al cargar administradores</h3>
        <p className="mt-2 text-sm text-zinc-400">{(error as Error).message}</p>
        <button
          onClick={() => refetch()}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-500"
        >
          <RefreshCw className="h-4 w-4" />
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Administradores</h1>
          <p className="mt-1 text-zinc-400">Gestiona el equipo de administración</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => refetch()}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white hover:bg-zinc-700"
          >
            <RefreshCw className="h-4 w-4" />
            Actualizar
          </button>
          <Link
            href="/admin/usuarios/admins/crear"
            className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white hover:bg-purple-500"
          >
            <UserPlus className="h-5 w-5" />
            Crear Admin
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-purple-600/20 p-3">
              <Shield className="h-6 w-6 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats.total}</p>
              <p className="text-sm text-zinc-400">Total Admins</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-red-600/20 p-3">
              <Crown className="h-6 w-6 text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats.superadmins}</p>
              <p className="text-sm text-zinc-400">Super Admins</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-600/20 p-3">
              <Shield className="h-6 w-6 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats.admins}</p>
              <p className="text-sm text-zinc-400">Administradores</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-600/20 p-3">
              <Shield className="h-6 w-6 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats.moderators}</p>
              <p className="text-sm text-zinc-400">Moderadores</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Buscar por nombre o email..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 py-2 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>
          <select
            value={filterRole}
            onChange={(e) => { setFilterRole(e.target.value as AdminRole | ''); setCurrentPage(1); }}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
          >
            <option value="">Todos los roles</option>
            <option value="superadmin">Super Admin</option>
            <option value="admin">Administrador</option>
            <option value="moderator">Moderador</option>
          </select>
        </div>
      </div>

      {/* Admins Table */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-zinc-800 bg-zinc-800/50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Admin</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Email</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Rol</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Estado</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Último Acceso</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {admins.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-zinc-400">
                    No se encontraron administradores
                  </td>
                </tr>
              ) : (
                admins.map((admin) => (
                  <tr key={admin.id} className="transition-colors hover:bg-zinc-800/30">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white font-semibold">
                          {admin.username?.substring(0, 2).toUpperCase() ?? 'AD'}
                        </div>
                        <div>
                          <p className="font-medium text-white">{getAdminFullName(admin)}</p>
                          <p className="text-sm text-zinc-400">@{admin.username}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-zinc-300">
                        <Mail className="h-4 w-4 text-zinc-500" />
                        {admin.email}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-white ${getRoleBadgeColor(admin.role)}`}>
                        {admin.role === 'superadmin' && <Crown className="h-3 w-3" />}
                        {getRoleText(admin.role)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusBadgeColor(admin.status)} text-white`}>
                        {getStatusText(admin.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-zinc-400 text-sm">
                        <Calendar className="h-4 w-4" />
                        {admin.lastLoginAt ? formatRelativeDate(admin.lastLoginAt) : 'Nunca'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/admin/usuarios/${admin.id}`}
                          className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-700 hover:text-white"
                          title="Editar"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        {admin.role !== 'superadmin' && (
                          <button
                            onClick={() => handleDemoteAdmin(admin.id, admin.username)}
                            className="rounded-lg p-2 text-zinc-400 hover:bg-red-600/20 hover:text-red-400"
                            title="Degradar"
                            disabled={demoteAdminMutation.isPending}
                          >
                            <UserMinus className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-zinc-400">
            Mostrando {admins.length} de {totalItems} administradores • Página {currentPage} de {totalPages}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Anterior
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm text-white hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Siguiente
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
