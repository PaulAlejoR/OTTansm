export interface Stream {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  streamUrl: string;
  streamKey: string;
  isLive: boolean;
  viewerCount: number;
  peakViewerCount: number;
  channelId: string;
  channelName: string;
  channelAvatar: string;
  categoryId: string;
  categoryName: string;
  tags: string[];
  startedAt: string;
  endedAt?: string;
  scheduledFor?: string;
  chatEnabled: boolean;
  donationsEnabled: boolean;
  quality: StreamQuality[];
  latencyMode: 'low' | 'normal' | 'high';
  createdAt: string;
  updatedAt: string;
}

export interface StreamQuality {
  resolution: string;
  bitrate: number;
  fps: number;
  url: string;
}

export interface StreamChat {
  id: string;
  streamId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userRole: ChatUserRole;
  message: string;
  timestamp: string;
  isModeratorMessage: boolean;
  isPinned: boolean;
  isDeleted: boolean;
  emotes?: string[];
  mentions?: string[];
}

export enum ChatUserRole {
  VIEWER = 'viewer',
  SUBSCRIBER = 'subscriber',
  MODERATOR = 'moderator',
  STREAMER = 'streamer',
}

export interface StreamSchedule {
  id: string;
  title: string;
  description: string;
  channelId: string;
  channelName: string;
  channelAvatar: string;
  scheduledFor: string;
  duration: number;
  estimatedEndTime: string;
  thumbnailUrl: string;
  categoryId: string;
  tags: string[];
  isNotified: boolean;
  reminderCount: number;
  createdAt: string;
}

export interface StreamStats {
  streamId: string;
  currentViewers: number;
  peakViewers: number;
  averageViewers: number;
  totalViews: number;
  uniqueViewers: number;
  chatMessages: number;
  likes: number;
  shares: number;
  donations: number;
  totalDonationAmount: number;
  averageWatchTime: number;
  newFollowers: number;
  newSubscribers: number;
}

export interface CreateStreamDTO {
  title: string;
  description: string;
  thumbnailUrl: string;
  channelId: string;
  categoryId: string;
  tags?: string[];
  scheduledFor?: string;
  chatEnabled?: boolean;
  donationsEnabled?: boolean;
  latencyMode?: 'low' | 'normal' | 'high';
}

export interface UpdateStreamDTO {
  title?: string;
  description?: string;
  thumbnailUrl?: string;
  categoryId?: string;
  tags?: string[];
  chatEnabled?: boolean;
  donationsEnabled?: boolean;
}

export interface StreamFilter {
  channelId?: string;
  categoryId?: string;
  isLive?: boolean;
  tags?: string[];
  search?: string;
  sortBy?: 'viewerCount' | 'startedAt' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}

export interface StreamDonation {
  id: string;
  streamId: string;
  donorId?: string;
  donorName: string;
  amount: number;
  currency: string;
  message?: string;
  isAnonymous: boolean;
  timestamp: string;
}

export interface StreamModerationAction {
  id: string;
  streamId: string;
  moderatorId: string;
  targetUserId: string;
  action: ModerationAction;
  reason?: string;
  duration?: number;
  timestamp: string;
}

export enum ModerationAction {
  TIMEOUT = 'timeout',
  BAN = 'ban',
  DELETE_MESSAGE = 'delete_message',
  WARN = 'warn',
  UNBAN = 'unban',
}

export interface StreamEmote {
  id: string;
  code: string;
  url: string;
  channelId?: string;
  isGlobal: boolean;
  tier?: number;
}

export interface StreamRaid {
  id: string;
  sourceStreamId: string;
  targetStreamId: string;
  sourceChannelName: string;
  targetChannelName: string;
  viewerCount: number;
  timestamp: string;
}
