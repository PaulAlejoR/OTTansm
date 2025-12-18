// Social & Sharing Types

export interface SocialPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  contentType: PostContentType;
  media?: PostMedia[];
  sharedContent?: SharedContent;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  isLiked: boolean;
  isSaved: boolean;
  tags: string[];
  mentions: string[];
  visibility: PostVisibility;
  createdAt: string;
  updatedAt: string;
}

export enum PostContentType {
  TEXT = 'text',
  VIDEO = 'video',
  IMAGE = 'image',
  POLL = 'poll',
  ARTICLE = 'article',
  SHARED = 'shared',
}

export interface PostMedia {
  id: string;
  type: 'image' | 'video' | 'gif';
  url: string;
  thumbnailUrl?: string;
  width?: number;
  height?: number;
  duration?: number;
}

export interface SharedContent {
  type: 'video' | 'stream' | 'playlist' | 'channel' | 'post';
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  url: string;
  metadata?: Record<string, unknown>;
}

export enum PostVisibility {
  PUBLIC = 'public',
  FOLLOWERS = 'followers',
  PRIVATE = 'private',
}

export interface CreatePostDTO {
  content: string;
  contentType: PostContentType;
  media?: File[];
  sharedContentId?: string;
  sharedContentType?: string;
  tags?: string[];
  mentions?: string[];
  visibility?: PostVisibility;
}

export interface SocialComment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  likes: number;
  isLiked: boolean;
  parentId?: string;
  replies?: SocialComment[];
  replyCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Follow {
  id: string;
  followerId: string;
  followingId: string;
  followingName: string;
  followingAvatar: string;
  notificationsEnabled: boolean;
  followedAt: string;
}

export interface Follower {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  isFollowingBack: boolean;
  followedAt: string;
}

export interface ShareOptions {
  platform: SharePlatform;
  url: string;
  title: string;
  description?: string;
  image?: string;
  hashtags?: string[];
}

export enum SharePlatform {
  FACEBOOK = 'facebook',
  TWITTER = 'twitter',
  WHATSAPP = 'whatsapp',
  TELEGRAM = 'telegram',
  REDDIT = 'reddit',
  LINKEDIN = 'linkedin',
  EMAIL = 'email',
  COPY_LINK = 'copy_link',
  NATIVE = 'native',
}

export interface ShareResult {
  platform: SharePlatform;
  success: boolean;
  error?: string;
}

export interface SocialStats {
  followers: number;
  following: number;
  posts: number;
  likes: number;
  shares: number;
  comments: number;
  views: number;
  engagementRate: number;
}

export interface Activity {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  type: SocialActivityType;
  action: string;
  target?: ActivityTarget;
  timestamp: string;
}

export enum SocialActivityType {
  POST = 'post',
  COMMENT = 'comment',
  LIKE = 'like',
  SHARE = 'share',
  FOLLOW = 'follow',
  SUBSCRIBE = 'subscribe',
  UPLOAD = 'upload',
  STREAM = 'stream',
}

export interface ActivityTarget {
  type: string;
  id: string;
  title: string;
  thumbnailUrl?: string;
  url: string;
}

export interface Mention {
  id: string;
  userId: string;
  userName: string;
  postId?: string;
  commentId?: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface SocialFeed {
  id: string;
  type: FeedType;
  posts: SocialPost[];
  cursor?: string;
  hasMore: boolean;
}

export enum FeedType {
  HOME = 'home',
  FOLLOWING = 'following',
  TRENDING = 'trending',
  EXPLORE = 'explore',
  USER = 'user',
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  totalVotes: number;
  endsAt?: string;
  allowMultiple: boolean;
  userVote?: string[];
  isExpired: boolean;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
  percentage: number;
}

export interface SocialSettings {
  allowFollows: boolean;
  allowMentions: boolean;
  allowTags: boolean;
  showActivity: boolean;
  showFollowers: boolean;
  showFollowing: boolean;
  commentPermission: CommentPermission;
  messagePermission: MessagePermission;
}

export enum CommentPermission {
  EVERYONE = 'everyone',
  FOLLOWERS = 'followers',
  NONE = 'none',
}

export enum MessagePermission {
  EVERYONE = 'everyone',
  FOLLOWERS = 'followers',
  NONE = 'none',
}

export interface DirectMessage {
  id: string;
  conversationId: string;
  senderId: string;
  receiverId: string;
  content: string;
  media?: PostMedia[];
  isRead: boolean;
  readAt?: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  participants: ConversationParticipant[];
  lastMessage?: DirectMessage;
  unreadCount: number;
  updatedAt: string;
}

export interface ConversationParticipant {
  userId: string;
  userName: string;
  userAvatar: string;
  isOnline: boolean;
  lastSeen?: string;
}
