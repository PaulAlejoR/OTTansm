/**
 * User Types - TypeScript interfaces basadas en USER.md
 * Estos tipos corresponden a los modelos del backend
 */

// ============================================================================
// ENUMS
// ============================================================================

export enum UserRole {
  USER = 'user',
  CREATOR = 'creator',
  MODERATOR = 'moderator',
  ADMIN = 'admin',
  SUPERADMIN = 'superadmin',
  PREMIUM = 'premium',
}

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

export enum PermissionAction {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
  MANAGE = 'manage',
  ALL = 'all',
}

// ============================================================================
// DTOs (Data Transfer Objects) - Request Bodies
// ============================================================================

/**
 * DTO para crear un nuevo usuario (Admin)
 */
export interface CreateUserDto {
  email: string;
  username: string;
  password: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  role?: UserRole;
}

/**
 * DTO para actualizar usuario
 */
export interface UpdateUserDto {
  firstName?: string;
  lastName?: string;
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
  coverImageUrl?: string;
  phone?: string; // Alias for phoneNumber
  phoneNumber?: string;
  dateOfBirth?: string;
  gender?: Gender;
  country?: string;
  language?: string;
  timezone?: string;
}

/**
 * DTO para actualizar perfil público
 */
export interface UpdateProfileDto {
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
  coverImageUrl?: string;
  website?: string;
  socialLinks?: {
    twitter?: string;
    instagram?: string;
    youtube?: string;
    tiktok?: string;
  };
}

/**
 * DTO para actualizar preferencias
 */
export interface UpdatePreferencesDto {
  language?: string;
  timezone?: string;
  theme?: 'light' | 'dark' | 'system';
  notifications?: {
    email?: boolean;
    push?: boolean;
    sms?: boolean;
  };
  privacy?: {
    showOnlineStatus?: boolean;
    allowMessages?: boolean;
    profileVisibility?: 'public' | 'private' | 'friends';
    showWatchHistory?: boolean;
    showPlaylists?: boolean;
  };
  contentPreferences?: {
    autoplay?: boolean;
    quality?: 'auto' | '360p' | '480p' | '720p' | '1080p' | '4k';
    subtitles?: boolean;
  };
  playback?: {
    autoplay?: boolean;
    quality?: string;
    subtitles?: boolean;
  };
}

/**
 * DTO para actualizar estado del usuario (Admin)
 */
export interface UpdateUserStatusDto {
  status: UserStatus;
  reason?: string;
}

/**
 * DTO para consulta de usuarios con paginación y filtros
 */
export interface UserQueryDto {
  page?: number;
  limit?: number;
  sortBy?: 'username' | 'email' | 'createdAt' | 'lastLoginAt';
  sortOrder?: 'asc' | 'desc';
  status?: UserStatus;
  role?: UserRole;
  isVerified?: boolean;
  isPremium?: boolean;
  isActive?: boolean;
  search?: string;
}

/**
 * DTO para banear usuario
 */
export interface BanUserDto {
  reason: string;
  duration?: string;
  permanent?: boolean;
  notifyUser?: boolean;
}

/**
 * DTO para suspender usuario
 */
export interface SuspendUserDto {
  reason: string;
  duration?: string;
  durationDays?: number;
  notifyUser?: boolean;
}

/**
 * DTO para asignar rol
 */
export interface AssignRoleDto {
  userId: string;
  roleId: string;
  expiresAt?: string;
}

/**
 * DTO para asignar permiso
 */
export interface AssignPermissionDto {
  userId: string;
  permissionId: string;
  expiresAt?: string;
}

/**
 * DTO para crear rol
 */
export interface CreateRoleDto {
  name: string;
  displayName: string;
  description?: string;
  priority?: number;
}

/**
 * DTO para actualizar rol
 */
export interface UpdateRoleDto {
  displayName?: string;
  description?: string;
  priority?: number;
}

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

// ============================================================================
// Response Types
// ============================================================================

/**
 * Usuario completo
 */
export interface User {
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
  coverImageUrl?: string;
  phone?: string;
  phoneNumber?: string;
  phoneVerified: boolean;
  dateOfBirth?: string;
  gender?: Gender;
  country?: string;
  language?: string;
  timezone?: string;
  status: UserStatus;
  role: UserRole;
  isActive: boolean;
  isBlocked: boolean;
  blockedAt?: string;
  blockedReason?: string;
  emailVerified: boolean;
  emailVerifiedAt?: string;
  isEmailVerified: boolean;
  isVerified: boolean;
  verifiedAt?: string;
  isPremium: boolean;
  premiumUntil?: string;
  subscriptionTier: SubscriptionTier;
  subscriptionUntil?: string;
  twoFactorEnabled: boolean;
  passwordChangedAt?: string;
  lastLoginAt?: string;
  lastLoginIp?: string;
  lastActivity?: string;
  failedLoginAttempts: number;
  lockedUntil?: string;
  googleId?: string;
  facebookId?: string;
  appleId?: string;
  preferences?: UserPreferences;
  permissions?: UserPermission[];
  recentActivity?: UserActivity[];
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}

/**
 * Actividad del usuario
 */
export interface UserActivity {
  id: string;
  type: 'video' | 'comment' | 'like' | 'follow' | 'playlist';
  action: string;
  content: string;
  time: string;
  createdAt: string;
}

/**
 * Usuario resumido (para listas)
 */
export interface UserSummary {
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  avatarUrl?: string;
  role: UserRole;
  status: UserStatus;
  isVerified: boolean;
  isPremium: boolean;
  isActive: boolean;
  lastLoginAt?: string;
  createdAt: string;
}

/**
 * Preferencias del usuario
 */
export interface UserPreferences {
  theme?: 'light' | 'dark' | 'auto';
  language?: string;
  notifications?: {
    email?: boolean;
    push?: boolean;
    sms?: boolean;
  };
  privacy?: {
    showEmail?: boolean;
    showActivity?: boolean;
    profileVisibility?: 'public' | 'private' | 'friends';
    showWatchHistory?: boolean;
    showPlaylists?: boolean;
  };
  playback?: {
    autoplay?: boolean;
    quality?: string;
  };
}

/**
 * Estadísticas del usuario
 */
export interface UserStats {
  // Estadísticas principales
  videosWatched?: number;
  commentsCount?: number;
  likesGiven?: number;
  watchTimeHours?: number;
  // Estructura detallada
  videos: {
    total: number;
    published: number;
    drafts: number;
    totalViews: number;
    totalLikes: number;
  };
  followers: number;
  following: number;
  playlists: number;
  comments: number;
  watchHistory: number;
  subscriptionTier: SubscriptionTier;
  memberSince: string;
}

/**
 * Rol
 */
export interface Role {
  id: string;
  name: string;
  displayName: string;
  description?: string;
  isSystem: boolean;
  isActive?: boolean;
  priority: number;
  permissions?: Permission[];
  usersCount?: number;
  createdAt: string;
  updatedAt: string;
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
  isSystem: boolean;
  roles?: Role[] | string[];
  createdAt: string;
}

/**
 * Asignación de rol a usuario
 */
export interface UserRoleAssignment {
  id: string;
  role: Role;
  assignedAt: string;
  expiresAt?: string;
  assignedBy?: UserSummary;
}

/**
 * Permiso de usuario
 */
export interface UserPermission {
  id: string;
  permission: Permission;
  assignedAt: string;
  expiresAt?: string;
  assignedBy?: UserSummary;
}

/**
 * Permisos del usuario (roles + permisos directos)
 */
export interface UserPermissions {
  roles: UserRoleAssignment[];
  permissions: UserPermission[];
}

/**
 * Seguidor/Seguido
 */
export interface UserFollow {
  id: string;
  username: string;
  displayName?: string;
  avatarUrl?: string;
  isVerified: boolean;
  followedAt: string;
}

/**
 * Usuario bloqueado
 */
export interface BlockedUser {
  id: string;
  username: string;
  displayName?: string;
  avatarUrl?: string;
  reason?: string;
  blockedAt: string;
}

/**
 * Log de auditoría
 */
export interface AuditLog {
  id: string;
  action: string;
  userId?: string;
  username?: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

/**
 * Dashboard del administrador
 */
export interface AdminDashboard {
  users: {
    total: number;
    active: number;
    new24h: number;
    new7d: number;
  };
  videos: {
    total: number;
    published: number;
    processing: number;
    new24h: number;
  };
  revenue?: {
    today: number;
    week: number;
    month: number;
  };
  subscriptions: {
    active: number;
    premium: number;
    pro: number;
  };
}

// ============================================================================
// Paginated Responses
// ============================================================================

export interface PaginatedMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginatedUsersResponse {
  data: UserSummary[];
  meta: PaginatedMeta;
}

export interface PaginatedRolesResponse {
  data: Role[];
  meta?: PaginatedMeta;
}

export interface PaginatedPermissionsResponse {
  data: Permission[];
  meta?: PaginatedMeta;
}

export interface PaginatedFollowersResponse {
  data: UserFollow[];
  meta: PaginatedMeta;
}

export interface PaginatedBlockedUsersResponse {
  data: BlockedUser[];
  meta: PaginatedMeta;
}

export interface PaginatedAuditLogsResponse {
  data: AuditLog[];
  meta: PaginatedMeta;
}

export interface GroupedPermissions {
  [category: string]: Permission[];
}
