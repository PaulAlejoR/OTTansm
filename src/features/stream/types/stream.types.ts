// Stream feature types

import type { Stream, StreamQuality } from '@/types/entities/stream.types';
import type { User } from '@/types/entities/user.types';
import type { Channel } from '@/types/entities/channel.types';

// Stream configuration
export interface StreamConfig {
  streamId: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  thumbnail?: string;
  privacy: StreamPrivacy;
  chatEnabled: boolean;
  donationsEnabled: boolean;
  recordStream: boolean;
  enableDVR: boolean;
  latencyMode: LatencyMode;
  maxQuality: StreamQuality;
  allowedCountries?: string[];
  blockedCountries?: string[];
  ageRestricted: boolean;
  contentWarning?: string;
}

export enum StreamPrivacy {
  PUBLIC = 'public',
  UNLISTED = 'unlisted',
  PRIVATE = 'private',
  SUBSCRIBERS = 'subscribers',
}

export enum LatencyMode {
  NORMAL = 'normal',
  LOW = 'low',
  ULTRA_LOW = 'ultra_low',
}

// Stream setup
export interface StreamSetupRequest {
  channelId: string;
  title: string;
  description?: string;
  category: string;
  tags?: string[];
  scheduledFor?: Date;
  config?: Partial<StreamConfig>;
}

export interface StreamSetupResponse {
  stream: Stream;
  ingestUrl: string;
  streamKey: string;
  backupStreamKey?: string;
  rtmpUrl: string;
  hlsUrl?: string;
  dashUrl?: string;
}

export interface UpdateStreamConfigRequest extends Partial<StreamConfig> {
  streamId: string;
}

// Stream status
export interface StreamStatus {
  streamId: string;
  status: 'offline' | 'starting' | 'live' | 'ending' | 'ended' | 'error';
  health: StreamHealth;
  currentViewers: number;
  peakViewers: number;
  duration: number;
  startedAt?: Date;
  endedAt?: Date;
  error?: StreamError;
}

export interface StreamHealth {
  overall: 'excellent' | 'good' | 'fair' | 'poor';
  bitrate: BitrateHealth;
  framerate: FramerateHealth;
  latency: number;
  droppedFrames: number;
  connection: 'stable' | 'unstable' | 'reconnecting';
}

export interface BitrateHealth {
  current: number;
  recommended: number;
  status: 'optimal' | 'acceptable' | 'low' | 'high';
}

export interface FramerateHealth {
  current: number;
  target: number;
  status: 'optimal' | 'acceptable' | 'low';
}

export interface StreamError {
  code: string;
  message: string;
  recoverable: boolean;
  suggestion?: string;
}

// Stream controls
export interface StartStreamRequest {
  streamId: string;
}

export interface StopStreamRequest {
  streamId: string;
  saveRecording?: boolean;
}

export interface PauseStreamRequest {
  streamId: string;
}

export interface ResumeStreamRequest {
  streamId: string;
}

// Stream chat
export interface StreamChatMessage {
  id: string;
  streamId: string;
  user: User;
  message: string;
  type: ChatMessageType;
  metadata?: ChatMessageMetadata;
  isDeleted: boolean;
  isPinned: boolean;
  createdAt: Date;
}

export enum ChatMessageType {
  MESSAGE = 'message',
  DONATION = 'donation',
  SUBSCRIPTION = 'subscription',
  GIFT_SUBSCRIPTION = 'gift_subscription',
  RAID = 'raid',
  HOST = 'host',
  ANNOUNCEMENT = 'announcement',
  SYSTEM = 'system',
}

export interface ChatMessageMetadata {
  donationAmount?: number;
  currency?: string;
  subscriptionTier?: string;
  subscriptionMonths?: number;
  giftCount?: number;
  raidViewers?: number;
  badges?: ChatBadge[];
  emotes?: ChatEmote[];
}

export interface ChatBadge {
  id: string;
  name: string;
  icon: string;
  tier?: number;
}

export interface ChatEmote {
  id: string;
  name: string;
  url: string;
  position: [number, number];
}

export interface SendChatMessageRequest {
  streamId: string;
  message: string;
  replyTo?: string;
}

export interface DeleteChatMessageRequest {
  streamId: string;
  messageId: string;
}

export interface PinChatMessageRequest {
  streamId: string;
  messageId: string;
}

// Chat moderation
export interface ChatModerationSettings {
  slowMode: boolean;
  slowModeInterval: number; // seconds
  followersOnly: boolean;
  followersOnlyDuration: number; // minutes
  subscribersOnly: boolean;
  emoteOnly: boolean;
  linksAllowed: boolean;
  autoModLevel: 0 | 1 | 2 | 3 | 4;
  bannedWords: string[];
  blockedPhrases: string[];
  allowedLinks: string[];
}

export interface ChatModerationAction {
  streamId: string;
  userId: string;
  action: 'timeout' | 'ban' | 'unban' | 'mod' | 'unmod' | 'vip' | 'unvip';
  duration?: number; // seconds for timeout
  reason?: string;
}

export interface ChatModerator {
  userId: string;
  user: User;
  role: 'moderator' | 'vip';
  addedAt: Date;
}

// Stream donations
export interface StreamDonation {
  id: string;
  streamId: string;
  donor: User;
  amount: number;
  currency: string;
  message?: string;
  isAnonymous: boolean;
  isShown: boolean;
  createdAt: Date;
}

export interface SendDonationRequest {
  streamId: string;
  amount: number;
  currency: string;
  message?: string;
  isAnonymous?: boolean;
}

export interface DonationSettings {
  enabled: boolean;
  minAmount: number;
  maxAmount: number;
  currency: string;
  showDonations: boolean;
  requireMessage: boolean;
  allowAnonymous: boolean;
  donationGoal?: DonationGoal;
}

export interface DonationGoal {
  title: string;
  target: number;
  current: number;
  currency: string;
  endsAt?: Date;
}

// Stream analytics
export interface StreamAnalytics {
  streamId: string;
  overview: StreamAnalyticsOverview;
  viewership: ViewershipAnalytics;
  engagement: StreamEngagement;
  revenue?: StreamRevenue;
  chat: ChatAnalytics;
}

export interface StreamAnalyticsOverview {
  totalViewers: number;
  peakViewers: number;
  averageViewers: number;
  uniqueViewers: number;
  totalWatchTime: number;
  averageWatchTime: number;
  duration: number;
}

export interface ViewershipAnalytics {
  timeline: ViewershipPoint[];
  byCountry: CountryViewership[];
  byDevice: DeviceViewership[];
  bySource: SourceViewership[];
}

export interface ViewershipPoint {
  timestamp: Date;
  viewers: number;
}

export interface CountryViewership {
  country: string;
  countryCode: string;
  viewers: number;
  percentage: number;
}

export interface DeviceViewership {
  device: 'desktop' | 'mobile' | 'tablet' | 'tv';
  viewers: number;
  percentage: number;
}

export interface SourceViewership {
  source: 'direct' | 'social' | 'embed' | 'notification' | 'other';
  viewers: number;
  percentage: number;
}

export interface StreamEngagement {
  chatMessages: number;
  chatParticipants: number;
  reactions: number;
  shares: number;
  clipsMade: number;
  averageEngagementRate: number;
}

export interface StreamRevenue {
  donations: number;
  subscriptions: number;
  ads: number;
  total: number;
  currency: string;
}

export interface ChatAnalytics {
  totalMessages: number;
  uniqueChatters: number;
  messagesPerMinute: number;
  topChatters: TopChatter[];
  topEmotes: TopEmote[];
}

export interface TopChatter {
  user: User;
  messageCount: number;
}

export interface TopEmote {
  id: string;
  name: string;
  url: string;
  count: number;
}

// Stream clips
export interface StreamClip {
  id: string;
  streamId: string;
  title: string;
  thumbnail: string;
  url: string;
  duration: number;
  startTime: number;
  creator: User;
  views: number;
  likes: number;
  createdAt: Date;
}

export interface CreateClipRequest {
  streamId: string;
  title: string;
  startTime: number;
  duration: number;
}

// Stream raid/host
export interface RaidRequest {
  fromStreamId: string;
  toChannelId: string;
}

export interface HostRequest {
  fromChannelId: string;
  toChannelId: string;
}

export interface RaidEvent {
  fromChannel: Channel;
  toChannel: Channel;
  viewers: number;
  timestamp: Date;
}

// Stream markers
export interface StreamMarker {
  id: string;
  streamId: string;
  timestamp: number;
  type: 'highlight' | 'commercial' | 'custom';
  title?: string;
  description?: string;
  createdBy: User;
  createdAt: Date;
}

export interface CreateMarkerRequest {
  streamId: string;
  type: StreamMarker['type'];
  title?: string;
  description?: string;
}

// Stream overlays
export interface StreamOverlay {
  id: string;
  name: string;
  type: 'donation_alert' | 'follower_alert' | 'chat' | 'viewer_count' | 'donation_goal' | 'custom';
  position: OverlayPosition;
  settings: Record<string, unknown>;
  isEnabled: boolean;
  order: number;
}

export interface OverlayPosition {
  x: number;
  y: number;
  width?: number;
  height?: number;
  anchor: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
}

// Stream presets
export interface StreamPreset {
  id: string;
  name: string;
  resolution: string;
  framerate: number;
  bitrate: number;
  encoder: string;
  keyframeInterval: number;
  profile: 'baseline' | 'main' | 'high';
  preset:
    | 'ultrafast'
    | 'superfast'
    | 'veryfast'
    | 'faster'
    | 'fast'
    | 'medium'
    | 'slow'
    | 'slower'
    | 'veryslow';
}
