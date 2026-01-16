'use client';

import Link from 'next/link';
import { Shield, Save, X, Trash2, AlertCircle } from 'lucide-react';
import { useState, use, useEffect } from 'react';
import { useRole, useUpdateRole, useDeleteRole, usePermissions } from '@/hooks/useUserAdmin';
import { useRouter } from 'next/navigation';

export default function EditarRolPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: role, isLoading: roleLoading } = useRole(id);
  const { data: permissions = [], isLoading: permissionsLoading } = usePermissions();
  const updateRole = useUpdateRole();
  const deleteRole = useDeleteRole();

  const [formData, setFormData] = useState({
    displayName: '',
    description: '',
    priority: 0,
  });

  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (role) {
      setFormData({
        displayName: role.displayName || role.name,
        description: role.description || '',
        priority: role.priority || 0,
      });
      setSelectedPermissions(role.permissions?.map(p => p.id) || []);
    }
  }, [role]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateRole.mutateAsync({
        id,
        data: formData,
      });
      router.push('/admin/usuarios/roles');
    } catch (error) {
      console.error('Error al actualizar rol:', error);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteRole.mutateAsync(id);
      router.push('/admin/usuarios/roles');
    } catch (error) {
      console.error('Error al eliminar rol:', error);
    }
  };

  const togglePermission = (permId: string) => {
    setSelectedPermissions(prev => 
      prev.includes(permId) 
        ? prev.filter(id => id !== permId)
        : [...prev, permId]
    );
  };

  const toggleCategory = (categoryPermissions: string[]) => {
    const allSelected = categoryPermissions.every(id => selectedPermissions.includes(id));
    if (allSelected) {
      setSelectedPermissions(prev => prev.filter(id => !categoryPermissions.includes(id)));
    } else {
      setSelectedPermissions(prev => [...new Set([...prev, ...categoryPermissions])]);
    }
  };

  if (roleLoading || permissionsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-purple-500 border-t-transparent mx-auto"></div>
          <p className="text-zinc-400">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!role) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-white text-lg">Rol no encontrado</p>
        </div>
      </div>
    );
  }

  // Group permissions by category
  const groupedPermissions = permissions.reduce((acc, perm) => {
    const category = perm.category || 'Otros';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(perm);
    return acc;
  }, {} as Record<string, typeof permissions>);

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
            <h1 className="text-3xl font-bold text-white">Editar Rol</h1>
          </div>
          <p className="mt-1 text-zinc-400">Modifica los permisos y configuración del rol</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="flex items-center gap-2 rounded-lg border border-red-900/50 bg-red-950/50 px-4 py-2 font-medium text-red-400 transition-colors hover:bg-red-900/50"
          >
            <Trash2 className="h-5 w-5" />
            Eliminar
          </button>
          <Link
            href="/admin/usuarios/roles"
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            <X className="h-5 w-5" />
            Cancelar
          </Link>
        </div>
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
                id="displayName"
                required
                value={formData.displayName}
                onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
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
              <label htmlFor="priority" className="mb-2 block text-sm font-medium text-white">
                Prioridad
              </label>
              <input
                type="number"
                id="priority"
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) || 0 })}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                min="0"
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
            {Object.entries(groupedPermissions).map(([category, categoryPerms]) => {
              const categoryPermIds = categoryPerms.map(p => p.id);
              const allSelected = categoryPermIds.every(id => selectedPermissions.includes(id));
              const someSelected = categoryPermIds.some(id => selectedPermissions.includes(id));
              const selectedCount = categoryPermIds.filter(id => 
                selectedPermissions.includes(id)
              ).length;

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
                      onClick={() => toggleCategory(categoryPermIds)}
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
                          onChange={() => togglePermission(permission.id)}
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
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 font-medium text-white transition-colors hover:bg-purple-500"
          >
            <Save className="h-5 w-5" />
            Guardar Cambios
          </button>
        </div>
      </form>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl">
            <div className="mb-4 flex items-center gap-3 text-red-400">
              <AlertCircle className="h-6 w-6" />
              <h3 className="text-lg font-semibold">Confirmar Eliminación</h3>
            </div>
            <p className="mb-6 text-zinc-400">
              ¿Estás seguro de que deseas eliminar este rol? Esta acción no se puede deshacer.
              Los usuarios con este rol perderán sus permisos asociados.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
              >
                Cancelar
              </button>
              <button
                onClick={handleDelete}
                className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white transition-colors hover:bg-red-500"
              >
                Eliminar Rol
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
