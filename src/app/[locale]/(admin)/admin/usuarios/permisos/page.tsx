'use client';

import Link from 'next/link';
import { Shield, Lock, Unlock, Search, Plus, Edit, Trash2, AlertCircle, Loader2 } from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import { usePermissionsGrouped, usePermissions } from '@/hooks/useUserAdmin';
import type { Permission } from '@/types/user.types';

// Iconos por categoría
const categoryIcons: Record<string, string> = {
  content: '📹',
  users: '👥',
  moderation: '⚖️',
  analytics: '📊',
  settings: '⚙️',
  default: '🔐',
};

// Colores por categoría
const categoryColors: Record<string, string> = {
  content: 'from-blue-600 to-cyan-600',
  users: 'from-purple-600 to-pink-600',
  moderation: 'from-green-600 to-emerald-600',
  analytics: 'from-yellow-600 to-orange-600',
  settings: 'from-red-600 to-orange-600',
  default: 'from-zinc-600 to-zinc-500',
};

// Helper para obtener icono
function getCategoryIcon(category: string): string {
  const key = category.toLowerCase();
  return categoryIcons[key] || categoryIcons.default;
}

// Helper para obtener color
function getCategoryColor(category: string): string {
  const key = category.toLowerCase();
  return categoryColors[key] || categoryColors.default;
}

// Interfaz para permisos agrupados
interface GroupedPermissions {
  [category: string]: Permission[];
}

export default function PermisosPage() {
  const [searchQuery, setSearchQuery] = useState('');

  // Hooks para datos - intentar ambos endpoints
  const { data: permissionsGroupedData, isLoading: loadingGrouped, error: errorGrouped } = usePermissionsGrouped();
  const { data: permissionsData, isLoading: loadingPermissions, error: errorPermissions } = usePermissions();

  const isLoading = loadingGrouped && loadingPermissions;

  // Debug
  useEffect(() => {
    console.log('Permissions grouped:', permissionsGroupedData);
    console.log('Permissions list:', permissionsData);
  }, [permissionsGroupedData, permissionsData]);

  // Agrupar permisos por categoría si vienen en lista plana
  const groupedPermissions = useMemo(() => {
    // Si tenemos datos agrupados de la API, usarlos
    if (permissionsGroupedData && typeof permissionsGroupedData === 'object') {
      return permissionsGroupedData as GroupedPermissions;
    }

    // Si tenemos lista plana, agrupar manualmente por categoría
    if (permissionsData && Array.isArray(permissionsData)) {
      const grouped: GroupedPermissions = {};
      permissionsData.forEach((permission: Permission) => {
        const category = permission.category || permission.resource || 'General';
        if (!grouped[category]) {
          grouped[category] = [];
        }
        grouped[category].push(permission);
      });
      return grouped;
    }

    return {};
  }, [permissionsGroupedData, permissionsData]);

  // Filtrar permisos por búsqueda
  const filteredGroupedPermissions = useMemo(() => {
    if (!searchQuery) return groupedPermissions;

    const filtered: GroupedPermissions = {};
    Object.entries(groupedPermissions).forEach(([category, permissions]) => {
      const filteredPermissions = permissions.filter((p: Permission) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
      );
      if (filteredPermissions.length > 0) {
        filtered[category] = filteredPermissions;
      }
    });
    return filtered;
  }, [groupedPermissions, searchQuery]);

  // Total de permisos
  const totalPermissions = Object.values(groupedPermissions).reduce(
    (acc, perms) => acc + perms.length,
    0
  );

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
        <span className="ml-3 text-zinc-400">Cargando permisos...</span>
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
            <h1 className="text-3xl font-bold text-white">Permisos</h1>
          </div>
          <p className="mt-1 text-zinc-400">Gestiona permisos y controles de acceso del sistema</p>
        </div>
        <Link
          href="/admin/usuarios/roles"
          className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
        >
          <Shield className="h-5 w-5" />
          Ver Roles
        </Link>
      </div>

      {/* Info Banner */}
      <div className="rounded-xl border border-blue-900/50 bg-blue-950/30 p-4">
        <div className="flex gap-3">
          <AlertCircle className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-400">Sobre los Permisos</h3>
            <p className="mt-1 text-sm text-blue-300/80">
              Los permisos controlan qué acciones pueden realizar los usuarios en el sistema.
              Están organizados por categorías y se asignan a través de roles.
              Total: <strong>{totalPermissions}</strong> permisos en el sistema.
            </p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
        <input
          type="text"
          placeholder="Buscar permisos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 py-2 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
        />
      </div>

      {/* Permission Categories */}
      <div className="space-y-6">
        {Object.entries(filteredGroupedPermissions).map(([category, permissions]) => (
          <div
            key={category}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden"
          >
            <div className={`bg-gradient-to-r ${getCategoryColor(category)} p-6`}>
              <div className="flex items-center gap-3">
                <span className="text-3xl">{getCategoryIcon(category)}</span>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-white">{category}</h2>
                  <p className="mt-1 text-white/80">Permisos para {category.toLowerCase()}</p>
                </div>
                <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium text-white">
                  {permissions.length} permisos
                </span>
              </div>
            </div>

            <div className="divide-y divide-zinc-800">
              {permissions.map((permission: Permission) => (
                <div
                  key={permission.id}
                  className="p-6 hover:bg-zinc-800/50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Lock className="h-4 w-4 text-zinc-500" />
                        <h3 className="font-semibold text-white">{permission.name}</h3>
                        <code className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-purple-400">
                          {permission.resource}.{permission.action}
                        </code>
                      </div>
                      <p className="mt-2 text-sm text-zinc-400">
                        {permission.description || `Permite ${permission.action} en ${permission.resource}`}
                      </p>
                      {permission.roles && permission.roles.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {permission.roles.map((role) => (
                            <span
                              key={typeof role === 'string' ? role : role.id}
                              className="inline-flex items-center gap-1 rounded-full bg-purple-500/20 px-2.5 py-1 text-xs font-medium text-purple-400"
                            >
                              <Shield className="h-3 w-3" />
                              {typeof role === 'string' ? role : role.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {Object.keys(filteredGroupedPermissions).length === 0 && (
        <div className="py-12 text-center">
          <Lock className="mx-auto h-12 w-12 text-zinc-700" />
          <h3 className="mt-4 text-lg font-medium text-white">No se encontraron permisos</h3>
          <p className="mt-2 text-sm text-zinc-400">
            {searchQuery ? 'Intenta con otro término de búsqueda' : 'No hay permisos configurados en el sistema'}
          </p>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href="/admin/usuarios/roles"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Shield className="h-8 w-8 text-purple-400" />
          <h3 className="mt-3 font-semibold text-white">Gestionar Roles</h3>
          <p className="mt-1 text-sm text-zinc-400">
            Asigna permisos a roles y gestiona el control de acceso
          </p>
        </Link>
        <Link
          href="/admin/usuarios/lista"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Lock className="h-8 w-8 text-blue-400" />
          <h3 className="mt-3 font-semibold text-white">Usuarios por Permiso</h3>
          <p className="mt-1 text-sm text-zinc-400">
            Ver qué usuarios tienen permisos específicos
          </p>
        </Link>
      </div>
    </div>
  );
}
