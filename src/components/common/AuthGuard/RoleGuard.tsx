/**
 * Role Guard Component
 * Protege rutas basándose en roles de usuario
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/contexts/AuthContext';

export interface RoleGuardProps {
  children: React.ReactNode;
  /** Roles permitidos */
  roles: string[];
  /** Ruta a la que redirigir si no tiene el rol */
  redirectTo?: string;
  /** Mostrar loading mientras verifica */
  fallback?: React.ReactNode;
  /** Callback cuando no tiene acceso */
  onAccessDenied?: () => void;
}

/**
 * RoleGuard - Protege rutas basándose en roles
 *
 * @example
 * ```tsx
 * <RoleGuard roles={['admin', 'moderator']}>
 *   <AdminPanel />
 * </RoleGuard>
 * ```
 */
export function RoleGuard({
  children,
  roles,
  redirectTo = '/unauthorized',
  fallback = null,
  onAccessDenied,
}: RoleGuardProps) {
  const router = useRouter();
  const { isAuthenticated, isLoading, isInitialized, user } = useAuthContext();

  const hasRequiredRole = user && roles.includes(user.role);

  useEffect(() => {
    // Esperar a que se inicialice
    if (!isInitialized || isLoading) {
      return;
    }

    // Si no está autenticado, redirigir a login
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    // Si no tiene el rol requerido, redirigir
    if (!hasRequiredRole) {
      onAccessDenied?.();
      router.push(redirectTo);
    }
  }, [
    isAuthenticated,
    isLoading,
    isInitialized,
    hasRequiredRole,
    router,
    redirectTo,
    onAccessDenied,
  ]);

  // Mostrar loading mientras verifica
  if (!isInitialized || isLoading) {
    return <>{fallback}</>;
  }

  // Si no está autenticado o no tiene el rol, no mostrar nada
  if (!isAuthenticated || !hasRequiredRole) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

export default RoleGuard;
