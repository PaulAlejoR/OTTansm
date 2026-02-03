// Authentication & Authorization Types

// Re-export UserRole from user.types for auth module consumers
export { UserRole } from './entities/user.types';
// Import for use within this file
import type { UserRole as UserRoleEnum } from './entities/user.types';

// ============================================================================
// BACKEND DTOs (Data Transfer Objects) - FROM AUTH.md
// ============================================================================

/**
 * DTO para registro de usuario
 */
export interface RegisterDto {
  email: string; // Email válido (obligatorio)
  username: string; // 3-50 caracteres, solo letras, números, guiones y guiones bajos (obligatorio)
  password: string; // Mínimo 8 caracteres, al menos 1 mayúscula, 1 minúscula y 1 número (obligatorio)
  firstName?: string; // Máximo 100 caracteres (opcional)
  lastName?: string; // Máximo 100 caracteres (opcional)
}

/**
 * DTO para inicio de sesión
 */
export interface LoginDto {
  email: string; // Email válido (obligatorio)
  password: string; // Mínimo 6 caracteres (obligatorio)
}

/**
 * DTO para renovar token de acceso
 */
export interface RefreshTokenDto {
  refreshToken: string; // Token de refresco válido (obligatorio)
}

/**
 * DTO para solicitar recuperación de contraseña
 */
export interface ForgotPasswordDto {
  email: string; // Email válido (obligatorio)
}

/**
 * DTO para restablecer contraseña
 */
export interface ResetPasswordDto {
  token: string; // Token de restablecimiento desde email (obligatorio)
  newPassword: string; // Mínimo 8 caracteres, al menos 1 mayúscula, 1 minúscula y 1 número (obligatorio)
}

/**
 * DTO para cambiar contraseña
 */
export interface ChangePasswordDto {
  currentPassword: string; // Contraseña actual (obligatorio)
  newPassword: string; // Nueva contraseña, mínimo 8 caracteres, al menos 1 mayúscula, 1 minúscula y 1 número (obligatorio)
}

/**
 * DTO para solicitar verificación de email
 */
export interface RequestEmailVerificationDto {
  email: string; // Email a verificar (obligatorio)
}

/**
 * DTO para verificar email
 */
export interface VerifyEmailDto {
  token: string; // Token de verificación recibido por email (obligatorio)
}

// ============================================================================
// RESPONSE INTERFACES - FROM AUTH.md
// ============================================================================

/**
 * Par de tokens (access y refresh)
 */
export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  expiresIn?: number; // Tiempo de expiración en segundos
}

/**
 * Información del usuario en respuesta de autenticación
 */
export interface AuthUserResponse {
  id: string;
  email: string;
  username: string;
  role: string;
  firstName?: string | null;
  lastName?: string | null;
  avatarUrl?: string | null;
  isEmailVerified: boolean;
  // Additional properties for compatibility
  phone?: string | null;
  country?: string | null;
  language?: string | null;
}

/**
 * Información de sesión en respuesta de autenticación
 */
export interface SessionResponse {
  id: string;
  deviceType?: string;
  deviceName?: string;
  expiresAt: Date;
}

/**
 * Respuesta completa de autenticación (login/register)
 */
export interface AuthResponse {
  user: AuthUserResponse;
  tokens: TokenPair;
  session?: SessionResponse;
}

/**
 * Payload del JWT (contenido del access token)
 */
export interface JwtPayload {
  id: string;
  sub: string; // user id
  email: string;
  username: string;
  role: string;
  isActive: boolean;
  sessionId?: string;
  iat?: number; // Issued at (timestamp)
  exp?: number; // Expiration time (timestamp)
}

/**
 * Información detallada de sesión
 */
export interface SessionInfo {
  id: string;
  userId: string;
  deviceType?: string;
  deviceName?: string;
  os?: string;
  browser?: string;
  ipAddress?: string;
  lastActivityAt: Date;
  expiresAt: Date;
  isActive: boolean;
  createdAt: Date;
  // Additional properties for compatibility
  userAgent?: string;
  location?: string;
  lastActivity?: Date; // Alias for lastActivityAt
  isCurrent?: boolean;
}

/**
 * Información del dispositivo
 */
export interface DeviceInfo {
  deviceId?: string;
  deviceType?: 'mobile' | 'desktop' | 'tablet' | 'tv' | 'unknown';
  deviceName?: string;
  os?: string;
  browser?: string;
}

/**
 * Perfil de OAuth
 */
export interface OAuthProfile {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  photos?: { value: string }[];
  provider: string;
}

// ============================================================================
// ENUMS - FROM AUTH.md (Prisma Models)
// ============================================================================

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  BANNED = 'banned',
  DELETED = 'deleted',
}

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
  PREFER_NOT_TO_SAY = 'prefer_not_to_say',
}

export enum SubscriptionTier {
  FREE = 'free',
  BASIC = 'basic',
  PREMIUM = 'premium',
  PRO = 'pro',
}

export enum DeviceType {
  MOBILE = 'mobile',
  DESKTOP = 'desktop',
  TABLET = 'tablet',
  TV = 'tv',
  UNKNOWN = 'unknown',
}

export enum TokenType {
  EMAIL_VERIFICATION = 'email_verification',
  PASSWORD_RESET = 'password_reset',
  INVITATION = 'invitation',
  MAGIC_LINK = 'magic_link',
  TWOFA = 'twofa',
  API_KEY = 'api_key',
}

// ============================================================================
// LEGACY TYPES (Mantenidos para compatibilidad)
// ============================================================================

export interface AuthUser {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatar: string;
  role: UserRoleEnum;
  isVerified: boolean;
  token: string;
  refreshToken: string;
  expiresAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterCredentials {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
  displayName: string;
  acceptTerms: boolean;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
}

export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface AuthContextValue extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshAuth: () => Promise<void>;
  updateUser: (user: Partial<AuthUser>) => void;
}

// Deprecated: Use ForgotPasswordDto
export interface ForgotPasswordDTO {
  email: string;
}

// Deprecated: Use ResetPasswordDto
export interface ResetPasswordDTO {
  token: string;
  password: string;
  confirmPassword: string;
}

// Deprecated: Use ChangePasswordDto
export interface ChangePasswordDTO {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

// Deprecated: Use VerifyEmailDto
export interface VerifyEmailDTO {
  token: string;
}

export interface ResendVerificationDTO {
  email: string;
}

export interface OAuth2Provider {
  provider: 'google' | 'facebook' | 'twitter' | 'github' | 'apple';
  clientId: string;
  redirectUri: string;
  scope: string[];
}

export interface OAuth2Response {
  code: string;
  state: string;
  provider: string;
}

export interface TwoFactorAuthDTO {
  userId: string;
  code: string;
}

export interface TwoFactorSetupResponse {
  qrCode: string;
  secret: string;
  backupCodes: string[];
}

export interface AuthSession {
  id: string;
  userId: string;
  device: string;
  ipAddress: string;
  location?: string;
  userAgent: string;
  createdAt: string;
  lastActivityAt: string;
  expiresAt: string;
  isCurrent: boolean;
}

export interface Permission {
  id: string;
  name: string;
  description: string;
  resource: string;
  action: PermissionAction;
}

export enum PermissionAction {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
  MANAGE = 'manage',
}

export interface RolePermissions {
  role: UserRoleEnum;
  permissions: Permission[];
}

export interface AuthError {
  code: AuthErrorCode;
  message: string;
  details?: Record<string, unknown>;
}

export enum AuthErrorCode {
  INVALID_CREDENTIALS = 'invalid_credentials',
  USER_NOT_FOUND = 'user_not_found',
  USER_ALREADY_EXISTS = 'user_already_exists',
  EMAIL_NOT_VERIFIED = 'email_not_verified',
  ACCOUNT_DISABLED = 'account_disabled',
  ACCOUNT_LOCKED = 'account_locked',
  TOKEN_EXPIRED = 'token_expired',
  INVALID_TOKEN = 'invalid_token',
  SESSION_EXPIRED = 'session_expired',
  UNAUTHORIZED = 'unauthorized',
  FORBIDDEN = 'forbidden',
  TWO_FACTOR_REQUIRED = 'two_factor_required',
  INVALID_TWO_FACTOR_CODE = 'invalid_two_factor_code',
}

export interface LoginAttempt {
  id: string;
  userId?: string;
  email: string;
  ipAddress: string;
  userAgent: string;
  success: boolean;
  failureReason?: string;
  timestamp: string;
}

export interface AccountSecuritySettings {
  twoFactorEnabled: boolean;
  loginNotifications: boolean;
  trustedDevices: TrustedDevice[];
  activeSessions: AuthSession[];
  recentLoginAttempts: LoginAttempt[];
}

export interface TrustedDevice {
  id: string;
  name: string;
  deviceType: string;
  lastUsed: string;
  addedAt: string;
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

/**
 * Respuesta estándar de la API
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: ApiError;
}

/**
 * Error de API
 */
export interface ApiError {
  statusCode: number;
  message: string;
  error: string;
  details?: Record<string, unknown>;
}

/**
 * Respuesta de login/register exitoso
 */
export type LoginResponse = AuthResponse;
export type RegisterResponse = AuthResponse;

/**
 * Respuesta de refresh token
 */
export type RefreshTokenResponse = TokenPair;

/**
 * Respuesta de logout
 */
export interface LogoutResponse {
  message: string;
}

/**
 * Respuesta de cambio de contraseña
 */
export interface PasswordChangeResponse {
  message: string;
}

/**
 * Respuesta de solicitud de recuperación de contraseña
 */
export interface ForgotPasswordResponse {
  message: string;
}

/**
 * Respuesta de restablecimiento de contraseña
 */
export interface ResetPasswordResponse {
  message: string;
}

/**
 * Respuesta de verificación de email
 */
export interface EmailVerificationResponse {
  message: string;
}

/**
 * Respuesta de solicitud de verificación de email
 */
export interface RequestEmailVerificationResponse {
  message: string;
}

/**
 * Respuesta de obtener sesiones activas
 */
export type SessionsResponse = SessionInfo[];

/**
 * Respuesta de revocar sesión
 */
export interface RevokeSessionResponse {
  message: string;
}
