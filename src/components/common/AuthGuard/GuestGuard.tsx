/**
 * Guest Guard Component
 * Protege rutas que solo deben ser accesibles por usuarios NO autenticados
 * (como login, registro, etc.)
 */

'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthContext } from '@/contexts/AuthContext';

export interface GuestGuardProps {
  children: React.ReactNode;
  /** Ruta a la que redirigir si está autenticado */
  redirectTo?: string;
  /** Mostrar loading mientras verifica */
  fallback?: React.ReactNode;
}

/**
 * GuestGuard - Protege rutas que solo deben ser accesibles por invitados
 *
 * @example
 * ```tsx
 * <GuestGuard redirectTo="/dashboard">
 *   <LoginPage />
 * </GuestGuard>
 * ```
 */
export function GuestGuard({ children, redirectTo = '/', fallback = null }: GuestGuardProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated, isLoading, isInitialized } = useAuthContext();

  useEffect(() => {
    // Esperar a que se inicialice
    if (!isInitialized || isLoading) {
      return;
    }

    // Si está autenticado, redirigir
    if (isAuthenticated) {
      // Verificar si hay una URL de retorno
      const returnUrl = searchParams.get('returnUrl');
      const destination = returnUrl ? decodeURIComponent(returnUrl) : redirectTo;
      router.push(destination);
    }
  }, [isAuthenticated, isLoading, isInitialized, router, searchParams, redirectTo]);

  // Mostrar loading mientras verifica
  if (!isInitialized || isLoading) {
    return <>{fallback}</>;
  }

  // Si está autenticado, no mostrar nada (se redirigirá)
  if (isAuthenticated) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

export default GuestGuard;
