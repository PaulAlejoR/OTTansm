/**
 * Auth Mappers
 * Transformadores de datos entre backend y frontend
 */

import type {
  AuthResponse,
  AuthUserResponse,
  SessionInfo,
  AuthUser,
  AuthSession,
  UserRole,
} from '@/types/auth.types';

/**
 * Mapea la respuesta de autenticación del backend al formato del frontend
 */
export function mapAuthResponse(response: AuthResponse): {
  user: AuthUser;
  tokens: {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  };
} {
  return {
    user: {
      id: response.user.id,
      email: response.user.email,
      username: response.user.username,
      displayName:
        response.user.firstName && response.user.lastName
          ? `${response.user.firstName} ${response.user.lastName}`
          : response.user.username,
      avatar: response.user.avatarUrl || '',
      role: response.user.role as UserRole,
      isVerified: response.user.isEmailVerified,
      token: response.tokens.accessToken,
      refreshToken: response.tokens.refreshToken,
      expiresAt: new Date(Date.now() + (response.tokens.expiresIn || 900) * 1000).toISOString(),
    },
    tokens: {
      accessToken: response.tokens.accessToken,
      refreshToken: response.tokens.refreshToken,
      expiresIn: response.tokens.expiresIn || 900,
    },
  };
}

/**
 * Mapea el usuario del backend al formato del frontend
 */
export function mapAuthUser(user: AuthUserResponse): Partial<AuthUser> {
  return {
    id: user.id,
    email: user.email,
    username: user.username,
    displayName:
      user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.username,
    avatar: user.avatarUrl || '',
    role: user.role as UserRole,
    isVerified: user.isEmailVerified,
  };
}

/**
 * Mapea la información de sesión del backend al formato del frontend
 */
export function mapSessionInfo(session: SessionInfo): AuthSession {
  return {
    id: session.id,
    userId: session.userId,
    device: `${session.deviceType || 'unknown'} - ${session.deviceName || 'Unknown Device'}`,
    ipAddress: session.ipAddress || '',
    userAgent: `${session.browser || ''} on ${session.os || ''}`.trim(),
    createdAt: session.createdAt.toString(),
    lastActivityAt: session.lastActivityAt.toString(),
    expiresAt: session.expiresAt.toString(),
    isCurrent: false, // Se debe calcular comparando con la sesión actual
  };
}

/**
 * Mapea múltiples sesiones
 */
export function mapSessions(sessions: SessionInfo[], currentSessionId?: string): AuthSession[] {
  return sessions.map((session) => ({
    ...mapSessionInfo(session),
    isCurrent: currentSessionId ? session.id === currentSessionId : false,
  }));
}

/**
 * Extrae el ID de usuario del token JWT (sin verificar)
 * Nota: Esta es solo una extracción simple, no valida el token
 */
export function extractUserIdFromToken(token: string): string | null {
  try {
    const payload = token.split('.')[1];
    if (!payload) return null;

    const decoded = JSON.parse(atob(payload)) as { sub?: string; id?: string };
    return decoded.sub || decoded.id || null;
  } catch {
    return null;
  }
}

/**
 * Extrae información del payload del JWT (sin verificar)
 */
export function extractTokenPayload(token: string): Record<string, unknown> | null {
  try {
    const payload = token.split('.')[1];
    if (!payload) return null;

    return JSON.parse(atob(payload)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

/**
 * Verifica si un token JWT ha expirado (sin verificar la firma)
 */
export function isTokenExpired(token: string): boolean {
  try {
    const payload = extractTokenPayload(token);
    if (!payload || typeof payload.exp !== 'number') return true;

    const expirationTime = payload.exp * 1000; // Convertir a milisegundos
    return Date.now() >= expirationTime;
  } catch {
    return true;
  }
}

/**
 * Calcula el tiempo restante hasta que expire el token (en segundos)
 */
export function getTokenTimeRemaining(token: string): number {
  try {
    const payload = extractTokenPayload(token);
    if (!payload || typeof payload.exp !== 'number') return 0;

    const expirationTime = payload.exp * 1000;
    const timeRemaining = Math.max(0, Math.floor((expirationTime - Date.now()) / 1000));
    return timeRemaining;
  } catch {
    return 0;
  }
}

/**
 * Formatea el nombre completo del usuario
 */
export function formatUserFullName(
  firstName?: string | null,
  lastName?: string | null,
  fallback: string = 'Usuario'
): string {
  if (firstName && lastName) {
    return `${firstName} ${lastName}`;
  }
  if (firstName) {
    return firstName;
  }
  if (lastName) {
    return lastName;
  }
  return fallback;
}

/**
 * Formatea las iniciales del usuario
 */
export function getUserInitials(
  username: string,
  firstName?: string | null,
  lastName?: string | null
): string {
  if (firstName && lastName) {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  }
  if (firstName) {
    return firstName.substring(0, 2).toUpperCase();
  }
  return username.substring(0, 2).toUpperCase();
}

/**
 * Valida el formato de email
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Valida el formato de username
 */
export function isValidUsername(username: string): boolean {
  // 3-50 caracteres, solo letras, números, guiones y guiones bajos
  const usernameRegex = /^[a-zA-Z0-9_-]{3,50}$/;
  return usernameRegex.test(username);
}

/**
 * Valida el formato de contraseña
 */
export function isValidPassword(password: string): boolean {
  // Mínimo 8 caracteres, al menos 1 mayúscula, 1 minúscula y 1 número
  const hasMinLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);

  return hasMinLength && hasUpperCase && hasLowerCase && hasNumber;
}

/**
 * Obtiene mensajes de error de validación de contraseña
 */
export function getPasswordValidationErrors(password: string): string[] {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Debe tener al menos 8 caracteres');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Debe contener al menos una letra mayúscula');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Debe contener al menos una letra minúscula');
  }
  if (!/\d/.test(password)) {
    errors.push('Debe contener al menos un número');
  }

  return errors;
}

/**
 * Calcula la fortaleza de la contraseña (0-100)
 */
export function calculatePasswordStrength(password: string): number {
  let strength = 0;

  if (password.length >= 8) strength += 25;
  if (password.length >= 12) strength += 10;
  if (/[A-Z]/.test(password)) strength += 20;
  if (/[a-z]/.test(password)) strength += 20;
  if (/\d/.test(password)) strength += 15;
  if (/[^A-Za-z0-9]/.test(password)) strength += 10; // Caracteres especiales

  return Math.min(100, strength);
}
