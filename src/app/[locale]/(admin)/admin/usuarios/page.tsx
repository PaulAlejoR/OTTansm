'use client';

import Link from 'next/link';
import { Users, UserPlus, Shield, Search, Filter, MoreVertical, Edit, Ban, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function UsuariosPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const stats = [
    { name: 'Total Usuarios', value: '12,458', change: '+12.5%', color: 'from-blue-600 to-cyan-600' },
    { name: 'Activos Hoy', value: '3,245', change: '+8.2%', color: 'from-green-600 to-emerald-600' },
    { name: 'Nuevos (30d)', value: '892', change: '+15.3%', color: 'from-purple-600 to-pink-600' },
    { name: 'Suspendidos', value: '45', change: '-5.1%', color: 'from-red-600 to-orange-600' },
  ];

  const recentUsers = [
    { id: 1, name: 'Juan Pérez', email: 'juan@example.com', role: 'Usuario', status: 'Activo', joined: '2024-01-03', avatar: 'JP' },
    { id: 2, name: 'María García', email: 'maria@example.com', role: 'Premium', status: 'Activo', joined: '2024-01-02', avatar: 'MG' },
    { id: 3, name: 'Carlos López', email: 'carlos@example.com', role: 'Usuario', status: 'Inactivo', joined: '2024-01-01', avatar: 'CL' },
    { id: 4, name: 'Ana Martínez', email: 'ana@example.com', role: 'Moderador', status: 'Activo', joined: '2023-12-30', avatar: 'AM' },
    { id: 5, name: 'Pedro Sánchez', email: 'pedro@example.com', role: 'Usuario', status: 'Activo', joined: '2023-12-28', avatar: 'PS' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Usuarios</h1>
          <p className="mt-1 text-zinc-400">Gestiona usuarios, roles y permisos</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/usuarios/roles"
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            <Shield className="h-5 w-5" />
            Roles
          </Link>
          <button className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition-colors hover:bg-purple-500">
            <UserPlus className="h-5 w-5" />
            Nuevo Usuario
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between">
              <div className={`rounded-lg bg-gradient-to-br ${stat.color} p-3`}>
                <Users className="h-6 w-6 text-white" />
              </div>
              <span className={`text-sm font-medium ${
                stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'
              }`}>
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-zinc-400">{stat.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Buscar usuarios..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 py-2 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          />
        </div>
        <Link
          href="/admin/usuarios/lista"
          className="text-sm text-purple-400 hover:text-purple-300"
        >
          Ver lista completa →
        </Link>
      </div>

      {/* Recent Users */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Usuarios Recientes</h2>
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50">
          <table className="w-full">
            <thead className="border-b border-zinc-800 bg-zinc-800/50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Usuario</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Rol</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Estado</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-zinc-400">Registro</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-zinc-400">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {recentUsers.map((user) => (
                <tr key={user.id} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 font-semibold text-white text-sm">
                        {user.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-white">{user.name}</p>
                        <p className="text-sm text-zinc-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                      user.role === 'Moderador'
                        ? 'bg-purple-500/20 text-purple-400'
                        : user.role === 'Premium'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {user.role === 'Moderador' && <Shield className="h-3 w-3" />}
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                      user.status === 'Activo'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-zinc-700 text-zinc-400'
                    }`}>
                      {user.status === 'Activo' && <CheckCircle className="h-3 w-3" />}
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{user.joined}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/admin/usuarios/${user.id}`}
                        className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <button className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-red-400 transition-colors">
                        <Ban className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link
          href="/admin/usuarios/lista"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Users className="h-8 w-8 text-blue-400" />
          <h3 className="mt-3 font-semibold text-white">Lista Completa</h3>
          <p className="mt-1 text-sm text-zinc-400">Ver todos los usuarios registrados</p>
        </Link>
        <Link
          href="/admin/usuarios/roles"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <Shield className="h-8 w-8 text-purple-400" />
          <h3 className="mt-3 font-semibold text-white">Roles y Permisos</h3>
          <p className="mt-1 text-sm text-zinc-400">Gestionar niveles de acceso</p>
        </Link>
        <Link
          href="/admin/usuarios/permisos"
          className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700"
        >
          <CheckCircle className="h-8 w-8 text-green-400" />
          <h3 className="mt-3 font-semibold text-white">Permisos</h3>
          <p className="mt-1 text-sm text-zinc-400">Configurar permisos detallados</p>
        </Link>
      </div>
    </div>
  );
}
