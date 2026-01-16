/**
 * Admin Service Exports
 * Punto de entrada principal para todos los servicios de administración
 */

// API Client
export { adminApi, setAdminAuthToken, removeAdminAuthToken, default as adminApiClient } from './admin.api';

// Service
export { AdminService, adminService, default as adminServiceInstance } from './admin.service';

// Mappers
export {
  // Mappers de respuesta
  mapDashboardStats,
  mapAdmin,
  mapAdminUser,
  mapRole,
  mapPermission,
  mapAuditLog,
  // Utilidades de formato
  getAdminFullName,
  getAdminInitials,
  getUserDisplayName,
  getRoleBadgeColor,
  getStatusBadgeColor,
  getStatusText,
  getRoleText,
  getAuditSeverityColor,
  getAuditSeverityIcon,
  // Utilidades de fecha
  formatRelativeDate,
  formatFullDate,
  // Utilidades de validación
  isValidAdminEmail,
  isValidAdminUsername,
  isValidAdminPassword,
  isValidRoleName,
  // Utilidades de permisos
  canUserPerformAction,
  getEffectivePermissions,
  groupPermissionsByCategory,
  // Utilidades de estadísticas
  calculatePercentageChange,
  formatLargeNumber,
  formatCurrency,
} from './admin.mappers';

// Re-export types from admin types file
export type {
  // Enums
  AdminRole,
  AdminUserStatus,
  AuditSeverity,
  AuditStatus,
  PermissionAction,
  // DTOs
  CreateAdminDto,
  PromoteUserDto,
  DemoteAdminDto,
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
  // Response Types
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
  // Paginated Responses
  PaginatedMeta,
  PaginatedAdminsResponse,
  PaginatedAdminUsersResponse,
  PaginatedRolesResponse,
  PaginatedPermissionsResponse,
  PaginatedAuditLogsResponse,
  // Event Types
  AdminEventType,
  AdminEvent,
  // Error Types
  AdminErrorCode,
  AdminError,
} from '@/types/admin.types';
