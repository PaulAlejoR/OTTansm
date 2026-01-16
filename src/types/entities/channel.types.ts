export interface Channel {
  id: string;
  name: string;
  handle: string;
  description: string;
  avatar: string;
  bannerUrl: string;
  userId: string;
  subscribersCount: number;
  videosCount: number;
  totalViews: number;
  isVerified: boolean;
  isLive: boolean;
  categories: string[];
  socialLinks?: ChannelSocialLinks;
  bio?: string;
  website?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ChannelSocialLinks {
  facebook?: string;
  twitter?: string;
  instagram?: string;
  tiktok?: string;
  website?: string;
}

export interface ChannelStats {
  subscribersCount: number;
  totalViews: number;
  totalVideos: number;
  totalStreams: number;
  totalLikes: number;
  totalComments: number;
  averageViews: number;
  averageWatchTime: number;
  growthRate: number;
  engagementRate: number;
}

export interface ChannelWithDetails extends Channel {
  stats: ChannelStats;
  isSubscribed: boolean;
  notificationsEnabled: boolean;
  recentVideos: ChannelVideo[];
}

export interface ChannelVideo {
  id: string;
  title: string;
  thumbnailUrl: string;
  duration: number;
  views: number;
  publishedAt: string;
}

export interface Subscription {
  id: string;
  userId: string;
  channelId: string;
  channel: Channel;
  notificationsEnabled: boolean;
  subscribedAt: string;
}

export interface CreateChannelDTO {
  name: string;
  handle: string;
  description: string;
  avatar: string;
  bannerUrl: string;
  categories?: string[];
  socialLinks?: ChannelSocialLinks;
}

export interface UpdateChannelDTO {
  name?: string;
  handle?: string;
  description?: string;
  avatar?: string;
  bannerUrl?: string;
  categories?: string[];
  socialLinks?: ChannelSocialLinks;
}

export interface ChannelFilter {
  userId?: string;
  isVerified?: boolean;
  isLive?: boolean;
  categories?: string[];
  search?: string;
  sortBy?: 'subscribers' | 'views' | 'videos' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}

export interface ChannelAnalytics {
  channelId: string;
  period: ChannelAnalyticsPeriod;
  views: ChannelTimeSeriesData[];
  subscribers: ChannelTimeSeriesData[];
  engagement: ChannelTimeSeriesData[];
  topVideos: VideoPerformance[];
  audienceDemographics: ChannelDemographics;
  trafficSources: ChannelTrafficSource[];
}

export type ChannelAnalyticsPeriod = '7d' | '30d' | '90d' | '1y' | 'all';

export interface ChannelTimeSeriesData {
  date: string;
  value: number;
}

export interface VideoPerformance {
  videoId: string;
  title: string;
  views: number;
  likes: number;
  comments: number;
  watchTime: number;
}

export interface ChannelDemographics {
  ageGroups: Record<string, number>;
  genders: Record<string, number>;
  countries: Record<string, number>;
  devices: Record<string, number>;
}

export interface ChannelTrafficSource {
  source: string;
  visits: number;
  percentage: number;
}
