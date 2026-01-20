/**
 * User API Service
 * Conecta con el backend de usuarios según USER.md
 * Base URL: http://localhost:4000/api
 */

import { apiClient, ApiClient } from '@/lib/api/client';
import type {
  User,
  UserStats,
  UserPreferences,
  UserPermissions,
  UserFollow,
  BlockedUser,
  Role,
  Permission,
  AuditLog,
  AdminDashboard,
  CreateUserDto,
  UpdateUserDto,
  UpdateUserStatusDto,
  UpdateProfileDto,
  UpdatePreferencesDto,
  UserQueryDto,
  BanUserDto,
  SuspendUserDto,
  AssignRoleDto,
  AssignPermissionDto,
  CreateRoleDto,
  UpdateRoleDto,
  CreatePermissionDto,
  PaginatedUsersResponse,
  PaginatedRolesResponse,
  PaginatedPermissionsResponse,
  PaginatedFollowersResponse,
  PaginatedBlockedUsersResponse,
  PaginatedAuditLogsResponse,
  GroupedPermissions,
} from '@/types/user.types';

// API Client configurado para el backend
const userApiClient = new ApiClient(
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'
);

/**
 * Configurar el token de autenticación en el cliente de usuarios
 */
function ensureUserAuthToken(): void {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    console.log('[UserAPI] Verificando token:', {
      hasToken: !!token,
      tokenPreview: token ? token.substring(0, 30) + '...' : 'NONE',
      allKeys: Object.keys(localStorage),
    });
    if (token) {
      userApiClient.setAuthToken(token);
      console.log('[UserAPI] Token configurado correctamente');
    } else {
      console.error('[UserAPI] ❌ No se encontró token en localStorage - petición fallará con 401');
      console.log('[UserAPI] localStorage keys disponibles:', Object.keys(localStorage));
    }
  } else {
    console.warn('[UserAPI] ensureUserAuthToken llamado en servidor (SSR)');
  }
}

/**
 * Establecer token de autorización manualmente
 */
export function setUserAuthToken(token: string): void {
  console.log('[UserAPI] Estableciendo token manualmente:', token.substring(0, 20) + '...');
  userApiClient.setAuthToken(token);
  // También guardarlo en localStorage para persistencia
  if (typeof window !== 'undefined') {
    localStorage.setItem('accessToken', token);
  }
}

/**
 * Remover token de autorización
 */
export function removeUserAuthToken(): void {
  userApiClient.removeAuthToken();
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
 * User API Endpoints
 */
export const userApi = {
  // ==========================================================================
  // USUARIOS - CRUD BÁSICO
  // ==========================================================================

  /**
   * Crear usuario (Admin)
   * POST /users
   */
  async createUser(data: CreateUserDto): Promise<User> {
    const response = await userApiClient.post<User>('/users', data);
    return response as unknown as User;
  },

  /**
   * Listar usuarios
   * GET /users
   */
  async getUsers(params?: UserQueryDto): Promise<PaginatedUsersResponse> {
    const response = await userApiClient.get<PaginatedUsersResponse>(
      '/users',
      toQueryParams(params)
    );
    return response as unknown as PaginatedUsersResponse;
  },

  /**
   * Obtener perfil actual
   * GET /users/me
   */
  async getCurrentUser(): Promise<User> {
    const response = await userApiClient.get<User>('/users/me');
    return response as unknown as User;
  },

  /**
   * Obtener usuario por ID
   * GET /users/:id
   */
  async getUser(id: string): Promise<User> {
    const response = await userApiClient.get<User>(`/users/${id}`);
    return response as unknown as User;
  },

  /**
   * Obtener usuario por username
   * GET /users/username/:username
   */
  async getUserByUsername(username: string): Promise<User> {
    const response = await userApiClient.get<User>(`/users/username/${username}`);
    return response as unknown as User;
  },

  /**
   * Actualizar perfil actual
   * PUT /users/me
   */
  async updateCurrentUser(data: UpdateUserDto): Promise<User> {
    const response = await userApiClient.patch<User>('/users/me', data);
    return response as unknown as User;
  },

  /**
   * Actualizar usuario por ID (Admin)
   * PUT /users/:id
   */
  async updateUser(id: string, data: UpdateUserDto): Promise<User> {
    const response = await userApiClient.patch<User>(`/users/${id}`, data);
    return response as unknown as User;
  },

  /**
   * Eliminar cuenta propia
   * DELETE /users/me
   */
  async deleteCurrentUser(): Promise<void> {
    await userApiClient.delete('/users/me');
  },

  /**
   * Eliminar usuario por ID (Admin)
   * DELETE /users/:id
   */
  async deleteUser(id: string, hard?: boolean): Promise<void> {
    await userApiClient.delete(`/users/${id}`, { hard });
  },

  // ==========================================================================
  // PERFIL Y PREFERENCIAS
  // ==========================================================================

  /**
   * Obtener perfil público
   * GET /users/me/profile
   */
  async getProfile(): Promise<User> {
    const response = await userApiClient.get<User>('/users/me/profile');
    return response as unknown as User;
  },

  /**
   * Actualizar perfil público
   * PUT /users/me/profile
   */
  async updateProfile(data: UpdateProfileDto): Promise<User> {
    const response = await userApiClient.patch<User>('/users/me/profile', data);
    return response as unknown as User;
  },

  /**
   * Obtener perfil público de otro usuario
   * GET /users/:id/profile
   */
  async getUserProfile(id: string): Promise<User> {
    const response = await userApiClient.get<User>(`/users/${id}/profile`);
    return response as unknown as User;
  },

  /**
   * Obtener preferencias
   * GET /users/me/preferences
   */
  async getPreferences(): Promise<UserPreferences> {
    const response = await userApiClient.get<UserPreferences>('/users/me/preferences');
    return response as unknown as UserPreferences;
  },

  /**
   * Actualizar preferencias
   * PATCH /users/me/preferences
   */
  async updatePreferences(data: UpdatePreferencesDto): Promise<UserPreferences> {
    const response = await userApiClient.patch<UserPreferences>('/users/me/preferences', data);
    return response as unknown as UserPreferences;
  },

  // ==========================================================================
  // SEGUIR / DEJAR DE SEGUIR
  // ==========================================================================

  /**
   * Seguir a un usuario
   * POST /users/:id/follow
   */
  async followUser(id: string): Promise<{ message: string }> {
    const response = await userApiClient.post<{ message: string }>(`/users/${id}/follow`);
    return response as unknown as { message: string };
  },

  /**
   * Dejar de seguir a un usuario
   * DELETE /users/:id/follow
   */
  async unfollowUser(id: string): Promise<{ message: string }> {
    const response = await userApiClient.delete(`/users/${id}/follow`);
    return response as unknown as { message: string };
  },

  /**
   * Obtener seguidores de un usuario
   * GET /users/:id/followers
   */
  async getFollowers(id: string, params?: { page?: number; limit?: number }): Promise<PaginatedFollowersResponse> {
    const response = await userApiClient.get<PaginatedFollowersResponse>(
      `/users/${id}/followers`,
      toQueryParams(params)
    );
    return response as unknown as PaginatedFollowersResponse;
  },

  /**
   * Obtener seguidos de un usuario
   * GET /users/:id/following
   */
  async getFollowing(id: string, params?: { page?: number; limit?: number }): Promise<PaginatedFollowersResponse> {
    const response = await userApiClient.get<PaginatedFollowersResponse>(
      `/users/${id}/following`,
      toQueryParams(params)
    );
    return response as unknown as PaginatedFollowersResponse;
  },

  /**
   * Verificar si sigue a un usuario
   * GET /users/:id/is-following
   */
  async isFollowing(id: string): Promise<{ isFollowing: boolean }> {
    const response = await userApiClient.get<{ isFollowing: boolean }>(`/users/${id}/is-following`);
    return response as unknown as { isFollowing: boolean };
  },

  // ==========================================================================
  // BLOQUEAR USUARIOS
  // ==========================================================================

  /**
   * Bloquear a un usuario
   * POST /users/:id/block
   */
  async blockUser(id: string, reason?: string): Promise<{ message: string }> {
    const response = await userApiClient.post<{ message: string }>(`/users/${id}/block`, { reason });
    return response as unknown as { message: string };
  },

  /**
   * Desbloquear a un usuario
   * DELETE /users/:id/block
   */
  async unblockUser(id: string): Promise<{ message: string }> {
    const response = await userApiClient.delete(`/users/${id}/block`);
    return response as unknown as { message: string };
  },

  /**
   * Obtener lista de usuarios bloqueados
   * GET /users/me/blocked
   */
  async getBlockedUsers(params?: { page?: number; limit?: number }): Promise<PaginatedBlockedUsersResponse> {
    const response = await userApiClient.get<PaginatedBlockedUsersResponse>(
      '/users/me/blocked',
      toQueryParams(params)
    );
    return response as unknown as PaginatedBlockedUsersResponse;
  },

  // ==========================================================================
  // ESTADÍSTICAS DE USUARIO
  // ==========================================================================

  /**
   * Obtener estadísticas propias
   * GET /users/me/stats
   */
  async getMyStats(): Promise<UserStats> {
    const response = await userApiClient.get<UserStats>('/users/me/stats');
    return response as unknown as UserStats;
  },

  /**
   * Obtener estadísticas de un usuario
   * GET /users/:id/stats
   */
  async getUserStats(id: string): Promise<UserStats> {
    const response = await userApiClient.get<UserStats>(`/users/${id}/stats`);
    return response as unknown as UserStats;
  },

  // ==========================================================================
  // ADMINISTRACIÓN DE USUARIOS
  // ==========================================================================

  /**
   * Actualizar estado de usuario (Admin)
   * PATCH /users/:id/status
   */
  async updateUserStatus(id: string, data: UpdateUserStatusDto): Promise<User> {
    const response = await userApiClient.patch<User>(`/users/${id}/status`, data);
    return response as unknown as User;
  },

  /**
   * Bloquear usuario desde admin
   * POST /users/:id/admin-block
   */
  async adminBlockUser(id: string, reason: string): Promise<User> {
    const response = await userApiClient.post<User>(`/users/${id}/admin-block`, { reason });
    return response as unknown as User;
  },

  /**
   * Desbloquear usuario desde admin
   * POST /users/:id/admin-unblock
   */
  async adminUnblockUser(id: string): Promise<User> {
    const response = await userApiClient.post<User>(`/users/${id}/admin-unblock`);
    return response as unknown as User;
  },

  /**
   * Verificar usuario (badge azul)
   * POST /users/:id/verify
   */
  async verifyUser(id: string): Promise<User> {
    const response = await userApiClient.post<User>(`/users/${id}/verify`);
    return response as unknown as User;
  },

  // ==========================================================================
  // DASHBOARD DE ADMINISTRACIÓN
  // ==========================================================================

  /**
   * Obtener dashboard de administración
   * GET /admin/dashboard
   */
  async getAdminDashboard(): Promise<AdminDashboard> {
    ensureUserAuthToken();
    const response = await userApiClient.get<AdminDashboard>('/admin/dashboard');
    return response as unknown as AdminDashboard;
  },

  /**
   * Listar usuarios (Admin - con más datos)
   * GET /admin/users
   */
  async getAdminUsers(params?: UserQueryDto): Promise<PaginatedUsersResponse> {
    ensureUserAuthToken();
    const response = await userApiClient.get<PaginatedUsersResponse>(
      '/admin/users',
      toQueryParams(params)
    );
    return response as unknown as PaginatedUsersResponse;
  },

  /**
   * Obtener usuario completo (Admin)
   * GET /admin/users/:id
   */
  async getAdminUser(id: string): Promise<User> {
    ensureUserAuthToken();
    const response = await userApiClient.get<User>(`/admin/users/${id}`);
    return response as unknown as User;
  },

  /**
   * Banear usuario (Admin)
   * POST /admin/users/:id/ban
   */
  async banUser(id: string, data: BanUserDto): Promise<User> {
    ensureUserAuthToken();
    const response = await userApiClient.post<User>(`/admin/users/${id}/ban`, data);
    return response as unknown as User;
  },

  /**
   * Desbanear usuario (Admin)
   * POST /admin/users/:id/unban
   */
  async unbanUser(id: string, reason?: string): Promise<User> {
    ensureUserAuthToken();
    const response = await userApiClient.post<User>(`/admin/users/${id}/unban`, { reason });
    return response as unknown as User;
  },

  /**
   * Suspender usuario (Admin)
   * POST /admin/users/:id/suspend
   */
  async suspendUser(id: string, data: SuspendUserDto): Promise<User> {
    ensureUserAuthToken();
    const response = await userApiClient.post<User>(`/admin/users/${id}/suspend`, data);
    return response as unknown as User;
  },

  /**
   * Obtener permisos de usuario (Admin)
   * GET /admin/users/:id/permissions
   */
  async getUserPermissions(id: string): Promise<UserPermissions> {
    const response = await userApiClient.get<UserPermissions>(`/admin/users/${id}/permissions`);
    return response as unknown as UserPermissions;
  },

  // ==========================================================================
  // GESTIÓN DE ROLES
  // ==========================================================================

  /**
   * Crear rol (Admin)
   * POST /admin/roles
   */
  async createRole(data: CreateRoleDto): Promise<Role> {
    ensureUserAuthToken();
    const response = await userApiClient.post<Role>('/admin/roles', data);
    return response as unknown as Role;
  },

  /**
   * Listar roles
   * GET /admin/roles
   */
  async getRoles(): Promise<Role[]> {
    ensureUserAuthToken();
    const response = await userApiClient.get<PaginatedRolesResponse>('/admin/roles');
    // La API puede devolver {data: Role[]} o directamente Role[]
    const data = response as unknown as PaginatedRolesResponse | Role[];
    if (Array.isArray(data)) {
      return data;
    }
    return data.data ?? [];
  },

  /**
   * Obtener rol por ID
   * GET /admin/roles/:id
   */
  async getRole(id: string): Promise<Role> {
    ensureUserAuthToken();
    const response = await userApiClient.get<Role>(`/admin/roles/${id}`);
    return response as unknown as Role;
  },

  /**
   * Actualizar rol
   * PUT /admin/roles/:id
   */
  async updateRole(id: string, data: UpdateRoleDto): Promise<Role> {
    ensureUserAuthToken();
    const response = await userApiClient.patch<Role>(`/admin/roles/${id}`, data);
    return response as unknown as Role;
  },

  /**
   * Eliminar rol
   * DELETE /admin/roles/:id
   */
  async deleteRole(id: string): Promise<void> {
    ensureUserAuthToken();
    await userApiClient.delete(`/admin/roles/${id}`);
  },

  /**
   * Asignar rol a usuario
   * POST /admin/roles/assign
   */
  async assignRole(data: AssignRoleDto): Promise<void> {
    ensureUserAuthToken();
    await userApiClient.post('/admin/roles/assign', data);
  },

  /**
   * Revocar rol de usuario
   * DELETE /admin/roles/:roleId/users/:userId
   */
  async revokeRole(roleId: string, userId: string): Promise<void> {
    ensureUserAuthToken();
    await userApiClient.delete(`/admin/roles/${roleId}/users/${userId}`);
  },

  // ==========================================================================
  // GESTIÓN DE PERMISOS
  // ==========================================================================

  /**
   * Crear permiso (Admin)
   * POST /admin/permissions
   */
  async createPermission(data: CreatePermissionDto): Promise<Permission> {
    ensureUserAuthToken();
    const response = await userApiClient.post<Permission>('/admin/permissions', data);
    return response as unknown as Permission;
  },

  /**
   * Listar permisos
   * GET /admin/permissions
   */
  async getPermissions(): Promise<Permission[]> {
    ensureUserAuthToken();
    const response = await userApiClient.get<PaginatedPermissionsResponse>('/admin/permissions');
    // La API puede devolver {data: Permission[]} o directamente Permission[]
    const data = response as unknown as PaginatedPermissionsResponse | Permission[];
    if (Array.isArray(data)) {
      return data;
    }
    return data.data ?? [];
  },

  /**
   * Listar permisos agrupados por categoría
   * GET /admin/permissions/grouped
   */
  async getPermissionsGrouped(): Promise<GroupedPermissions> {
    ensureUserAuthToken();
    const response = await userApiClient.get<GroupedPermissions>('/admin/permissions/grouped');
    return response as unknown as GroupedPermissions;
  },

  /**
   * Asignar permiso a usuario
   * POST /admin/permissions/assign
   */
  async assignPermission(data: AssignPermissionDto): Promise<void> {
    ensureUserAuthToken();
    await userApiClient.post('/admin/permissions/assign', data);
  },

  /**
   * Revocar permiso de usuario
   * DELETE /admin/permissions/:permissionId/users/:userId
   */
  async revokePermission(permissionId: string, userId: string): Promise<void> {
    ensureUserAuthToken();
    await userApiClient.delete(`/admin/permissions/${permissionId}/users/${userId}`);
  },

  // ==========================================================================
  // AUDITORÍA
  // ==========================================================================

  /**
   * Obtener logs de auditoría
   * GET /admin/audit-logs
   */
  async getAuditLogs(params?: {
    page?: number;
    limit?: number;
    action?: string;
    userId?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<PaginatedAuditLogsResponse> {
    ensureUserAuthToken();
    const response = await userApiClient.get<PaginatedAuditLogsResponse>(
      '/admin/audit-logs',
      toQueryParams(params)
    );
    return response as unknown as PaginatedAuditLogsResponse;
  },
};


