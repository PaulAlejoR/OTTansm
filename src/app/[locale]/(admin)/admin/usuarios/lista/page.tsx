'use client';

import Link from 'next/link';
import { Users, Search, Filter, Download, UserPlus, Edit, Ban, CheckCircle, Shield, Mail, Calendar, MoreVertical } from 'lucide-react';
import { useState } from 'react';

export default function ListaUsuariosPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('todos');
  const [filterStatus, setFilterStatus] = useState('todos');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const users = [
    { id: 1, name: 'Juan Pérez', email: 'juan@example.com', role: 'Usuario', status: 'Activo', joined: '2024-01-03', lastActive: '2024-01-04 10:30', avatar: 'JP' },
    { id: 2, name: 'María García', email: 'maria@example.com', role: 'Premium', status: 'Activo', joined: '2024-01-02', lastActive: '2024-01-04 09:15', avatar: 'MG' },
    { id: 3, name: 'Carlos López', email: 'carlos@example.com', role: 'Usuario', status: 'Inactivo', joined: '2024-01-01', lastActive: '2023-12-28 14:20', avatar: 'CL' },
    { id: 4, name: 'Ana Martínez', email: 'ana@example.com', role: 'Moderador', status: 'Activo', joined: '2023-12-30', lastActive: '2024-01-04 11:45', avatar: 'AM' },
    { id: 5, name: 'Pedro Sánchez', email: 'pedro@example.com', role: 'Usuario', status: 'Activo', joined: '2023-12-28', lastActive: '2024-01-04 08:30', avatar: 'PS' },
    { id: 6, name: 'Laura Fernández', email: 'laura@example.com', role: 'Premium', status: 'Activo', joined: '2023-12-25', lastActive: '2024-01-03 20:10', avatar: 'LF' },
    { id: 7, name: 'Miguel Ruiz', email: 'miguel@example.com', role: 'Administrador', status: 'Activo', joined: '2023-12-20', lastActive: '2024-01-04 12:00', avatar: 'MR' },
    { id: 8, name: 'Sofia Torres', email: 'sofia@example.com', role: 'Usuario', status: 'Suspendido', joined: '2023-12-15', lastActive: '2023-12-30 16:45', avatar: 'ST' },
    { id: 9, name: 'Diego Ramírez', email: 'diego@example.com', role: 'Moderador', status: 'Activo', joined: '2023-12-10', lastActive: '2024-01-04 09:00', avatar: 'DR' },
    { id: 10, name: 'Carmen Jiménez', email: 'carmen@example.com', role: 'Usuario', status: 'Activo', joined: '2023-12-05', lastActive: '2024-01-03 18:30', avatar: 'CJ' },
    { id: 11, name: 'Roberto Morales', email: 'roberto@example.com', role: 'Premium', status: 'Activo', joined: '2023-12-01', lastActive: '2024-01-04 07:15', avatar: 'RM' },
    { id: 12, name: 'Isabel Castro', email: 'isabel@example.com', role: 'Usuario', status: 'Activo', joined: '2023-11-28', lastActive: '2024-01-02 22:40', avatar: 'IC' },
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === 'todos' || user.role === filterRole;
    const matchesStatus = filterStatus === 'todos' || user.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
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
            <h1 className="text-3xl font-bold text-white">Lista Completa</h1>
          </div>
          <p className="mt-1 text-zinc-400">
            {filteredUsers.length} usuarios encontrados
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700">
            <Download className="h-5 w-5" />
            Exportar
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition-colors hover:bg-purple-500">
            <UserPlus className="h-5 w-5" />
            Nuevo Usuario
          </button>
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
              <option value="Usuario">Usuario</option>
              <option value="Premium">Premium</option>
              <option value="Moderador">Moderador</option>
              <option value="Administrador">Administrador</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="todos">Todos los estados</option>
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
              <option value="Suspendido">Suspendido</option>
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
              {paginatedUsers.map((user) => (
                <tr key={user.id} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 font-semibold text-white text-sm">
                        {user.avatar}
                      </div>
                      <div>
                        <Link
                          href={`/admin/usuarios/${user.id}`}
                          className="font-medium text-white hover:text-purple-400 transition-colors"
                        >
                          {user.name}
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
                      user.role === 'Administrador'
                        ? 'bg-red-500/20 text-red-400'
                        : user.role === 'Moderador'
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
                        : user.status === 'Suspendido'
                        ? 'bg-red-500/20 text-red-400'
                        : 'bg-zinc-700 text-zinc-400'
                    }`}>
                      {user.status === 'Activo' && <CheckCircle className="h-3 w-3" />}
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-sm text-zinc-400">
                      <Calendar className="h-3 w-3" />
                      {user.joined}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-400">{user.lastActive}</td>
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

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-zinc-800 px-6 py-4">
            <p className="text-sm text-zinc-400">
              Mostrando {((currentPage - 1) * itemsPerPage) + 1} a{' '}
              {Math.min(currentPage * itemsPerPage, filteredUsers.length)} de{' '}
              {filteredUsers.length} usuarios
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
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      currentPage === i + 1
                        ? 'bg-purple-600 text-white'
                        : 'border border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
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

      {paginatedUsers.length === 0 && (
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
