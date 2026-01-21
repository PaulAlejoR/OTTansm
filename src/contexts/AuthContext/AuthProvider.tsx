/**
 * Auth Provider
 * Proveedor del contexto de autenticación
 */

'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './AuthContext';
import authService from '@/services/auth/auth.service';
import { setUserAuthToken } from '@/services/user';
import type {
  AuthUserResponse,
  LoginDto,
  RegisterDto,
  ChangePasswordDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  VerifyEmailDto,
  RequestEmailVerificationDto,
  SessionInfo,
} from '@/types/auth.types';
import type { AuthContextState, AuthProviderProps } from './types';

/**
 * AuthProvider Component
 * Provee el contexto de autenticación a toda la aplicación
 */
export function AuthProvider({ children, onLogin, onLogout, onAuthError }: AuthProviderProps) {
  const [state, setState] = useState<AuthContextState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    isInitialized: false,
    error: null,
  });

  /**
   * Inicializar autenticación al montar el componente
   */
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        if (authService.isAuthenticated()) {
          const user = await authService.getCurrentUser();
          
          // Configurar token para user API
          const token = authService.getAccessToken();
          if (token) {
            setUserAuthToken(token);
            console.log('[AuthProvider] Token configurado para user API al inicializar');
          }
          
          setState({
            user,
            isAuthenticated: true,
            isLoading: false,
            isInitialized: true,
            error: null,
          });
        } else {
          setState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            isInitialized: true,
            error: null,
          });
        }
      } catch (_error) {
        setState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          isInitialized: true,
          error: null,
        });
      }
    };

    initializeAuth();
  }, []);

  /**
   * Escuchar cambios en el storage (logout en otra pestaña)
   */
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      // Si se borró el token, significa que se cerró sesión
      if (e.key === 'accessToken' && !e.newValue && e.oldValue) {
        setState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          isInitialized: true,
          error: null,
        });
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  /**
   * Login
   */
  const login = useCallback(
    async (data: LoginDto) => {
      try {
        setState((prev) => ({ ...prev, isLoading: true, error: null }));

        const response = await authService.login(data);

        setState({
          user: response.user,
          isAuthenticated: true,
          isLoading: false,
          isInitialized: true,
          error: null,
        });

        onLogin?.(response.user);
      } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : 'Error al iniciar sesión';
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: errorMessage,
        }));
        onAuthError?.(errorMessage);
        throw error;
      }
    },
    [onLogin, onAuthError]
  );

  /**
   * Register
   */
  const register = useCallback(
    async (data: RegisterDto) => {
      try {
        setState((prev) => ({ ...prev, isLoading: true, error: null }));

        const response = await authService.register(data);

        setState({
          user: response.user,
          isAuthenticated: true,
          isLoading: false,
          isInitialized: true,
          error: null,
        });

        onLogin?.(response.user);
      } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : 'Error al registrar usuario';
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: errorMessage,
        }));
        onAuthError?.(errorMessage);
        throw error;
      }
    },
    [onLogin, onAuthError]
  );

  /**
   * Logout
   */
  const logout = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, isLoading: true }));

      await authService.logout();

      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        isInitialized: true,
        error: null,
      });

      onLogout?.();
    } catch (error: unknown) {
      // Limpiar estado incluso si falla
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        isInitialized: true,
        error: error instanceof Error ? error.message : 'Error al cerrar sesión',
      });
      onLogout?.();
    }
  }, [onLogout]);

  /**
   * Refresh Token
   */
  const refreshToken = useCallback(async (): Promise<boolean> => {
    try {
      const success = await authService.refreshToken();

      if (!success) {
        setState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          isInitialized: true,
          error: 'Sesión expirada',
        });
        onLogout?.();
      }

      return success;
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Error al refrescar sesión';
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        isInitialized: true,
        error: errorMessage,
      });
      onAuthError?.(errorMessage);
      onLogout?.();
      return false;
    }
  }, [onLogout, onAuthError]);

  /**
   * Refresh User
   */
  const refreshUser = useCallback(async () => {
    try {
      const user = await authService.getCurrentUser();
      setState((prev) => ({
        ...prev,
        user,
        isAuthenticated: true,
      }));
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Error al obtener usuario';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
      }));
      throw error;
    }
  }, []);

  /**
   * Change Password
   */
  const changePassword = useCallback(async (data: ChangePasswordDto) => {
    try {
      await authService.changePassword(data);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Error al cambiar contraseña';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
      }));
      throw error;
    }
  }, []);

  /**
   * Forgot Password
   */
  const forgotPassword = useCallback(async (data: ForgotPasswordDto) => {
    try {
      await authService.forgotPassword(data);
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error al solicitar restablecimiento';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
      }));
      throw error;
    }
  }, []);

  /**
   * Reset Password
   */
  const resetPassword = useCallback(async (data: ResetPasswordDto) => {
    try {
      await authService.resetPassword(data);
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error al restablecer contraseña';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
      }));
      throw error;
    }
  }, []);

  /**
   * Verify Email
   */
  const verifyEmail = useCallback(
    async (data: VerifyEmailDto) => {
      try {
        await authService.verifyEmail(data);
        // Actualizar estado del usuario si está autenticado
        if (state.user) {
          setState((prev) => ({
            ...prev,
            user: prev.user ? { ...prev.user, isEmailVerified: true } : null,
          }));
        }
      } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : 'Error al verificar email';
        setState((prev) => ({
          ...prev,
          error: errorMessage,
        }));
        throw error;
      }
    },
    [state.user]
  );

  /**
   * Request Email Verification
   */
  const requestEmailVerification = useCallback(async (data: RequestEmailVerificationDto) => {
    try {
      await authService.requestEmailVerification(data);
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'Error al solicitar verificación';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
      }));
      throw error;
    }
  }, []);

  /**
   * Get Sessions
   */
  const getSessions = useCallback(async (): Promise<SessionInfo[]> => {
    try {
      return await authService.getSessions();
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Error al obtener sesiones';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
      }));
      throw error;
    }
  }, []);

  /**
   * Revoke Session
   */
  const revokeSession = useCallback(async (sessionId: string) => {
    try {
      await authService.revokeSession(sessionId);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Error al revocar sesión';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
      }));
      throw error;
    }
  }, []);

  /**
   * Revoke All Sessions
   */
  const revokeAllSessions = useCallback(async () => {
    try {
      await authService.revokeAllSessions();
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Error al revocar sesiones';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
      }));
      throw error;
    }
  }, []);

  /**
   * Login with Google
   */
  const loginWithGoogle = useCallback(() => {
    authService.loginWithGoogle();
  }, []);

  /**
   * Login with Facebook
   */
  const loginWithFacebook = useCallback(() => {
    authService.loginWithFacebook();
  }, []);

  /**
   * Clear Error
   */
  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  /**
   * Update User
   */
  const updateUser = useCallback((userData: Partial<AuthUserResponse>) => {
    setState((prev) => ({
      ...prev,
      user: prev.user ? { ...prev.user, ...userData } : null,
    }));
  }, []);

  /**
   * Valor del contexto memoizado
   */
  const contextValue = useMemo(
    () => ({
      // Estado
      ...state,

      // Acciones
      login,
      register,
      logout,
      refreshToken,
      refreshUser,
      changePassword,
      forgotPassword,
      resetPassword,
      verifyEmail,
      requestEmailVerification,
      getSessions,
      revokeSession,
      revokeAllSessions,
      loginWithGoogle,
      loginWithFacebook,
      clearError,
      updateUser,
    }),
    [
      state,
      login,
      register,
      logout,
      refreshToken,
      refreshUser,
      changePassword,
      forgotPassword,
      resetPassword,
      verifyEmail,
      requestEmailVerification,
      getSessions,
      revokeSession,
      revokeAllSessions,
      loginWithGoogle,
      loginWithFacebook,
      clearError,
      updateUser,
    ]
  );

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
