/**
 * Hook useNotification
 * Hook de React Query para gestión de notificaciones
 */

import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { useCallback, useMemo, useEffect, useState } from 'react';
import type {
  INotification,
  INotificationSettings,
  IPushToken,
  IPaginatedNotifications,
  CreateNotificationDto,
  BulkCreateNotificationDto,
  UpdateNotificationSettingsDto,
  RegisterPushTokenDto,
  NotificationQueryDto,
  NotificationType,
} from '@/types/notification.types';
import { NotificationPriority } from '@/types/notification.types';
import { apiClient } from '@/lib/api/client';

// Alias types for compatibility
type ICreateNotificationDTO = CreateNotificationDto;
type IBulkCreateNotificationDTO = BulkCreateNotificationDto;
type IUpdateNotificationSettingsDTO = UpdateNotificationSettingsDto;
type IRegisterPushTokenDTO = RegisterPushTokenDto;
type INotificationFilters = NotificationQueryDto;

// WebSocket types (local definitions)
enum NotificationWebSocketEvent {
  NEW_NOTIFICATION = 'new_notification',
  NOTIFICATION_UPDATED = 'notification_updated',
  NOTIFICATION_DELETED = 'notification_deleted',
  ALL_READ = 'all_read',
}

interface INotificationWebSocketMessage {
  event: NotificationWebSocketEvent;
  data?: INotification;
  notificationId?: string;
}

// ============================================================================
// CONSTANTES Y CONFIGURACIÓN
// ============================================================================

const API_BASE = '/notifications';

export const notificationKeys = {
  all: ['notifications'] as const,
  lists: () => [...notificationKeys.all, 'list'] as const,
  list: (filters: INotificationFilters) => [...notificationKeys.lists(), filters] as const,
  myNotifications: (filters?: Partial<INotificationFilters>) =>
    [...notificationKeys.all, 'my', filters] as const,
  userNotifications: (userId: string, filters?: Partial<INotificationFilters>) =>
    [...notificationKeys.all, 'user', userId, filters] as const,
  details: () => [...notificationKeys.all, 'detail'] as const,
  detail: (id: string) => [...notificationKeys.details(), id] as const,
  unreadCount: () => [...notificationKeys.all, 'unreadCount'] as const,
  countByType: () => [...notificationKeys.all, 'countByType'] as const,
  settings: () => [...notificationKeys.all, 'settings'] as const,
  userSettings: (userId: string) => [...notificationKeys.settings(), userId] as const,
  pushTokens: () => [...notificationKeys.all, 'pushTokens'] as const,
  userPushTokens: (userId: string) => [...notificationKeys.pushTokens(), userId] as const,
  stats: () => [...notificationKeys.all, 'stats'] as const,
};

// ============================================================================
// FUNCIONES API
// ============================================================================

async function fetchMyNotifications(
  filters?: Partial<INotificationFilters>
): Promise<IPaginatedNotifications> {
  const params = new URLSearchParams();
  if (filters?.page) params.append('page', String(filters.page));
  if (filters?.limit) params.append('limit', String(filters.limit));
  if (filters?.type) params.append('type', String(filters.type));
  if (filters?.priority) params.append('priority', filters.priority);
  if (filters?.isRead !== undefined) params.append('isRead', String(filters.isRead));
  if (filters?.startDate) params.append('startDate', filters.startDate);
  if (filters?.endDate) params.append('endDate', filters.endDate);
  
  const queryString = params.toString();
  const url = `${API_BASE}/me${queryString ? `?${queryString}` : ''}`;
  const response = await apiClient.get<IPaginatedNotifications>(url);
  return response.data!;
}

async function fetchUserNotifications(
  userId: string,
  filters?: Partial<INotificationFilters>
): Promise<IPaginatedNotifications> {
  const params = new URLSearchParams();
  if (filters?.page) params.append('page', String(filters.page));
  if (filters?.limit) params.append('limit', String(filters.limit));
  if (filters?.type) params.append('type', String(filters.type));
  if (filters?.priority) params.append('priority', filters.priority);
  if (filters?.isRead !== undefined) params.append('isRead', String(filters.isRead));
  
  const queryString = params.toString();
  const url = `${API_BASE}/user/${userId}${queryString ? `?${queryString}` : ''}`;
  const response = await apiClient.get<IPaginatedNotifications>(url);
  return response.data!;
}

async function fetchNotification(id: string): Promise<INotification> {
  const response = await apiClient.get<INotification>(`${API_BASE}/${id}`);
  return response.data!;
}

async function fetchUnreadCount(): Promise<number> {
  const response = await apiClient.get<{ count: number }>(`${API_BASE}/unread/count`);
  return response.data!.count;
}

async function fetchCountByType(): Promise<Record<NotificationType, number>> {
  const response = await apiClient.get<Record<NotificationType, number>>(`${API_BASE}/count/by-type`);
  return response.data!;
}

async function createNotification(data: ICreateNotificationDTO): Promise<INotification> {
  const response = await apiClient.post<INotification>(API_BASE, data);
  return response.data!;
}

async function bulkCreateNotifications(
  data: IBulkCreateNotificationDTO
): Promise<{ created: number; failed: number }> {
  const response = await apiClient.post<{ created: number; failed: number }>(`${API_BASE}/bulk`, data);
  return response.data!;
}

async function markAsRead(id: string): Promise<INotification> {
  const response = await apiClient.patch<INotification>(`${API_BASE}/${id}/read`, {});
  return response.data!;
}

async function markMultipleAsRead(ids: string[]): Promise<{ updated: number }> {
  const response = await apiClient.patch<{ updated: number }>(`${API_BASE}/read`, { ids });
  return response.data!;
}

async function markAllAsRead(): Promise<{ updated: number }> {
  const response = await apiClient.patch<{ updated: number }>(`${API_BASE}/read-all`, {});
  return response.data!;
}

async function deleteNotification(id: string): Promise<void> {
  await apiClient.delete(`${API_BASE}/${id}`);
}

async function deleteMultipleNotifications(ids: string[]): Promise<{ deleted: number }> {
  const response = await apiClient.post<{ deleted: number }>(`${API_BASE}/delete-multiple`, { ids });
  return response.data!;
}

// Settings API
async function fetchMySettings(): Promise<INotificationSettings> {
  const response = await apiClient.get<INotificationSettings>(`${API_BASE}/settings/me`);
  return response.data!;
}

async function fetchUserSettings(userId: string): Promise<INotificationSettings> {
  const response = await apiClient.get<INotificationSettings>(`${API_BASE}/settings/${userId}`);
  return response.data!;
}

async function updateSettings(data: IUpdateNotificationSettingsDTO): Promise<INotificationSettings> {
  const response = await apiClient.patch<INotificationSettings>(`${API_BASE}/settings`, data);
  return response.data!;
}

// Push Tokens API
async function fetchMyPushTokens(): Promise<IPushToken[]> {
  const response = await apiClient.get<IPushToken[]>(`${API_BASE}/push-tokens/me`);
  return response.data!;
}

async function registerPushToken(data: IRegisterPushTokenDTO): Promise<IPushToken> {
  const response = await apiClient.post<IPushToken>(`${API_BASE}/push-tokens`, data);
  return response.data!;
}

async function unregisterPushToken(token: string): Promise<void> {
  await apiClient.delete(`${API_BASE}/push-tokens/${encodeURIComponent(token)}`);
}

async function unregisterAllPushTokens(): Promise<{ deleted: number }> {
  const response = await apiClient.delete<{ deleted: number }>(`${API_BASE}/push-tokens`);
  return response.data!;
}

// Stats API
async function fetchNotificationStats(): Promise<{
  total: number;
  unread: number;
  byType: Record<string, number>;
  byPriority: Record<string, number>;
  byChannel: Record<string, number>;
  last24h: number;
  last7d: number;
}> {
  const response = await apiClient.get<{
    total: number;
    unread: number;
    byType: Record<string, number>;
    byPriority: Record<string, number>;
    byChannel: Record<string, number>;
    last24h: number;
    last7d: number;
  }>(`${API_BASE}/stats`);
  return response.data!;
}

// ============================================================================
// HOOKS DE NOTIFICACIONES
// ============================================================================

/**
 * Hook para obtener mis notificaciones
 */
export function useMyNotifications(filters?: Partial<INotificationFilters>) {
  return useQuery({
    queryKey: notificationKeys.myNotifications(filters),
    queryFn: () => fetchMyNotifications(filters),
    staleTime: 30 * 1000, // 30 segundos
  });
}

/**
 * Hook para obtener notificaciones de un usuario (admin)
 */
export function useUserNotifications(userId: string, filters?: Partial<INotificationFilters>) {
  return useQuery({
    queryKey: notificationKeys.userNotifications(userId, filters),
    queryFn: () => fetchUserNotifications(userId, filters),
    enabled: !!userId,
  });
}

/**
 * Hook para scroll infinito de notificaciones
 */
export function useInfiniteNotifications(filters?: Partial<Omit<INotificationFilters, 'page'>>) {
  return useInfiniteQuery({
    queryKey: notificationKeys.myNotifications(filters),
    queryFn: ({ pageParam = 1 }) => fetchMyNotifications({ ...filters, page: pageParam }),
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });
}

/**
 * Hook para obtener una notificación por ID
 */
export function useNotificationDetail(id: string) {
  return useQuery({
    queryKey: notificationKeys.detail(id),
    queryFn: () => fetchNotification(id),
    enabled: !!id,
  });
}

/**
 * Hook para obtener contador de no leídas
 */
export function useUnreadCount() {
  return useQuery({
    queryKey: notificationKeys.unreadCount(),
    queryFn: fetchUnreadCount,
    staleTime: 30 * 1000,
    refetchInterval: 60 * 1000, // Refetch cada minuto
  });
}

/**
 * Hook para obtener conteo por tipo
 */
export function useNotificationCountByType() {
  return useQuery({
    queryKey: notificationKeys.countByType(),
    queryFn: fetchCountByType,
  });
}

// ============================================================================
// HOOKS DE MUTACIÓN
// ============================================================================

/**
 * Hook para crear notificación
 */
export function useCreateNotification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createNotification,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.lists() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.unreadCount() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.stats() });
    },
  });
}

/**
 * Hook para crear notificaciones en bulk
 */
export function useBulkCreateNotifications() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: bulkCreateNotifications,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.lists() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.unreadCount() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.stats() });
    },
  });
}

/**
 * Hook para marcar como leída
 */
export function useMarkAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markAsRead,
    onSuccess: (updatedNotification) => {
      queryClient.setQueryData(
        notificationKeys.detail(updatedNotification.id),
        updatedNotification
      );
      queryClient.invalidateQueries({ queryKey: notificationKeys.myNotifications() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.unreadCount() });
    },
  });
}

/**
 * Hook para marcar múltiples como leídas
 */
export function useMarkMultipleAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markMultipleAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.myNotifications() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.unreadCount() });
    },
  });
}

/**
 * Hook para marcar todas como leídas
 */
export function useMarkAllAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markAllAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.myNotifications() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.unreadCount() });
    },
  });
}

/**
 * Hook para eliminar notificación
 */
export function useDeleteNotification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteNotification,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: notificationKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: notificationKeys.myNotifications() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.unreadCount() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.stats() });
    },
  });
}

/**
 * Hook para eliminar múltiples notificaciones
 */
export function useDeleteMultipleNotifications() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteMultipleNotifications,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.myNotifications() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.unreadCount() });
      queryClient.invalidateQueries({ queryKey: notificationKeys.stats() });
    },
  });
}

// ============================================================================
// HOOKS DE SETTINGS
// ============================================================================

/**
 * Hook para obtener mis configuraciones
 */
export function useMyNotificationSettings() {
  return useQuery({
    queryKey: notificationKeys.settings(),
    queryFn: fetchMySettings,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
}

/**
 * Hook para obtener configuraciones de usuario
 */
export function useUserNotificationSettings(userId: string) {
  return useQuery({
    queryKey: notificationKeys.userSettings(userId),
    queryFn: () => fetchUserSettings(userId),
    enabled: !!userId,
  });
}

/**
 * Hook para actualizar configuraciones
 */
export function useUpdateNotificationSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateSettings,
    onSuccess: (updatedSettings) => {
      queryClient.setQueryData(notificationKeys.settings(), updatedSettings);
    },
  });
}

// ============================================================================
// HOOKS DE PUSH TOKENS
// ============================================================================

/**
 * Hook para obtener mis push tokens
 */
export function useMyPushTokens() {
  return useQuery({
    queryKey: notificationKeys.pushTokens(),
    queryFn: fetchMyPushTokens,
  });
}

/**
 * Hook para registrar push token
 */
export function useRegisterPushToken() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: registerPushToken,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.pushTokens() });
    },
  });
}

/**
 * Hook para eliminar push token
 */
export function useUnregisterPushToken() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: unregisterPushToken,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.pushTokens() });
    },
  });
}

/**
 * Hook para eliminar todos los push tokens
 */
export function useUnregisterAllPushTokens() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: unregisterAllPushTokens,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.pushTokens() });
    },
  });
}

// ============================================================================
// HOOKS DE ESTADÍSTICAS
// ============================================================================

/**
 * Hook para obtener estadísticas
 */
export function useNotificationStats() {
  return useQuery({
    queryKey: notificationKeys.stats(),
    queryFn: fetchNotificationStats,
    staleTime: 5 * 60 * 1000,
  });
}

// ============================================================================
// HOOK DE WEBSOCKET
// ============================================================================

/**
 * Hook para WebSocket de notificaciones en tiempo real
 */
export function useNotificationWebSocket(enabled = true) {
  const queryClient = useQueryClient();
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState<INotificationWebSocketMessage | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3001';
    const ws = new WebSocket(`${wsUrl}/notifications`);

    ws.onopen = () => {
      setIsConnected(true);
      console.log('Notification WebSocket connected');
    };

    ws.onmessage = (event) => {
      try {
        const message: INotificationWebSocketMessage = JSON.parse(event.data);
        setLastMessage(message);

        // Actualizar cache según el evento
        switch (message.event) {
          case NotificationWebSocketEvent.NEW_NOTIFICATION:
          case NotificationWebSocketEvent.NOTIFICATION_UPDATED:
            queryClient.invalidateQueries({ queryKey: notificationKeys.myNotifications() });
            queryClient.invalidateQueries({ queryKey: notificationKeys.unreadCount() });
            break;

          case NotificationWebSocketEvent.NOTIFICATION_DELETED:
            queryClient.invalidateQueries({ queryKey: notificationKeys.myNotifications() });
            queryClient.invalidateQueries({ queryKey: notificationKeys.unreadCount() });
            break;

          case NotificationWebSocketEvent.ALL_READ:
            queryClient.invalidateQueries({ queryKey: notificationKeys.myNotifications() });
            queryClient.setQueryData(notificationKeys.unreadCount(), 0);
            break;
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    ws.onclose = () => {
      setIsConnected(false);
      console.log('Notification WebSocket disconnected');
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    setSocket(ws);

    return () => {
      ws.close();
    };
  }, [enabled, queryClient]);

  return {
    socket,
    isConnected,
    lastMessage,
  };
}

// ============================================================================
// HOOK COMBINADO
// ============================================================================

/**
 * Hook combinado para el panel de notificaciones
 */
export function useNotificationPanel() {
  const { data: notifications, isLoading, error, refetch } = useMyNotifications();
  const { data: unreadCount = 0 } = useUnreadCount();
  const { data: settings } = useMyNotificationSettings();
  const markAsReadMutation = useMarkAsRead();
  const markAllAsReadMutation = useMarkAllAsRead();
  const deleteMutation = useDeleteNotification();

  const notificationList = notifications?.notifications || [];

  const unreadNotifications = useMemo(
    () => notificationList.filter((n: INotification) => !n.isRead) || [],
    [notificationList]
  );

  const readNotifications = useMemo(
    () => notificationList.filter((n: INotification) => n.isRead) || [],
    [notificationList]
  );

  const highPriorityNotifications = useMemo(
    () =>
      notificationList.filter(
        (n: INotification) => !n.isRead && (n.priority === NotificationPriority.HIGH || n.priority === NotificationPriority.URGENT)
      ) || [],
    [notificationList]
  );

  const handleMarkAsRead = useCallback(
    async (id: string) => {
      await markAsReadMutation.mutateAsync(id);
    },
    [markAsReadMutation]
  );

  const handleMarkAllAsRead = useCallback(async () => {
    await markAllAsReadMutation.mutateAsync();
  }, [markAllAsReadMutation]);

  const handleDelete = useCallback(
    async (id: string) => {
      await deleteMutation.mutateAsync(id);
    },
    [deleteMutation]
  );

  return {
    notifications: notificationList,
    unreadNotifications,
    readNotifications,
    highPriorityNotifications,
    unreadCount,
    settings,
    total: notifications?.total || 0,
    isLoading,
    error,
    refetch,
    markAsRead: handleMarkAsRead,
    markAllAsRead: handleMarkAllAsRead,
    deleteNotification: handleDelete,
    isMarkingRead: markAsReadMutation.isPending,
    isMarkingAllRead: markAllAsReadMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}

/**
 * Hook para administración de notificaciones
 */
export function useNotificationAdmin() {
  const { data: stats, isLoading: statsLoading } = useNotificationStats();
  const { data: countByType } = useNotificationCountByType();
  const createMutation = useCreateNotification();
  const bulkCreateMutation = useBulkCreateNotifications();
  const deleteMultipleMutation = useDeleteMultipleNotifications();

  const handleCreate = useCallback(
    async (data: ICreateNotificationDTO) => {
      return createMutation.mutateAsync(data);
    },
    [createMutation]
  );

  const handleBulkCreate = useCallback(
    async (data: IBulkCreateNotificationDTO) => {
      return bulkCreateMutation.mutateAsync(data);
    },
    [bulkCreateMutation]
  );

  const handleDeleteMultiple = useCallback(
    async (ids: string[]) => {
      return deleteMultipleMutation.mutateAsync(ids);
    },
    [deleteMultipleMutation]
  );

  return {
    stats,
    countByType,
    isLoading: statsLoading,
    create: handleCreate,
    bulkCreate: handleBulkCreate,
    deleteMultiple: handleDeleteMultiple,
    isCreating: createMutation.isPending,
    isBulkCreating: bulkCreateMutation.isPending,
    isDeleting: deleteMultipleMutation.isPending,
  };
}

// ============================================================================
// EXPORT POR DEFECTO
// ============================================================================

export default {
  // Queries
  useMyNotifications,
  useUserNotifications,
  useInfiniteNotifications,
  useNotificationDetail,
  useUnreadCount,
  useNotificationCountByType,
  useNotificationStats,
  // Settings
  useMyNotificationSettings,
  useUserNotificationSettings,
  useUpdateNotificationSettings,
  // Push Tokens
  useMyPushTokens,
  useRegisterPushToken,
  useUnregisterPushToken,
  useUnregisterAllPushTokens,
  // Mutations
  useCreateNotification,
  useBulkCreateNotifications,
  useMarkAsRead,
  useMarkMultipleAsRead,
  useMarkAllAsRead,
  useDeleteNotification,
  useDeleteMultipleNotifications,
  // Combined
  useNotificationPanel,
  useNotificationAdmin,
  // WebSocket
  useNotificationWebSocket,
};
