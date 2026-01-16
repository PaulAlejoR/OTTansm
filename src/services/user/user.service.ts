/**
 * User Service
 * Servicio de alto nivel para gestión de usuarios
 */

import { userApi } from './user.api';
import type {
  User,
  UserStats,
  UserPreferences,
  UserPermissions,
  Role,
  Permission,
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
  PaginatedFollowersResponse,
  PaginatedBlockedUsersResponse,
  PaginatedAuditLogsResponse,
  GroupedPermissions,
} from '@/types/user.types';

/**
 * User Service - Wrapper de alto nivel sobre la API
 */
export const userService = {
  // ==========================================================================
  // USUARIOS - CRUD
  // ==========================================================================

  async createUser(data: CreateUserDto): Promise<User> {
    return userApi.createUser(data);
  },

  async getUsers(params?: UserQueryDto): Promise<PaginatedUsersResponse> {
    return userApi.getUsers(params);
  },

  async getCurrentUser(): Promise<User> {
    return userApi.getCurrentUser();
  },

  async getUser(id: string): Promise<User> {
    return userApi.getUser(id);
  },

  async getUserByUsername(username: string): Promise<User> {
    return userApi.getUserByUsername(username);
  },

  async updateCurrentUser(data: UpdateUserDto): Promise<User> {
    return userApi.updateCurrentUser(data);
  },

  async updateUser(id: string, data: UpdateUserDto): Promise<User> {
    return userApi.updateUser(id, data);
  },

  async deleteUser(id: string, hard?: boolean): Promise<void> {
    return userApi.deleteUser(id, hard);
  },

  // ==========================================================================
  // PERFIL Y PREFERENCIAS
  // ==========================================================================

  async getPreferences(): Promise<UserPreferences> {
    return userApi.getPreferences();
  },

  async updatePreferences(data: UpdatePreferencesDto): Promise<UserPreferences> {
    return userApi.updatePreferences(data);
  },

  // ==========================================================================
  // SEGUIMIENTO
  // ==========================================================================

  async followUser(id: string): Promise<{ message: string }> {
    return userApi.followUser(id);
  },

  async unfollowUser(id: string): Promise<{ message: string }> {
    return userApi.unfollowUser(id);
  },

  async getFollowers(id: string, params?: { page?: number; limit?: number }): Promise<PaginatedFollowersResponse> {
    return userApi.getFollowers(id, params);
  },

  async getFollowing(id: string, params?: { page?: number; limit?: number }): Promise<PaginatedFollowersResponse> {
    return userApi.getFollowing(id, params);
  },

  async isFollowing(id: string): Promise<boolean> {
    const result = await userApi.isFollowing(id);
    return result.isFollowing;
  },

  // ==========================================================================
  // BLOQUEO
  // ==========================================================================

  async blockUser(id: string, reason?: string): Promise<{ message: string }> {
    return userApi.blockUser(id, reason);
  },

  async unblockUser(id: string): Promise<{ message: string }> {
    return userApi.unblockUser(id);
  },

  async getBlockedUsers(params?: { page?: number; limit?: number }): Promise<PaginatedBlockedUsersResponse> {
    return userApi.getBlockedUsers(params);
  },

  // ==========================================================================
  // ESTADÍSTICAS
  // ==========================================================================

  async getMyStats(): Promise<UserStats> {
    return userApi.getMyStats();
  },

  async getUserStats(id: string): Promise<UserStats> {
    return userApi.getUserStats(id);
  },

  // ==========================================================================
  // ADMIN - USUARIOS
  // ==========================================================================

  async getAdminDashboard(): Promise<AdminDashboard> {
    return userApi.getAdminDashboard();
  },

  async getAdminUsers(params?: UserQueryDto): Promise<PaginatedUsersResponse> {
    return userApi.getAdminUsers(params);
  },

  async getAdminUser(id: string): Promise<User> {
    return userApi.getAdminUser(id);
  },

  async updateUserStatus(id: string, data: UpdateUserStatusDto): Promise<User> {
    return userApi.updateUserStatus(id, data);
  },

  async banUser(id: string, data: BanUserDto): Promise<User> {
    return userApi.banUser(id, data);
  },

  async unbanUser(id: string, reason?: string): Promise<User> {
    return userApi.unbanUser(id, reason);
  },

  async suspendUser(id: string, data: SuspendUserDto): Promise<User> {
    return userApi.suspendUser(id, data);
  },

  async verifyUser(id: string): Promise<User> {
    return userApi.verifyUser(id);
  },

  async adminBlockUser(id: string, reason: string): Promise<User> {
    return userApi.adminBlockUser(id, reason);
  },

  async adminUnblockUser(id: string): Promise<User> {
    return userApi.adminUnblockUser(id);
  },

  async getUserPermissions(id: string): Promise<UserPermissions> {
    return userApi.getUserPermissions(id);
  },

  // ==========================================================================
  // ADMIN - ROLES
  // ==========================================================================

  async createRole(data: CreateRoleDto): Promise<Role> {
    return userApi.createRole(data);
  },

  async getRoles(): Promise<Role[]> {
    return userApi.getRoles();
  },

  async getRole(id: string): Promise<Role> {
    return userApi.getRole(id);
  },

  async updateRole(id: string, data: UpdateRoleDto): Promise<Role> {
    return userApi.updateRole(id, data);
  },

  async deleteRole(id: string): Promise<void> {
    return userApi.deleteRole(id);
  },

  async assignRole(data: AssignRoleDto): Promise<void> {
    return userApi.assignRole(data);
  },

  async revokeRole(roleId: string, userId: string): Promise<void> {
    return userApi.revokeRole(roleId, userId);
  },

  // ==========================================================================
  // ADMIN - PERMISOS
  // ==========================================================================

  async createPermission(data: CreatePermissionDto): Promise<Permission> {
    return userApi.createPermission(data);
  },

  async getPermissions(): Promise<Permission[]> {
    return userApi.getPermissions();
  },

  async getPermissionsGrouped(): Promise<GroupedPermissions> {
    return userApi.getPermissionsGrouped();
  },

  async assignPermission(data: AssignPermissionDto): Promise<void> {
    return userApi.assignPermission(data);
  },

  async revokePermission(permissionId: string, userId: string): Promise<void> {
    return userApi.revokePermission(permissionId, userId);
  },

  // ==========================================================================
  // ADMIN - AUDITORÍA
  // ==========================================================================

  async getAuditLogs(params?: {
    page?: number;
    limit?: number;
    action?: string;
    userId?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<PaginatedAuditLogsResponse> {
    return userApi.getAuditLogs(params);
  },
};

export { userApi };
export default userService;
