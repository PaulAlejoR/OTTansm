'use client';

import Link from 'next/link';
import { Users, Search, Filter, Download, UserPlus, Edit, Ban, CheckCircle, Shield, Mail, Calendar, MoreVertical, Loader2 } from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import { useAdminUsers, useBanUser, useUnbanUser, useRoles } from '@/hooks/useUserAdmin';
import { format, isValid, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import type { UserStatus, UserRole } from '@/types/user.types';

// Mapeo de roles para display
const roleDisplayNames: Record<string, string> = {
  admin: 'Administrador',
  moderator: 'Moderador',
  premium: 'Premium',
  user: 'Usuario',
  creator: 'Creador',
};

// Mapeo de estados para display
const statusDisplayNames: Record<string, string> = {
  active: 'Activo',
  inactive: 'Inactivo',
  suspended: 'Suspendido',
  banned: 'Baneado',
  pending: 'Pendiente',
};

// Helper para formatear fechas de forma segura
function formatDate(dateStr: string | null | undefined, formatStr: string = 'dd MMM yyyy'): string {
  if (!dateStr) return 'N/A';
  try {
    const date = parseISO(dateStr);
    if (!isValid(date)) return 'N/A';
    return format(date, formatStr, { locale: es });
  } catch {
    return 'N/A';
  }
}

// Helper para obtener iniciales del avatar
function getInitials(firstName?: string, lastName?: string, username?: string): string {
  if (firstName && lastName) {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  }
  if (username) {
    return username.slice(0, 2).toUpperCase();
  }
  return 'U';
}

export default function ListaUsuariosPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('todos');
  const [filterStatus, setFilterStatus] = useState('todos');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Hooks para datos
  const { data: usersData, isLoading, error, refetch } = useAdminUsers({
    page: currentPage,
    limit: itemsPerPage,
    search: searchQuery || undefined,
    role: filterRole !== 'todos' ? (filterRole as UserRole) : undefined,
    status: filterStatus !== 'todos' ? (filterStatus as UserStatus) : undefined,
  });
  const { data: rolesData } = useRoles();
  const banUserMutation = useBanUser();
  const unbanUserMutation = useUnbanUser();

  // Debug
  useEffect(() => {
    console.log('Users data:', usersData);
    console.log('Roles data:', rolesData);
  }, [usersData, rolesData]);

  const users = usersData?.data ?? [];
  const totalItems = usersData?.meta?.total ?? 0;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Reset página cuando cambian los filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterRole, filterStatus]);

  // Handler para banear usuario
  const handleBanUser = async (userId: string, currentStatus: string) => {
    if (currentStatus === 'banned') {
      if (confirm('¿Deseas desbanear a este usuario?')) {
        try {
          await unbanUserMutation.mutateAsync({ id: userId, reason: 'Desbaneado por administrador' });
        } catch (err) {
          console.error('Error al desbanear:', err);
          alert('Error al desbanear usuario');
        }
      }
    } else {
      if (confirm('¿Estás seguro de que deseas banear a este usuario?')) {
        const reason = prompt('Razón del baneo:');
        if (reason) {
          try {
            await banUserMutation.mutateAsync({
              id: userId,
              data: { reason, permanent: false },
            });
          } catch (err) {
            console.error('Error al banear:', err);
            alert('Error al banear usuario');
          }
        }
      }
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        <span className="ml-3 text-zinc-400">Cargando usuarios...</span>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="py-12 text-center">
        <Users className="mx-auto h-12 w-12 text-red-500" />
        <h3 className="mt-4 text-lg font-medium text-white">Error al cargar usuarios</h3>
        <p className="mt-2 text-sm text-zinc-400">{(error as Error).message}</p>
        <button
          onClick={() => refetch()}
          className="mt-4 rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-500"
        >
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
          <div className="flex items-center gap-3">
            <Link
              href="/admin/usuarios"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Usuarios
            </Link>
            <span className="text-zinc-600">/</span>
            <h1 className="text-3xl font-bold text-white">Lista Completa</h1>
          </div>
          <p className="mt-1 text-zinc-400">
            {totalItems} usuarios encontrados
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
            <Download className="h-5 w-5" />
            Exportar
          </button>
          <Link
            href="/admin/usuarios/crear"
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition-colors hover:bg-purple-500"
          >
            <UserPlus className="h-5 w-5" />
            Nuevo Usuario
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Buscar por nombre o email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 py-2 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="todos">Todos los roles</option>
              <option value="user">Usuario</option>
              <option value="premium">Premium</option>
              <option value="creator">Creador</option>
              <option value="moderator">Moderador</option>
              <option value="admin">Administrador</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="todos">Todos los estados</option>
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
              <option value="suspended">Suspendido</option>
              <option value="banned">Baneado</option>
              <option value="pending">Pendiente</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-zinc-800 bg-zinc-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Usuario</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Rol</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Estado</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Registro</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Última Actividad</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-zinc-400">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {user.avatarUrl ? (
                        <img
                          src={user.avatarUrl}
                          alt={`${user.firstName || user.username}`}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 font-semibold text-white text-sm">
                          {getInitials(user.firstName, user.lastName, user.username)}
                        </div>
                      )}
                      <div>
                        <Link
                          href={`/admin/usuarios/${user.id}`}
                          className="font-medium text-white hover:text-purple-400 transition-colors"
                        >
                          {user.firstName && user.lastName
                            ? `${user.firstName} ${user.lastName}`
                            : user.username}
                        </Link>
                        <div className="flex items-center gap-1 text-sm text-zinc-400">
                          <Mail className="h-3 w-3" />
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                      user.role === 'admin'
                        ? 'bg-red-500/20 text-red-400'
                        : user.role === 'moderator'
                        ? 'bg-purple-500/20 text-purple-400'
                        : user.role === 'premium'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : user.role === 'creator'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {(user.role === 'moderator' || user.role === 'admin') && <Shield className="h-3 w-3" />}
                      {roleDisplayNames[user.role] || user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                      user.status === 'active'
                        ? 'bg-green-500/20 text-green-400'
                        : user.status === 'suspended'
                        ? 'bg-orange-500/20 text-orange-400'
                        : user.status === 'banned'
                        ? 'bg-red-500/20 text-red-400'
                        : 'bg-zinc-700 text-zinc-400'
                    }`}>
                      {user.status === 'active' && <CheckCircle className="h-3 w-3" />}
                      {statusDisplayNames[user.status] || user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-sm text-zinc-400">
                      <Calendar className="h-3 w-3" />
                      {formatDate(user.createdAt)}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-400">
                    {formatDate(user.lastLoginAt, "dd MMM yyyy HH:mm")}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/admin/usuarios/${user.id}`}
                        className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
                        title="Ver/Editar"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => handleBanUser(user.id, user.status)}
                        disabled={banUserMutation.isPending || unbanUserMutation.isPending}
                        className={`rounded-lg p-2 transition-colors ${
                          user.status === 'banned'
                            ? 'text-green-400 hover:bg-zinc-800 hover:text-green-300'
                            : 'text-zinc-400 hover:bg-zinc-800 hover:text-red-400'
                        } disabled:opacity-50`}
                        title={user.status === 'banned' ? 'Desbanear' : 'Banear'}
                      >
                        <Ban className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-zinc-800 px-6 py-4">
            <p className="text-sm text-zinc-400">
              Mostrando {((currentPage - 1) * itemsPerPage) + 1} a{' '}
              {Math.min(currentPage * itemsPerPage, totalItems)} de{' '}
              {totalItems} usuarios
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Anterior
              </button>
              <div className="flex gap-1">
                {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                  // Calcular páginas a mostrar centradas en currentPage
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                        currentPage === pageNum
                          ? 'bg-purple-600 text-white'
                          : 'border border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Siguiente
              </button>
            </div>
          </div>
        )}
      </div>

      {users.length === 0 && (
        <div className="py-12 text-center">
          <Users className="mx-auto h-12 w-12 text-zinc-700" />
          <h3 className="mt-4 text-lg font-medium text-white">No se encontraron usuarios</h3>
          <p className="mt-2 text-sm text-zinc-400">
            Intenta ajustar los filtros de búsqueda
          </p>
        </div>
      )}
    </div>
  );
}
