/**
 * useAuthContext Hook
 * Hook para consumir el contexto de autenticación
 */

'use client';

import { useContext } from 'react';
import { AuthContext } from './AuthContext';
import type { AuthContextValue } from './types';

/**
 * Hook para acceder al contexto de autenticación
 * @throws Error si se usa fuera del AuthProvider
 */
export function useAuthContext(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuthContext debe ser usado dentro de un AuthProvider');
  }

  return context;
}

/**
 * Hook para verificar si el usuario está autenticado
 */
export function useIsAuthenticated(): boolean {
  const { isAuthenticated } = useAuthContext();
  return isAuthenticated;
}

/**
 * Hook para obtener el usuario actual
 */
export function useCurrentUser() {
  const { user } = useAuthContext();
  return user;
}

/**
 * Hook para verificar si la autenticación está cargando
 */
export function useAuthLoading(): boolean {
  const { isLoading } = useAuthContext();
  return isLoading;
}

/**
 * Hook para obtener el error de autenticación
 */
export function useAuthError(): string | null {
  const { error } = useAuthContext();
  return error;
}

/**
 * Hook para verificar si la inicialización ha terminado
 */
export function useAuthInitialized(): boolean {
  const { isInitialized } = useAuthContext();
  return isInitialized;
}

export default useAuthContext;
