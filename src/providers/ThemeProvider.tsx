/**
 * Theme Provider
 * Provider para el tema de la aplicación
 *
 * NOTA: Para habilitar next-themes, instala la dependencia:
 * pnpm add next-themes
 *
 * Luego descomenta el código con next-themes abajo
 */

'use client';

import React from 'react';

interface ThemeProviderProps {
  children: React.ReactNode;
}

/**
 * ThemeProvider Component - Versión simplificada
 * Sin next-themes instalado, solo pasa los children
 * La aplicación ya usa dark mode por defecto
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  return <>{children}</>;
}

export default ThemeProvider;

/*
// ============================================
// VERSIÓN CON NEXT-THEMES - Descomenta cuando instales la dependencia
// ============================================

import { ThemeProvider as NextThemesProvider } from 'next-themes';

export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
*/
