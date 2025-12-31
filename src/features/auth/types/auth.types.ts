// Auth feature types

import type { User, UserRole } from '@/types/entities/user.types';
import type { AuthTokens } from '@/types/auth.types';

// Login/Register
export interface LoginFormData {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  username: string;
  firstName?: string;
  lastName?: string;
  acceptTerms: boolean;
  newsletter?: boolean;
}

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
  requiresTwoFactor?: boolean;
  twoFactorToken?: string;
}

export interface RegisterResponse {
  user: User;
  tokens: AuthTokens;
  requiresEmailVerification: boolean;
}

// Two-factor authentication
export interface TwoFactorSetup {
  secret: string;
  qrCode: string;
  backupCodes: string[];
}

export interface TwoFactorVerify {
  code: string;
  token?: string;
}

export interface TwoFactorResponse {
  user: User;
  tokens: AuthTokens;
}

// Password reset
export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
  confirmPassword: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

// Email verification
export interface VerifyEmailRequest {
  token: string;
}

export interface ResendVerificationRequest {
  email: string;
}

// OAuth
export interface OAuthProvider {
  name: string;
  id: 'google' | 'facebook' | 'twitter' | 'github' | 'apple';
  icon: string;
  enabled: boolean;
}

export interface OAuthLoginRequest {
  provider: OAuthProvider['id'];
  code: string;
  redirectUri: string;
  state?: string;
}

export interface OAuthConnectRequest {
  provider: OAuthProvider['id'];
  code: string;
  redirectUri: string;
}

export interface OAuthDisconnectRequest {
  provider: OAuthProvider['id'];
}

// Session management
export interface SessionInfo {
  id: string;
  userId: string;
  device: string;
  browser: string;
  os: string;
  ipAddress: string;
  location?: {
    country: string;
    city: string;
  };
  isCurrent: boolean;
  lastActive: Date;
  createdAt: Date;
  expiresAt: Date;
}

export interface RevokeSessionRequest {
  sessionId: string;
}

export interface RevokeAllSessionsRequest {
  exceptCurrent?: boolean;
}

// Auth state
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  tokens: AuthTokens | null;
  loading: boolean;
  error: string | null;
  requiresTwoFactor: boolean;
  twoFactorToken: string | null;
}

export interface AuthContextValue extends AuthState {
  login: (data: LoginFormData) => Promise<void>;
  register: (data: RegisterFormData) => Promise<void>;
  logout: () => Promise<void>;
  verifyTwoFactor: (data: TwoFactorVerify) => Promise<void>;
  refreshToken: () => Promise<void>;
  updateUser: (user: Partial<User>) => void;
  checkAuth: () => Promise<void>;
}

// Auth errors
export enum AuthErrorCode {
  INVALID_CREDENTIALS = 'invalid_credentials',
  EMAIL_ALREADY_EXISTS = 'email_already_exists',
  WEAK_PASSWORD = 'weak_password',
  INVALID_TOKEN = 'invalid_token',
  TOKEN_EXPIRED = 'token_expired',
  EMAIL_NOT_VERIFIED = 'email_not_verified',
  ACCOUNT_DISABLED = 'account_disabled',
  ACCOUNT_SUSPENDED = 'account_suspended',
  TOO_MANY_ATTEMPTS = 'too_many_attempts',
  TWO_FACTOR_REQUIRED = 'two_factor_required',
  INVALID_TWO_FACTOR_CODE = 'invalid_two_factor_code',
  SESSION_EXPIRED = 'session_expired',
  UNAUTHORIZED = 'unauthorized',
}

export interface AuthError {
  code: AuthErrorCode;
  message: string;
  details?: Record<string, unknown>;
}

// Auth validation
export interface PasswordRequirements {
  minLength: number;
  requireUppercase: boolean;
  requireLowercase: boolean;
  requireNumbers: boolean;
  requireSpecialChars: boolean;
}

export interface PasswordValidation {
  isValid: boolean;
  errors: string[];
  strength: 'weak' | 'medium' | 'strong' | 'very-strong';
  score: number;
}

// Auth events
export type AuthEventType =
  | 'login'
  | 'logout'
  | 'register'
  | 'password_reset'
  | 'email_verified'
  | 'two_factor_enabled'
  | 'two_factor_disabled'
  | 'session_revoked'
  | 'oauth_connected'
  | 'oauth_disconnected';

export interface AuthEvent {
  type: AuthEventType;
  timestamp: Date;
  ipAddress: string;
  userAgent: string;
  location?: {
    country: string;
    city: string;
  };
  metadata?: Record<string, unknown>;
}

// Auth permissions
export interface Permission {
  resource: string;
  action: 'create' | 'read' | 'update' | 'delete' | 'manage';
}

export interface RolePermissions {
  role: UserRole;
  permissions: Permission[];
}

export interface CheckPermissionRequest {
  resource: string;
  action: Permission['action'];
}

// Social auth
export interface SocialProfile {
  provider: OAuthProvider['id'];
  providerId: string;
  email: string;
  name: string;
  avatar?: string;
  isVerified: boolean;
  connectedAt: Date;
}

// Auth configuration
export interface AuthConfig {
  enableRegistration: boolean;
  enableEmailVerification: boolean;
  enableTwoFactor: boolean;
  enableOAuth: boolean;
  enabledOAuthProviders: OAuthProvider['id'][];
  sessionTimeout: number;
  tokenRefreshInterval: number;
  passwordRequirements: PasswordRequirements;
  maxLoginAttempts: number;
  loginAttemptWindow: number;
  accountLockDuration: number;
}
