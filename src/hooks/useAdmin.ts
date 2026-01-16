/**
 * useAdmin Hook
 * Hook personalizado para manejo de administración con React Query
 * Basado en ADMIN.md
 */

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '@/services/admin';
import type {
  AdminQueryDto,
  AuditLogQueryDto,
  CreateAdminDto,
  PromoteUserDto,
  UpdateUserStatusDto,
  BanUserDto,
  SuspendUserDto,
  CreateRoleDto,
  UpdateRoleDto,
  AssignRoleDto,
  CreatePermissionDto,
  AssignPermissionDto,
  AdminUserStatus,
} from '@/types/admin.types';

// ============================================================================
// QUERY KEYS
// ============================================================================

export const adminKeys = {
  all: ['admin'] as const,
  // Dashboard
  dashboard: () => [...adminKeys.all, 'dashboard'] as const,
  stats: (period?: string) => [...adminKeys.all, 'stats', period] as const,
  // Admins
  admins: () => [...adminKeys.all, 'admins'] as const,
  adminsList: (params?: AdminQueryDto) => [...adminKeys.admins(), 'list', params] as const,
  // Users
  users: () => [...adminKeys.all, 'users'] as const,
  usersList: (params?: AdminQueryDto) => [...adminKeys.users(), 'list', params] as const,
  user: (id: string) => [...adminKeys.users(), id] as const,
  userPermissions: (id: string) => [...adminKeys.users(), id, 'permissions'] as const,
  // Roles
  roles: () => [...adminKeys.all, 'roles'] as const,
  role: (id: string) => [...adminKeys.roles(), id] as const,
  // Permissions
  permissions: () => [...adminKeys.all, 'permissions'] as const,
  permissionsGrouped: () => [...adminKeys.permissions(), 'grouped'] as const,
  // Audit Logs
  auditLogs: (params?: AuditLogQueryDto) => [...adminKeys.all, 'audit-logs', params] as const,
};

// ============================================================================
// HOOKS DE DASHBOARD Y ESTADÍSTICAS
// ============================================================================

/**
 * Hook para obtener estadísticas del dashboard
 */
export function useAdminDashboard() {
  return useQuery({
    queryKey: adminKeys.dashboard(),
    queryFn: () => adminService.getDashboard(),
    staleTime: 1000 * 60 * 2, // 2 minutos
    refetchInterval: 1000 * 60 * 5, // Refrescar cada 5 minutos
  });
}

/**
 * Hook para obtener estadísticas del sistema
 */
export function useAdminStats(period: 'day' | 'week' | 'month' | 'year' | 'all' = 'month') {
  return useQuery({
    queryKey: adminKeys.stats(period),
    queryFn: () => adminService.getStats(period),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

// ============================================================================
// HOOKS DE GESTIÓN DE ADMINISTRADORES
// ============================================================================

/**
 * Hook para listar administradores
 */
export function useAdminsList(params?: AdminQueryDto) {
  return useQuery({
    queryKey: adminKeys.adminsList(params),
    queryFn: () => adminService.getAdmins(params),
    staleTime: 1000 * 60, // 1 minuto
  });
}

/**
 * Hook para crear administrador
 */
export function useCreateAdmin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateAdminDto) => adminService.createAdmin(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.admins() });
    },
  });
}

/**
 * Hook para promover usuario a administrador
 */
export function usePromoteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: PromoteUserDto) => adminService.promoteUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.admins() });
      queryClient.invalidateQueries({ queryKey: adminKeys.users() });
    },
  });
}

/**
 * Hook para degradar administrador
 */
export function useDemoteAdmin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, reason }: { userId: string; reason?: string }) =>
      adminService.demoteAdmin(userId, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.admins() });
      queryClient.invalidateQueries({ queryKey: adminKeys.users() });
    },
  });
}

// ============================================================================
// HOOKS DE GESTIÓN DE USUARIOS
// ============================================================================

/**
 * Hook para listar usuarios (admin)
 */
export function useAdminUsers(params?: AdminQueryDto) {
  return useQuery({
    queryKey: adminKeys.usersList(params),
    queryFn: () => adminService.getUsers(params),
    staleTime: 1000 * 60, // 1 minuto
  });
}

/**
 * Hook para obtener usuario por ID (admin)
 */
export function useAdminUser(userId: string) {
  return useQuery({
    queryKey: adminKeys.user(userId),
    queryFn: () => adminService.getUser(userId),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para actualizar estado de usuario
 */
export function useUpdateUserStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      status,
      reason,
    }: {
      userId: string;
      status: AdminUserStatus;
      reason?: string;
    }) => adminService.updateUserStatus(userId, status, reason),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.user(variables.userId) });
      queryClient.invalidateQueries({ queryKey: adminKeys.users() });
    },
  });
}

/**
 * Hook para banear usuario
 */
export function useBanUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      reason,
      durationDays,
    }: {
      userId: string;
      reason: string;
      durationDays?: number;
    }) => adminService.banUser(userId, reason, durationDays),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.user(variables.userId) });
      queryClient.invalidateQueries({ queryKey: adminKeys.users() });
    },
  });
}

/**
 * Hook para desbanear usuario
 */
export function useUnbanUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, reason }: { userId: string; reason?: string }) =>
      adminService.unbanUser(userId, reason),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.user(variables.userId) });
      queryClient.invalidateQueries({ queryKey: adminKeys.users() });
    },
  });
}

/**
 * Hook para suspender usuario
 */
export function useSuspendUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      reason,
      durationHours,
    }: {
      userId: string;
      reason: string;
      durationHours?: number;
    }) => adminService.suspendUser(userId, reason, durationHours),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.user(variables.userId) });
      queryClient.invalidateQueries({ queryKey: adminKeys.users() });
    },
  });
}

/**
 * Hook para eliminar usuario
 */
export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, hard }: { userId: string; hard?: boolean }) =>
      hard ? adminService.hardDeleteUser(userId) : adminService.deleteUser(userId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.user(variables.userId) });
      queryClient.invalidateQueries({ queryKey: adminKeys.users() });
    },
  });
}

/**
 * Hook para obtener permisos de usuario
 */
export function useUserPermissions(userId: string) {
  return useQuery({
    queryKey: adminKeys.userPermissions(userId),
    queryFn: () => adminService.getUserPermissions(userId),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

// ============================================================================
// HOOKS DE GESTIÓN DE ROLES
// ============================================================================

/**
 * Hook para listar roles
 */
export function useRoles() {
  return useQuery({
    queryKey: adminKeys.roles(),
    queryFn: () => adminService.getRoles(),
    staleTime: 1000 * 60 * 10, // 10 minutos
  });
}

/**
 * Hook para obtener rol por ID
 */
export function useRole(roleId: string) {
  return useQuery({
    queryKey: adminKeys.role(roleId),
    queryFn: () => adminService.getRole(roleId),
    enabled: !!roleId,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para crear rol
 */
export function useCreateRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateRoleDto) => adminService.createRole(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.roles() });
    },
  });
}

/**
 * Hook para actualizar rol
 */
export function useUpdateRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ roleId, data }: { roleId: string; data: UpdateRoleDto }) =>
      adminService.updateRole(roleId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.role(variables.roleId) });
      queryClient.invalidateQueries({ queryKey: adminKeys.roles() });
    },
  });
}

/**
 * Hook para eliminar rol
 */
export function useDeleteRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (roleId: string) => adminService.deleteRole(roleId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.roles() });
    },
  });
}

/**
 * Hook para asignar rol a usuario
 */
export function useAssignRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      roleId,
      expiresAt,
    }: {
      userId: string;
      roleId: string;
      expiresAt?: string;
    }) => adminService.assignRole(userId, roleId, expiresAt),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.userPermissions(variables.userId) });
      queryClient.invalidateQueries({ queryKey: adminKeys.user(variables.userId) });
    },
  });
}

/**
 * Hook para revocar rol de usuario
 */
export function useRevokeRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ roleId, userId }: { roleId: string; userId: string }) =>
      adminService.revokeRole(roleId, userId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.userPermissions(variables.userId) });
      queryClient.invalidateQueries({ queryKey: adminKeys.user(variables.userId) });
    },
  });
}

// ============================================================================
// HOOKS DE GESTIÓN DE PERMISOS
// ============================================================================

/**
 * Hook para listar permisos
 */
export function usePermissions() {
  return useQuery({
    queryKey: adminKeys.permissions(),
    queryFn: () => adminService.getPermissions(),
    staleTime: 1000 * 60 * 10, // 10 minutos
  });
}

/**
 * Hook para obtener permisos agrupados
 */
export function usePermissionsGrouped() {
  return useQuery({
    queryKey: adminKeys.permissionsGrouped(),
    queryFn: () => adminService.getPermissionsGrouped(),
    staleTime: 1000 * 60 * 10, // 10 minutos
  });
}

/**
 * Hook para crear permiso
 */
export function useCreatePermission() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePermissionDto) => adminService.createPermission(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.permissions() });
      queryClient.invalidateQueries({ queryKey: adminKeys.permissionsGrouped() });
    },
  });
}

/**
 * Hook para asignar permiso a usuario
 */
export function useAssignPermission() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      permissionId,
      expiresAt,
    }: {
      userId: string;
      permissionId: string;
      expiresAt?: string;
    }) => adminService.assignPermission(userId, permissionId, expiresAt),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.userPermissions(variables.userId) });
    },
  });
}

/**
 * Hook para revocar permiso de usuario
 */
export function useRevokePermission() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ permissionId, userId }: { permissionId: string; userId: string }) =>
      adminService.revokePermission(permissionId, userId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.userPermissions(variables.userId) });
    },
  });
}

// ============================================================================
// HOOKS DE LOGS DE AUDITORÍA
// ============================================================================

/**
 * Hook para obtener logs de auditoría
 */
export function useAuditLogs(params?: AuditLogQueryDto) {
  return useQuery({
    queryKey: adminKeys.auditLogs(params),
    queryFn: () => adminService.getAuditLogs(params),
    staleTime: 1000 * 30, // 30 segundos
  });
}

/**
 * Hook para obtener logs de un usuario específico
 */
export function useUserAuditLogs(userId: string, params?: Omit<AuditLogQueryDto, 'userId'>) {
  return useQuery({
    queryKey: adminKeys.auditLogs({ ...params, userId }),
    queryFn: () => adminService.getUserAuditLogs(userId, params),
    enabled: !!userId,
    staleTime: 1000 * 30, // 30 segundos
  });
}

// ============================================================================
// HOOK COMBINADO DE ADMIN
// ============================================================================

/**
 * Hook que combina todas las funcionalidades de admin
 */
export function useAdmin() {
  const queryClient = useQueryClient();

  return {
    // Dashboard
    dashboard: useAdminDashboard,
    stats: useAdminStats,
    // Admins
    admins: useAdminsList,
    createAdmin: useCreateAdmin,
    promoteUser: usePromoteUser,
    demoteAdmin: useDemoteAdmin,
    // Users
    users: useAdminUsers,
    user: useAdminUser,
    updateUserStatus: useUpdateUserStatus,
    banUser: useBanUser,
    unbanUser: useUnbanUser,
    suspendUser: useSuspendUser,
    deleteUser: useDeleteUser,
    userPermissions: useUserPermissions,
    // Roles
    roles: useRoles,
    role: useRole,
    createRole: useCreateRole,
    updateRole: useUpdateRole,
    deleteRole: useDeleteRole,
    assignRole: useAssignRole,
    revokeRole: useRevokeRole,
    // Permissions
    permissions: usePermissions,
    permissionsGrouped: usePermissionsGrouped,
    createPermission: useCreatePermission,
    assignPermission: useAssignPermission,
    revokePermission: useRevokePermission,
    // Audit Logs
    auditLogs: useAuditLogs,
    userAuditLogs: useUserAuditLogs,
    // Utilities
    invalidateAll: () => queryClient.invalidateQueries({ queryKey: adminKeys.all }),
    clearCache: () => adminService.clearCache(),
  };
}

export default useAdmin;
