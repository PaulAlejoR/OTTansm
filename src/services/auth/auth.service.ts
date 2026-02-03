/**
 * Auth Service
 * Servicio de alto nivel para gestión de autenticación
 */

import { authApi } from './auth.api';
import { apiClient } from '@/lib/api/client';
import { setCategoryAuthToken, removeCategoryAuthToken } from '@/services/category';
import { setUserAuthToken, removeUserAuthToken } from '@/services/user';
import { setAdminAuthToken, removeAdminAuthToken } from '@/services/admin';
import type {
  RegisterDto,
  LoginDto,
  AuthResponse,
  AuthUserResponse,
  SessionInfo,
  ChangePasswordDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  VerifyEmailDto,
  RequestEmailVerificationDto,
} from '@/types/auth.types';

// Storage keys
const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER: 'user',
  EXPIRES_AT: 'expiresAt',
} as const;

// Cookie configuration
const COOKIE_CONFIG = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  MAX_AGE_ACCESS: 30 * 24 * 60 * 60, // 30 días (la cookie persiste, el token se refresca automáticamente)
  MAX_AGE_REFRESH: 30 * 24 * 60 * 60, // 30 días
} as const;

/**
 * Cookie Manager para middleware SSR
 */
class CookieManager {
  /**
   * Establecer cookie
   */
  set(name: string, value: string, maxAge: number): void {
    if (typeof document === 'undefined') return;
    document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
  }

  /**
   * Obtener cookie
   */
  get(name: string): string | null {
    if (typeof document === 'undefined') return null;
    const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
    return match ? match[2] : null;
  }

  /**
   * Eliminar cookie
   */
  remove(name: string): void {
    if (typeof document === 'undefined') return;
    document.cookie = `${name}=; path=/; max-age=0`;
  }
}

const cookieManager = new CookieManager();

/**
 * Token Storage Manager
 */
class TokenStorage {
  /**
   * Guardar tokens en localStorage y cookies
   */
  saveTokens(accessToken: string, refreshToken: string, expiresIn?: number): void {
    if (typeof window === 'undefined') return;

    // Guardar en localStorage
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);

    // Guardar en cookies para middleware SSR
    cookieManager.set(COOKIE_CONFIG.ACCESS_TOKEN, accessToken, COOKIE_CONFIG.MAX_AGE_ACCESS);
    cookieManager.set(COOKIE_CONFIG.REFRESH_TOKEN, refreshToken, COOKIE_CONFIG.MAX_AGE_REFRESH);

    if (expiresIn) {
      const expiresAt = Date.now() + expiresIn * 1000;
      localStorage.setItem(STORAGE_KEYS.EXPIRES_AT, expiresAt.toString());
    }
  }

  /**
   * Obtener access token
   */
  getAccessToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  }

  /**
   * Obtener refresh token
   */
  getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
  }

  /**
   * Guardar información del usuario
   */
  saveUser(user: AuthUserResponse): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }

  /**
   * Obtener información del usuario
   */
  getUser(): AuthUserResponse | null {
    if (typeof window === 'undefined') return null;

    const user = localStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
  }

  /**
   * Verificar si el token ha expirado
   * Nota: Devuelve false si no hay expiresAt, para no forzar logout innecesario
   */
  isTokenExpired(): boolean {
    if (typeof window === 'undefined') return true;

    const expiresAt = localStorage.getItem(STORAGE_KEYS.EXPIRES_AT);
    if (!expiresAt) return false;

    return Date.now() >= parseInt(expiresAt, 10);
  }

  /**
   * Verificar si hay tokens guardados (access o refresh)
   */
  hasTokens(): boolean {
    if (typeof window === 'undefined') return false;
    return !!(this.getAccessToken() || this.getRefreshToken());
  }

  /**
   * Verificar si hay refresh token disponible
   */
  hasRefreshToken(): boolean {
    if (typeof window === 'undefined') return false;
    return !!this.getRefreshToken();
  }

  /**
   * Verificar si el token está próximo a expirar (dentro del buffer)
   * @param bufferMs - Tiempo buffer en milisegundos (default: 5 minutos)
   */
  isTokenExpiringSoon(bufferMs: number = 5 * 60 * 1000): boolean {
    if (typeof window === 'undefined') return true;

    const expiresAt = localStorage.getItem(STORAGE_KEYS.EXPIRES_AT);
    if (!expiresAt) return false;

    const expirationTime = parseInt(expiresAt, 10);
    const bufferTime = Date.now() + bufferMs;

    return bufferTime >= expirationTime;
  }

  /**
   * Limpiar todos los datos de autenticación
   */
  clear(): void {
    if (typeof window === 'undefined') return;

    // Limpiar localStorage
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.EXPIRES_AT);

    // Limpiar cookies
    cookieManager.remove(COOKIE_CONFIG.ACCESS_TOKEN);
    cookieManager.remove(COOKIE_CONFIG.REFRESH_TOKEN);
  }
}

const tokenStorage = new TokenStorage();

/**
 * Auth Service
 */
export class AuthService {
  /**
   * Registrar nuevo usuario
   */
  async register(data: RegisterDto): Promise<AuthResponse> {
    const response = await authApi.register(data);

    // Validar respuesta
    if (!response || !response.tokens || !response.user) {
      throw new Error('Respuesta de registro inválida del servidor');
    }

    // Guardar tokens y usuario
    tokenStorage.saveTokens(
      response.tokens.accessToken,
      response.tokens.refreshToken,
      response.tokens.expiresIn
    );
    tokenStorage.saveUser(response.user);
    apiClient.setAuthToken(response.tokens.accessToken);
    authApi.setAuthToken(response.tokens.accessToken);
    setCategoryAuthToken(response.tokens.accessToken);
    setUserAuthToken(response.tokens.accessToken);
    setAdminAuthToken(response.tokens.accessToken);

    return response;
  }

  /**
   * Iniciar sesión
   */
  async login(data: LoginDto): Promise<AuthResponse> {
    const response = await authApi.login(data);

    // Validar respuesta
    if (!response || !response.tokens || !response.user) {
      throw new Error('Respuesta de autenticación inválida del servidor');
    }

    // Guardar tokens y usuario
    tokenStorage.saveTokens(
      response.tokens.accessToken,
      response.tokens.refreshToken,
      response.tokens.expiresIn
    );
    tokenStorage.saveUser(response.user);
    apiClient.setAuthToken(response.tokens.accessToken);
    authApi.setAuthToken(response.tokens.accessToken);
    setCategoryAuthToken(response.tokens.accessToken);
    setUserAuthToken(response.tokens.accessToken);
    setAdminAuthToken(response.tokens.accessToken);

    return response;
  }

  /**
   * Cerrar sesión
   */
  async logout(): Promise<void> {
    try {
      const refreshToken = tokenStorage.getRefreshToken();
      // Intentar cerrar sesión en el servidor (no crítico si falla)
      if (refreshToken) {
        await authApi.logout(refreshToken).catch(() => {
          // Ignorar errores del servidor - continuamos con logout local
        });
      }
    } catch (error) {
      // Error no crítico - continuamos con logout local
    } finally {
      // Limpiar datos locales siempre (esto es lo importante)
      tokenStorage.clear();
      apiClient.removeAuthToken();
      authApi.removeAuthToken();
      removeCategoryAuthToken();
      removeUserAuthToken();
      removeAdminAuthToken();
    }
  }

  /**
   * Refrescar token de acceso
   */
  async refreshToken(): Promise<boolean> {
    try {
      const refreshToken = tokenStorage.getRefreshToken();

      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const tokens = await authApi.refreshToken({ refreshToken });

      // Actualizar tokens
      tokenStorage.saveTokens(tokens.accessToken, tokens.refreshToken, tokens.expiresIn);
      apiClient.setAuthToken(tokens.accessToken);
      authApi.setAuthToken(tokens.accessToken);
      setCategoryAuthToken(tokens.accessToken);
      setUserAuthToken(tokens.accessToken);
      setAdminAuthToken(tokens.accessToken);

      return true;
    } catch (error) {
      console.error('Error al refrescar token:', error);
      // Si falla el refresh, cerrar sesión
      await this.logout();
      return false;
    }
  }

  /**
   * Obtener usuario actual
   */
  async getCurrentUser(): Promise<AuthUserResponse> {
    // Intentar obtener del storage primero
    const cachedUser = tokenStorage.getUser();
    if (cachedUser) {
      return cachedUser;
    }

    // Si no hay en cache, obtener del servidor
    const user = await authApi.getCurrentUser();
    tokenStorage.saveUser(user);
    return user;
  }

  /**
   * Verificar si el usuario está autenticado
   * Devuelve true si hay access token válido O si hay refresh token disponible
   */
  isAuthenticated(): boolean {
    const accessToken = tokenStorage.getAccessToken();
    const refreshToken = tokenStorage.getRefreshToken();

    // Si hay access token y no ha expirado, está autenticado
    if (accessToken && !tokenStorage.isTokenExpired()) {
      return true;
    }

    // Si el access token expiró pero hay refresh token, aún está autenticado
    // (el token se refrescará automáticamente)
    if (refreshToken) {
      return true;
    }

    return false;
  }

  /**
   * Verificar si el token necesita refresh
   * Devuelve true si el token ya expiró O si está próximo a expirar (dentro del buffer)
   */
  needsTokenRefresh(): boolean {
    if (!tokenStorage.hasRefreshToken()) return false;
    // Refresh if expired or expiring within 5 minutes
    return tokenStorage.isTokenExpired() || tokenStorage.isTokenExpiringSoon(5 * 60 * 1000);
  }

  /**
   * Obtener token de acceso
   */
  getAccessToken(): string | null {
    return tokenStorage.getAccessToken();
  }

  /**
   * Cambiar contraseña
   */
  async changePassword(data: ChangePasswordDto): Promise<void> {
    await authApi.changePassword(data);
  }

  /**
   * Solicitar restablecimiento de contraseña
   */
  async forgotPassword(data: ForgotPasswordDto): Promise<void> {
    await authApi.forgotPassword(data);
  }

  /**
   * Restablecer contraseña
   */
  async resetPassword(data: ResetPasswordDto): Promise<void> {
    await authApi.resetPassword(data);
  }

  /**
   * Verificar email
   */
  async verifyEmail(data: VerifyEmailDto): Promise<void> {
    await authApi.verifyEmail(data);
  }

  /**
   * Solicitar verificación de email
   */
  async requestEmailVerification(data: RequestEmailVerificationDto): Promise<void> {
    await authApi.requestEmailVerification(data);
  }

  /**
   * Obtener sesiones activas
   */
  async getSessions(): Promise<SessionInfo[]> {
    return await authApi.getSessions();
  }

  /**
   * Revocar sesión específica
   */
  async revokeSession(sessionId: string): Promise<void> {
    await authApi.revokeSession(sessionId);
  }

  /**
   * Revocar todas las sesiones excepto la actual
   */
  async revokeAllSessions(): Promise<void> {
    await authApi.revokeAllSessions();
  }

  /**
   * Iniciar OAuth con Google
   */
  loginWithGoogle(): void {
    authApi.initiateGoogleOAuth();
  }

  /**
   * Iniciar OAuth con Facebook
   */
  loginWithFacebook(): void {
    authApi.initiateFacebookOAuth();
  }

  /**
   * Inicializar servicio (establecer token si existe)
   */
  initialize(): void {
    const token = tokenStorage.getAccessToken();
    if (token) {
      console.log('[AuthService] Inicializando servicios con token existente');
      apiClient.setAuthToken(token);
      authApi.setAuthToken(token);
      setCategoryAuthToken(token);
      setUserAuthToken(token);
      setAdminAuthToken(token);
    } else {
      console.log('[AuthService] No hay token para inicializar');
    }

    // Configurar handler de refresh automático para el API client
    apiClient.setRefreshTokenHandler(async () => {
      try {
        const refreshSuccess = await this.refreshToken();
        if (refreshSuccess) {
          return tokenStorage.getAccessToken();
        }
        return null;
      } catch (error) {
        console.error('[AuthService] Error en refresh handler:', error);
        return null;
      }
    });
  }
}

// Singleton instance
const authService = new AuthService();

// Inicializar al cargar
if (typeof window !== 'undefined') {
  authService.initialize();
}

export default authService;
export { tokenStorage };
