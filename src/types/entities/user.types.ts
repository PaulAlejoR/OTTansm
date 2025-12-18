export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatar: string;
  bannerUrl?: string;
  bio: string;
  role: UserRole;
  isVerified: boolean;
  isActive: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export enum UserRole {
  VIEWER = 'viewer',
  CREATOR = 'creator',
  MODERATOR = 'moderator',
  ADMIN = 'admin',
  SUPER_ADMIN = 'super_admin',
}

export interface UserProfile extends User {
  subscribersCount: number;
  subscribingCount: number;
  videosCount: number;
  streamsCount: number;
  totalViews: number;
  totalLikes: number;
  joinedDate: string;
  socialLinks: UserSocialLinks;
  badges: UserBadge[];
  stats: UserStats;
}

export interface UserSocialLinks {
  facebook?: string;
  twitter?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
  twitch?: string;
  discord?: string;
  website?: string;
}

export interface UserBadge {
  id: string;
  name: string;
  description: string;
  iconUrl: string;
  earnedAt: string;
  tier?: number;
}

export interface UserStats {
  totalWatchTime: number;
  videosWatched: number;
  streamsWatched: number;
  commentsPosted: number;
  likesGiven: number;
  playlistsCreated: number;
  favoriteCategories: string[];
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: string;
  timezone: string;
  autoplay: boolean;
  quality: 'auto' | '1080p' | '720p' | '480p' | '360p';
  playbackSpeed: number;
  captions: boolean;
  captionsLanguage?: string;
  notifications: NotificationPreferences;
  privacy: PrivacySettings;
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  inApp: boolean;
  newVideos: boolean;
  liveStreams: boolean;
  comments: boolean;
  replies: boolean;
  likes: boolean;
  mentions: boolean;
  subscriptions: boolean;
  systemUpdates: boolean;
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'private' | 'friends';
  showWatchHistory: boolean;
  showPlaylists: boolean;
  showSubscriptions: boolean;
  showLikedVideos: boolean;
  allowComments: boolean;
  allowMessages: boolean;
}

export interface UserSubscriptionDetails {
  id: string;
  userId: string;
  planId: string;
  planName: string;
  status: UserSubscriptionStatus;
  startDate: string;
  endDate: string;
  nextBillingDate?: string;
  amount: number;
  currency: string;
  features: string[];
  autoRenew: boolean;
}

export enum UserSubscriptionStatus {
  ACTIVE = 'active',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
  PENDING = 'pending',
  TRIAL = 'trial',
}

export interface CreateUserDTO {
  email: string;
  username: string;
  password: string;
  displayName: string;
  avatar?: string;
  bio?: string;
}

export interface UpdateUserDTO {
  username?: string;
  displayName?: string;
  avatar?: string;
  bannerUrl?: string;
  bio?: string;
  socialLinks?: UserSocialLinks;
}

export interface UpdateUserPreferencesDTO {
  theme?: 'light' | 'dark' | 'auto';
  language?: string;
  timezone?: string;
  autoplay?: boolean;
  quality?: 'auto' | '1080p' | '720p' | '480p' | '360p';
  playbackSpeed?: number;
  captions?: boolean;
  captionsLanguage?: string;
  notifications?: Partial<NotificationPreferences>;
  privacy?: Partial<PrivacySettings>;
}

export interface UserFilter {
  role?: UserRole;
  isVerified?: boolean;
  isActive?: boolean;
  search?: string;
  sortBy?: 'username' | 'createdAt' | 'totalViews' | 'subscribersCount';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}

export interface UserActivity {
  id: string;
  userId: string;
  type: ActivityType;
  resourceId: string;
  resourceType: 'video' | 'stream' | 'comment' | 'playlist';
  metadata?: Record<string, unknown>;
  timestamp: string;
}

export enum ActivityType {
  WATCHED = 'watched',
  LIKED = 'liked',
  COMMENTED = 'commented',
  SHARED = 'shared',
  SUBSCRIBED = 'subscribed',
  CREATED = 'created',
  UPDATED = 'updated',
}

export interface UserAnalytics {
  userId: string;
  period: UserAnalyticsPeriod;
  watchTime: UserTimeSeriesData[];
  engagement: UserTimeSeriesData[];
  topCategories: CategoryEngagement[];
  topChannels: ChannelEngagement[];
  deviceUsage: UserDeviceStats[];
  peakHours: number[];
}

export type UserAnalyticsPeriod = '7d' | '30d' | '90d' | '1y' | 'all';

export interface UserTimeSeriesData {
  date: string;
  value: number;
}

export interface CategoryEngagement {
  categoryId: string;
  categoryName: string;
  watchTime: number;
  videosWatched: number;
}

export interface ChannelEngagement {
  channelId: string;
  channelName: string;
  watchTime: number;
  videosWatched: number;
}

export interface UserDeviceStats {
  device: string;
  sessions: number;
  percentage: number;
}
