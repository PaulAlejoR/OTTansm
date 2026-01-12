/**
 * Auth Context Types
 * Tipos para el contexto de autenticación
 */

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

/**
 * Estado del contexto de autenticación
 */
export interface AuthContextState {
  /** Usuario autenticado actual */
  user: AuthUserResponse | null;
  /** Si el usuario está autenticado */
  isAuthenticated: boolean;
  /** Si está cargando (inicializando o procesando) */
  isLoading: boolean;
  /** Error actual */
  error: string | null;
  /** Si la inicialización ha terminado */
  isInitialized: boolean;
}

/**
 * Acciones disponibles en el contexto
 */
export interface AuthContextActions {
  /** Iniciar sesión */
  login: (data: LoginDto) => Promise<void>;
  /** Registrar nuevo usuario */
  register: (data: RegisterDto) => Promise<void>;
  /** Cerrar sesión */
  logout: () => Promise<void>;
  /** Refrescar token de acceso */
  refreshToken: () => Promise<boolean>;
  /** Obtener usuario actual del servidor */
  refreshUser: () => Promise<void>;
  /** Cambiar contraseña */
  changePassword: (data: ChangePasswordDto) => Promise<void>;
  /** Solicitar restablecimiento de contraseña */
  forgotPassword: (data: ForgotPasswordDto) => Promise<void>;
  /** Restablecer contraseña con token */
  resetPassword: (data: ResetPasswordDto) => Promise<void>;
  /** Verificar email con token */
  verifyEmail: (data: VerifyEmailDto) => Promise<void>;
  /** Solicitar verificación de email */
  requestEmailVerification: (data: RequestEmailVerificationDto) => Promise<void>;
  /** Obtener sesiones activas */
  getSessions: () => Promise<SessionInfo[]>;
  /** Revocar sesión específica */
  revokeSession: (sessionId: string) => Promise<void>;
  /** Revocar todas las sesiones excepto la actual */
  revokeAllSessions: () => Promise<void>;
  /** Iniciar login con Google */
  loginWithGoogle: () => void;
  /** Iniciar login con Facebook */
  loginWithFacebook: () => void;
  /** Limpiar error actual */
  clearError: () => void;
  /** Actualizar usuario localmente */
  updateUser: (user: Partial<AuthUserResponse>) => void;
}

/**
 * Valor completo del contexto de autenticación
 */
export interface AuthContextValue extends AuthContextState, AuthContextActions {}

/**
 * Props del AuthProvider
 */
export interface AuthProviderProps {
  children: React.ReactNode;
  /** Callback cuando el usuario inicia sesión */
  onLogin?: (user: AuthUserResponse) => void;
  /** Callback cuando el usuario cierra sesión */
  onLogout?: () => void;
  /** Callback cuando hay un error de autenticación */
  onAuthError?: (error: string) => void;
}
