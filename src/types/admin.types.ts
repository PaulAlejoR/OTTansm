/**
 * Admin Types - TypeScript interfaces basadas en ADMIN.md
 * Tipos para el Panel de Control y Gestión de Administración
 */

// ============================================================================
// ENUMS
// ============================================================================

/**
 * Roles de administración
 */
export enum AdminRole {
  ADMIN = 'admin',
  SUPERADMIN = 'superadmin',
  MODERATOR = 'moderator',
}

/**
 * Estados de usuario
 */
export enum AdminUserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  BANNED = 'banned',
  DELETED = 'deleted',
}

/**
 * Severidad de logs de auditoría
 */
export enum AuditSeverity {
  DEBUG = 'debug',
  INFO = 'info',
  WARNING = 'warning',
  ERROR = 'error',
  CRITICAL = 'critical',
}

/**
 * Estado de auditoría
 */
export enum AuditStatus {
  SUCCESS = 'success',
  FAILURE = 'failure',
  PENDING = 'pending',
}

/**
 * Acciones de permisos
 */
export enum PermissionAction {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
  MANAGE = 'manage',
  ALL = '*',
}

/**
 * Niveles de rol de administración
 */
export enum RoleLevel {
  VIEWER = 'viewer',
  EDITOR = 'editor',
  MODERATOR = 'moderator',
  ADMIN = 'admin',
  SUPERADMIN = 'superadmin',
}

/**
 * Secciones del panel de administración
 */
export enum AdminSection {
  DASHBOARD = 'dashboard',
  USERS = 'users',
  CONTENT = 'content',
  ANALYTICS = 'analytics',
  SETTINGS = 'settings',
  MODERATION = 'moderation',
  REPORTS = 'reports',
  AUDIT_LOGS = 'audit_logs',
}

/**
 * Acciones de administración
 */
export enum AdminAction {
  VIEW = 'view',
  CREATE = 'create',
  EDIT = 'edit',
  DELETE = 'delete',
  APPROVE = 'approve',
  REJECT = 'reject',
  BAN = 'ban',
  UNBAN = 'unban',
  SUSPEND = 'suspend',
  RESTORE = 'restore',
}

// ============================================================================
// DASHBOARD & STATISTICS
// ============================================================================

/**
 * Estadísticas del dashboard de administración
 */
export interface DashboardStats {
  users: {
    total: number;
    active: number;
    newToday: number;
    newThisWeek: number;
  };
  videos: {
    total: number;
    published: number;
    processing: number;
    pendingReview: number;
  };
  channels: {
    total: number;
    active: number;
    verified: number;
  };
  revenue: {
    today: number;
    thisWeek: number;
    thisMonth: number;
  };
}

/**
 * Estadísticas detalladas del sistema
 */
export interface SystemStats {
  period: 'day' | 'week' | 'month' | 'year' | 'all';
  users: {
    total: number;
    newUsers: number;
    activeUsers: number;
    byStatus: {
      active: number;
      inactive: number;
      suspended: number;
      banned: number;
    };
  };
  content: {
    videos: number;
    channels: number;
    comments: number;
    playlists: number;
  };
  engagement: {
    totalViews: number;
    totalLikes: number;
    totalComments: number;
    avgWatchTime: number;
  };
}

// ============================================================================
// ADMIN DTOs (Data Transfer Objects)
// ============================================================================

/**
 * DTO para crear un nuevo administrador
 */
export interface CreateAdminDto {
  email: string;
  username: string;
  password: string;
  firstName?: string;
  lastName?: string;
  role: AdminRole;
  roleIds?: string[];
  permissionIds?: string[];
}

/**
 * DTO para promover usuario a administrador
 */
export interface PromoteUserDto {
  userId: string;
  role: AdminRole;
  reason?: string;
}

/**
 * DTO para degradar administrador
 */
export interface DemoteAdminDto {
  reason?: string;
}

/**
 * Query params para listar administradores
 */
export interface AdminQueryDto {
  page?: number;
  limit?: number;
  search?: string;
  role?: AdminRole;
  status?: AdminUserStatus;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// ============================================================================
// USER MANAGEMENT DTOs
// ============================================================================

/**
 * DTO para actualizar estado de usuario
 */
export interface UpdateUserStatusDto {
  status: AdminUserStatus;
  isBlocked?: boolean;
  reason?: string;
}

/**
 * DTO para banear usuario
 */
export interface BanUserDto {
  reason: string;
  durationDays?: number | null;
}

/**
 * DTO para desbanear usuario
 */
export interface UnbanUserDto {
  reason?: string;
}

/**
 * DTO para suspender usuario
 */
export interface SuspendUserDto {
  reason: string;
  durationHours?: number;
}

// ============================================================================
// ROLE DTOs
// ============================================================================

/**
 * DTO para crear rol
 */
export interface CreateRoleDto {
  name: string;
  displayName: string;
  description?: string;
  priority?: number;
  permissionIds?: string[];
}

/**
 * DTO para actualizar rol
 */
export interface UpdateRoleDto {
  name?: string;
  displayName?: string;
  description?: string;
  priority?: number;
  permissionIds?: string[];
}

/**
 * DTO para asignar rol
 */
export interface AssignRoleDto {
  userId: string;
  roleId: string;
  expiresAt?: string;
}

// ============================================================================
// PERMISSION DTOs
// ============================================================================

/**
 * DTO para crear permiso
 */
export interface CreatePermissionDto {
  name: string;
  displayName: string;
  description?: string;
  category: string;
  resource: string;
  action: PermissionAction;
}

/**
 * DTO para asignar permiso
 */
export interface AssignPermissionDto {
  userId: string;
  permissionId: string;
  expiresAt?: string;
}

// ============================================================================
// AUDIT LOG DTOs
// ============================================================================

/**
 * Query params para logs de auditoría
 */
export interface AuditLogQueryDto {
  page?: number;
  limit?: number;
  userId?: string;
  action?: string;
  resourceType?: string;
  severity?: AuditSeverity;
  startDate?: string;
  endDate?: string;
}

// ============================================================================
// RESPONSE TYPES
// ============================================================================

/**
 * Administrador
 */
export interface Admin {
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  role: AdminRole;
  status: AdminUserStatus;
  isActive: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt?: string;
}

/**
 * Usuario administrado (vista detallada)
 */
export interface AdminUser {
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  avatarUrl?: string;
  role: string;
  status: AdminUserStatus;
  isActive: boolean;
  emailVerified: boolean;
  phoneNumber?: string;
  phoneVerified: boolean;
  createdAt: string;
  lastLoginAt?: string;
  stats?: {
    videosCount: number;
    channelsCount: number;
    subscribersCount: number;
    totalViews: number;
  };
}

/**
 * Usuario promovido
 */
export interface PromotedUser {
  id: string;
  email: string;
  username: string;
  role: AdminRole;
  previousRole: string;
  promotedAt: string;
  promotedBy: string;
}

/**
 * Rol
 */
export interface Role {
  id: string;
  name: string;
  displayName: string;
  description?: string;
  priority: number;
  isSystem?: boolean;
  usersCount?: number;
  permissionsCount?: number;
  permissions?: Permission[];
  createdAt: string;
  updatedAt?: string;
}

/**
 * Permiso
 */
export interface Permission {
  id: string;
  name: string;
  displayName: string;
  description?: string;
  category: string;
  resource: string;
  action: PermissionAction;
  isSystem?: boolean;
  createdAt?: string;
}

/**
 * Permisos de usuario
 */
export interface UserPermissions {
  userId: string;
  role: string;
  roles: Array<{
    id: string;
    name: string;
    displayName: string;
  }>;
  permissions: Array<{
    id: string;
    name: string;
    displayName: string;
    category: string;
  }>;
  effectivePermissions: string[];
}

/**
 * Permisos agrupados por categoría
 */
export interface GroupedPermissions {
  [category: string]: Permission[];
}

/**
 * Log de auditoría
 */
export interface AuditLog {
  id: string;
  userId?: string;
  action: string;
  resourceType: string;
  resourceId?: string;
  severity: AuditSeverity;
  description?: string;
  metadata?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  changesBefore?: Record<string, unknown>;
  changesAfter?: Record<string, unknown>;
  status: AuditStatus;
  errorMessage?: string;
  createdAt: string;
  user?: {
    id: string;
    username: string;
    email: string;
  };
}

// ============================================================================
// PAGINATED RESPONSES
// ============================================================================

/**
 * Metadatos de paginación
 */
export interface PaginatedMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Respuesta paginada de administradores
 */
export interface PaginatedAdminsResponse {
  data: Admin[];
  meta: PaginatedMeta;
}

/**
 * Respuesta paginada de usuarios administrados
 */
export interface PaginatedAdminUsersResponse {
  data: AdminUser[];
  meta: PaginatedMeta;
}

/**
 * Respuesta paginada de roles
 */
export interface PaginatedRolesResponse {
  data: Role[];
  meta?: PaginatedMeta;
}

/**
 * Respuesta paginada de permisos
 */
export interface PaginatedPermissionsResponse {
  data: Permission[];
  meta?: PaginatedMeta;
}

/**
 * Respuesta paginada de logs de auditoría
 */
export interface PaginatedAuditLogsResponse {
  data: AuditLog[];
  meta: PaginatedMeta;
}

// ============================================================================
// EVENT TYPES
// ============================================================================

/**
 * Tipos de eventos del sistema de administración
 */
export type AdminEventType =
  | 'admin.created'
  | 'admin.role.changed'
  | 'user.banned'
  | 'user.unbanned'
  | 'user.suspended'
  | 'role.created'
  | 'role.assigned'
  | 'permission.assigned';

/**
 * Evento de administración
 */
export interface AdminEvent {
  type: AdminEventType;
  timestamp: string;
  data: Record<string, unknown>;
}

// ============================================================================
// SYSTEM TYPES
// ============================================================================

/**
 * Estado de salud del sistema
 */
export interface SystemHealth {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp?: string;
  services?: {
    name: string;
    status: 'up' | 'down' | 'degraded';
    latency?: number;
    message?: string;
  }[];
  database?: {
    connected: boolean;
    latency?: number;
  };
  cache?: {
    connected: boolean;
    hitRate?: number;
  };
  storage?: {
    available: boolean;
    usedPercent?: number;
  };
}

/**
 * Métricas del sistema
 */
export interface SystemMetrics {
  cpu?: {
    usage: number;
    cores?: number;
  };
  memory?: {
    used: number;
    total: number;
    usagePercent: number;
  };
  disk?: {
    used: number;
    total: number;
    usagePercent: number;
  };
  network?: {
    bytesIn?: number;
    bytesOut?: number;
    requestsPerSecond?: number;
  };
  uptime?: number;
  timestamp?: string;
}

/**
 * Configuración del administrador
 */
export interface AdminSettings {
  id?: string;
  userId?: string;
  theme?: 'light' | 'dark' | 'system';
  language?: string;
  timezone?: string;
  notifications?: {
    email?: boolean;
    push?: boolean;
    sms?: boolean;
  };
  dashboard?: {
    defaultView?: string;
    refreshInterval?: number;
    widgets?: string[];
  };
  security?: {
    twoFactorEnabled?: boolean;
    sessionTimeout?: number;
    ipWhitelist?: string[];
  };
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Notificación del administrador
 */
export interface AdminNotification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message?: string;
  read?: boolean;
  actionUrl?: string;
  actionLabel?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
  expiresAt?: string;
}

// ============================================================================
// ERROR TYPES
// ============================================================================

/**
 * Códigos de error de administración
 */
export type AdminErrorCode =
  | 'ADMIN_NOT_FOUND'
  | 'USER_NOT_FOUND'
  | 'ROLE_NOT_FOUND'
  | 'PERMISSION_NOT_FOUND'
  | 'EMAIL_ALREADY_EXISTS'
  | 'USERNAME_ALREADY_EXISTS'
  | 'ROLE_ALREADY_ASSIGNED'
  | 'CANNOT_DEMOTE_SELF'
  | 'CANNOT_BAN_ADMIN'
  | 'INSUFFICIENT_PERMISSIONS'
  | 'ROLE_IN_USE';

/**
 * Error de administración
 */
export interface AdminError {
  code: AdminErrorCode;
  message: string;
  details?: Record<string, unknown>;
}

// ============================================================================
// TYPE ALIASES FOR COMPATIBILITY
// ============================================================================

/**
 * Admin permission (alias for Permission)
 */
export type AdminPermission = Permission;

/**
 * Admin dashboard stats (alias for DashboardStats)
 */
export type AdminDashboardStats = DashboardStats;
