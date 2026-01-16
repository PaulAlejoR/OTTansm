/**
 * Admin Mappers
 * Funciones de transformación y utilidades para datos de administración
 */

import {
  AdminRole,
  AdminUserStatus,
  AuditSeverity,
  AuditStatus,
} from '@/types/admin.types';

import type {
  Admin,
  AdminUser,
  Role,
  Permission,
  AuditLog,
  DashboardStats,
  SystemStats,
} from '@/types/admin.types';

// ============================================================================
// MAPPERS DE RESPUESTA API
// ============================================================================

/**
 * Mapear respuesta de dashboard
 */
export function mapDashboardStats(data: unknown): DashboardStats {
  const raw = data as Record<string, unknown>;
  
  return {
    users: {
      total: (raw.users as Record<string, number>)?.total ?? 0,
      active: (raw.users as Record<string, number>)?.active ?? 0,
      newToday: (raw.users as Record<string, number>)?.newToday ?? 0,
      newThisWeek: (raw.users as Record<string, number>)?.newThisWeek ?? 0,
    },
    videos: {
      total: (raw.videos as Record<string, number>)?.total ?? 0,
      published: (raw.videos as Record<string, number>)?.published ?? 0,
      processing: (raw.videos as Record<string, number>)?.processing ?? 0,
      pendingReview: (raw.videos as Record<string, number>)?.pendingReview ?? 0,
    },
    channels: {
      total: (raw.channels as Record<string, number>)?.total ?? 0,
      active: (raw.channels as Record<string, number>)?.active ?? 0,
      verified: (raw.channels as Record<string, number>)?.verified ?? 0,
    },
    revenue: {
      today: (raw.revenue as Record<string, number>)?.today ?? 0,
      thisWeek: (raw.revenue as Record<string, number>)?.thisWeek ?? 0,
      thisMonth: (raw.revenue as Record<string, number>)?.thisMonth ?? 0,
    },
  };
}

/**
 * Mapear admin desde respuesta API
 */
export function mapAdmin(data: unknown): Admin {
  const raw = data as Record<string, unknown>;
  
  return {
    id: String(raw.id ?? ''),
    email: String(raw.email ?? ''),
    username: String(raw.username ?? ''),
    firstName: raw.firstName ? String(raw.firstName) : undefined,
    lastName: raw.lastName ? String(raw.lastName) : undefined,
    role: (raw.role as AdminRole) ?? AdminRole.ADMIN,
    status: (raw.status as AdminUserStatus) ?? AdminUserStatus.ACTIVE,
    isActive: Boolean(raw.isActive ?? true),
    lastLoginAt: raw.lastLoginAt ? String(raw.lastLoginAt) : undefined,
    createdAt: String(raw.createdAt ?? new Date().toISOString()),
    updatedAt: raw.updatedAt ? String(raw.updatedAt) : undefined,
  };
}

/**
 * Mapear usuario administrado
 */
export function mapAdminUser(data: unknown): AdminUser {
  const raw = data as Record<string, unknown>;
  
  return {
    id: String(raw.id ?? ''),
    email: String(raw.email ?? ''),
    username: String(raw.username ?? ''),
    firstName: raw.firstName ? String(raw.firstName) : undefined,
    lastName: raw.lastName ? String(raw.lastName) : undefined,
    displayName: raw.displayName ? String(raw.displayName) : undefined,
    avatarUrl: raw.avatarUrl ? String(raw.avatarUrl) : undefined,
    role: String(raw.role ?? 'user'),
    status: (raw.status as AdminUserStatus) ?? AdminUserStatus.ACTIVE,
    isActive: Boolean(raw.isActive ?? true),
    emailVerified: Boolean(raw.emailVerified ?? false),
    phoneNumber: raw.phoneNumber ? String(raw.phoneNumber) : undefined,
    phoneVerified: Boolean(raw.phoneVerified ?? false),
    createdAt: String(raw.createdAt ?? new Date().toISOString()),
    lastLoginAt: raw.lastLoginAt ? String(raw.lastLoginAt) : undefined,
    stats: raw.stats ? {
      videosCount: (raw.stats as Record<string, number>)?.videosCount ?? 0,
      channelsCount: (raw.stats as Record<string, number>)?.channelsCount ?? 0,
      subscribersCount: (raw.stats as Record<string, number>)?.subscribersCount ?? 0,
      totalViews: (raw.stats as Record<string, number>)?.totalViews ?? 0,
    } : undefined,
  };
}

/**
 * Mapear rol
 */
export function mapRole(data: unknown): Role {
  const raw = data as Record<string, unknown>;
  
  return {
    id: String(raw.id ?? ''),
    name: String(raw.name ?? ''),
    displayName: String(raw.displayName ?? ''),
    description: raw.description ? String(raw.description) : undefined,
    priority: Number(raw.priority ?? 0),
    isSystem: Boolean(raw.isSystem ?? false),
    usersCount: raw.usersCount ? Number(raw.usersCount) : undefined,
    permissionsCount: raw.permissionsCount ? Number(raw.permissionsCount) : undefined,
    permissions: raw.permissions ? (raw.permissions as unknown[]).map(mapPermission) : undefined,
    createdAt: String(raw.createdAt ?? new Date().toISOString()),
    updatedAt: raw.updatedAt ? String(raw.updatedAt) : undefined,
  };
}

/**
 * Mapear permiso
 */
export function mapPermission(data: unknown): Permission {
  const raw = data as Record<string, unknown>;
  
  return {
    id: String(raw.id ?? ''),
    name: String(raw.name ?? ''),
    displayName: String(raw.displayName ?? ''),
    description: raw.description ? String(raw.description) : undefined,
    category: String(raw.category ?? 'general'),
    resource: String(raw.resource ?? ''),
    action: raw.action as Permission['action'],
    isSystem: Boolean(raw.isSystem ?? false),
    createdAt: raw.createdAt ? String(raw.createdAt) : undefined,
  };
}

/**
 * Mapear log de auditoría
 */
export function mapAuditLog(data: unknown): AuditLog {
  const raw = data as Record<string, unknown>;
  
  return {
    id: String(raw.id ?? ''),
    userId: raw.userId ? String(raw.userId) : undefined,
    action: String(raw.action ?? ''),
    resourceType: String(raw.resourceType ?? ''),
    resourceId: raw.resourceId ? String(raw.resourceId) : undefined,
    severity: (raw.severity as AuditSeverity) ?? AuditSeverity.INFO,
    description: raw.description ? String(raw.description) : undefined,
    metadata: raw.metadata as Record<string, unknown> | undefined,
    ipAddress: raw.ipAddress ? String(raw.ipAddress) : undefined,
    userAgent: raw.userAgent ? String(raw.userAgent) : undefined,
    changesBefore: raw.changesBefore as Record<string, unknown> | undefined,
    changesAfter: raw.changesAfter as Record<string, unknown> | undefined,
    status: (raw.status as AuditStatus) ?? AuditStatus.SUCCESS,
    errorMessage: raw.errorMessage ? String(raw.errorMessage) : undefined,
    createdAt: String(raw.createdAt ?? new Date().toISOString()),
    user: raw.user ? {
      id: String((raw.user as Record<string, unknown>).id ?? ''),
      username: String((raw.user as Record<string, unknown>).username ?? ''),
      email: String((raw.user as Record<string, unknown>).email ?? ''),
    } : undefined,
  };
}

// ============================================================================
// UTILIDADES DE FORMATO
// ============================================================================

/**
 * Obtener nombre completo del admin
 */
export function getAdminFullName(admin: Admin): string {
  if (admin.firstName && admin.lastName) {
    return `${admin.firstName} ${admin.lastName}`;
  }
  return admin.firstName || admin.lastName || admin.username;
}

/**
 * Obtener iniciales del admin
 */
export function getAdminInitials(admin: Admin): string {
  if (admin.firstName && admin.lastName) {
    return `${admin.firstName[0]}${admin.lastName[0]}`.toUpperCase();
  }
  return admin.username.substring(0, 2).toUpperCase();
}

/**
 * Obtener nombre de usuario mostrable
 */
export function getUserDisplayName(user: AdminUser): string {
  return user.displayName || 
         (user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : null) ||
         user.firstName ||
         user.username;
}

/**
 * Obtener color del badge de rol
 */
export function getRoleBadgeColor(role: string): string {
  const roleColors: Record<string, string> = {
    superadmin: 'bg-red-500',
    admin: 'bg-purple-500',
    moderator: 'bg-blue-500',
    creator: 'bg-green-500',
    premium: 'bg-yellow-500',
    user: 'bg-gray-500',
  };
  return roleColors[role.toLowerCase()] || 'bg-gray-500';
}

/**
 * Obtener color del badge de estado
 */
export function getStatusBadgeColor(status: AdminUserStatus): string {
  const statusColors: Record<AdminUserStatus, string> = {
    [AdminUserStatus.ACTIVE]: 'bg-green-500',
    [AdminUserStatus.INACTIVE]: 'bg-gray-500',
    [AdminUserStatus.SUSPENDED]: 'bg-yellow-500',
    [AdminUserStatus.BANNED]: 'bg-red-500',
    [AdminUserStatus.DELETED]: 'bg-gray-800',
  };
  return statusColors[status] || 'bg-gray-500';
}

/**
 * Obtener texto del estado
 */
export function getStatusText(status: AdminUserStatus): string {
  const statusTexts: Record<AdminUserStatus, string> = {
    [AdminUserStatus.ACTIVE]: 'Activo',
    [AdminUserStatus.INACTIVE]: 'Inactivo',
    [AdminUserStatus.SUSPENDED]: 'Suspendido',
    [AdminUserStatus.BANNED]: 'Baneado',
    [AdminUserStatus.DELETED]: 'Eliminado',
  };
  return statusTexts[status] || status;
}

/**
 * Obtener texto del rol
 */
export function getRoleText(role: string): string {
  const roleTexts: Record<string, string> = {
    superadmin: 'Super Admin',
    admin: 'Administrador',
    moderator: 'Moderador',
    creator: 'Creador',
    premium: 'Premium',
    user: 'Usuario',
  };
  return roleTexts[role.toLowerCase()] || role;
}

/**
 * Obtener color de severidad de auditoría
 */
export function getAuditSeverityColor(severity: AuditSeverity): string {
  const severityColors: Record<AuditSeverity, string> = {
    [AuditSeverity.DEBUG]: 'text-gray-400',
    [AuditSeverity.INFO]: 'text-blue-500',
    [AuditSeverity.WARNING]: 'text-yellow-500',
    [AuditSeverity.ERROR]: 'text-red-500',
    [AuditSeverity.CRITICAL]: 'text-red-700',
  };
  return severityColors[severity] || 'text-gray-500';
}

/**
 * Obtener ícono de severidad
 */
export function getAuditSeverityIcon(severity: AuditSeverity): string {
  const severityIcons: Record<AuditSeverity, string> = {
    [AuditSeverity.DEBUG]: '🔍',
    [AuditSeverity.INFO]: 'ℹ️',
    [AuditSeverity.WARNING]: '⚠️',
    [AuditSeverity.ERROR]: '❌',
    [AuditSeverity.CRITICAL]: '🚨',
  };
  return severityIcons[severity] || 'ℹ️';
}

// ============================================================================
// UTILIDADES DE FECHA
// ============================================================================

/**
 * Formatear fecha relativa
 */
export function formatRelativeDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'Hace un momento';
  if (diffMins < 60) return `Hace ${diffMins} minuto${diffMins !== 1 ? 's' : ''}`;
  if (diffHours < 24) return `Hace ${diffHours} hora${diffHours !== 1 ? 's' : ''}`;
  if (diffDays < 7) return `Hace ${diffDays} día${diffDays !== 1 ? 's' : ''}`;
  
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Formatear fecha completa
 */
export function formatFullDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// ============================================================================
// UTILIDADES DE VALIDACIÓN
// ============================================================================

/**
 * Validar email de admin
 */
export function isValidAdminEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validar username de admin
 */
export function isValidAdminUsername(username: string): boolean {
  // 3-50 caracteres, alfanuméricos, guiones y guiones bajos
  const usernameRegex = /^[a-zA-Z0-9_-]{3,50}$/;
  return usernameRegex.test(username);
}

/**
 * Validar password de admin
 */
export function isValidAdminPassword(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Mínimo 8 caracteres');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Al menos una mayúscula');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Al menos una minúscula');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Al menos un número');
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Al menos un carácter especial');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validar nombre de rol
 */
export function isValidRoleName(name: string): boolean {
  // Solo minúsculas y guiones bajos, máx 50 caracteres
  const roleNameRegex = /^[a-z_]{1,50}$/;
  return roleNameRegex.test(name);
}

// ============================================================================
// UTILIDADES DE PERMISOS
// ============================================================================

/**
 * Verificar si usuario puede realizar acción
 */
export function canUserPerformAction(
  userRole: string,
  requiredRoles: string[]
): boolean {
  return requiredRoles.includes(userRole.toLowerCase());
}

/**
 * Obtener permisos efectivos de roles
 */
export function getEffectivePermissions(roles: Role[]): string[] {
  const permissions = new Set<string>();
  
  roles.forEach(role => {
    role.permissions?.forEach(permission => {
      permissions.add(permission.name);
    });
  });
  
  return Array.from(permissions);
}

/**
 * Agrupar permisos por categoría
 */
export function groupPermissionsByCategory(permissions: Permission[]): Record<string, Permission[]> {
  return permissions.reduce((acc, permission) => {
    const category = permission.category || 'general';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(permission);
    return acc;
  }, {} as Record<string, Permission[]>);
}

// ============================================================================
// UTILIDADES DE ESTADÍSTICAS
// ============================================================================

/**
 * Calcular porcentaje de cambio
 */
export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
}

/**
 * Formatear número grande
 */
export function formatLargeNumber(num: number): string {
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(1)}M`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1)}K`;
  }
  return num.toString();
}

/**
 * Formatear moneda
 */
export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency,
  }).format(amount);
}
