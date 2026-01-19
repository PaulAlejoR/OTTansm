/**
 * Social Module - Exports
 */

export { socialApi, default as SocialApi } from './social.api';
export { socialService, default as SocialService } from './social.service';

// Re-export utilities
export {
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
} from './social.service';
