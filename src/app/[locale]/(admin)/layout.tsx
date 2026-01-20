'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminGlobalLayout from '@/components/admin/AdminGlobalLayout';
import { useAuth } from '@/hooks/useAuth';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, user, isLoading } = useAuth();

  useEffect(() => {
    // Esperar a que termine de cargar la sesión
    if (isLoading) return;

    // Si no está autenticado, redirigir a la página principal
    if (!isAuthenticated) {
      router.push('/');
      return;
    }

    // Si está autenticado pero no tiene rol de admin, redirigir a la página principal
    if (user && user.role !== 'admin') {
      router.push('/');
      return;
    }
  }, [isAuthenticated, user, isLoading, router]);

  // Mostrar loader mientras se valida la sesión
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-gray-600">Verificando permisos...</p>
        </div>
      </div>
    );
  }

  // Si no está autenticado o no es admin, no renderizar nada (ya se está redirigiendo)
  if (!isAuthenticated || !user || user.role !== 'admin') {
    return null;
  }

  return (
    <AdminGlobalLayout>
      {children}
    </AdminGlobalLayout>
  );
}
