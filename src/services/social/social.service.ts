/**
 * Social Service - Utilidades y formateadores para funciones sociales
 */

import {
  ReactionType,
  TargetType,
  ActivityType,
  SharePlatform,
  FollowStatus,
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
  REACTION_ICONS,
  REACTION_NAMES,
  REACTION_COLORS,
  PLATFORM_ICONS,
  PLATFORM_NAMES,
  ACTIVITY_ICONS,
  ACTIVITY_NAMES,
  TARGET_TYPE_ICONS,
  FOLLOW_STATUS_NAMES,
} from '@/types/social.types';

// =============================================================================
// REACTION UTILITIES
// =============================================================================

/**
 * Obtener icono de reacción
 */
export function getReactionIcon(type: ReactionType): string {
  return REACTION_ICONS[type] || '👍';
}

/**
 * Obtener nombre de reacción
 */
export function getReactionName(type: ReactionType): string {
  return REACTION_NAMES[type] || type;
}

/**
 * Obtener color de reacción
 */
export function getReactionColor(type: ReactionType): string {
  return REACTION_COLORS[type] || 'text-gray-500';
}

/**
 * Formatear reacción para mostrar
 */
export function formatReaction(reaction: IReaction): string {
  const icon = getReactionIcon(reaction.reactionType);
  const name = getReactionName(reaction.reactionType);
  return `${icon} ${name}`;
}

/**
 * Obtener reacción dominante de un conteo
 */
export function getDominantReaction(counts: IReactionCounts): ReactionType | null {
  const entries = Object.entries(counts) as [ReactionType, number][];
  if (entries.length === 0) return null;
  
  const sorted = entries.sort((a, b) => b[1] - a[1]);
  return sorted[0][1] > 0 ? sorted[0][0] : null;
}

/**
 * Calcular total de reacciones
 */
export function getTotalReactions(counts: IReactionCounts): number {
  return Object.values(counts).reduce((sum, count) => sum + count, 0);
}

/**
 * Formatear conteo de reacciones
 */
export function formatReactionCounts(counts: IReactionCounts): string {
  const total = getTotalReactions(counts);
  if (total === 0) return 'Sin reacciones';
  
  const topReactions = Object.entries(counts)
    .filter(([, count]) => count > 0)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([type]) => getReactionIcon(type as ReactionType));
  
  return `${topReactions.join(' ')} ${total}`;
}

// =============================================================================
// PLATFORM UTILITIES
// =============================================================================

/**
 * Obtener icono de plataforma
 */
export function getPlatformIcon(platform: SharePlatform): string {
  return PLATFORM_ICONS[platform] || '🔗';
}

/**
 * Obtener nombre de plataforma
 */
export function getPlatformName(platform: SharePlatform): string {
  return PLATFORM_NAMES[platform] || platform;
}

/**
 * Formatear plataforma para mostrar
 */
export function formatPlatform(platform: SharePlatform): string {
  return `${getPlatformIcon(platform)} ${getPlatformName(platform)}`;
}

/**
 * Generar URL de compartir para cada plataforma
 */
export function generateShareUrl(
  platform: SharePlatform,
  url: string,
  title?: string,
  description?: string
): string {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = title ? encodeURIComponent(title) : '';
  const encodedDesc = description ? encodeURIComponent(description) : '';
  
  switch (platform) {
    case SharePlatform.FACEBOOK:
      return `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    case SharePlatform.TWITTER:
      return `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
    case SharePlatform.WHATSAPP:
      return `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`;
    case SharePlatform.TELEGRAM:
      return `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`;
    case SharePlatform.LINKEDIN:
      return `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
    case SharePlatform.REDDIT:
      return `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`;
    case SharePlatform.PINTEREST:
      return `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`;
    case SharePlatform.EMAIL:
      return `mailto:?subject=${encodedTitle}&body=${encodedDesc}%0A%0A${encodedUrl}`;
    case SharePlatform.COPY_LINK:
      return url;
    default:
      return url;
  }
}

/**
 * Abrir share en nueva ventana
 */
export function openShareWindow(platform: SharePlatform, url: string, title?: string): void {
  const shareUrl = generateShareUrl(platform, url, title);
  
  if (platform === SharePlatform.COPY_LINK) {
    navigator.clipboard.writeText(url);
    return;
  }
  
  if (platform === SharePlatform.EMAIL) {
    window.location.href = shareUrl;
    return;
  }
  
  window.open(shareUrl, '_blank', 'width=600,height=400,menubar=no,toolbar=no');
}

// =============================================================================
// ACTIVITY UTILITIES
// =============================================================================

/**
 * Obtener icono de actividad
 */
export function getActivityIcon(type: ActivityType): string {
  return ACTIVITY_ICONS[type] || '📌';
}

/**
 * Obtener nombre de actividad
 */
export function getActivityName(type: ActivityType): string {
  return ACTIVITY_NAMES[type] || type;
}

/**
 * Formatear actividad para mostrar
 */
export function formatActivity(activity: IActivity): string {
  const icon = getActivityIcon(activity.type);
  const name = getActivityName(activity.type);
  return `${icon} ${name}`;
}

/**
 * Generar mensaje de actividad
 */
export function generateActivityMessage(activity: IActivity): string {
  const userName = activity.user?.displayName || activity.user?.username || 'Usuario';
  const targetName = activity.metadata?.targetTitle || 'contenido';
  
  switch (activity.type) {
    case ActivityType.FOLLOW:
      return `${userName} te empezó a seguir`;
    case ActivityType.UNFOLLOW:
      return `${userName} dejó de seguirte`;
    case ActivityType.LIKE:
      return `A ${userName} le gustó "${targetName}"`;
    case ActivityType.COMMENT:
      return `${userName} comentó en "${targetName}"`;
    case ActivityType.SHARE:
      return `${userName} compartió "${targetName}"`;
    case ActivityType.WATCH:
      return `${userName} vio "${targetName}"`;
    case ActivityType.UPLOAD:
      return `${userName} subió "${targetName}"`;
    case ActivityType.SUBSCRIBE:
      return `${userName} se suscribió`;
    case ActivityType.REACTION:
      return `${userName} reaccionó a "${targetName}"`;
    case ActivityType.MENTION:
      return `${userName} te mencionó`;
    case ActivityType.REPLY:
      return `${userName} respondió a tu comentario`;
    case ActivityType.PLAYLIST_ADD:
      return `${userName} agregó "${targetName}" a su lista`;
    case ActivityType.FAVORITE:
      return `${userName} agregó "${targetName}" a favoritos`;
    case ActivityType.RATE:
      return `${userName} calificó "${targetName}"`;
    default:
      return `${userName} realizó una acción`;
  }
}

/**
 * Agrupar actividades por fecha
 */
export function groupActivitiesByDate(activities: IActivity[]): Record<string, IActivity[]> {
  return activities.reduce((acc, activity) => {
    const date = new Date(activity.createdAt).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(activity);
    return acc;
  }, {} as Record<string, IActivity[]>);
}

// =============================================================================
// TARGET TYPE UTILITIES
// =============================================================================

/**
 * Obtener icono de tipo de target
 */
export function getTargetTypeIcon(type: TargetType): string {
  return TARGET_TYPE_ICONS[type] || '📄';
}

/**
 * Formatear tipo de target
 */
export function formatTargetType(type: TargetType): string {
  const names: Record<TargetType, string> = {
    [TargetType.VIDEO]: 'Video',
    [TargetType.CHANNEL]: 'Canal',
    [TargetType.PLAYLIST]: 'Playlist',
    [TargetType.COMMENT]: 'Comentario',
    [TargetType.USER]: 'Usuario',
    [TargetType.POST]: 'Publicación',
  };
  return names[type] || type;
}

// =============================================================================
// FOLLOW UTILITIES
// =============================================================================

/**
 * Obtener nombre de estado de follow
 */
export function getFollowStatusName(status: FollowStatus): string {
  return FOLLOW_STATUS_NAMES[status] || status;
}

/**
 * Verificar si un follow está activo
 */
export function isFollowActive(follow: IFollow): boolean {
  return follow.status === FollowStatus.ACCEPTED;
}

/**
 * Verificar si un follow está pendiente
 */
export function isFollowPending(follow: IFollow): boolean {
  return follow.status === FollowStatus.PENDING;
}

/**
 * Formatear estadísticas de follow
 */
export function formatFollowStats(stats: IFollowStats): string {
  const parts: string[] = [];
  if (stats.followersCount > 0) parts.push(`${formatNumber(stats.followersCount)} seguidores`);
  if (stats.followingCount > 0) parts.push(`${formatNumber(stats.followingCount)} siguiendo`);
  return parts.join(' · ') || 'Sin seguidores';
}

// =============================================================================
// SHARE UTILITIES
// =============================================================================

/**
 * Formatear estadísticas de share
 */
export function formatShareStats(stats: IShareStats): string {
  return `${formatNumber(stats.totalShares)} compartidos · ${formatNumber(stats.totalClicks)} clicks`;
}

/**
 * Calcular tasa de clicks
 */
export function calculateClickRate(stats: IShareStats): number {
  if (stats.totalShares === 0) return 0;
  return (stats.totalClicks / stats.totalShares) * 100;
}

// =============================================================================
// MENTION UTILITIES
// =============================================================================

/**
 * Extraer menciones de un texto
 */
export function extractMentions(text: string): string[] {
  const regex = /@(\w+)/g;
  const matches = text.match(regex);
  return matches ? matches.map(m => m.slice(1)) : [];
}

/**
 * Resaltar menciones en texto
 */
export function highlightMentions(text: string): string {
  return text.replace(/@(\w+)/g, '<span class="text-blue-500 font-semibold">@$1</span>');
}

/**
 * Formatear mención para mostrar
 */
export function formatMention(mention: IMention): string {
  const userName = mention.mentionedByUser?.displayName || mention.mentionedByUser?.username || 'Usuario';
  return `${userName} te mencionó`;
}

// =============================================================================
// STATS UTILITIES
// =============================================================================

/**
 * Formatear estadísticas sociales completas
 */
export function formatSocialStats(stats: ISocialStats): string {
  const parts: string[] = [];
  if (stats.followersCount > 0) parts.push(`${formatNumber(stats.followersCount)} seguidores`);
  if (stats.followingCount > 0) parts.push(`${formatNumber(stats.followingCount)} siguiendo`);
  if (stats.totalLikes > 0) parts.push(`${formatNumber(stats.totalLikes)} likes`);
  if (stats.totalShares > 0) parts.push(`${formatNumber(stats.totalShares)} compartidos`);
  return parts.join(' · ') || 'Sin actividad social';
}

/**
 * Calcular engagement rate
 */
export function calculateEngagementRate(stats: ISocialStats): number {
  const totalEngagement = stats.totalLikes + stats.totalShares + stats.totalComments;
  if (stats.followersCount === 0) return 0;
  return (totalEngagement / stats.followersCount) * 100;
}

// =============================================================================
// DATE UTILITIES
// =============================================================================

/**
 * Formatear fecha relativa
 */
export function formatRelativeTime(date: string | Date): string {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);

  if (diffSecs < 60) return 'Ahora mismo';
  if (diffMins < 60) return `Hace ${diffMins} ${diffMins === 1 ? 'minuto' : 'minutos'}`;
  if (diffHours < 24) return `Hace ${diffHours} ${diffHours === 1 ? 'hora' : 'horas'}`;
  if (diffDays < 7) return `Hace ${diffDays} ${diffDays === 1 ? 'día' : 'días'}`;
  if (diffWeeks < 4) return `Hace ${diffWeeks} ${diffWeeks === 1 ? 'semana' : 'semanas'}`;
  if (diffMonths < 12) return `Hace ${diffMonths} ${diffMonths === 1 ? 'mes' : 'meses'}`;
  return `Hace ${diffYears} ${diffYears === 1 ? 'año' : 'años'}`;
}

/**
 * Formatear fecha completa
 */
export function formatFullDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// =============================================================================
// NUMBER UTILITIES
// =============================================================================

/**
 * Formatear número con sufijo
 */
export function formatNumber(num: number): string {
  if (num < 1000) return String(num);
  if (num < 1000000) return `${(num / 1000).toFixed(1)}K`;
  if (num < 1000000000) return `${(num / 1000000).toFixed(1)}M`;
  return `${(num / 1000000000).toFixed(1)}B`;
}

/**
 * Formatear número con separador de miles
 */
export function formatNumberWithSeparator(num: number): string {
  return num.toLocaleString('es-ES');
}

// =============================================================================
// VALIDATION UTILITIES
// =============================================================================

/**
 * Validar username para mención
 */
export function isValidUsername(username: string): boolean {
  const regex = /^[a-zA-Z0-9_]{3,20}$/;
  return regex.test(username);
}

/**
 * Validar URL para compartir
 */
export function isValidShareUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// =============================================================================
// EXPORT SERVICE
// =============================================================================

export const socialService = {
  // Reactions
  getReactionIcon,
  getReactionName,
  getReactionColor,
  formatReaction,
  getDominantReaction,
  getTotalReactions,
  formatReactionCounts,

  // Platforms
  getPlatformIcon,
  getPlatformName,
  formatPlatform,
  generateShareUrl,
  openShareWindow,

  // Activities
  getActivityIcon,
  getActivityName,
  formatActivity,
  generateActivityMessage,
  groupActivitiesByDate,

  // Target Types
  getTargetTypeIcon,
  formatTargetType,

  // Follows
  getFollowStatusName,
  isFollowActive,
  isFollowPending,
  formatFollowStats,

  // Shares
  formatShareStats,
  calculateClickRate,

  // Mentions
  extractMentions,
  highlightMentions,
  formatMention,

  // Stats
  formatSocialStats,
  calculateEngagementRate,

  // Date
  formatRelativeTime,
  formatFullDate,

  // Numbers
  formatNumber,
  formatNumberWithSeparator,

  // Validation
  isValidUsername,
  isValidShareUrl,
};

export default socialService;
