/**
 * Auth Guard Component
 * Protege rutas que requieren autenticación
 */

'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthContext } from '@/contexts/AuthContext';

export interface AuthGuardProps {
  children: React.ReactNode;
  /** Ruta a la que redirigir si no está autenticado */
  redirectTo?: string;
  /** Mostrar loading mientras verifica */
  fallback?: React.ReactNode;
  /** Roles permitidos (opcional) */
  allowedRoles?: string[];
  /** Callback cuando no tiene acceso */
  onAccessDenied?: () => void;
}

/**
 * AuthGuard - Protege rutas que requieren autenticación
 *
 * @example
 * ```tsx
 * <AuthGuard redirectTo="/login">
 *   <DashboardPage />
 * </AuthGuard>
 * ```
 */
export function AuthGuard({
  children,
  redirectTo = '/login',
  fallback = null,
  allowedRoles,
  onAccessDenied,
}: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isLoading, isInitialized, user } = useAuthContext();

  useEffect(() => {
    // Esperar a que se inicialice
    if (!isInitialized || isLoading) {
      return;
    }

    // Si no está autenticado, redirigir
    if (!isAuthenticated) {
      onAccessDenied?.();
      // Guardar la URL actual para redirigir después del login
      const returnUrl = encodeURIComponent(pathname);
      router.push(`${redirectTo}?returnUrl=${returnUrl}`);
      return;
    }

    // Verificar roles si se especificaron
    if (allowedRoles && user) {
      const hasRole = allowedRoles.includes(user.role);
      if (!hasRole) {
        onAccessDenied?.();
        router.push('/unauthorized');
      }
    }
  }, [
    isAuthenticated,
    isLoading,
    isInitialized,
    user,
    router,
    pathname,
    redirectTo,
    allowedRoles,
    onAccessDenied,
  ]);

  // Mostrar loading mientras verifica
  if (!isInitialized || isLoading) {
    return <>{fallback}</>;
  }

  // Si no está autenticado, no mostrar nada (se redirigirá)
  if (!isAuthenticated) {
    return <>{fallback}</>;
  }

  // Verificar roles
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

export default AuthGuard;
