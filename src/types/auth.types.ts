// Authentication & Authorization Types

export interface AuthUser {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatar: string;
  role: UserRole;
  isVerified: boolean;
  token: string;
  refreshToken: string;
  expiresAt: string;
}

// UserRole is exported from user.types
import type { UserRole } from './entities/user.types';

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

export interface ForgotPasswordDTO {
  email: string;
}

export interface ResetPasswordDTO {
  token: string;
  password: string;
  confirmPassword: string;
}

export interface ChangePasswordDTO {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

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
  role: UserRole;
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
