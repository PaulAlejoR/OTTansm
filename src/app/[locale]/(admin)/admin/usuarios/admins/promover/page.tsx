'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  ArrowLeft, 
  Shield, 
  Crown,
  User,
  Search,
  Loader2,
  UserPlus,
  Check
} from 'lucide-react';
import { useState, useMemo } from 'react';
import { useAdminUsers, usePromoteUser } from '@/hooks/useAdmin';
import { getStatusBadgeColor, getStatusText } from '@/services/admin';
import { AdminRole } from '@/types/admin.types';
import type { PromoteUserDto } from '@/types/admin.types';

export default function PromoverUsuarioPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedUserId = searchParams.get('userId');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUserId, setSelectedUserId] = useState<string | null>(preselectedUserId);
  const [selectedRole, setSelectedRole] = useState<AdminRole>(AdminRole.MODERATOR);
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch usuarios (no admins)
  const { data: usersData, isLoading } = useAdminUsers({
    page: currentPage,
    limit: 20,
    search: searchQuery || undefined,
  });
  const promoteUserMutation = usePromoteUser();

  const users = usersData?.data ?? [];
  const totalPages = usersData?.meta?.totalPages ?? 1;

  // Usuario seleccionado
  const selectedUser = useMemo(() => 
    users.find(u => u.id === selectedUserId),
    [users, selectedUserId]
  );

  // Handle submit
  const handlePromote = async () => {
    if (!selectedUserId) return;
    
    try {
      const promoteData: PromoteUserDto = {
        userId: selectedUserId,
        role: selectedRole,
      };
      await promoteUserMutation.mutateAsync(promoteData);
      router.push('/admin/usuarios/admins');
    } catch (err) {
      console.error('Error al promover usuario:', err);
      alert('Error al promover usuario');
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/usuarios/admins"
          className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">Promover Usuario</h1>
          <p className="text-sm text-zinc-400">Selecciona un usuario para darle permisos de administración</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Panel izquierdo - Lista de usuarios */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white flex items-center gap-2">
            <User className="h-5 w-5 text-purple-400" />
            Seleccionar Usuario
          </h2>

          {/* Búsqueda */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Buscar usuarios..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 py-2 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none"
            />
          </div>

          {/* Lista de usuarios */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
            </div>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {users.length === 0 ? (
                <p className="text-center text-zinc-400 py-8">No se encontraron usuarios</p>
              ) : (
                users.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => setSelectedUserId(user.id)}
                    className={`w-full rounded-lg border p-3 text-left transition-all ${
                      selectedUserId === user.id
                        ? 'border-purple-500 bg-purple-500/10'
                        : 'border-zinc-700 bg-zinc-800/50 hover:border-zinc-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white font-semibold">
                        {user.username?.substring(0, 2).toUpperCase() ?? 'US'}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-white">{user.firstName} {user.lastName}</p>
                        <p className="text-sm text-zinc-400">@{user.username}</p>
                      </div>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${getStatusBadgeColor(user.status)} text-white`}>
                        {getStatusText(user.status)}
                      </span>
                      {selectedUserId === user.id && (
                        <Check className="h-5 w-5 text-purple-400" />
                      )}
                    </div>
                  </button>
                ))
              )}
            </div>
          )}

          {/* Paginación */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-4">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="rounded px-3 py-1 text-sm text-zinc-400 hover:bg-zinc-700 disabled:opacity-50"
              >
                Anterior
              </button>
              <span className="text-sm text-zinc-400 py-1">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="rounded px-3 py-1 text-sm text-zinc-400 hover:bg-zinc-700 disabled:opacity-50"
              >
                Siguiente
              </button>
            </div>
          )}
        </div>

        {/* Panel derecho - Selección de rol */}
        <div className="space-y-6">
          {/* Usuario seleccionado */}
          {selectedUser && (
            <div className="rounded-xl border border-purple-600/50 bg-purple-600/10 p-6">
              <h3 className="mb-3 text-sm font-medium text-purple-400">Usuario Seleccionado</h3>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white text-xl font-bold">
                  {selectedUser.username?.substring(0, 2).toUpperCase() ?? 'US'}
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">
                    {selectedUser.firstName} {selectedUser.lastName}
                  </p>
                  <p className="text-zinc-400">@{selectedUser.username}</p>
                  <p className="text-sm text-zinc-500">{selectedUser.email}</p>
                </div>
              </div>
            </div>
          )}

          {/* Selección de rol */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white flex items-center gap-2">
              <Crown className="h-5 w-5 text-purple-400" />
              Asignar Rol
            </h2>

            <div className="space-y-3">
              {[
                { 
                  value: AdminRole.SUPERADMIN, 
                  label: 'Super Admin', 
                  desc: 'Acceso total al sistema, puede gestionar otros admins',
                  color: 'border-red-600',
                  bgColor: 'bg-red-600/10',
                  icon: '👑'
                },
                { 
                  value: AdminRole.ADMIN, 
                  label: 'Administrador', 
                  desc: 'Gestión completa de usuarios y contenido',
                  color: 'border-blue-600',
                  bgColor: 'bg-blue-600/10',
                  icon: '🛡️'
                },
                { 
                  value: AdminRole.MODERATOR, 
                  label: 'Moderador', 
                  desc: 'Moderación de contenido y usuarios',
                  color: 'border-green-600',
                  bgColor: 'bg-green-600/10',
                  icon: '⚖️'
                },
              ].map((role) => (
                <button
                  key={role.value}
                  type="button"
                  onClick={() => setSelectedRole(role.value)}
                  className={`w-full rounded-xl border-2 p-4 text-left transition-all ${
                    selectedRole === role.value
                      ? `${role.color} ${role.bgColor} ring-2 ring-purple-500`
                      : 'border-zinc-700 bg-zinc-800/50 hover:border-zinc-600'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{role.icon}</span>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">{role.label}</h3>
                      <p className="text-sm text-zinc-400">{role.desc}</p>
                    </div>
                    {selectedRole === role.value && (
                      <Check className="h-6 w-6 text-purple-400" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Botón de promover */}
          <button
            onClick={handlePromote}
            disabled={!selectedUserId || promoteUserMutation.isPending}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-medium text-white hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {promoteUserMutation.isPending ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Promoviendo...
              </>
            ) : (
              <>
                <UserPlus className="h-5 w-5" />
                Promover a {selectedRole === AdminRole.SUPERADMIN ? 'Super Admin' : selectedRole === AdminRole.ADMIN ? 'Administrador' : 'Moderador'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
