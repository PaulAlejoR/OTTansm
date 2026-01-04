'use client';

import Link from 'next/link';
import { Shield, Save, X, Trash2, AlertCircle } from 'lucide-react';
import { useState, use } from 'react';

export default function EditarRolPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  // Datos simulados - en producción vendrían de la API
  const [formData, setFormData] = useState({
    name: 'Editor de Contenido',
    description: 'Crear, editar y publicar contenido',
    status: 'Activo',
  });

  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([
    'content.view',
    'content.create',
    'content.edit',
    'content.publish',
    'analytics.view',
  ]);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const permissionCategories = [
    {
      category: 'Contenido',
      permissions: [
        { id: 'content.view', name: 'Ver Contenido', description: 'Ver videos y contenido' },
        { id: 'content.create', name: 'Crear Contenido', description: 'Crear nuevos videos' },
        { id: 'content.edit', name: 'Editar Contenido', description: 'Editar videos existentes' },
        { id: 'content.delete', name: 'Eliminar Contenido', description: 'Eliminar videos' },
        { id: 'content.publish', name: 'Publicar Contenido', description: 'Publicar/despublicar videos' },
      ],
    },
    {
      category: 'Usuarios',
      permissions: [
        { id: 'users.view', name: 'Ver Usuarios', description: 'Ver lista de usuarios' },
        { id: 'users.create', name: 'Crear Usuarios', description: 'Crear nuevos usuarios' },
        { id: 'users.edit', name: 'Editar Usuarios', description: 'Editar usuarios existentes' },
        { id: 'users.delete', name: 'Eliminar Usuarios', description: 'Eliminar usuarios' },
        { id: 'users.ban', name: 'Suspender Usuarios', description: 'Suspender/restaurar usuarios' },
      ],
    },
    {
      category: 'Moderación',
      permissions: [
        { id: 'moderation.view', name: 'Ver Reportes', description: 'Ver reportes de moderación' },
        { id: 'moderation.review', name: 'Revisar Reportes', description: 'Revisar y resolver reportes' },
        { id: 'moderation.comments', name: 'Moderar Comentarios', description: 'Eliminar/editar comentarios' },
      ],
    },
    {
      category: 'Analytics',
      permissions: [
        { id: 'analytics.view', name: 'Ver Analytics', description: 'Ver reportes de analytics' },
        { id: 'analytics.export', name: 'Exportar Datos', description: 'Exportar reportes' },
      ],
    },
    {
      category: 'Configuración',
      permissions: [
        { id: 'settings.view', name: 'Ver Configuración', description: 'Ver configuración del sistema' },
        { id: 'settings.edit', name: 'Editar Configuración', description: 'Editar configuración del sistema' },
      ],
    },
  ];

  const roleStats = {
    users: 12,
    createdAt: '2023-08-15',
    lastModified: '2024-01-02',
  };

  const handlePermissionToggle = (permissionId: string) => {
    setSelectedPermissions(prev =>
      prev.includes(permissionId)
        ? prev.filter(id => id !== permissionId)
        : [...prev, permissionId]
    );
  };

  const handleSelectAll = (category: string) => {
    const categoryPerms = permissionCategories.find(c => c.category === category)?.permissions || [];
    const categoryPermIds = categoryPerms.map(p => p.id);
    
    const allSelected = categoryPermIds.every(id => selectedPermissions.includes(id));
    
    if (allSelected) {
      setSelectedPermissions(prev => prev.filter(id => !categoryPermIds.includes(id)));
    } else {
      setSelectedPermissions(prev => [...new Set([...prev, ...categoryPermIds])]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Actualizar rol:', id, formData, selectedPermissions);
    // Aquí iría la lógica para actualizar el rol
  };

  const handleDelete = () => {
    console.log('Eliminar rol:', id);
    // Aquí iría la lógica para eliminar el rol
    setShowDeleteConfirm(false);
  };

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

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Usuarios Asignados</p>
          <p className="mt-2 text-2xl font-bold text-white">{roleStats.users}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Fecha de Creación</p>
          <p className="mt-2 text-lg font-semibold text-white">{roleStats.createdAt}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <p className="text-sm text-zinc-400">Última Modificación</p>
          <p className="mt-2 text-lg font-semibold text-white">{roleStats.lastModified}</p>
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
              <label htmlFor="status" className="mb-2 block text-sm font-medium text-white">
                Estado
              </label>
              <select
                id="status"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              >
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
              </select>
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
            {permissionCategories.map((category) => {
              const categoryPermIds = category.permissions.map(p => p.id);
              const selectedCount = categoryPermIds.filter(id => 
                selectedPermissions.includes(id)
              ).length;
              const allSelected = selectedCount === categoryPermIds.length;

              return (
                <div key={category.category} className="rounded-lg border border-zinc-800 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-medium text-white">
                      {category.category}
                      <span className="ml-2 text-sm text-zinc-400">
                        ({selectedCount}/{categoryPermIds.length})
                      </span>
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleSelectAll(category.category)}
                      className="text-sm text-purple-400 hover:text-purple-300"
                    >
                      {allSelected ? 'Deseleccionar todos' : 'Seleccionar todos'}
                    </button>
                  </div>
                  <div className="space-y-2">
                    {category.permissions.map((permission) => (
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
