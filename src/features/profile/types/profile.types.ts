// Profile feature types

import type { User } from '@/types/entities/user.types';
import type { Channel } from '@/types/entities/channel.types';
import type { Video } from '@/types/entities/video.types';

// Profile
export interface UserProfile extends Omit<User, 'bio'> {
  bio?: string;
  website?: string;
  location?: string;
  birthday?: Date;
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  language?: string;
  timezone?: string;
  socialLinks?: SocialLinks;
  stats: ProfileStats;
  badges: ProfileBadge[];
  settings: ProfileSettings;
}

export interface SocialLinks {
  twitter?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface ProfileStats {
  followers: number;
  following: number;
  totalVideos: number;
  totalViews: number;
  totalWatchTime: number;
  totalLikes: number;
  joinedDate: Date;
  lastActive?: Date;
}

export interface ProfileBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  earnedAt: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

// Profile settings
export interface ProfileSettings {
  privacy: PrivacySettings;
  notifications: NotificationSettings;
  appearance: AppearanceSettings;
  preferences: UserPreferences;
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'friends' | 'private';
  showEmail: boolean;
  showBirthday: boolean;
  showLocation: boolean;
  showActivity: boolean;
  showWatchHistory: boolean;
  showLikedVideos: boolean;
  showPlaylists: boolean;
  showFollowers: boolean;
  showFollowing: boolean;
  allowMessages: 'everyone' | 'followers' | 'none';
  allowComments: 'everyone' | 'followers' | 'none';
  allowTagging: boolean;
  searchable: boolean;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  newFollower: boolean;
  newComment: boolean;
  newLike: boolean;
  newMessage: boolean;
  videoUploaded: boolean;
  streamStarting: boolean;
  weeklyDigest: boolean;
  monthlyReport: boolean;
}

export interface AppearanceSettings {
  theme: 'light' | 'dark' | 'auto';
  accentColor: string;
  language: string;
  fontSize: 'small' | 'medium' | 'large';
  reducedMotion: boolean;
  highContrast: boolean;
}

export interface UserPreferences {
  autoplay: boolean;
  autoplayNext: boolean;
  defaultQuality: 'auto' | '144p' | '240p' | '360p' | '480p' | '720p' | '1080p' | '1440p' | '2160p';
  playbackSpeed: number;
  subtitles: boolean;
  defaultSubtitleLanguage?: string;
  theaterMode: boolean;
  annotations: boolean;
  contentWarnings: boolean;
  restrictedMode: boolean;
}

// Profile editing
export interface UpdateProfileRequest {
  username?: string;
  displayName?: string;
  bio?: string;
  avatar?: File | string;
  banner?: File | string;
  website?: string;
  location?: string;
  birthday?: Date;
  gender?: UserProfile['gender'];
  language?: string;
  timezone?: string;
  socialLinks?: Partial<SocialLinks>;
}

export interface UpdateSettingsRequest {
  privacy?: Partial<PrivacySettings>;
  notifications?: Partial<NotificationSettings>;
  appearance?: Partial<AppearanceSettings>;
  preferences?: Partial<UserPreferences>;
}

// Profile activity
export interface ProfileActivity {
  id: string;
  userId: string;
  type: ProfileActivityType;
  data: ActivityData;
  visibility: 'public' | 'followers' | 'private';
  createdAt: Date;
}

export enum ProfileActivityType {
  UPLOADED_VIDEO = 'uploaded_video',
  LIKED_VIDEO = 'liked_video',
  COMMENTED = 'commented',
  FOLLOWED_CHANNEL = 'followed_channel',
  CREATED_PLAYLIST = 'created_playlist',
  SHARED_VIDEO = 'shared_video',
  WENT_LIVE = 'went_live',
  EARNED_BADGE = 'earned_badge',
}

export type ActivityData =
  | VideoActivityData
  | ChannelActivityData
  | PlaylistActivityData
  | BadgeActivityData
  | GenericActivityData;

export interface VideoActivityData {
  videoId: string;
  videoTitle: string;
  videoThumbnail: string;
}

export interface ChannelActivityData {
  channelId: string;
  channelName: string;
  channelAvatar: string;
}

export interface PlaylistActivityData {
  playlistId: string;
  playlistTitle: string;
  playlistThumbnail: string;
}

export interface BadgeActivityData {
  badgeId: string;
  badgeName: string;
  badgeIcon: string;
}

export interface GenericActivityData {
  [key: string]: unknown;
}

// Profile content
export interface ProfileContent {
  videos: Video[];
  playlists: ProfilePlaylist[];
  likedVideos?: Video[];
  channels: Channel[];
}

export interface ProfilePlaylist {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoCount: number;
  visibility: 'public' | 'unlisted' | 'private';
  createdAt: Date;
}

// Following/Followers
export interface Follow {
  id: string;
  followerId: string;
  followingId: string;
  follower?: User;
  following?: User;
  notificationsEnabled: boolean;
  createdAt: Date;
}

export interface FollowRequest {
  userId: string;
  enableNotifications?: boolean;
}

export interface UnfollowRequest {
  userId: string;
}

export interface FollowStats {
  followers: number;
  following: number;
  mutualFollowers: number;
}

// Watch history
export interface WatchHistoryItem {
  id: string;
  userId: string;
  video: Video;
  watchedAt: Date;
  position: number;
  duration: number;
  completed: boolean;
}

export interface WatchHistoryFilter {
  dateFrom?: Date;
  dateTo?: Date;
  search?: string;
}

export interface ClearWatchHistoryRequest {
  videoIds?: string[];
  before?: Date;
}

// Liked videos
export interface LikedVideo {
  id: string;
  userId: string;
  video: Video;
  likedAt: Date;
}

// Saved items
export interface SavedItem {
  id: string;
  userId: string;
  itemType: 'video' | 'playlist' | 'channel';
  itemId: string;
  item: Video | ProfilePlaylist | Channel;
  savedAt: Date;
  collectionId?: string;
}

export interface SaveItemRequest {
  itemType: SavedItem['itemType'];
  itemId: string;
  collectionId?: string;
}

export interface UnsaveItemRequest {
  itemId: string;
}

// Collections (saved items organization)
export interface SavedCollection {
  id: string;
  userId: string;
  name: string;
  description?: string;
  itemCount: number;
  visibility: 'public' | 'private';
  createdAt: Date;
}

export interface CreateCollectionRequest {
  name: string;
  description?: string;
  visibility?: SavedCollection['visibility'];
}

export interface UpdateCollectionRequest {
  collectionId: string;
  name?: string;
  description?: string;
  visibility?: SavedCollection['visibility'];
}

// Profile achievements
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: AchievementCategory;
  requirement: string;
  progress: number;
  total: number;
  isUnlocked: boolean;
  unlockedAt?: Date;
  rarity: ProfileBadge['rarity'];
}

export enum AchievementCategory {
  CONTENT = 'content',
  ENGAGEMENT = 'engagement',
  SOCIAL = 'social',
  MILESTONE = 'milestone',
  SPECIAL = 'special',
}

// Profile verification
export interface VerificationRequest {
  documents: File[];
  idType: 'passport' | 'drivers_license' | 'national_id';
  socialProof?: string[];
  additionalInfo?: string;
}

export interface VerificationStatus {
  status: 'not_requested' | 'pending' | 'approved' | 'rejected';
  requestedAt?: Date;
  reviewedAt?: Date;
  rejectionReason?: string;
  badge?: ProfileBadge;
}

// Blocked users
export interface BlockedUser {
  id: string;
  userId: string;
  blockedUser: User;
  reason?: string;
  blockedAt: Date;
}

export interface BlockUserRequest {
  userId: string;
  reason?: string;
}

export interface UnblockUserRequest {
  userId: string;
}
