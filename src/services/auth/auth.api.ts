/**
 * Auth API Service
 * Conecta con el backend de autenticación según AUTH.md
 * Base URL: http://localhost:4000/api
 *
 * NOTA: El backend de auth NO devuelve ApiResponse wrapper,
 * devuelve los datos directamente
 */

import { ApiClient } from '@/lib/api/client';
import type {
  RegisterDto,
  LoginDto,
  RefreshTokenDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  ChangePasswordDto,
  RequestEmailVerificationDto,
  VerifyEmailDto,
  SessionInfo,
  AuthUserResponse,
  LoginResponse,
  RegisterResponse,
  RefreshTokenResponse,
  LogoutResponse,
  PasswordChangeResponse,
  ForgotPasswordResponse,
  ResetPasswordResponse,
  EmailVerificationResponse,
  RequestEmailVerificationResponse,
} from '@/types/auth.types';

// API Client configurado para el backend de autenticación
const authApiClient = new ApiClient(
  process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:4000/api'
);

/**
 * Auth API Endpoints
 */
export const authApi = {
  /**
   * 1. Registrar nuevo usuario
   * POST /auth/register
   */
  async register(data: RegisterDto): Promise<RegisterResponse> {
    return authApiClient.post<RegisterResponse>(
      '/auth/register',
      data
    ) as Promise<RegisterResponse>;
  },

  /**
   * 2. Iniciar sesión
   * POST /auth/login
   */
  async login(data: LoginDto): Promise<LoginResponse> {
    console.log('[Auth API] Intentando login con:', { email: data.email });

    const response = await (authApiClient.post<LoginResponse>(
      '/auth/login',
      data
    ) as Promise<LoginResponse>);
    console.log('[Auth API] Respuesta del servidor:', response);

    // Guardar tokens automáticamente
    if (response.tokens) {
      authApiClient.setAuthToken(response.tokens.accessToken);
    }

    return response;
  },

  /**
   * 3. Renovar access token
   * POST /auth/refresh
   */
  async refreshToken(data: RefreshTokenDto): Promise<RefreshTokenResponse> {
    const response = await (authApiClient.post<RefreshTokenResponse>(
      '/auth/refresh',
      data
    ) as Promise<RefreshTokenResponse>);

    // Actualizar token automáticamente
    if (response.accessToken) {
      authApiClient.setAuthToken(response.accessToken);
    }

    return response;
  },

  /**
   * 4. Cerrar sesión
   * POST /auth/logout
   */
  async logout(refreshToken?: string): Promise<void> {
    try {
      await authApiClient.post<LogoutResponse>(
        '/auth/logout',
        refreshToken ? { refreshToken } : undefined
      );
    } catch (error) {
      // Si falla el logout en el servidor, continuamos igual
      console.warn('Error al cerrar sesión en el servidor:', error);
    } finally {
      // Limpiar token del cliente siempre
      authApiClient.removeAuthToken();
    }
  },

  /**
   * 5. Obtener perfil del usuario actual
   * GET /auth/me
   */
  async getCurrentUser(): Promise<AuthUserResponse> {
    return authApiClient.get<AuthUserResponse>('/auth/me') as Promise<AuthUserResponse>;
  },

  /**
   * 6. Solicitar restablecimiento de contraseña
   * POST /auth/forgot-password
   */
  async forgotPassword(data: ForgotPasswordDto): Promise<ForgotPasswordResponse> {
    return authApiClient.post<ForgotPasswordResponse>(
      '/auth/forgot-password',
      data
    ) as Promise<ForgotPasswordResponse>;
  },

  /**
   * 7. Restablecer contraseña con token
   * POST /auth/reset-password
   */
  async resetPassword(data: ResetPasswordDto): Promise<ResetPasswordResponse> {
    return authApiClient.post<ResetPasswordResponse>(
      '/auth/reset-password',
      data
    ) as Promise<ResetPasswordResponse>;
  },

  /**
   * 8. Cambiar contraseña (usuario autenticado)
   * POST /auth/change-password
   */
  async changePassword(data: ChangePasswordDto): Promise<PasswordChangeResponse> {
    return authApiClient.post<PasswordChangeResponse>(
      '/auth/change-password',
      data
    ) as Promise<PasswordChangeResponse>;
  },

  /**
   * 9. Solicitar verificación de email
   * POST /auth/email/request-verification
   */
  async requestEmailVerification(
    data: RequestEmailVerificationDto
  ): Promise<RequestEmailVerificationResponse> {
    return authApiClient.post<RequestEmailVerificationResponse>(
      '/auth/email/request-verification',
      data
    ) as Promise<RequestEmailVerificationResponse>;
  },

  /**
   * 10. Verificar email con token
   * POST /auth/email/verify
   */
  async verifyEmail(data: VerifyEmailDto): Promise<EmailVerificationResponse> {
    return authApiClient.post<EmailVerificationResponse>(
      '/auth/email/verify',
      data
    ) as Promise<EmailVerificationResponse>;
  },

  /**
   * 11. Obtener todas las sesiones activas
   * GET /auth/sessions
   */
  async getSessions(): Promise<SessionInfo[]> {
    return authApiClient.get<SessionInfo[]>('/auth/sessions') as Promise<SessionInfo[]>;
  },

  /**
   * 12. Revocar sesión específica
   * DELETE /auth/sessions/:sessionId
   */
  async revokeSession(sessionId: string): Promise<void> {
    await authApiClient.delete<void>(`/auth/sessions/${sessionId}`);
  },

  /**
   * 13. Revocar todas las sesiones excepto la actual
   * DELETE /auth/sessions
   */
  async revokeAllSessions(): Promise<void> {
    await authApiClient.delete<void>('/auth/sessions');
  },

  /**
   * OAuth Google - Iniciar
   * GET /auth/google
   */
  initiateGoogleOAuth(): void {
    const baseUrl = process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:4000/api';
    window.location.href = `${baseUrl}/auth/google`;
  },

  /**
   * OAuth Facebook - Iniciar
   * GET /auth/facebook
   */
  initiateFacebookOAuth(): void {
    const baseUrl = process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:4000/api';
    window.location.href = `${baseUrl}/auth/facebook`;
  },

  /**
   * Establecer token de autorización manualmente
   */
  setAuthToken(token: string): void {
    authApiClient.setAuthToken(token);
  },

  /**
   * Remover token de autorización
   */
  removeAuthToken(): void {
    authApiClient.removeAuthToken();
  },
};

export default authApi;
