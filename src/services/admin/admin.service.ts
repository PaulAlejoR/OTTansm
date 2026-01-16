/**
 * Admin Service
 * Capa de servicio para operaciones de administración
 * Proporciona lógica de negocio y caché sobre la API
 */

import { adminApi } from './admin.api';
import type {
  DashboardStats,
  SystemStats,
  Admin,
  AdminUser,
  PromotedUser,
  Role,
  Permission,
  UserPermissions,
  GroupedPermissions,
  AuditLog,
  CreateAdminDto,
  PromoteUserDto,
  AdminQueryDto,
  UpdateUserStatusDto,
  BanUserDto,
  UnbanUserDto,
  SuspendUserDto,
  CreateRoleDto,
  UpdateRoleDto,
  AssignRoleDto,
  CreatePermissionDto,
  AssignPermissionDto,
  AuditLogQueryDto,
  PaginatedAdminsResponse,
  PaginatedAdminUsersResponse,
  PaginatedAuditLogsResponse,
  AdminRole,
  AdminUserStatus,
} from '@/types/admin.types';

/**
 * Caché simple en memoria
 */
const cache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutos

function getCached<T>(key: string): T | null {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data as T;
  }
  cache.delete(key);
  return null;
}

function setCache<T>(key: string, data: T): void {
  cache.set(key, { data, timestamp: Date.now() });
}

function invalidateCache(pattern?: string): void {
  if (!pattern) {
    cache.clear();
    return;
  }
  for (const key of cache.keys()) {
    if (key.includes(pattern)) {
      cache.delete(key);
    }
  }
}

/**
 * Admin Service
 */
export class AdminService {
  // ==========================================================================
  // DASHBOARD Y ESTADÍSTICAS
  // ==========================================================================

  /**
   * Obtener estadísticas del dashboard
   */
  async getDashboard(forceRefresh = false): Promise<DashboardStats> {
    const cacheKey = 'dashboard';
    if (!forceRefresh) {
      const cached = getCached<DashboardStats>(cacheKey);
      if (cached) return cached;
    }

    const data = await adminApi.getDashboard();
    setCache(cacheKey, data);
    return data;
  }

  /**
   * Obtener estadísticas del sistema
   */
  async getStats(
    period: 'day' | 'week' | 'month' | 'year' | 'all' = 'month',
    forceRefresh = false
  ): Promise<SystemStats> {
    const cacheKey = `stats_${period}`;
    if (!forceRefresh) {
      const cached = getCached<SystemStats>(cacheKey);
      if (cached) return cached;
    }

    const data = await adminApi.getStats(period);
    setCache(cacheKey, data);
    return data;
  }

  // ==========================================================================
  // GESTIÓN DE ADMINISTRADORES
  // ==========================================================================

  /**
   * Crear nuevo administrador
   */
  async createAdmin(data: CreateAdminDto): Promise<Admin> {
    const admin = await adminApi.createAdmin(data);
    invalidateCache('admins');
    return admin;
  }

  /**
   * Promover usuario a administrador
   */
  async promoteUser(data: PromoteUserDto): Promise<PromotedUser> {
    const promoted = await adminApi.promoteUser(data);
    invalidateCache('admins');
    invalidateCache('users');
    return promoted;
  }

  /**
   * Degradar administrador
   */
  async demoteAdmin(userId: string, reason?: string): Promise<void> {
    await adminApi.demoteAdmin(userId, reason);
    invalidateCache('admins');
    invalidateCache('users');
  }

  /**
   * Listar administradores
   */
  async getAdmins(params?: AdminQueryDto): Promise<PaginatedAdminsResponse> {
    return adminApi.getAdmins(params);
  }

  // ==========================================================================
  // GESTIÓN DE USUARIOS
  // ==========================================================================

  /**
   * Listar usuarios
   */
  async getUsers(params?: AdminQueryDto): Promise<PaginatedAdminUsersResponse> {
    return adminApi.getUsers(params);
  }

  /**
   * Obtener usuario por ID
   */
  async getUser(userId: string): Promise<AdminUser> {
    const cacheKey = `user_${userId}`;
    const cached = getCached<AdminUser>(cacheKey);
    if (cached) return cached;

    const user = await adminApi.getUser(userId);
    setCache(cacheKey, user);
    return user;
  }

  /**
   * Actualizar estado de usuario
   */
  async updateUserStatus(userId: string, status: AdminUserStatus, reason?: string): Promise<AdminUser> {
    const data: UpdateUserStatusDto = { status, reason };
    const user = await adminApi.updateUserStatus(userId, data);
    invalidateCache(`user_${userId}`);
    return user;
  }

  /**
   * Banear usuario
   */
  async banUser(userId: string, reason: string, durationDays?: number): Promise<AdminUser> {
    const data: BanUserDto = { reason, durationDays };
    const user = await adminApi.banUser(userId, data);
    invalidateCache(`user_${userId}`);
    return user;
  }

  /**
   * Banear permanentemente
   */
  async permanentBan(userId: string, reason: string): Promise<AdminUser> {
    return this.banUser(userId, reason, null as unknown as number);
  }

  /**
   * Desbanear usuario
   */
  async unbanUser(userId: string, reason?: string): Promise<AdminUser> {
    const data: UnbanUserDto = { reason };
    const user = await adminApi.unbanUser(userId, data);
    invalidateCache(`user_${userId}`);
    return user;
  }

  /**
   * Suspender usuario temporalmente
   */
  async suspendUser(userId: string, reason: string, durationHours = 24): Promise<AdminUser> {
    const data: SuspendUserDto = { reason, durationHours };
    const user = await adminApi.suspendUser(userId, data);
    invalidateCache(`user_${userId}`);
    return user;
  }

  /**
   * Eliminar usuario (soft delete)
   */
  async deleteUser(userId: string): Promise<void> {
    await adminApi.deleteUser(userId, false);
    invalidateCache(`user_${userId}`);
    invalidateCache('users');
  }

  /**
   * Eliminar usuario permanentemente (hard delete)
   */
  async hardDeleteUser(userId: string): Promise<void> {
    await adminApi.deleteUser(userId, true);
    invalidateCache(`user_${userId}`);
    invalidateCache('users');
  }

  /**
   * Obtener permisos de usuario
   */
  async getUserPermissions(userId: string): Promise<UserPermissions> {
    return adminApi.getUserPermissions(userId);
  }

  // ==========================================================================
  // GESTIÓN DE ROLES
  // ==========================================================================

  /**
   * Crear rol
   */
  async createRole(data: CreateRoleDto): Promise<Role> {
    const role = await adminApi.createRole(data);
    invalidateCache('roles');
    return role;
  }

  /**
   * Listar roles
   */
  async getRoles(forceRefresh = false): Promise<Role[]> {
    const cacheKey = 'roles';
    if (!forceRefresh) {
      const cached = getCached<Role[]>(cacheKey);
      if (cached) return cached;
    }

    const roles = await adminApi.getRoles();
    setCache(cacheKey, roles);
    return roles;
  }

  /**
   * Obtener rol por ID
   */
  async getRole(roleId: string): Promise<Role> {
    return adminApi.getRole(roleId);
  }

  /**
   * Actualizar rol
   */
  async updateRole(roleId: string, data: UpdateRoleDto): Promise<Role> {
    const role = await adminApi.updateRole(roleId, data);
    invalidateCache('roles');
    return role;
  }

  /**
   * Eliminar rol
   */
  async deleteRole(roleId: string): Promise<void> {
    await adminApi.deleteRole(roleId);
    invalidateCache('roles');
  }

  /**
   * Asignar rol a usuario
   */
  async assignRole(userId: string, roleId: string, expiresAt?: string): Promise<void> {
    const data: AssignRoleDto = { userId, roleId, expiresAt };
    await adminApi.assignRole(data);
    invalidateCache(`user_${userId}`);
  }

  /**
   * Revocar rol de usuario
   */
  async revokeRole(roleId: string, userId: string): Promise<void> {
    await adminApi.revokeRole(roleId, userId);
    invalidateCache(`user_${userId}`);
  }

  // ==========================================================================
  // GESTIÓN DE PERMISOS
  // ==========================================================================

  /**
   * Crear permiso
   */
  async createPermission(data: CreatePermissionDto): Promise<Permission> {
    const permission = await adminApi.createPermission(data);
    invalidateCache('permissions');
    return permission;
  }

  /**
   * Listar permisos
   */
  async getPermissions(forceRefresh = false): Promise<Permission[]> {
    const cacheKey = 'permissions';
    if (!forceRefresh) {
      const cached = getCached<Permission[]>(cacheKey);
      if (cached) return cached;
    }

    const permissions = await adminApi.getPermissions();
    setCache(cacheKey, permissions);
    return permissions;
  }

  /**
   * Obtener permisos agrupados
   */
  async getPermissionsGrouped(forceRefresh = false): Promise<GroupedPermissions> {
    const cacheKey = 'permissions_grouped';
    if (!forceRefresh) {
      const cached = getCached<GroupedPermissions>(cacheKey);
      if (cached) return cached;
    }

    const permissions = await adminApi.getPermissionsGrouped();
    setCache(cacheKey, permissions);
    return permissions;
  }

  /**
   * Asignar permiso a usuario
   */
  async assignPermission(userId: string, permissionId: string, expiresAt?: string): Promise<void> {
    const data: AssignPermissionDto = { userId, permissionId, expiresAt };
    await adminApi.assignPermission(data);
    invalidateCache(`user_${userId}`);
  }

  /**
   * Revocar permiso de usuario
   */
  async revokePermission(permissionId: string, userId: string): Promise<void> {
    await adminApi.revokePermission(permissionId, userId);
    invalidateCache(`user_${userId}`);
  }

  // ==========================================================================
  // LOGS DE AUDITORÍA
  // ==========================================================================

  /**
   * Obtener logs de auditoría
   */
  async getAuditLogs(params?: AuditLogQueryDto): Promise<PaginatedAuditLogsResponse> {
    return adminApi.getAuditLogs(params);
  }

  /**
   * Obtener logs de un usuario específico
   */
  async getUserAuditLogs(
    userId: string,
    params?: Omit<AuditLogQueryDto, 'userId'>
  ): Promise<PaginatedAuditLogsResponse> {
    return adminApi.getAuditLogs({ ...params, userId });
  }

  /**
   * Obtener logs por acción
   */
  async getAuditLogsByAction(
    action: string,
    params?: Omit<AuditLogQueryDto, 'action'>
  ): Promise<PaginatedAuditLogsResponse> {
    return adminApi.getAuditLogs({ ...params, action });
  }

  /**
   * Obtener logs en rango de fechas
   */
  async getAuditLogsByDateRange(
    startDate: Date,
    endDate: Date,
    params?: Omit<AuditLogQueryDto, 'startDate' | 'endDate'>
  ): Promise<PaginatedAuditLogsResponse> {
    return adminApi.getAuditLogs({
      ...params,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
    });
  }

  // ==========================================================================
  // UTILIDADES
  // ==========================================================================

  /**
   * Verificar si usuario tiene rol de admin
   */
  isAdmin(role: string): boolean {
    return ['admin', 'superadmin', 'moderator'].includes(role.toLowerCase());
  }

  /**
   * Verificar si es superadmin
   */
  isSuperAdmin(role: string): boolean {
    return role.toLowerCase() === 'superadmin';
  }

  /**
   * Verificar permisos del usuario actual
   */
  async canPerformAction(userId: string, action: string): Promise<boolean> {
    try {
      const permissions = await this.getUserPermissions(userId);
      return permissions.effectivePermissions.includes(action);
    } catch {
      return false;
    }
  }

  /**
   * Limpiar caché
   */
  clearCache(): void {
    invalidateCache();
  }
}

// Instancia singleton del servicio
export const adminService = new AdminService();

export default adminService;
