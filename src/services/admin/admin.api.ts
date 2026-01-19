/**
 * Admin API Service
 * Conecta con el backend de administración según ADMIN.md
 * Base URL: http://localhost:4000/api
 */

import { apiClient, ApiClient } from '@/lib/api/client';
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
  PaginatedRolesResponse,
  PaginatedPermissionsResponse,
  PaginatedAuditLogsResponse,
} from '@/types/admin.types';

// API Client configurado para el backend de administración
const adminApiClient = new ApiClient(
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'
);

/**
 * Configurar el token de autenticación en el cliente de admin
 */
function ensureAdminAuthToken(): void {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    if (token) {
      adminApiClient.setAuthToken(token);
      console.log('[AdminAPI] Token configurado:', token.substring(0, 20) + '...');
    } else {
      console.warn('[AdminAPI] No se encontró token en localStorage');
    }
  }
}

/**
 * Establecer token de autorización manualmente
 */
export function setAdminAuthToken(token: string): void {
  console.log('[AdminAPI] Estableciendo token manualmente');
  adminApiClient.setAuthToken(token);
  if (typeof window !== 'undefined') {
    localStorage.setItem('accessToken', token);
  }
}

/**
 * Remover token de autorización
 */
export function removeAdminAuthToken(): void {
  adminApiClient.removeAuthToken();
}

/**
 * Convierte params a Record para query strings
 */
function toQueryParams<T extends object>(
  params?: T
): Record<string, string | number | boolean | null | undefined> | undefined {
  if (!params) return undefined;

  const result: Record<string, string | number | boolean | null | undefined> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      result[key] = value.join(',');
    } else if (
      typeof value === 'string' ||
      typeof value === 'number' ||
      typeof value === 'boolean' ||
      value === null
    ) {
      result[key] = value;
    } else {
      result[key] = String(value);
    }
  }
  return result;
}

/**
 * Admin API Endpoints
 */
export const adminApi = {
  // ==========================================================================
  // DASHBOARD Y ESTADÍSTICAS
  // ==========================================================================

  /**
   * Obtener estadísticas del dashboard de administración
   * GET /admin/dashboard
   * Roles: admin, superadmin
   */
  async getDashboard(): Promise<DashboardStats> {
    ensureAdminAuthToken();
    const response = await adminApiClient.get<DashboardStats>('/admin/dashboard');
    return response as unknown as DashboardStats;
  },

  /**
   * Obtener estadísticas detalladas del sistema
   * GET /admin/stats
   * Roles: admin, superadmin
   */
  async getStats(period?: 'day' | 'week' | 'month' | 'year' | 'all'): Promise<SystemStats> {
    ensureAdminAuthToken();
    const response = await adminApiClient.get<SystemStats>(
      '/admin/stats',
      period ? { period } : undefined
    );
    return response as unknown as SystemStats;
  },

  // ==========================================================================
  // GESTIÓN DE ADMINISTRADORES
  // ==========================================================================

  /**
   * Crear un nuevo usuario administrador
   * POST /admin/admins
   * Roles: superadmin
   */
  async createAdmin(data: CreateAdminDto): Promise<Admin> {
    ensureAdminAuthToken();
    const response = await adminApiClient.post<Admin>('/admin/admins', data);
    return response as unknown as Admin;
  },

  /**
   * Promover un usuario existente a administrador
   * POST /admin/admins/promote
   * Roles: superadmin
   */
  async promoteUser(data: PromoteUserDto): Promise<PromotedUser> {
    ensureAdminAuthToken();
    const response = await adminApiClient.post<PromotedUser>('/admin/admins/promote', data);
    return response as unknown as PromotedUser;
  },

  /**
   * Degradar un administrador a usuario regular
   * DELETE /admin/admins/:userId/demote
   * Roles: superadmin
   */
  async demoteAdmin(userId: string, reason?: string): Promise<void> {
    ensureAdminAuthToken();
    await adminApiClient.delete(`/admin/admins/${userId}/demote`, { reason });
  },

  /**
   * Listar todos los administradores
   * GET /admin/admins
   * Roles: admin, superadmin
   */
  async getAdmins(params?: AdminQueryDto): Promise<PaginatedAdminsResponse> {
    ensureAdminAuthToken();
    const response = await adminApiClient.get<PaginatedAdminsResponse>(
      '/admin/admins',
      toQueryParams(params)
    );
    return response as unknown as PaginatedAdminsResponse;
  },

  // ==========================================================================
  // GESTIÓN DE USUARIOS
  // ==========================================================================

  /**
   * Listar todos los usuarios
   * GET /admin/users
   * Roles: admin, superadmin, moderator
   */
  async getUsers(params?: AdminQueryDto): Promise<PaginatedAdminUsersResponse> {
    ensureAdminAuthToken();
    const response = await adminApiClient.get<PaginatedAdminUsersResponse>(
      '/admin/users',
      toQueryParams(params)
    );
    return response as unknown as PaginatedAdminUsersResponse;
  },

  /**
   * Obtener detalles de un usuario
   * GET /admin/users/:userId
   * Roles: admin, superadmin, moderator
   */
  async getUser(userId: string): Promise<AdminUser> {
    ensureAdminAuthToken();
    const response = await adminApiClient.get<AdminUser>(`/admin/users/${userId}`);
    return response as unknown as AdminUser;
  },

  /**
   * Actualizar estado de un usuario
   * PATCH /admin/users/:userId/status
   * Roles: admin, superadmin
   */
  async updateUserStatus(userId: string, data: UpdateUserStatusDto): Promise<AdminUser> {
    ensureAdminAuthToken();
    const response = await adminApiClient.patch<AdminUser>(
      `/admin/users/${userId}/status`,
      data
    );
    return response as unknown as AdminUser;
  },

  /**
   * Banear un usuario
   * POST /admin/users/:userId/ban
   * Roles: admin, superadmin
   */
  async banUser(userId: string, data: BanUserDto): Promise<AdminUser> {
    ensureAdminAuthToken();
    const response = await adminApiClient.post<AdminUser>(
      `/admin/users/${userId}/ban`,
      data
    );
    return response as unknown as AdminUser;
  },

  /**
   * Desbanear un usuario
   * POST /admin/users/:userId/unban
   * Roles: admin, superadmin
   */
  async unbanUser(userId: string, data?: UnbanUserDto): Promise<AdminUser> {
    ensureAdminAuthToken();
    const response = await adminApiClient.post<AdminUser>(
      `/admin/users/${userId}/unban`,
      data || {}
    );
    return response as unknown as AdminUser;
  },

  /**
   * Suspender temporalmente un usuario
   * POST /admin/users/:userId/suspend
   * Roles: admin, superadmin, moderator
   */
  async suspendUser(userId: string, data: SuspendUserDto): Promise<AdminUser> {
    ensureAdminAuthToken();
    const response = await adminApiClient.post<AdminUser>(
      `/admin/users/${userId}/suspend`,
      data
    );
    return response as unknown as AdminUser;
  },

  /**
   * Eliminar un usuario
   * DELETE /admin/users/:userId
   * Roles: superadmin
   */
  async deleteUser(userId: string, hard?: boolean): Promise<void> {
    ensureAdminAuthToken();
    await adminApiClient.delete(`/admin/users/${userId}`, hard ? { hard } : undefined);
  },

  /**
   * Obtener permisos de un usuario
   * GET /admin/users/:userId/permissions
   * Roles: admin, superadmin
   */
  async getUserPermissions(userId: string): Promise<UserPermissions> {
    ensureAdminAuthToken();
    const response = await adminApiClient.get<UserPermissions>(
      `/admin/users/${userId}/permissions`
    );
    return response as unknown as UserPermissions;
  },

  // ==========================================================================
  // GESTIÓN DE ROLES
  // ==========================================================================

  /**
   * Crear un nuevo rol
   * POST /admin/roles
   * Roles: superadmin
   */
  async createRole(data: CreateRoleDto): Promise<Role> {
    ensureAdminAuthToken();
    const response = await adminApiClient.post<Role>('/admin/roles', data);
    return response as unknown as Role;
  },

  /**
   * Listar todos los roles
   * GET /admin/roles
   * Roles: admin, superadmin
   */
  async getRoles(): Promise<Role[]> {
    ensureAdminAuthToken();
    const response = await adminApiClient.get<PaginatedRolesResponse>('/admin/roles');
    const data = response as unknown as PaginatedRolesResponse | Role[];
    if (Array.isArray(data)) {
      return data;
    }
    return data.data ?? [];
  },

  /**
   * Obtener detalles de un rol
   * GET /admin/roles/:roleId
   * Roles: admin, superadmin
   */
  async getRole(roleId: string): Promise<Role> {
    ensureAdminAuthToken();
    const response = await adminApiClient.get<Role>(`/admin/roles/${roleId}`);
    return response as unknown as Role;
  },

  /**
   * Actualizar un rol
   * PUT /admin/roles/:roleId
   * Roles: superadmin
   */
  async updateRole(roleId: string, data: UpdateRoleDto): Promise<Role> {
    ensureAdminAuthToken();
    const response = await adminApiClient.patch<Role>(`/admin/roles/${roleId}`, data);
    return response as unknown as Role;
  },

  /**
   * Eliminar un rol
   * DELETE /admin/roles/:roleId
   * Roles: superadmin
   */
  async deleteRole(roleId: string): Promise<void> {
    ensureAdminAuthToken();
    await adminApiClient.delete(`/admin/roles/${roleId}`);
  },

  /**
   * Asignar rol a un usuario
   * POST /admin/roles/assign
   * Roles: admin, superadmin
   */
  async assignRole(data: AssignRoleDto): Promise<void> {
    ensureAdminAuthToken();
    await adminApiClient.post('/admin/roles/assign', data);
  },

  /**
   * Revocar rol de un usuario
   * DELETE /admin/roles/:roleId/users/:userId
   * Roles: admin, superadmin
   */
  async revokeRole(roleId: string, userId: string): Promise<void> {
    ensureAdminAuthToken();
    await adminApiClient.delete(`/admin/roles/${roleId}/users/${userId}`);
  },

  // ==========================================================================
  // GESTIÓN DE PERMISOS
  // ==========================================================================

  /**
   * Crear un nuevo permiso
   * POST /admin/permissions
   * Roles: superadmin
   */
  async createPermission(data: CreatePermissionDto): Promise<Permission> {
    ensureAdminAuthToken();
    const response = await adminApiClient.post<Permission>('/admin/permissions', data);
    return response as unknown as Permission;
  },

  /**
   * Listar todos los permisos
   * GET /admin/permissions
   * Roles: admin, superadmin
   */
  async getPermissions(): Promise<Permission[]> {
    ensureAdminAuthToken();
    const response = await adminApiClient.get<PaginatedPermissionsResponse>('/admin/permissions');
    const data = response as unknown as PaginatedPermissionsResponse | Permission[];
    if (Array.isArray(data)) {
      return data;
    }
    return data.data ?? [];
  },

  /**
   * Obtener permisos agrupados por categoría
   * GET /admin/permissions/grouped
   * Roles: admin, superadmin
   */
  async getPermissionsGrouped(): Promise<GroupedPermissions> {
    ensureAdminAuthToken();
    const response = await adminApiClient.get<GroupedPermissions>('/admin/permissions/grouped');
    return response as unknown as GroupedPermissions;
  },

  /**
   * Asignar permiso a un usuario
   * POST /admin/permissions/assign
   * Roles: admin, superadmin
   */
  async assignPermission(data: AssignPermissionDto): Promise<void> {
    ensureAdminAuthToken();
    await adminApiClient.post('/admin/permissions/assign', data);
  },

  /**
   * Revocar permiso de un usuario
   * DELETE /admin/permissions/:permissionId/users/:userId
   * Roles: admin, superadmin
   */
  async revokePermission(permissionId: string, userId: string): Promise<void> {
    ensureAdminAuthToken();
    await adminApiClient.delete(`/admin/permissions/${permissionId}/users/${userId}`);
  },

  // ==========================================================================
  // LOGS DE AUDITORÍA
  // ==========================================================================

  /**
   * Obtener logs de auditoría
   * GET /admin/audit-logs
   * Roles: admin, superadmin
   */
  async getAuditLogs(params?: AuditLogQueryDto): Promise<PaginatedAuditLogsResponse> {
    ensureAdminAuthToken();
    const response = await adminApiClient.get<PaginatedAuditLogsResponse>(
      '/admin/audit-logs',
      toQueryParams(params)
    );
    return response as unknown as PaginatedAuditLogsResponse;
  },
};

export default adminApi;


