'use client';

import Link from 'next/link';
import { User, Mail, Phone, MapPin, Shield, Save, X, AlertCircle, Upload } from 'lucide-react';
import { useState, use, useEffect } from 'react';
import { useAdminUser, useUpdateUser } from '@/hooks/useUserAdmin';
import { useRouter } from 'next/navigation';
import { UpdateUserDto, UserStatus } from '@/types/user.types';

export default function EditarUsuarioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: user, isLoading } = useAdminUser(id);
  const updateUser = useUpdateUser();

  const [formData, setFormData] = useState<UpdateUserDto>({
    firstName: '',
    lastName: '',
    displayName: '',
    bio: '',
    phoneNumber: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        displayName: user.displayName || '',
        firstName: user.firstName || user.username || '',
        lastName: user.lastName || '',
        bio: user.bio || '',
        phoneNumber: user.phoneNumber || '',
      });
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateUser.mutateAsync({ id, data: formData });
      router.push(`/admin/usuarios/${id}`);
    } catch (error) {
      console.error('Error al actualizar usuario:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-purple-500 border-t-transparent mx-auto"></div>
          <p className="text-zinc-400">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-white text-lg">Usuario no encontrado</p>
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
              href={`/admin/usuarios/${id}`}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              {user.username || user.email}
            </Link>
            <span className="text-zinc-600">/</span>
            <h1 className="text-3xl font-bold text-white">Editar</h1>
          </div>
          <p className="mt-1 text-zinc-400">Modifica la información del usuario</p>
        </div>
        <Link
          href={`/admin/usuarios/${id}`}
          className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
        >
          <X className="h-5 w-5" />
          Cancelar
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Picture */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <User className="h-5 w-5 text-purple-400" />
            Foto de Perfil
          </h2>
          <div className="flex items-center gap-6">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-3xl font-bold text-white">
              JP
            </div>
            <div>
              <button
                type="button"
                className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
              >
                <Upload className="h-4 w-4" />
                Subir Imagen
              </button>
              <p className="mt-2 text-xs text-zinc-500">JPG, PNG o GIF. Máximo 2MB</p>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
            <User className="h-5 w-5 text-purple-400" />
            Información Personal
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="username" className="mb-2 block text-sm font-medium text-white">
                Nombre de Usuario *
              </label>
              <input
                type="text"
                id="displayName"
                required
                value={formData.displayName}
                onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label htmlFor="firstName" className="mb-2 block text-sm font-medium text-white">
                Nombre
              </label>
              <input
                type="text"
                id="firstName"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label htmlFor="lastName" className="mb-2 block text-sm font-medium text-white">
                Apellido
              </label>
              <input
                type="text"
                id="lastName"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div>
              <label htmlFor="phoneNumber" className="mb-2 block text-sm font-medium text-white">
                Teléfono
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
                <input
                  type="tel"
                  id="phoneNumber"
                  value={formData.phoneNumber || ''}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 py-2 pl-10 pr-4 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
            </div>



            <div className="md:col-span-2">
              <label htmlFor="bio" className="mb-2 block text-sm font-medium text-white">
                Biografía
              </label>
              <textarea
                id="bio"
                value={formData.bio || ''}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                rows={3}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Link
            href={`/admin/usuarios/${id}`}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={updateUser.isPending}
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2 font-medium text-white transition-colors hover:bg-purple-500 disabled:opacity-50"
          >
            {updateUser.isPending ? (
              <>
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                Guardando...
              </>
            ) : (
              <>
                <Save className="h-5 w-5" />
                Guardar Cambios
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
