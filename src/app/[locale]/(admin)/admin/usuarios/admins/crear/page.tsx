'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Shield, 
  Mail, 
  User, 
  Lock, 
  Eye, 
  EyeOff,
  Crown,
  Loader2,
  Check,
  X
} from 'lucide-react';
import { useState } from 'react';
import { useCreateAdmin, useRoles } from '@/hooks/useAdmin';
import { isValidAdminPassword } from '@/services/admin';
import { AdminRole } from '@/types/admin.types';
import type { CreateAdminDto } from '@/types/admin.types';

export default function CrearAdminPage() {
  const router = useRouter();
  const createAdminMutation = useCreateAdmin();
  const { data: rolesData } = useRoles();
  
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<CreateAdminDto>({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: AdminRole.ADMIN,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Validaciones
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.username.trim()) {
      newErrors.username = 'El nombre de usuario es requerido';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Mínimo 3 caracteres';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'La contraseña es requerida';
    } else if (!isValidAdminPassword(formData.password)) {
      newErrors.password = 'Mínimo 8 caracteres, mayúscula, minúscula, número y símbolo';
    }

    if (!formData.firstName?.trim()) {
      newErrors.firstName = 'El nombre es requerido';
    }

    if (!formData.lastName?.trim()) {
      newErrors.lastName = 'El apellido es requerido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Password strength indicator
  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthLabels = ['Muy débil', 'Débil', 'Media', 'Fuerte', 'Muy fuerte'];
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500', 'bg-emerald-500'];

  // Handle submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      await createAdminMutation.mutateAsync(formData);
      router.push('/admin/usuarios/admins');
    } catch (err) {
      console.error('Error al crear admin:', err);
      setErrors({ submit: 'Error al crear administrador. Intenta de nuevo.' });
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/usuarios/admins"
          className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">Crear Administrador</h1>
          <p className="text-sm text-zinc-400">Añade un nuevo miembro al equipo de administración</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white flex items-center gap-2">
            <User className="h-5 w-5 text-purple-400" />
            Información Personal
          </h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Nombre *
              </label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className={`w-full rounded-lg border ${errors.firstName ? 'border-red-500' : 'border-zinc-700'} bg-zinc-800 px-4 py-2.5 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                placeholder="Juan"
              />
              {errors.firstName && <p className="mt-1 text-sm text-red-400">{errors.firstName}</p>}
            </div>
            
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Apellido *
              </label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className={`w-full rounded-lg border ${errors.lastName ? 'border-red-500' : 'border-zinc-700'} bg-zinc-800 px-4 py-2.5 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                placeholder="Pérez"
              />
              {errors.lastName && <p className="mt-1 text-sm text-red-400">{errors.lastName}</p>}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white flex items-center gap-2">
            <Shield className="h-5 w-5 text-purple-400" />
            Credenciales
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Nombre de usuario *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">@</span>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value.toLowerCase().replace(/\s+/g, '') })}
                  className={`w-full rounded-lg border ${errors.username ? 'border-red-500' : 'border-zinc-700'} bg-zinc-800 pl-8 pr-4 py-2.5 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                  placeholder="juanperez"
                />
              </div>
              {errors.username && <p className="mt-1 text-sm text-red-400">{errors.username}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Email corporativo *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full rounded-lg border ${errors.email ? 'border-red-500' : 'border-zinc-700'} bg-zinc-800 pl-10 pr-4 py-2.5 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                  placeholder="juan@empresa.com"
                />
              </div>
              {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Contraseña *
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={`w-full rounded-lg border ${errors.password ? 'border-red-500' : 'border-zinc-700'} bg-zinc-800 pl-10 pr-12 py-2.5 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password}</p>}
              
              {/* Password strength bar */}
              {formData.password && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded ${i < passwordStrength ? strengthColors[passwordStrength - 1] : 'bg-zinc-700'}`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-zinc-400">
                    Fortaleza: <span className={passwordStrength >= 4 ? 'text-green-400' : passwordStrength >= 3 ? 'text-yellow-400' : 'text-red-400'}>{strengthLabels[passwordStrength - 1] || 'Muy débil'}</span>
                  </p>
                </div>
              )}

              {/* Password requirements */}
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                {[
                  { check: formData.password.length >= 8, label: '8+ caracteres' },
                  { check: /[A-Z]/.test(formData.password), label: 'Mayúscula' },
                  { check: /[a-z]/.test(formData.password), label: 'Minúscula' },
                  { check: /[0-9]/.test(formData.password), label: 'Número' },
                  { check: /[^A-Za-z0-9]/.test(formData.password), label: 'Símbolo' },
                ].map((req, i) => (
                  <div key={i} className={`flex items-center gap-1 ${req.check ? 'text-green-400' : 'text-zinc-500'}`}>
                    {req.check ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    {req.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white flex items-center gap-2">
            <Crown className="h-5 w-5 text-purple-400" />
            Rol y Permisos
          </h2>
          
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { value: AdminRole.SUPERADMIN, label: 'Super Admin', desc: 'Acceso total al sistema', color: 'border-red-600 bg-red-600/10', icon: '👑' },
              { value: AdminRole.ADMIN, label: 'Administrador', desc: 'Gestión completa', color: 'border-blue-600 bg-blue-600/10', icon: '🛡️' },
              { value: AdminRole.MODERATOR, label: 'Moderador', desc: 'Moderación de contenido', color: 'border-green-600 bg-green-600/10', icon: '⚖️' },
            ].map((role) => (
              <button
                key={role.value}
                type="button"
                onClick={() => setFormData({ ...formData, role: role.value })}
                className={`rounded-xl border-2 p-4 text-left transition-all ${
                  formData.role === role.value
                    ? `${role.color} ring-2 ring-purple-500`
                    : 'border-zinc-700 bg-zinc-800/50 hover:border-zinc-600'
                }`}
              >
                <div className="text-2xl mb-2">{role.icon}</div>
                <h3 className="font-semibold text-white">{role.label}</h3>
                <p className="text-xs text-zinc-400 mt-1">{role.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Error general */}
        {errors.submit && (
          <div className="rounded-lg border border-red-600/50 bg-red-600/10 p-4 text-red-400">
            {errors.submit}
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Link
            href="/admin/usuarios/admins"
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2.5 font-medium text-white hover:bg-zinc-700"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={createAdminMutation.isPending}
            className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-2.5 font-medium text-white hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {createAdminMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Creando...
              </>
            ) : (
              <>
                <Shield className="h-4 w-4" />
                Crear Administrador
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
