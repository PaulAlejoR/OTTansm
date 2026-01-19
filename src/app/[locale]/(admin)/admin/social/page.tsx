'use client';

/**
 * Social Admin Page - Panel de administración de funciones sociales
 * Follows, blocks, shares, reactions, feed, menciones
 */

import React, { useState, useMemo } from 'react';
import {
  useMyFollowers,
  useMyFollowing,
  useBlockedUsers,
  useMyShares,
  useMyActivity,
  useMyMentions,
  useMyStats,
  useFollowRequests,
  useUnfollowUser,
  useUnblockUser,
  useAcceptFollowRequest,
  useRejectFollowRequest,
  useMarkMentionAsRead,
  useMarkAllMentionsAsRead,
} from '@/hooks/useSocial';
import {
  formatRelativeTime,
  formatNumber,
  getReactionIcon,
  getActivityIcon,
  getActivityName,
  getPlatformIcon,
  getPlatformName,
  getFollowStatusName,
  formatSocialStats,
  generateActivityMessage,
} from '@/services/social';
import type {
  IFollow,
  IBlock,
  IShare,
  IActivity,
  IMention,
  ISocialStats,
  FollowStatus,
} from '@/types/social.types';

// =============================================================================
// TYPES
// =============================================================================

type TabType = 'overview' | 'followers' | 'activity' | 'mentions' | 'blocked';

interface TabItem {
  id: TabType;
  label: string;
  icon: string;
}

// =============================================================================
// CONSTANTS
// =============================================================================

const TABS: TabItem[] = [
  { id: 'overview', label: 'Resumen', icon: '📊' },
  { id: 'followers', label: 'Seguidores', icon: '👥' },
  { id: 'activity', label: 'Actividad', icon: '📌' },
  { id: 'mentions', label: 'Menciones', icon: '📢' },
  { id: 'blocked', label: 'Bloqueados', icon: '🚫' },
];

// =============================================================================
// COMPONENTS
// =============================================================================

/**
 * Card de estadísticas
 */
function StatCard({ 
  title, 
  value, 
  icon, 
  subtitle,
  trend 
}: { 
  title: string; 
  value: number | string; 
  icon: string; 
  subtitle?: string;
  trend?: { value: number; isPositive: boolean };
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <span className="text-2xl">{icon}</span>
        {trend && (
          <span className={`text-sm font-medium ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
          </span>
        )}
      </div>
      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
        {typeof value === 'number' ? formatNumber(value) : value}
      </p>
      <p className="text-gray-500 dark:text-gray-400 text-sm">{title}</p>
      {subtitle && (
        <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">{subtitle}</p>
      )}
    </div>
  );
}

/**
 * Componente de tabs
 */
function TabNavigation({ 
  activeTab, 
  onTabChange,
  tabs 
}: { 
  activeTab: TabType; 
  onTabChange: (tab: TabType) => void;
  tabs: TabItem[];
}) {
  return (
    <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl overflow-x-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
            activeTab === tab.id
              ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
              : 'text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-700/50'
          }`}
        >
          <span>{tab.icon}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}

/**
 * Lista de seguidores
 */
function FollowersList({ 
  type 
}: { 
  type: 'followers' | 'following' | 'requests';
}) {
  const [page, setPage] = useState(1);
  const limit = 20;

  const followersQuery = useMyFollowers({ page, limit });
  const followingQuery = useMyFollowing({ page, limit });
  const requestsQuery = useFollowRequests({ page, limit });
  const unfollowMutation = useUnfollowUser();
  const acceptMutation = useAcceptFollowRequest();
  const rejectMutation = useRejectFollowRequest();

  const query = type === 'followers' 
    ? followersQuery 
    : type === 'following' 
      ? followingQuery 
      : requestsQuery;

  const data = query.data?.data || [];
  const total = query.data?.meta?.total || 0;
  const totalPages = Math.ceil(total / limit);

  const handleUnfollow = async (userId: string) => {
    if (confirm('¿Estás seguro de dejar de seguir a este usuario?')) {
      await unfollowMutation.mutateAsync(userId);
    }
  };

  const handleAccept = async (requestId: string) => {
    await acceptMutation.mutateAsync(requestId);
  };

  const handleReject = async (requestId: string) => {
    await rejectMutation.mutateAsync(requestId);
  };

  if (query.isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        <span className="text-4xl mb-4 block">👥</span>
        <p>No hay {type === 'followers' ? 'seguidores' : type === 'following' ? 'usuarios seguidos' : 'solicitudes'}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {data.map((follow: IFollow) => (
        <div
          key={follow.id}
          className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
              {(type === 'followers' ? follow.follower : follow.following)?.username?.charAt(0).toUpperCase() || '?'}
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                {(type === 'followers' ? follow.follower : follow.following)?.displayName || 
                 (type === 'followers' ? follow.follower : follow.following)?.username}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                @{(type === 'followers' ? follow.follower : follow.following)?.username}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {formatRelativeTime(follow.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {type === 'requests' ? (
              <>
                <button
                  onClick={() => handleAccept(follow.id)}
                  disabled={acceptMutation.isPending}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                >
                  ✓ Aceptar
                </button>
                <button
                  onClick={() => handleReject(follow.id)}
                  disabled={rejectMutation.isPending}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  ✗ Rechazar
                </button>
              </>
            ) : type === 'following' ? (
              <button
                onClick={() => handleUnfollow((follow.following as any)?.id)}
                disabled={unfollowMutation.isPending}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
              >
                Dejar de seguir
              </button>
            ) : (
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                follow.status === 'accepted' 
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                  : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
              }`}>
                {getFollowStatusName(follow.status)}
              </span>
            )}
          </div>
        </div>
      ))}

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 disabled:opacity-50"
          >
            Anterior
          </button>
          <span className="text-gray-600 dark:text-gray-400">
            Página {page} de {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Lista de actividad
 */
function ActivityList() {
  const [page, setPage] = useState(1);
  const limit = 20;
  const { data: activityData, isLoading } = useMyActivity({ page, limit });

  const activities = activityData?.data || [];
  const total = activityData?.meta?.total || 0;
  const totalPages = Math.ceil(total / limit);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        <span className="text-4xl mb-4 block">📌</span>
        <p>No hay actividad reciente</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities.map((activity: IActivity) => (
        <div
          key={activity.id}
          className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl"
        >
          <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-xl">
            {getActivityIcon(activity.type)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-gray-900 dark:text-white">
              {generateActivityMessage(activity)}
            </p>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {formatRelativeTime(activity.createdAt)}
              </span>
              <span className="text-sm text-indigo-600 dark:text-indigo-400">
                {getActivityName(activity.type)}
              </span>
            </div>
          </div>
        </div>
      ))}

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 disabled:opacity-50"
          >
            Anterior
          </button>
          <span className="text-gray-600 dark:text-gray-400">
            Página {page} de {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Lista de menciones
 */
function MentionsList() {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const limit = 20;
  
  const { data: mentionsData, isLoading } = useMyMentions({ 
    page, 
    limit,
    isRead: filter === 'unread' ? false : undefined 
  });
  const markAsReadMutation = useMarkMentionAsRead();
  const markAllAsReadMutation = useMarkAllMentionsAsRead();

  const mentions = mentionsData?.data || [];
  const total = mentionsData?.meta?.total || 0;
  const totalPages = Math.ceil(total / limit);

  const handleMarkAsRead = async (mentionId: string) => {
    await markAsReadMutation.mutateAsync(mentionId);
  };

  const handleMarkAllAsRead = async () => {
    await markAllAsReadMutation.mutateAsync();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filtros */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
            }`}
          >
            Todas
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'unread'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
            }`}
          >
            No leídas
          </button>
        </div>
        <button
          onClick={handleMarkAllAsRead}
          disabled={markAllAsReadMutation.isPending}
          className="px-4 py-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors disabled:opacity-50"
        >
          Marcar todas como leídas
        </button>
      </div>

      {mentions.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <span className="text-4xl mb-4 block">📢</span>
          <p>No hay menciones</p>
        </div>
      ) : (
        mentions.map((mention: IMention) => (
          <div
            key={mention.id}
            className={`flex items-start gap-4 p-4 rounded-xl transition-colors ${
              mention.isRead
                ? 'bg-gray-50 dark:bg-gray-800/50'
                : 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
              {mention.mentionedByUser?.username?.charAt(0).toUpperCase() || '?'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-900 dark:text-white">
                <span className="font-semibold">@{mention.mentionedByUser?.username}</span>
                {' '}te mencionó
              </p>
              {mention.context && (
                <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm line-clamp-2">
                  "{mention.context}"
                </p>
              )}
              <div className="flex items-center gap-4 mt-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {formatRelativeTime(mention.createdAt)}
                </span>
                {!mention.isRead && (
                  <button
                    onClick={() => handleMarkAsRead(mention.id)}
                    disabled={markAsReadMutation.isPending}
                    className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline disabled:opacity-50"
                  >
                    Marcar como leída
                  </button>
                )}
              </div>
            </div>
            {!mention.isRead && (
              <div className="w-2 h-2 rounded-full bg-indigo-600" />
            )}
          </div>
        ))
      )}

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 disabled:opacity-50"
          >
            Anterior
          </button>
          <span className="text-gray-600 dark:text-gray-400">
            Página {page} de {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Lista de usuarios bloqueados
 */
function BlockedList() {
  const [page, setPage] = useState(1);
  const limit = 20;
  const { data: blocksData, isLoading } = useBlockedUsers({ page, limit });
  const unblockMutation = useUnblockUser();

  const blocks = blocksData?.data || [];
  const total = blocksData?.meta?.total || 0;
  const totalPages = Math.ceil(total / limit);

  const handleUnblock = async (userId: string) => {
    if (confirm('¿Estás seguro de desbloquear a este usuario?')) {
      await unblockMutation.mutateAsync(userId);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  if (blocks.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        <span className="text-4xl mb-4 block">🚫</span>
        <p>No hay usuarios bloqueados</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {blocks.map((block: IBlock) => (
        <div
          key={block.id}
          className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/30"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400 font-bold text-lg">
              {block.blocked?.username?.charAt(0).toUpperCase() || '?'}
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                {block.blocked?.displayName || block.blocked?.username}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                @{block.blocked?.username}
              </p>
              {block.reason && (
                <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                  Razón: {block.reason}
                </p>
              )}
              <p className="text-xs text-gray-400 mt-1">
                Bloqueado {formatRelativeTime(block.createdAt)}
              </p>
            </div>
          </div>
          <button
            onClick={() => handleUnblock((block.blocked as any)?.id)}
            disabled={unblockMutation.isPending}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
          >
            Desbloquear
          </button>
        </div>
      ))}

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 disabled:opacity-50"
          >
            Anterior
          </button>
          <span className="text-gray-600 dark:text-gray-400">
            Página {page} de {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Sección de resumen
 */
function OverviewSection() {
  const { data: statsData, isLoading } = useMyStats();
  const { data: sharesData } = useMyShares({ limit: 5 });

  const stats = statsData;
  const recentShares: IShare[] = sharesData?.data || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Estadísticas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Seguidores"
          value={stats?.followersCount || 0}
          icon="👥"
          subtitle="Usuarios que te siguen"
        />
        <StatCard
          title="Siguiendo"
          value={stats?.followingCount || 0}
          icon="➕"
          subtitle="Usuarios que sigues"
        />
        <StatCard
          title="Likes recibidos"
          value={stats?.totalLikes || 0}
          icon="❤️"
          subtitle="En tu contenido"
        />
        <StatCard
          title="Compartidos"
          value={stats?.totalShares || 0}
          icon="📤"
          subtitle="Veces compartido"
        />
      </div>

      {/* Más estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Comentarios"
          value={stats?.totalComments || 0}
          icon="💬"
        />
        <StatCard
          title="Videos"
          value={stats?.totalVideos || 0}
          icon="🎬"
        />
        <StatCard
          title="Vistas"
          value={stats?.totalViews || 0}
          icon="👁️"
        />
      </div>

      {/* Compartidos recientes */}
      {recentShares.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Compartidos Recientes
          </h3>
          <div className="space-y-3">
            {recentShares.map((share: IShare) => (
              <div
                key={share.id}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{getPlatformIcon(share.platform)}</span>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white text-sm">
                      {share.metadata?.campaign || 'Contenido compartido'}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {getPlatformName(share.platform)} · {formatRelativeTime(share.createdAt)}
                    </p>
                  </div>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {share.clickCount || 0} clicks
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// MAIN COMPONENT
// =============================================================================

export default function SocialAdminPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [followerSubTab, setFollowerSubTab] = useState<'followers' | 'following' | 'requests'>('followers');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewSection />;
      
      case 'followers':
        return (
          <div className="space-y-6">
            {/* Sub-tabs para followers */}
            <div className="flex gap-2 border-b border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setFollowerSubTab('followers')}
                className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                  followerSubTab === 'followers'
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700'
                }`}
              >
                Seguidores
              </button>
              <button
                onClick={() => setFollowerSubTab('following')}
                className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                  followerSubTab === 'following'
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700'
                }`}
              >
                Siguiendo
              </button>
              <button
                onClick={() => setFollowerSubTab('requests')}
                className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                  followerSubTab === 'requests'
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700'
                }`}
              >
                Solicitudes
              </button>
            </div>
            <FollowersList type={followerSubTab} />
          </div>
        );
      
      case 'activity':
        return <ActivityList />;
      
      case 'mentions':
        return <MentionsList />;
      
      case 'blocked':
        return <BlockedList />;
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            📱 Social
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gestiona tus relaciones sociales, actividad y menciones
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <TabNavigation 
            activeTab={activeTab} 
            onTabChange={setActiveTab}
            tabs={TABS}
          />
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}
