'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminGlobalLayout from '@/components/admin/AdminGlobalLayout';
import { useAuthContext } from '@/contexts/AuthContext';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, user, isLoading } = useAuthContext();

  useEffect(() => {
    // Esperar a que termine de cargar la sesión
    if (isLoading) return;

    // Si no está autenticado, redirigir inmediatamente a la página principal
    if (!isAuthenticated) {
      router.replace('/');
      return;
    }

    // Si está autenticado pero no tiene rol de admin, redirigir a la página principal
    if (user && user.role !== 'admin') {
      router.replace('/');
      return;
    }
  }, [isAuthenticated, user, isLoading, router]);

  // Mostrar loader mientras se valida la sesión o si no está autenticado
  if (isLoading || !isAuthenticated || !user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-gray-600">Verificando permisos...</p>
        </div>
      </div>
    );
  }

  return (
    <AdminGlobalLayout>
      {children}
    </AdminGlobalLayout>
  );
}
