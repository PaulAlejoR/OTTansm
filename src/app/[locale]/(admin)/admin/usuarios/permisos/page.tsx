'use client';

import Link from 'next/link';
import { Shield, Lock, Unlock, Search, Plus, Edit, Trash2, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export default function PermisosPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const permissionCategories = [
    {
      id: 1,
      name: 'Gestión de Contenido',
      description: 'Permisos relacionados con la creación y gestión de contenido',
      icon: '📹',
      color: 'from-blue-600 to-cyan-600',
      permissions: [
        { id: 'content.view', name: 'Ver Contenido', description: 'Permite ver todo el contenido de la plataforma', roles: ['Todos'] },
        { id: 'content.create', name: 'Crear Contenido', description: 'Permite crear nuevo contenido', roles: ['Editor', 'Administrador'] },
        { id: 'content.edit', name: 'Editar Contenido', description: 'Permite editar contenido existente', roles: ['Editor', 'Administrador'] },
        { id: 'content.delete', name: 'Eliminar Contenido', description: 'Permite eliminar contenido', roles: ['Administrador'] },
        { id: 'content.publish', name: 'Publicar Contenido', description: 'Permite publicar o despublicar contenido', roles: ['Editor', 'Administrador'] },
      ],
    },
    {
      id: 2,
      name: 'Gestión de Usuarios',
      description: 'Permisos para administrar usuarios del sistema',
      icon: '👥',
      color: 'from-purple-600 to-pink-600',
      permissions: [
        { id: 'users.view', name: 'Ver Usuarios', description: 'Permite ver la lista de usuarios', roles: ['Moderador', 'Administrador'] },
        { id: 'users.create', name: 'Crear Usuarios', description: 'Permite crear nuevos usuarios', roles: ['Administrador'] },
        { id: 'users.edit', name: 'Editar Usuarios', description: 'Permite editar información de usuarios', roles: ['Administrador'] },
        { id: 'users.delete', name: 'Eliminar Usuarios', description: 'Permite eliminar usuarios', roles: ['Administrador'] },
        { id: 'users.ban', name: 'Suspender Usuarios', description: 'Permite suspender o restaurar usuarios', roles: ['Moderador', 'Administrador'] },
      ],
    },
    {
      id: 3,
      name: 'Moderación',
      description: 'Permisos para tareas de moderación',
      icon: '⚖️',
      color: 'from-green-600 to-emerald-600',
      permissions: [
        { id: 'moderation.view', name: 'Ver Reportes', description: 'Permite ver reportes de moderación', roles: ['Moderador', 'Administrador'] },
        { id: 'moderation.review', name: 'Revisar Reportes', description: 'Permite revisar y resolver reportes', roles: ['Moderador', 'Administrador'] },
        { id: 'moderation.comments', name: 'Moderar Comentarios', description: 'Permite moderar comentarios de usuarios', roles: ['Moderador', 'Administrador'] },
      ],
    },
    {
      id: 4,
      name: 'Analytics y Reportes',
      description: 'Permisos para acceder a análisis y reportes',
      icon: '📊',
      color: 'from-yellow-600 to-orange-600',
      permissions: [
        { id: 'analytics.view', name: 'Ver Analytics', description: 'Permite ver dashboards y reportes', roles: ['Analista', 'Administrador'] },
        { id: 'analytics.export', name: 'Exportar Datos', description: 'Permite exportar datos y reportes', roles: ['Analista', 'Administrador'] },
        { id: 'analytics.advanced', name: 'Analytics Avanzado', description: 'Acceso a herramientas avanzadas de análisis', roles: ['Administrador'] },
      ],
    },
    {
      id: 5,
      name: 'Configuración del Sistema',
      description: 'Permisos para configurar el sistema',
      icon: '⚙️',
      color: 'from-red-600 to-orange-600',
      permissions: [
        { id: 'settings.view', name: 'Ver Configuración', description: 'Permite ver la configuración del sistema', roles: ['Administrador'] },
        { id: 'settings.edit', name: 'Editar Configuración', description: 'Permite modificar la configuración del sistema', roles: ['Administrador'] },
        { id: 'settings.security', name: 'Configuración de Seguridad', description: 'Permite configurar opciones de seguridad', roles: ['Super Admin'] },
      ],
    },
  ];

  const filteredCategories = permissionCategories.map(category => ({
    ...category,
    permissions: category.permissions.filter(permission =>
      permission.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      permission.description.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category => category.permissions.length > 0 || searchQuery === '');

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
        {filteredCategories.map((category) => (
          <div
            key={category.id}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden"
          >
            <div className={`bg-gradient-to-r ${category.color} p-6`}>
              <div className="flex items-center gap-3">
                <span className="text-3xl">{category.icon}</span>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-white">{category.name}</h2>
                  <p className="mt-1 text-white/80">{category.description}</p>
                </div>
                <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium text-white">
                  {category.permissions.length} permisos
                </span>
              </div>
            </div>

            <div className="divide-y divide-zinc-800">
              {category.permissions.map((permission) => (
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
                          {permission.id}
                        </code>
                      </div>
                      <p className="mt-2 text-sm text-zinc-400">{permission.description}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {permission.roles.map((role) => (
                          <span
                            key={role}
                            className="inline-flex items-center gap-1 rounded-full bg-purple-500/20 px-2.5 py-1 text-xs font-medium text-purple-400"
                          >
                            <Shield className="h-3 w-3" />
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="py-12 text-center">
          <Lock className="mx-auto h-12 w-12 text-zinc-700" />
          <h3 className="mt-4 text-lg font-medium text-white">No se encontraron permisos</h3>
          <p className="mt-2 text-sm text-zinc-400">
            Intenta con otro término de búsqueda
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
