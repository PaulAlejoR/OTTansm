/**
 * Auth Context
 * Contexto de React para autenticación
 */

'use client';

import { createContext } from 'react';
import type { AuthContextValue } from './types';

/**
 * Valor por defecto del contexto (usado antes de inicializar)
 */
const defaultContextValue: AuthContextValue = {
  // Estado
  user: null,
  isAuthenticated: false,
  isLoading: true,
  isInitialized: false,
  error: null,

  // Acciones (no-ops por defecto)
  login: async () => {
    throw new Error('AuthContext not initialized');
  },
  register: async () => {
    throw new Error('AuthContext not initialized');
  },
  logout: async () => {
    throw new Error('AuthContext not initialized');
  },
  refreshToken: async () => {
    throw new Error('AuthContext not initialized');
  },
  refreshUser: async () => {
    throw new Error('AuthContext not initialized');
  },
  changePassword: async () => {
    throw new Error('AuthContext not initialized');
  },
  forgotPassword: async () => {
    throw new Error('AuthContext not initialized');
  },
  resetPassword: async () => {
    throw new Error('AuthContext not initialized');
  },
  verifyEmail: async () => {
    throw new Error('AuthContext not initialized');
  },
  requestEmailVerification: async () => {
    throw new Error('AuthContext not initialized');
  },
  getSessions: async () => {
    throw new Error('AuthContext not initialized');
  },
  revokeSession: async () => {
    throw new Error('AuthContext not initialized');
  },
  revokeAllSessions: async () => {
    throw new Error('AuthContext not initialized');
  },
  loginWithGoogle: () => {
    throw new Error('AuthContext not initialized');
  },
  loginWithFacebook: () => {
    throw new Error('AuthContext not initialized');
  },
  clearError: () => {
    throw new Error('AuthContext not initialized');
  },
  updateUser: () => {
    throw new Error('AuthContext not initialized');
  },
};

/**
 * Contexto de autenticación
 */
export const AuthContext = createContext<AuthContextValue>(defaultContextValue);

AuthContext.displayName = 'AuthContext';

export default AuthContext;
