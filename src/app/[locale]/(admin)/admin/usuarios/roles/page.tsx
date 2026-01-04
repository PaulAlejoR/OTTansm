'use client';

import Link from 'next/link';
import { Shield, Plus, Search, Edit, Trash2, Users, CheckCircle, X } from 'lucide-react';
import { useState } from 'react';

export default function RolesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const stats = [
    { name: 'Total Roles', value: '8', color: 'from-purple-600 to-pink-600', icon: Shield },
    { name: 'Roles Activos', value: '7', color: 'from-green-600 to-emerald-600', icon: CheckCircle },
    { name: 'Usuarios Asignados', value: '12,458', color: 'from-blue-600 to-cyan-600', icon: Users },
  ];

  const roles = [
    {
      id: 1,
      name: 'Super Administrador',
      description: 'Acceso total al sistema',
      users: 2,
      permissions: 45,
      color: 'from-red-600 to-orange-600',
      status: 'Activo',
    },
    {
      id: 2,
      name: 'Administrador',
      description: 'Gestión completa de contenido y usuarios',
      users: 5,
      permissions: 35,
      color: 'from-purple-600 to-pink-600',
      status: 'Activo',
    },
    {
      id: 3,
      name: 'Editor de Contenido',
      description: 'Crear, editar y publicar contenido',
      users: 12,
      permissions: 20,
      color: 'from-blue-600 to-cyan-600',
      status: 'Activo',
    },
    {
      id: 4,
      name: 'Moderador',
      description: 'Moderar comentarios y reportes',
      users: 8,
      permissions: 15,
      color: 'from-green-600 to-emerald-600',
      status: 'Activo',
    },
    {
      id: 5,
      name: 'Analista',
      description: 'Acceso a reportes y análisis',
      users: 4,
      permissions: 10,
      color: 'from-yellow-600 to-orange-600',
      status: 'Activo',
    },
    {
      id: 6,
      name: 'Usuario Premium',
      description: 'Acceso a contenido premium',
      users: 3245,
      permissions: 8,
      color: 'from-amber-600 to-yellow-600',
      status: 'Activo',
    },
    {
      id: 7,
      name: 'Usuario Básico',
      description: 'Acceso básico a la plataforma',
      users: 9182,
      permissions: 5,
      color: 'from-zinc-600 to-zinc-500',
      status: 'Activo',
    },
    {
      id: 8,
      name: 'Soporte',
      description: 'Atención al cliente (Desactivado)',
      users: 0,
      permissions: 12,
      color: 'from-zinc-700 to-zinc-600',
      status: 'Inactivo',
    },
  ];

  const filteredRoles = roles.filter(role =>
    role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    role.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            <h1 className="text-3xl font-bold text-white">Roles</h1>
          </div>
          <p className="mt-1 text-zinc-400">Gestiona roles y permisos del sistema</p>
        </div>
        <Link
          href="/admin/usuarios/roles/crear"
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition-colors hover:bg-purple-500"
        >
          <Plus className="h-5 w-5" />
          Nuevo Rol
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.name}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-lg bg-gradient-to-br ${stat.color} p-3`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-zinc-400">{stat.name}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
        <input
          type="text"
          placeholder="Buscar roles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 py-2 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
        />
      </div>

      {/* Roles Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredRoles.map((role) => (
          <div
            key={role.id}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-zinc-700 hover:shadow-lg"
          >
            <div className="flex items-start justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${role.color} p-3`}>
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                <Link
                  href={`/admin/usuarios/roles/${role.id}`}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
                >
                  <Edit className="h-4 w-4" />
                </Link>
                <button className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-red-400 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-white">{role.name}</h3>
                <span
                  className={`text-xs rounded-full px-2 py-0.5 ${
                    role.status === 'Activo'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-zinc-700 text-zinc-400'
                  }`}
                >
                  {role.status}
                </span>
              </div>
              <p className="mt-2 text-sm text-zinc-400">{role.description}</p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-zinc-800 pt-4">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-zinc-400">
                  <Users className="h-4 w-4" />
                  <span>{role.users.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1 text-zinc-400">
                  <Shield className="h-4 w-4" />
                  <span>{role.permissions}</span>
                </div>
              </div>
              <Link
                href={`/admin/usuarios/roles/${role.id}`}
                className="text-sm text-purple-400 hover:text-purple-300"
              >
                Editar →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredRoles.length === 0 && (
        <div className="py-12 text-center">
          <Shield className="mx-auto h-12 w-12 text-zinc-700" />
          <h3 className="mt-4 text-lg font-medium text-white">No se encontraron roles</h3>
          <p className="mt-2 text-sm text-zinc-400">
            Intenta con otro término de búsqueda
          </p>
        </div>
      )}
    </div>
  );
}
