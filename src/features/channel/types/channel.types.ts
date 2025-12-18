// Channel feature types

import type { Channel } from '@/types/entities/channel.types';
import type { Video } from '@/types/entities/video.types';
import type { User } from '@/types/entities/user.types';
import type { PaginatedData } from '@/types/api/pagination.types';

// Channel management
export interface ChannelFormData {
  name: string;
  description: string;
  category: string;
  tags: string[];
  banner?: File | string;
  avatar?: File | string;
  trailer?: string;
  website?: string;
  socialLinks?: ChannelSocialLinks;
  contactEmail?: string;
  location?: string;
  isVerified?: boolean;
}

export interface ChannelSocialLinks {
  twitter?: string;
  facebook?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
  discord?: string;
}

export interface ChannelUpdateRequest extends Partial<ChannelFormData> {
  channelId: string;
}

// Channel settings
export interface ChannelSettings {
  general: ChannelGeneralSettings;
  privacy: ChannelPrivacySettings;
  branding: ChannelBrandingSettings;
  monetization?: ChannelMonetizationSettings;
  notifications: ChannelNotificationSettings;
}

export interface ChannelGeneralSettings {
  name: string;
  description: string;
  category: string;
  tags: string[];
  language: string;
  country: string;
  contactEmail: string;
  website?: string;
}

export interface ChannelPrivacySettings {
  isPublic: boolean;
  showSubscriberCount: boolean;
  allowComments: boolean;
  allowMessagess: boolean;
  allowCollaborations: boolean;
  restrictedMode: boolean;
  blockedUsers: string[];
  blockedCountries: string[];
}

export interface ChannelBrandingSettings {
  avatar: string;
  banner: string;
  watermark?: string;
  primaryColor: string;
  secondaryColor: string;
  customCss?: string;
}

export interface ChannelMonetizationSettings {
  enabled: boolean;
  subscriptionTiers: SubscriptionTier[];
  donationsEnabled: boolean;
  merchandiseEnabled: boolean;
  adsEnabled: boolean;
  sponsorshipsEnabled: boolean;
}

export interface SubscriptionTier {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  benefits: string[];
  perks: TierPerk[];
  isActive: boolean;
}

export interface TierPerk {
  type: 'badge' | 'emote' | 'exclusive_content' | 'early_access' | 'custom';
  name: string;
  description: string;
  icon?: string;
}

export interface ChannelNotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  notifyOnNewSubscriber: boolean;
  notifyOnComment: boolean;
  notifyOnMention: boolean;
  notifyOnCollaboration: boolean;
  notifyOnMilestone: boolean;
}

// Channel analytics
export interface ChannelAnalyticsData {
  overview: ChannelOverview;
  growth: ChannelGrowthData;
  engagement: ChannelEngagement;
  revenue?: ChannelRevenueData;
  topVideos: TopVideoData[];
}

export interface ChannelOverview {
  subscribers: number;
  totalViews: number;
  totalVideos: number;
  totalWatchTime: number;
  averageViewDuration: number;
}

export interface ChannelGrowthData {
  subscribersGained: number;
  subscribersLost: number;
  netSubscribers: number;
  growthRate: number;
  projectedGrowth: number[];
}

export interface ChannelEngagement {
  totalLikes: number;
  totalComments: number;
  totalShares: number;
  engagementRate: number;
  averageEngagement: number;
}

export interface ChannelRevenueData {
  totalRevenue: number;
  monthlyRevenue: number;
  revenueBySource: RevenueBySource[];
  topEarningVideos: TopEarningVideoData[];
}

export interface RevenueBySource {
  source: 'ads' | 'subscriptions' | 'donations' | 'merchandise' | 'sponsorships';
  revenue: number;
  percentage: number;
}

export interface TopEarningVideoData {
  videoId: string;
  title: string;
  thumbnail: string;
  revenue: number;
  views: number;
}

export interface TopVideoData {
  videoId: string;
  title: string;
  thumbnail: string;
  views: number;
  watchTime: number;
  engagementRate: number;
}

// Channel subscription
export interface ChannelSubscription {
  channelId: string;
  userId: string;
  tier?: string;
  isNotificationEnabled: boolean;
  subscribedAt: Date;
  expiresAt?: Date;
}

export interface SubscribeRequest {
  channelId: string;
  tierId?: string;
  enableNotifications?: boolean;
}

export interface UnsubscribeRequest {
  channelId: string;
}

// Channel collaboration
export interface ChannelCollaboration {
  id: string;
  channelId: string;
  collaboratorId: string;
  collaborator: User;
  role: CollaborationRole;
  permissions: CollaborationPermission[];
  status: CollaborationStatus;
  invitedAt: Date;
  acceptedAt?: Date;
  expiresAt?: Date;
}

export enum CollaborationRole {
  OWNER = 'owner',
  ADMIN = 'admin',
  EDITOR = 'editor',
  MODERATOR = 'moderator',
  VIEWER = 'viewer',
}

export enum CollaborationPermission {
  MANAGE_VIDEOS = 'manage_videos',
  MANAGE_STREAMS = 'manage_streams',
  MANAGE_PLAYLISTS = 'manage_playlists',
  MANAGE_COMMENTS = 'manage_comments',
  MANAGE_SUBSCRIBERS = 'manage_subscribers',
  VIEW_ANALYTICS = 'view_analytics',
  MANAGE_SETTINGS = 'manage_settings',
}

export enum CollaborationStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
  REVOKED = 'revoked',
  EXPIRED = 'expired',
}

export interface InviteCollaboratorRequest {
  channelId: string;
  email: string;
  role: CollaborationRole;
  permissions: CollaborationPermission[];
  message?: string;
}

export interface RespondToCollaborationRequest {
  collaborationId: string;
  accept: boolean;
}

export interface RemoveCollaboratorRequest {
  collaborationId: string;
}

// Channel content
export interface ChannelContent {
  videos: Video[];
  playlists: ChannelPlaylist[];
  liveStreams: ChannelLiveStream[];
  shorts: ChannelShort[];
}

export interface ChannelPlaylist {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoCount: number;
  totalViews: number;
  isPublic: boolean;
  createdAt: Date;
}

export interface ChannelLiveStream {
  id: string;
  title: string;
  thumbnail: string;
  status: 'scheduled' | 'live' | 'ended';
  scheduledFor?: Date;
  startedAt?: Date;
  endedAt?: Date;
  currentViewers?: number;
  peakViewers?: number;
}

export interface ChannelShort {
  id: string;
  title: string;
  thumbnail: string;
  views: number;
  likes: number;
  duration: number;
  createdAt: Date;
}

// Channel followers
export interface ChannelFollower {
  userId: string;
  user: User;
  subscribedAt: Date;
  tier?: string;
  isNotificationEnabled: boolean;
  totalWatchTime: number;
  engagementScore: number;
}

export interface ChannelFollowersFilter {
  tier?: string;
  subscribedFrom?: Date;
  subscribedTo?: Date;
  minEngagement?: number;
  hasNotifications?: boolean;
  search?: string;
}

// Channel feed
export interface ChannelFeedItem {
  id: string;
  type: 'video' | 'stream' | 'post' | 'poll' | 'announcement';
  content: Video | ChannelLiveStream | ChannelPost | ChannelPoll | ChannelAnnouncement;
  publishedAt: Date;
  isPinned: boolean;
  visibility: 'public' | 'subscribers' | 'members';
}

export interface ChannelPost {
  id: string;
  channelId: string;
  content: string;
  images?: string[];
  videos?: string[];
  likes: number;
  comments: number;
  shares: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChannelPoll {
  id: string;
  channelId: string;
  question: string;
  options: PollOption[];
  totalVotes: number;
  endsAt: Date;
  createdAt: Date;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
  percentage: number;
}

export interface ChannelAnnouncement {
  id: string;
  channelId: string;
  title: string;
  content: string;
  priority: 'low' | 'normal' | 'high';
  isPinned: boolean;
  createdAt: Date;
}

// Channel verification
export interface ChannelVerificationRequest {
  channelId: string;
  documents: File[];
  additionalInfo: string;
}

export interface ChannelVerificationStatus {
  channelId: string;
  status: 'pending' | 'approved' | 'rejected' | 'not_requested';
  requestedAt?: Date;
  reviewedAt?: Date;
  rejectionReason?: string;
}

// API responses
export type ChannelListResponse = PaginatedData<Channel>;
export type ChannelFollowersResponse = PaginatedData<ChannelFollower>;
export type ChannelFeedResponse = PaginatedData<ChannelFeedItem>;
export type ChannelCollaboratorsResponse = PaginatedData<ChannelCollaboration>;
