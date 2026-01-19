/**
 * useSocial - React Query hooks para funciones sociales
 * Follows, blocks, shares, reactions, feed, menciones
 */

import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { socialApi } from '@/services/social/social.api';
import { extractData } from '@/lib/api/helpers';
import type {
  IFollow,
  IBlock,
  IShare,
  IReaction,
  IActivity,
  IMention,
  ISocialStats,
  IReactionCounts,
  IFollowStats,
  IShareStats,
  FollowQueryDto,
  FeedQueryDto,
  ShareContentDto,
  AddReactionDto,
  MentionQueryDto,
  BlockUserDto,
  TargetType,
} from '@/types/social.types';

// =============================================================================
// QUERY KEYS
// =============================================================================

export const socialKeys = {
  all: ['social'] as const,
  
  // Follows
  followers: (query?: FollowQueryDto) => [...socialKeys.all, 'followers', query] as const,
  following: (query?: FollowQueryDto) => [...socialKeys.all, 'following', query] as const,
  userFollowers: (userId: string, query?: FollowQueryDto) => [...socialKeys.all, 'followers', userId, query] as const,
  userFollowing: (userId: string, query?: FollowQueryDto) => [...socialKeys.all, 'following', userId, query] as const,
  followRequests: (query?: FollowQueryDto) => [...socialKeys.all, 'follow-requests', query] as const,
  followStats: (userId?: string) => [...socialKeys.all, 'follow-stats', userId] as const,
  
  // Blocks
  blocks: (query?: { page?: number; limit?: number }) => [...socialKeys.all, 'blocks', query] as const,
  isBlocked: (userId: string) => [...socialKeys.all, 'is-blocked', userId] as const,
  
  // Shares
  myShares: (query?: { page?: number; limit?: number; platform?: string }) => [...socialKeys.all, 'my-shares', query] as const,
  resourceShares: (targetType: TargetType, targetId: string, query?: { page?: number; limit?: number }) => [...socialKeys.all, 'shares', targetType, targetId, query] as const,
  shareStats: (shareId: string) => [...socialKeys.all, 'share-stats', shareId] as const,
  
  // Reactions
  resourceReactions: (targetType: TargetType, targetId: string, query?: { page?: number; limit?: number }) => [...socialKeys.all, 'reactions', targetType, targetId, query] as const,
  reactionCounts: (targetType: TargetType, targetId: string) => [...socialKeys.all, 'reaction-counts', targetType, targetId] as const,
  myReactions: (query?: { page?: number; limit?: number }) => [...socialKeys.all, 'my-reactions', query] as const,
  
  // Feed
  myFeed: (query?: FeedQueryDto) => [...socialKeys.all, 'feed', query] as const,
  userFeed: (userId: string, query?: FeedQueryDto) => [...socialKeys.all, 'feed', userId, query] as const,
  myActivity: (query?: FeedQueryDto) => [...socialKeys.all, 'activity', query] as const,
  userActivity: (userId: string, query?: FeedQueryDto) => [...socialKeys.all, 'activity', userId, query] as const,
  
  // Mentions
  mentions: (query?: MentionQueryDto) => [...socialKeys.all, 'mentions', query] as const,
  unreadMentionsCount: () => [...socialKeys.all, 'unread-mentions-count'] as const,
  
  // Stats
  myStats: () => [...socialKeys.all, 'stats'] as const,
  userStats: (userId: string) => [...socialKeys.all, 'stats', userId] as const,
};

// =============================================================================
// FOLLOW HOOKS
// =============================================================================

/**
 * Hook para seguir/dejar de seguir usuario
 */
export function useFollowUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId: string) => extractData(await socialApi.followUser(userId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: socialKeys.all });
    },
  });
}

export function useUnfollowUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId: string) => extractData(await socialApi.unfollowUser(userId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: socialKeys.all });
    },
  });
}

/**
 * Hook para obtener mis seguidores
 */
export function useMyFollowers(query?: FollowQueryDto) {
  return useQuery({
    queryKey: socialKeys.followers(query),
    queryFn: async () => extractData(await socialApi.getMyFollowers(query)),
  });
}

/**
 * Hook para obtener mis seguidos
 */
export function useMyFollowing(query?: FollowQueryDto) {
  return useQuery({
    queryKey: socialKeys.following(query),
    queryFn: async () => extractData(await socialApi.getMyFollowing(query)),
  });
}

/**
 * Hook para obtener seguidores de un usuario
 */
export function useUserFollowers(userId: string, query?: FollowQueryDto) {
  return useQuery({
    queryKey: socialKeys.userFollowers(userId, query),
    queryFn: async () => extractData(await socialApi.getUserFollowers(userId, query)),
    enabled: !!userId,
  });
}

/**
 * Hook para obtener seguidos de un usuario
 */
export function useUserFollowing(userId: string, query?: FollowQueryDto) {
  return useQuery({
    queryKey: socialKeys.userFollowing(userId, query),
    queryFn: async () => extractData(await socialApi.getUserFollowing(userId, query)),
    enabled: !!userId,
  });
}

/**
 * Hook para toggle notificaciones de follow
 */
export function useToggleFollowNotifications() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, enabled }: { userId: string; enabled: boolean }) =>
      extractData(await socialApi.toggleFollowNotifications(userId, enabled)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: socialKeys.all });
    },
  });
}

/**
 * Hook para obtener solicitudes de follow
 */
export function useFollowRequests(query?: FollowQueryDto) {
  return useQuery({
    queryKey: socialKeys.followRequests(query),
    queryFn: async () => extractData(await socialApi.getFollowRequests(query)),
  });
}

/**
 * Hook para aceptar solicitud de follow
 */
export function useAcceptFollowRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (requestId: string) => extractData(await socialApi.acceptFollowRequest(requestId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: socialKeys.all });
    },
  });
}

/**
 * Hook para rechazar solicitud de follow
 */
export function useRejectFollowRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (requestId: string) => extractData(await socialApi.rejectFollowRequest(requestId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: socialKeys.all });
    },
  });
}

/**
 * Hook para obtener estadísticas de follow
 */
export function useFollowStats(userId?: string) {
  return useQuery({
    queryKey: socialKeys.followStats(userId),
    queryFn: async () => extractData(await socialApi.getFollowStats(userId)),
  });
}

// =============================================================================
// BLOCK HOOKS
// =============================================================================

/**
 * Hook para bloquear usuario
 */
export function useBlockUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, data }: { userId: string; data?: BlockUserDto }) =>
      extractData(await socialApi.blockUser(userId, data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: socialKeys.all });
    },
  });
}

/**
 * Hook para desbloquear usuario
 */
export function useUnblockUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId: string) => extractData(await socialApi.unblockUser(userId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: socialKeys.all });
    },
  });
}

/**
 * Hook para obtener usuarios bloqueados
 */
export function useBlockedUsers(query?: { page?: number; limit?: number }) {
  return useQuery({
    queryKey: socialKeys.blocks(query),
    queryFn: async () => extractData(await socialApi.getBlockedUsers(query)),
  });
}

/**
 * Hook para verificar si un usuario está bloqueado
 */
export function useCheckIfBlocked(userId: string) {
  return useQuery({
    queryKey: socialKeys.isBlocked(userId),
    queryFn: async () => extractData(await socialApi.checkIfBlocked(userId)),
    enabled: !!userId,
  });
}

// =============================================================================
// SHARE HOOKS
// =============================================================================

/**
 * Hook para compartir contenido
 */
export function useShareContent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ShareContentDto) => extractData(await socialApi.shareContent(data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: socialKeys.all });
    },
  });
}

/**
 * Hook para obtener mis compartidos
 */
export function useMyShares(query?: { page?: number; limit?: number; platform?: string }) {
  return useQuery({
    queryKey: socialKeys.myShares(query),
    queryFn: async () => extractData(await socialApi.getMyShares(query)),
  });
}

/**
 * Hook para obtener shares de un recurso
 */
export function useResourceShares(
  targetType: TargetType,
  targetId: string,
  query?: { page?: number; limit?: number }
) {
  return useQuery({
    queryKey: socialKeys.resourceShares(targetType, targetId, query),
    queryFn: async () => extractData(await socialApi.getResourceShares(targetType, targetId, query)),
    enabled: !!targetType && !!targetId,
  });
}

/**
 * Hook para registrar click en share
 */
export function useRecordShareClick() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (shareId: string) => extractData(await socialApi.recordShareClick(shareId)),
    onSuccess: (_, shareId) => {
      queryClient.invalidateQueries({ queryKey: socialKeys.shareStats(shareId) });
    },
  });
}

/**
 * Hook para obtener estadísticas de share
 */
export function useShareStats(shareId: string) {
  return useQuery({
    queryKey: socialKeys.shareStats(shareId),
    queryFn: async () => extractData(await socialApi.getShareStats(shareId)),
    enabled: !!shareId,
  });
}

// =============================================================================
// REACTION HOOKS
// =============================================================================

/**
 * Hook para agregar reacción
 */
export function useAddReaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: AddReactionDto) => extractData(await socialApi.addReaction(data)),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: socialKeys.reactionCounts(variables.targetType, variables.targetId),
      });
      queryClient.invalidateQueries({
        queryKey: socialKeys.resourceReactions(variables.targetType, variables.targetId),
      });
    },
  });
}

/**
 * Hook para quitar reacción
 */
export function useRemoveReaction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ targetType, targetId }: { targetType: TargetType; targetId: string }) =>
      extractData(await socialApi.removeReaction(targetType, targetId)),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: socialKeys.reactionCounts(variables.targetType, variables.targetId),
      });
      queryClient.invalidateQueries({
        queryKey: socialKeys.resourceReactions(variables.targetType, variables.targetId),
      });
    },
  });
}

/**
 * Hook para obtener reacciones de un recurso
 */
export function useResourceReactions(
  targetType: TargetType,
  targetId: string,
  query?: { page?: number; limit?: number }
) {
  return useQuery({
    queryKey: socialKeys.resourceReactions(targetType, targetId, query),
    queryFn: async () => extractData(await socialApi.getResourceReactions(targetType, targetId, query)),
    enabled: !!targetType && !!targetId,
  });
}

/**
 * Hook para obtener conteo de reacciones
 */
export function useReactionCounts(targetType: TargetType, targetId: string) {
  return useQuery({
    queryKey: socialKeys.reactionCounts(targetType, targetId),
    queryFn: async () => extractData(await socialApi.getReactionCounts(targetType, targetId)),
    enabled: !!targetType && !!targetId,
  });
}

/**
 * Hook para obtener mis reacciones
 */
export function useMyReactions(query?: { page?: number; limit?: number }) {
  return useQuery({
    queryKey: socialKeys.myReactions(query),
    queryFn: async () => extractData(await socialApi.getMyReactions(query)),
  });
}

// =============================================================================
// FEED HOOKS
// =============================================================================

/**
 * Hook para obtener mi feed con paginación infinita
 */
export function useMyFeedInfinite(query?: Omit<FeedQueryDto, 'page'>) {
  return useInfiniteQuery({
    queryKey: socialKeys.myFeed(query),
    queryFn: async ({ pageParam = 1 }) => extractData(await socialApi.getMyFeed({ ...query, page: pageParam })),
    getNextPageParam: (lastPage, allPages) => {
      const totalPages = Math.ceil((lastPage.meta?.total || 0) / (query?.limit || 20));
      return allPages.length < totalPages ? allPages.length + 1 : undefined;
    },
    initialPageParam: 1,
  });
}

/**
 * Hook para obtener mi feed (paginación simple)
 */
export function useMyFeed(query?: FeedQueryDto) {
  return useQuery({
    queryKey: socialKeys.myFeed(query),
    queryFn: async () => extractData(await socialApi.getMyFeed(query)),
  });
}

/**
 * Hook para obtener feed de un usuario
 */
export function useUserFeed(userId: string, query?: FeedQueryDto) {
  return useQuery({
    queryKey: socialKeys.userFeed(userId, query),
    queryFn: async () => extractData(await socialApi.getUserFeed(userId, query)),
    enabled: !!userId,
  });
}

/**
 * Hook para obtener mi actividad con paginación infinita
 */
export function useMyActivityInfinite(query?: Omit<FeedQueryDto, 'page'>) {
  return useInfiniteQuery({
    queryKey: socialKeys.myActivity(query),
    queryFn: async ({ pageParam = 1 }) => extractData(await socialApi.getMyActivity({ ...query, page: pageParam })),
    getNextPageParam: (lastPage, allPages) => {
      const totalPages = Math.ceil((lastPage.meta?.total || 0) / (query?.limit || 20));
      return allPages.length < totalPages ? allPages.length + 1 : undefined;
    },
    initialPageParam: 1,
  });
}

/**
 * Hook para obtener mi actividad (paginación simple)
 */
export function useMyActivity(query?: FeedQueryDto) {
  return useQuery({
    queryKey: socialKeys.myActivity(query),
    queryFn: async () => extractData(await socialApi.getMyActivity(query)),
  });
}

/**
 * Hook para obtener actividad de un usuario
 */
export function useUserActivity(userId: string, query?: FeedQueryDto) {
  return useQuery({
    queryKey: socialKeys.userActivity(userId, query),
    queryFn: async () => extractData(await socialApi.getUserActivity(userId, query)),
    enabled: !!userId,
  });
}

// =============================================================================
// MENTION HOOKS
// =============================================================================

/**
 * Hook para obtener mis menciones
 */
export function useMyMentions(query?: MentionQueryDto) {
  return useQuery({
    queryKey: socialKeys.mentions(query),
    queryFn: async () => extractData(await socialApi.getMyMentions(query)),
  });
}

/**
 * Hook para marcar mención como leída
 */
export function useMarkMentionAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (mentionId: string) => extractData(await socialApi.markMentionAsRead(mentionId)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: socialKeys.mentions() });
      queryClient.invalidateQueries({ queryKey: socialKeys.unreadMentionsCount() });
    },
  });
}

/**
 * Hook para marcar todas las menciones como leídas
 */
export function useMarkAllMentionsAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => extractData(await socialApi.markAllMentionsAsRead()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: socialKeys.mentions() });
      queryClient.invalidateQueries({ queryKey: socialKeys.unreadMentionsCount() });
    },
  });
}

/**
 * Hook para obtener conteo de menciones no leídas
 */
export function useUnreadMentionsCount() {
  return useQuery({
    queryKey: socialKeys.unreadMentionsCount(),
    queryFn: async () => extractData(await socialApi.getUnreadMentionsCount()),
    refetchInterval: 30000, // Refrescar cada 30 segundos
  });
}

// =============================================================================
// STATS HOOKS
// =============================================================================

/**
 * Hook para obtener mis estadísticas sociales
 */
export function useMyStats() {
  return useQuery({
    queryKey: socialKeys.myStats(),
    queryFn: async () => extractData(await socialApi.getMyStats()),
  });
}

/**
 * Hook para obtener estadísticas de un usuario
 */
export function useUserStats(userId: string) {
  return useQuery({
    queryKey: socialKeys.userStats(userId),
    queryFn: async () => extractData(await socialApi.getUserStats(userId)),
    enabled: !!userId,
  });
}

// =============================================================================
// COMBINED HOOKS
// =============================================================================

/**
 * Hook combinado para toggle follow
 */
export function useToggleFollow() {
  const followMutation = useFollowUser();
  const unfollowMutation = useUnfollowUser();

  const toggle = async (userId: string, isFollowing: boolean) => {
    if (isFollowing) {
      return unfollowMutation.mutateAsync(userId);
    } else {
      return followMutation.mutateAsync(userId);
    }
  };

  return {
    toggle,
    isLoading: followMutation.isPending || unfollowMutation.isPending,
    error: followMutation.error || unfollowMutation.error,
  };
}

/**
 * Hook combinado para toggle block
 */
export function useToggleBlock() {
  const blockMutation = useBlockUser();
  const unblockMutation = useUnblockUser();

  const toggle = async (userId: string, isBlocked: boolean, data?: BlockUserDto) => {
    if (isBlocked) {
      return unblockMutation.mutateAsync(userId);
    } else {
      return blockMutation.mutateAsync({ userId, data });
    }
  };

  return {
    toggle,
    isLoading: blockMutation.isPending || unblockMutation.isPending,
    error: blockMutation.error || unblockMutation.error,
  };
}

/**
 * Hook combinado para toggle reaction
 */
export function useToggleReaction() {
  const addMutation = useAddReaction();
  const removeMutation = useRemoveReaction();

  const toggle = async (data: AddReactionDto, hasReacted: boolean) => {
    if (hasReacted) {
      return removeMutation.mutateAsync({
        targetType: data.targetType,
        targetId: data.targetId,
      });
    } else {
      return addMutation.mutateAsync(data);
    }
  };

  return {
    toggle,
    isLoading: addMutation.isPending || removeMutation.isPending,
    error: addMutation.error || removeMutation.error,
  };
}

// =============================================================================
// EXPORT ALL HOOKS
// =============================================================================

export const useSocial = {
  // Keys
  keys: socialKeys,

  // Follows
  useFollowUser,
  useUnfollowUser,
  useMyFollowers,
  useMyFollowing,
  useUserFollowers,
  useUserFollowing,
  useToggleFollowNotifications,
  useFollowRequests,
  useAcceptFollowRequest,
  useRejectFollowRequest,
  useFollowStats,
  useToggleFollow,

  // Blocks
  useBlockUser,
  useUnblockUser,
  useBlockedUsers,
  useCheckIfBlocked,
  useToggleBlock,

  // Shares
  useShareContent,
  useMyShares,
  useResourceShares,
  useRecordShareClick,
  useShareStats,

  // Reactions
  useAddReaction,
  useRemoveReaction,
  useResourceReactions,
  useReactionCounts,
  useMyReactions,
  useToggleReaction,

  // Feed
  useMyFeed,
  useMyFeedInfinite,
  useUserFeed,
  useMyActivity,
  useMyActivityInfinite,
  useUserActivity,

  // Mentions
  useMyMentions,
  useMarkMentionAsRead,
  useMarkAllMentionsAsRead,
  useUnreadMentionsCount,

  // Stats
  useMyStats,
  useUserStats,
};

export default useSocial;
