/**
 * useUserAdmin Hook
 * Hook personalizado para manejo de usuarios en administración con React Query
 */

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '@/services/user';
import type {
  User,
  UserQueryDto,
  CreateUserDto,
  UpdateUserDto,
  UpdateUserStatusDto,
  BanUserDto,
  SuspendUserDto,
  AssignRoleDto,
  AssignPermissionDto,
  CreateRoleDto,
  UpdateRoleDto,
  CreatePermissionDto,
} from '@/types/user.types';

// ============================================================================
// QUERY KEYS
// ============================================================================

export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (filters?: UserQueryDto) => [...userKeys.lists(), filters] as const,
  adminLists: () => [...userKeys.all, 'admin', 'list'] as const,
  adminList: (filters?: UserQueryDto) => [...userKeys.adminLists(), filters] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: string) => [...userKeys.details(), id] as const,
  adminDetail: (id: string) => [...userKeys.all, 'admin', 'detail', id] as const,
  permissions: (id: string) => [...userKeys.all, 'permissions', id] as const,
  stats: (id: string) => [...userKeys.all, 'stats', id] as const,
  followers: (id: string) => [...userKeys.all, 'followers', id] as const,
  following: (id: string) => [...userKeys.all, 'following', id] as const,
  blocked: () => [...userKeys.all, 'blocked'] as const,
  dashboard: () => [...userKeys.all, 'admin', 'dashboard'] as const,
  roles: () => [...userKeys.all, 'roles'] as const,
  role: (id: string) => [...userKeys.roles(), id] as const,
  allPermissions: () => [...userKeys.all, 'allPermissions'] as const,
  permissionsGrouped: () => [...userKeys.all, 'permissionsGrouped'] as const,
  auditLogs: (filters?: Record<string, unknown>) => [...userKeys.all, 'auditLogs', filters] as const,
};

// ============================================================================
// HOOKS DE CONSULTA - USUARIOS
// ============================================================================

/**
 * Hook para obtener lista de usuarios
 */
export function useUsers(params?: UserQueryDto) {
  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => userService.getUsers(params),
    staleTime: 1000 * 60, // 1 minuto
  });
}

/**
 * Hook para obtener lista de usuarios (Admin)
 */
export function useAdminUsers(params?: UserQueryDto) {
  return useQuery({
    queryKey: userKeys.adminList(params),
    queryFn: () => userService.getAdminUsers(params),
    staleTime: 1000 * 60, // 1 minuto
  });
}

/**
 * Hook para obtener un usuario por ID
 */
export function useUser(id: string) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => userService.getUser(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener un usuario por ID (Admin - con datos completos)
 */
export function useAdminUser(id: string) {
  return useQuery({
    queryKey: userKeys.adminDetail(id),
    queryFn: () => userService.getAdminUser(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener permisos de un usuario
 */
export function useUserPermissions(id: string) {
  return useQuery({
    queryKey: userKeys.permissions(id),
    queryFn: () => userService.getUserPermissions(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
}

/**
 * Hook para obtener estadísticas de un usuario
 */
export function useUserStats(id: string) {
  return useQuery({
    queryKey: userKeys.stats(id),
    queryFn: () => userService.getUserStats(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
}

/**
 * Hook para obtener dashboard de administración
 */
export function useAdminDashboard() {
  return useQuery({
    queryKey: userKeys.dashboard(),
    queryFn: () => userService.getAdminDashboard(),
    staleTime: 1000 * 30, // 30 segundos
  });
}

// ============================================================================
// HOOKS DE MUTACIÓN - USUARIOS
// ============================================================================

/**
 * Hook para crear usuario
 */
export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateUserDto) => userService.createUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      queryClient.invalidateQueries({ queryKey: userKeys.adminLists() });
    },
  });
}

/**
 * Hook para actualizar usuario
 */
export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserDto }) =>
      userService.updateUser(id, data),
    onSuccess: (user) => {
      queryClient.invalidateQueries({ queryKey: userKeys.detail(user.id) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminDetail(user.id) });
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      queryClient.invalidateQueries({ queryKey: userKeys.adminLists() });
    },
  });
}

/**
 * Hook para eliminar usuario
 */
export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, hard }: { id: string; hard?: boolean }) =>
      userService.deleteUser(id, hard),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      queryClient.invalidateQueries({ queryKey: userKeys.adminLists() });
    },
  });
}

/**
 * Hook para actualizar estado de usuario
 */
export function useUpdateUserStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserStatusDto }) =>
      userService.updateUserStatus(id, data),
    onSuccess: (user) => {
      queryClient.invalidateQueries({ queryKey: userKeys.detail(user.id) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminDetail(user.id) });
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      queryClient.invalidateQueries({ queryKey: userKeys.adminLists() });
    },
  });
}

/**
 * Hook para banear usuario
 */
export function useBanUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: BanUserDto }) =>
      userService.banUser(id, data),
    onSuccess: (user) => {
      queryClient.invalidateQueries({ queryKey: userKeys.detail(user.id) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminDetail(user.id) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminLists() });
    },
  });
}

/**
 * Hook para desbanear usuario
 */
export function useUnbanUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) =>
      userService.unbanUser(id, reason),
    onSuccess: (user) => {
      queryClient.invalidateQueries({ queryKey: userKeys.detail(user.id) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminDetail(user.id) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminLists() });
    },
  });
}

/**
 * Hook para suspender usuario
 */
export function useSuspendUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: SuspendUserDto }) =>
      userService.suspendUser(id, data),
    onSuccess: (user) => {
      queryClient.invalidateQueries({ queryKey: userKeys.detail(user.id) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminDetail(user.id) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminLists() });
    },
  });
}

/**
 * Hook para verificar usuario (badge azul)
 */
export function useVerifyUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => userService.verifyUser(id),
    onSuccess: (user) => {
      queryClient.invalidateQueries({ queryKey: userKeys.detail(user.id) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminDetail(user.id) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminLists() });
    },
  });
}

// ============================================================================
// HOOKS - ROLES
// ============================================================================

/**
 * Hook para obtener lista de roles
 */
export function useRoles() {
  return useQuery({
    queryKey: userKeys.roles(),
    queryFn: () => userService.getRoles(),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

/**
 * Hook para obtener un rol por ID
 */
export function useRole(id: string) {
  return useQuery({
    queryKey: userKeys.role(id),
    queryFn: () => userService.getRole(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
}

/**
 * Hook para crear rol
 */
export function useCreateRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateRoleDto) => userService.createRole(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.roles() });
    },
  });
}

/**
 * Hook para actualizar rol
 */
export function useUpdateRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateRoleDto }) =>
      userService.updateRole(id, data),
    onSuccess: (role) => {
      queryClient.invalidateQueries({ queryKey: userKeys.role(role.id) });
      queryClient.invalidateQueries({ queryKey: userKeys.roles() });
    },
  });
}

/**
 * Hook para eliminar rol
 */
export function useDeleteRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => userService.deleteRole(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.roles() });
    },
  });
}

/**
 * Hook para asignar rol a usuario
 */
export function useAssignRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AssignRoleDto) => userService.assignRole(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: userKeys.permissions(variables.userId) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminDetail(variables.userId) });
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
      userService.revokeRole(roleId, userId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: userKeys.permissions(variables.userId) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminDetail(variables.userId) });
    },
  });
}

// ============================================================================
// HOOKS - PERMISOS
// ============================================================================

/**
 * Hook para obtener lista de permisos
 */
export function usePermissions() {
  return useQuery({
    queryKey: userKeys.allPermissions(),
    queryFn: () => userService.getPermissions(),
    staleTime: 1000 * 60 * 10, // 10 minutos
  });
}

/**
 * Hook para obtener permisos agrupados por categoría
 */
export function usePermissionsGrouped() {
  return useQuery({
    queryKey: userKeys.permissionsGrouped(),
    queryFn: () => userService.getPermissionsGrouped(),
    staleTime: 1000 * 60 * 10, // 10 minutos
  });
}

/**
 * Hook para crear permiso
 */
export function useCreatePermission() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePermissionDto) => userService.createPermission(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.allPermissions() });
      queryClient.invalidateQueries({ queryKey: userKeys.permissionsGrouped() });
    },
  });
}

/**
 * Hook para asignar permiso a usuario
 */
export function useAssignPermission() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AssignPermissionDto) => userService.assignPermission(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: userKeys.permissions(variables.userId) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminDetail(variables.userId) });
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
      userService.revokePermission(permissionId, userId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: userKeys.permissions(variables.userId) });
      queryClient.invalidateQueries({ queryKey: userKeys.adminDetail(variables.userId) });
    },
  });
}

// ============================================================================
// HOOKS - AUDITORÍA
// ============================================================================

/**
 * Hook para obtener logs de auditoría
 */
export function useAuditLogs(params?: {
  page?: number;
  limit?: number;
  action?: string;
  userId?: string;
  startDate?: string;
  endDate?: string;
}) {
  return useQuery({
    queryKey: userKeys.auditLogs(params),
    queryFn: () => userService.getAuditLogs(params),
    staleTime: 1000 * 30, // 30 segundos
  });
}
