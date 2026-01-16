'use client';

import Link from 'next/link';
import { Shield, Save, X, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useCreateRole, usePermissions } from '@/hooks/useUserAdmin';
import { useRouter } from 'next/navigation';
import { CreateRoleDto } from '@/types/user.types';

export default function CrearRolPage() {
  const router = useRouter();
  const { data: permissions = [], isLoading: permissionsLoading } = usePermissions();
  const createRole = useCreateRole();

  const [formData, setFormData] = useState<CreateRoleDto>({
    name: '',
    displayName: '',
    description: '',
    priority: 0,
  });

  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createRole.mutateAsync(formData);
      router.push('/admin/usuarios/roles');
    } catch (error) {
      console.error('Error al crear rol:', error);
    }
  };

  const handlePermissionToggle = (permissionId: string) => {
    setSelectedPermissions(prev =>
      prev.includes(permissionId)
        ? prev.filter(id => id !== permissionId)
        : [...prev, permissionId]
    );
  };

  // Agrupar permisos por categoría
  const permissionsByCategory = permissions.reduce((acc, permission) => {
    const category = permission.category || 'Otros';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(permission);
    return acc;
  }, {} as Record<string, typeof permissions>);

  const handleSelectAll = (category: string) => {
    const categoryPerms = permissionsByCategory[category] || [];
    const categoryPermIds = categoryPerms.map(p => p.id);
    
    const allSelected = categoryPermIds.every(id => selectedPermissions.includes(id));
    
    if (allSelected) {
      setSelectedPermissions(prev => prev.filter(id => !categoryPermIds.includes(id)));
    } else {
      setSelectedPermissions(prev => [...new Set([...prev, ...categoryPermIds])]);
    }
  };

  if (permissionsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-purple-500 border-t-transparent mx-auto"></div>
          <p className="text-zinc-400">Cargando permisos...</p>
        </div>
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
            <Link
              href="/admin/usuarios/roles"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Roles
            </Link>
            <span className="text-zinc-600">/</span>
            <h1 className="text-3xl font-bold text-white">Nuevo Rol</h1>
          </div>
          <p className="mt-1 text-zinc-400">Crea un nuevo rol con permisos personalizados</p>
        </div>
        <Link
          href="/admin/usuarios/roles"
          className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
        >
          <X className="h-5 w-5" />
          Cancelar
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información Básica */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <Shield className="h-5 w-5 text-purple-400" />
            Información Básica
          </h2>

          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-white">
                Nombre del Rol *
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ej: Editor de Contenido"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label htmlFor="description" className="mb-2 block text-sm font-medium text-white">
                Descripción *
              </label>
              <textarea
                id="description"
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe las responsabilidades de este rol..."
                rows={3}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label htmlFor="description" className="mb-2 block text-sm font-medium text-white">
                Descripción *
              </label>
              <textarea
                id="description"
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                placeholder="Describe las responsabilidades de este rol..."
              />
            </div>
          </div>
        </div>

        {/* Permisos */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Shield className="h-5 w-5 text-purple-400" />
              Permisos ({selectedPermissions.length})
            </h2>
            <p className="text-sm text-zinc-400">
              Selecciona los permisos para este rol
            </p>
          </div>

          <div className="space-y-6">
            {Object.entries(permissionsByCategory).map(([category, categoryPerms]) => {
              const categoryPermIds = categoryPerms.map(p => p.id);
              const selectedCount = categoryPermIds.filter(id => 
                selectedPermissions.includes(id)
              ).length;
              const allSelected = selectedCount === categoryPermIds.length;

              return (
                <div key={category} className="rounded-lg border border-zinc-800 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-medium text-white">
                      {category}
                      <span className="ml-2 text-sm text-zinc-400">
                        ({selectedCount}/{categoryPermIds.length})
                      </span>
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleSelectAll(category)}
                      className="text-sm text-purple-400 hover:text-purple-300"
                    >
                      {allSelected ? 'Deseleccionar todos' : 'Seleccionar todos'}
                    </button>
                  </div>
                  <div className="space-y-2">
                    {categoryPerms.map((permission) => (
                      <label
                        key={permission.id}
                        className="flex items-start gap-3 rounded-lg p-3 hover:bg-zinc-800/50 cursor-pointer transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={selectedPermissions.includes(permission.id)}
                          onChange={() => handlePermissionToggle(permission.id)}
                          className="mt-1 h-4 w-4 rounded border-zinc-700 bg-zinc-800 text-purple-600 focus:ring-2 focus:ring-purple-500/20"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-white">{permission.name}</p>
                          <p className="text-xs text-zinc-400">{permission.description}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Link
            href="/admin/usuarios/roles"
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={createRole.isPending}
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 font-medium text-white transition-colors hover:bg-purple-500 disabled:opacity-50"
          >
            {createRole.isPending ? (
              <>
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                Creando...
              </>
            ) : (
              <>
                <Save className="h-5 w-5" />
                Crear Rol
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
