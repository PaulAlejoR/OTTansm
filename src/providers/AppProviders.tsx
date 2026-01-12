/**
 * App Providers
 * Combina todos los providers de la aplicación
 */

'use client';

import { ReactNode } from 'react';
import { AuthProvider } from './AuthProvider';
import { QueryProvider } from './QueryProvider';
import { ThemeProvider } from './ThemeProvider';

interface AppProvidersProps {
  children: ReactNode;
}

/**
 * AppProviders - Envuelve la aplicación con todos los providers necesarios
 *
 * El orden importa:
 * 1. QueryProvider - React Query para cache de datos
 * 2. ThemeProvider - Tema de la aplicación
 * 3. AuthProvider - Autenticación
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryProvider>
      <ThemeProvider>
        <AuthProvider>{children}</AuthProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}

export default AppProviders;
