/**
 * useAuth Hook
 * Hook para gestionar la autenticación en componentes React
 */

import { useCallback, useEffect, useState } from 'react';
import authService from '@/services/auth/auth.service';

// Refresh token 5 minutes before expiration (check every minute)
const TOKEN_REFRESH_INTERVAL = 60 * 1000; // 1 minute
import type {
  LoginDto,
  RegisterDto,
  AuthUserResponse,
  ChangePasswordDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  VerifyEmailDto,
  RequestEmailVerificationDto,
  SessionInfo,
} from '@/types/auth.types';

interface UseAuthState {
  user: AuthUserResponse | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

interface UseAuthActions {
  login: (data: LoginDto) => Promise<void>;
  register: (data: RegisterDto) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<boolean>;
  getCurrentUser: () => Promise<void>;
  changePassword: (data: ChangePasswordDto) => Promise<void>;
  forgotPassword: (data: ForgotPasswordDto) => Promise<void>;
  resetPassword: (data: ResetPasswordDto) => Promise<void>;
  verifyEmail: (data: VerifyEmailDto) => Promise<void>;
  requestEmailVerification: (data: RequestEmailVerificationDto) => Promise<void>;
  getSessions: () => Promise<SessionInfo[]>;
  revokeSession: (sessionId: string) => Promise<void>;
  revokeAllSessions: () => Promise<void>;
  loginWithGoogle: () => void;
  loginWithFacebook: () => void;
  clearError: () => void;
  getToken: () => string | null;
}

export type UseAuthReturn = UseAuthState & UseAuthActions & { token: string | null };

/**
 * Hook para gestionar autenticación
 */
export function useAuth(): UseAuthReturn {
  const [state, setState] = useState<UseAuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  // Inicializar - verificar si hay sesión activa
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (authService.isAuthenticated()) {
          // Si el token necesita refresh, refrescarlo primero
          if (authService.needsTokenRefresh()) {
            console.log('[useAuth] Token expirado, intentando refrescar...');
            const refreshSuccess = await authService.refreshToken();
            if (!refreshSuccess) {
              console.log('[useAuth] No se pudo refrescar el token');
              setState({
                user: null,
                isAuthenticated: false,
                isLoading: false,
                error: null,
              });
              return;
            }
            console.log('[useAuth] Token refrescado exitosamente');
          }

          const user = await authService.getCurrentUser();
          setState({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } else {
          setState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
        }
      } catch (_error) {
        console.error('[useAuth] Error en inicialización:', _error);
        setState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
      }
    };

    initAuth();
  }, []);

  // Periodic token refresh to keep session alive
  useEffect(() => {
    if (!state.isAuthenticated) return;

    const checkAndRefreshToken = async () => {
      try {
        if (authService.needsTokenRefresh()) {
          console.log('[useAuth] Token próximo a expirar, refrescando...');
          await authService.refreshToken();
        }
      } catch (error) {
        console.error('[useAuth] Error en refresh periódico:', error);
      }
    };

    // Check immediately and then periodically
    checkAndRefreshToken();
    const intervalId = setInterval(checkAndRefreshToken, TOKEN_REFRESH_INTERVAL);

    return () => clearInterval(intervalId);
  }, [state.isAuthenticated]);

  /**
   * Login
   */
  const login = useCallback(async (data: LoginDto) => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));

      const response = await authService.login(data);

      setState({
        user: response.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error: unknown) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Error al iniciar sesión',
      }));
      throw error;
    }
  }, []);

  /**
   * Register
   */
  const register = useCallback(async (data: RegisterDto) => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));

      const response = await authService.register(data);

      setState({
        user: response.user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error: unknown) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Error al registrar usuario',
      }));
      throw error;
    }
  }, []);

  /**
   * Logout
   */
  const logout = useCallback(async () => {
    try {
      await authService.logout();

      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    } catch (error: unknown) {
      // Limpiar estado incluso si falla la petición
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Error al cerrar sesión',
      });
    }
  }, []);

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
          error: 'Sesión expirada',
        });
      }

      return success;
    } catch (error: unknown) {
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Error al refrescar token',
      });
      return false;
    }
  }, []);

  /**
   * Get Current User
   */
  const getCurrentUser = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, isLoading: true }));

      const user = await authService.getCurrentUser();

      setState((prev) => ({
        ...prev,
        user,
        isAuthenticated: true,
        isLoading: false,
      }));
    } catch (error: unknown) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Error al obtener usuario',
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
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Error al cambiar contraseña',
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
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Error al solicitar restablecimiento',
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
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Error al restablecer contraseña',
      }));
      throw error;
    }
  }, []);

  /**
   * Verify Email
   */
  const verifyEmail = useCallback(async (data: VerifyEmailDto) => {
    try {
      await authService.verifyEmail(data);
    } catch (error: unknown) {
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Error al verificar email',
      }));
      throw error;
    }
  }, []);

  /**
   * Request Email Verification
   */
  const requestEmailVerification = useCallback(async (data: RequestEmailVerificationDto) => {
    try {
      await authService.requestEmailVerification(data);
    } catch (error: unknown) {
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Error al solicitar verificación',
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
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Error al obtener sesiones',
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
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Error al revocar sesión',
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
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Error al revocar sesiones',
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
   * Get Token
   */
  const getToken = useCallback((): string | null => {
    return authService.getAccessToken();
  }, []);

  // Computed token value
  const token = state.isAuthenticated ? authService.getAccessToken() : null;

  return {
    // State
    ...state,
    token,

    // Actions
    login,
    register,
    logout,
    refreshToken,
    getCurrentUser,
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
    getToken,
  };
}

export default useAuth;
