/**
 * Auth Service Exports
 * Punto de entrada principal para todos los servicios de autenticación
 */

// API Client
export { authApi, default as authApiClient } from './auth.api';

// Service
export { AuthService, tokenStorage, default as authService } from './auth.service';

// Mappers
export {
  mapAuthResponse,
  mapAuthUser,
  mapSessionInfo,
  mapSessions,
  extractUserIdFromToken,
  extractTokenPayload,
  isTokenExpired,
  getTokenTimeRemaining,
  formatUserFullName,
  getUserInitials,
  isValidEmail,
  isValidUsername,
  isValidPassword,
  getPasswordValidationErrors,
  calculatePasswordStrength,
} from './auth.mappers';

// Re-export types from main types file
export type {
  RegisterDto,
  LoginDto,
  RefreshTokenDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  ChangePasswordDto,
  RequestEmailVerificationDto,
  VerifyEmailDto,
  AuthResponse,
  TokenPair,
  JwtPayload,
  SessionInfo,
  DeviceInfo,
  OAuthProfile,
  AuthUserResponse,
  SessionResponse,
  UserStatus,
  Gender,
  SubscriptionTier,
  DeviceType,
  TokenType,
  AuthUser,
  LoginCredentials,
  RegisterCredentials,
  AuthTokens,
  AuthState,
  AuthContextValue,
} from '@/types/auth.types';
