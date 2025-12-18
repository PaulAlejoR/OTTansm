// Video Player Types

export interface PlayerState {
  isPlaying: boolean;
  isPaused: boolean;
  isMuted: boolean;
  isFullscreen: boolean;
  isPictureInPicture: boolean;
  isLoading: boolean;
  isBuffering: boolean;
  hasEnded: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  playbackRate: number;
  quality: PlayerVideoQuality;
  audioTrack: number;
  subtitleTrack: number;
  error: PlayerError | null;
}

export interface PlayerConfig {
  src: string | VideoSource[];
  poster?: string;
  autoplay?: boolean;
  muted?: boolean;
  loop?: boolean;
  preload?: PreloadMode;
  controls?: boolean;
  playsinline?: boolean;
  startTime?: number;
  volume?: number;
  playbackRate?: number;
  quality?: PlayerVideoQuality;
  audioTracks?: AudioTrack[];
  subtitles?: SubtitleTrack[];
  chapters?: ChapterMarker[];
  aspectRatio?: AspectRatio;
  plugins?: PlayerPlugin[];
}

export interface VideoSource {
  src: string;
  type: string;
  quality?: PlayerVideoQuality;
  codec?: string;
  bitrate?: number;
}

export enum PreloadMode {
  NONE = 'none',
  METADATA = 'metadata',
  AUTO = 'auto',
}

export enum PlayerVideoQuality {
  AUTO = 'auto',
  UHD_4K = '2160p',
  QHD = '1440p',
  FHD = '1080p',
  HD = '720p',
  SD = '480p',
  LD = '360p',
  MOBILE = '240p',
}

export interface AudioTrack {
  id: string;
  language: string;
  label: string;
  isDefault: boolean;
}

export interface SubtitleTrack {
  id: string;
  src: string;
  language: string;
  label: string;
  kind: SubtitleKind;
  isDefault: boolean;
}

export enum SubtitleKind {
  SUBTITLES = 'subtitles',
  CAPTIONS = 'captions',
  DESCRIPTIONS = 'descriptions',
  CHAPTERS = 'chapters',
  METADATA = 'metadata',
}

export interface ChapterMarker {
  time: number;
  title: string;
  thumbnailUrl?: string;
}

export enum AspectRatio {
  RATIO_16_9 = '16:9',
  RATIO_4_3 = '4:3',
  RATIO_21_9 = '21:9',
  RATIO_1_1 = '1:1',
}

export interface PlayerControls {
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  stop: () => void;
  seek: (time: number) => void;
  seekBy: (seconds: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  setPlaybackRate: (rate: number) => void;
  setQuality: (quality: PlayerVideoQuality) => void;
  toggleFullscreen: () => void;
  togglePictureInPicture: () => void;
  setAudioTrack: (trackId: string) => void;
  setSubtitleTrack: (trackId: string | null) => void;
  nextChapter: () => void;
  previousChapter: () => void;
  screenshot: () => Promise<string>;
}

export interface PlayerEvents {
  onPlay?: () => void;
  onPause?: () => void;
  onEnded?: () => void;
  onTimeUpdate?: (currentTime: number) => void;
  onDurationChange?: (duration: number) => void;
  onVolumeChange?: (volume: number) => void;
  onPlaybackRateChange?: (rate: number) => void;
  onQualityChange?: (quality: PlayerVideoQuality) => void;
  onBuffering?: () => void;
  onBuffered?: () => void;
  onError?: (error: PlayerError) => void;
  onFullscreenChange?: (isFullscreen: boolean) => void;
  onPictureInPictureChange?: (isPiP: boolean) => void;
  onSeek?: (time: number) => void;
  onProgress?: (buffered: TimeRanges) => void;
  onLoadedMetadata?: () => void;
  onCanPlay?: () => void;
}

export interface PlayerError {
  code: PlayerErrorCode;
  message: string;
  details?: unknown;
}

export enum PlayerErrorCode {
  NETWORK_ERROR = 'network_error',
  MEDIA_ERROR = 'media_error',
  DECODE_ERROR = 'decode_error',
  NOT_SUPPORTED = 'not_supported',
  ABORTED = 'aborted',
  TIMEOUT = 'timeout',
  DRM_ERROR = 'drm_error',
}

export interface PlayerPlugin {
  name: string;
  version: string;
  init: (player: PlayerControls) => void;
  destroy?: () => void;
}

export interface PlayerAnalytics {
  videoId: string;
  sessionId: string;
  startTime: string;
  endTime?: string;
  totalWatchTime: number;
  watchedPercentage: number;
  qualityChanges: number;
  bufferingEvents: number;
  bufferingTime: number;
  averageBitrate: number;
  errors: PlayerError[];
  interactions: PlayerInteraction[];
}

export interface PlayerInteraction {
  type: PlayerInteractionType;
  timestamp: number;
  value?: unknown;
}

export enum PlayerInteractionType {
  PLAY = 'play',
  PAUSE = 'pause',
  SEEK = 'seek',
  VOLUME_CHANGE = 'volume_change',
  QUALITY_CHANGE = 'quality_change',
  PLAYBACK_RATE_CHANGE = 'playback_rate_change',
  FULLSCREEN = 'fullscreen',
  PICTURE_IN_PICTURE = 'picture_in_picture',
  SUBTITLE_CHANGE = 'subtitle_change',
}

export interface PlaybackSession {
  id: string;
  videoId: string;
  userId: string;
  startedAt: string;
  endedAt?: string;
  currentTime: number;
  duration: number;
  completed: boolean;
  quality: PlayerVideoQuality;
  device: string;
  location?: string;
}

export interface VideoTimeRange {
  start: number;
  end: number;
}

export interface BufferedRange extends VideoTimeRange {
  percentage: number;
}

export interface WatchProgress {
  videoId: string;
  userId: string;
  currentTime: number;
  duration: number;
  percentage: number;
  lastUpdated: string;
}

export interface PlayerSettings {
  autoplay: boolean;
  autoplayNext: boolean;
  quality: PlayerVideoQuality;
  playbackRate: number;
  volume: number;
  muted: boolean;
  subtitlesEnabled: boolean;
  subtitleLanguage?: string;
  audioLanguage?: string;
  skipIntro: boolean;
  skipOutro: boolean;
  theaterMode: boolean;
}

export interface AdBreak {
  id: string;
  startTime: number;
  duration: number;
  ads: Advertisement[];
  isSkippable: boolean;
  skipAfter?: number;
}

export interface Advertisement {
  id: string;
  type: AdType;
  src: string;
  duration: number;
  clickThroughUrl?: string;
  impressionUrl?: string;
  skipable: boolean;
  skipAfter?: number;
}

export enum AdType {
  VIDEO = 'video',
  IMAGE = 'image',
  OVERLAY = 'overlay',
  COMPANION = 'companion',
}

export interface DRMConfig {
  type: DRMType;
  licenseUrl: string;
  certificateUrl?: string;
  headers?: Record<string, string>;
}

export enum DRMType {
  WIDEVINE = 'widevine',
  PLAYREADY = 'playready',
  FAIRPLAY = 'fairplay',
}
