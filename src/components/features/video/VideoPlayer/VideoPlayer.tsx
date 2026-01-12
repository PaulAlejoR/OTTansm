/**
 * VideoPlayer Component
 * Reproductor de video completo con controles personalizados
 */

'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Settings,
  SkipBack,
  SkipForward,
  Subtitles,
  PictureInPicture2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { videoService } from '@/services/video';
import type { VideoForPlayer, VideoFile, Subtitle } from '@/types/video.types';

export interface VideoPlayerProps {
  video?: VideoForPlayer;
  src?: string;
  poster?: string;
  qualities?: VideoFile[];
  subtitles?: Subtitle[];
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
  onEnded?: () => void;
  onError?: (error: Error) => void;
  className?: string;
}

export function VideoPlayer({
  video,
  src: propSrc,
  poster: propPoster,
  qualities: propQualities,
  subtitles: propSubtitles,
  autoPlay = false,
  muted: initialMuted = false,
  loop = false,
  onTimeUpdate,
  onEnded,
  onError,
  className,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Estado del reproductor
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(initialMuted);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Configuración
  const [currentQuality, setCurrentQuality] = useState<string>('auto');
  const [currentSubtitle, setCurrentSubtitle] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showSettings, setShowSettings] = useState<
    false | 'main' | 'quality' | 'speed' | 'subtitles'
  >(false);

  // Obtener fuentes
  const src = propSrc || video?.url || video?.qualities?.[0]?.url;
  const poster = propPoster || video?.thumbnailUrl || undefined;
  const qualities = propQualities || video?.qualities || [];
  const subtitles = propSubtitles || video?.subtitles || [];

  // Auto-hide controls
  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(timeout);
      if (isPlaying) {
        timeout = setTimeout(() => setShowControls(false), 3000);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', () => {
        if (isPlaying) setShowControls(false);
      });
    }

    return () => {
      clearTimeout(timeout);
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [isPlaying]);

  // Video event handlers
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleTimeUpdate = () => {
      setCurrentTime(videoEl.currentTime);
      onTimeUpdate?.(videoEl.currentTime, videoEl.duration);
    };
    const handleDurationChange = () => setDuration(videoEl.duration);
    const handleProgress = () => {
      if (videoEl.buffered.length > 0) {
        setBuffered(videoEl.buffered.end(videoEl.buffered.length - 1));
      }
    };
    const handleLoadStart = () => setIsLoading(true);
    const handleCanPlay = () => setIsLoading(false);
    const handleEnded = () => {
      setIsPlaying(false);
      onEnded?.();
    };
    const handleError = () => {
      const err = new Error('Error al cargar el video');
      setError(err.message);
      onError?.(err);
    };
    const handleVolumeChange = () => {
      setVolume(videoEl.volume);
      setIsMuted(videoEl.muted);
    };

    videoEl.addEventListener('play', handlePlay);
    videoEl.addEventListener('pause', handlePause);
    videoEl.addEventListener('timeupdate', handleTimeUpdate);
    videoEl.addEventListener('durationchange', handleDurationChange);
    videoEl.addEventListener('progress', handleProgress);
    videoEl.addEventListener('loadstart', handleLoadStart);
    videoEl.addEventListener('canplay', handleCanPlay);
    videoEl.addEventListener('ended', handleEnded);
    videoEl.addEventListener('error', handleError);
    videoEl.addEventListener('volumechange', handleVolumeChange);

    return () => {
      videoEl.removeEventListener('play', handlePlay);
      videoEl.removeEventListener('pause', handlePause);
      videoEl.removeEventListener('timeupdate', handleTimeUpdate);
      videoEl.removeEventListener('durationchange', handleDurationChange);
      videoEl.removeEventListener('progress', handleProgress);
      videoEl.removeEventListener('loadstart', handleLoadStart);
      videoEl.removeEventListener('canplay', handleCanPlay);
      videoEl.removeEventListener('ended', handleEnded);
      videoEl.removeEventListener('error', handleError);
      videoEl.removeEventListener('volumechange', handleVolumeChange);
    };
  }, [onTimeUpdate, onEnded, onError]);

  // Control functions (declaradas antes de los useEffect que las usan)
  const togglePlay = useCallback(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (videoEl.paused) {
      videoEl.play();
    } else {
      videoEl.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = !videoEl.muted;
  }, []);

  const changeVolume = useCallback((delta: number) => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.volume = Math.max(0, Math.min(1, videoEl.volume + delta));
  }, []);

  const setVolumeValue = useCallback((value: number) => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.volume = value;
    if (value > 0 && videoEl.muted) {
      videoEl.muted = false;
    }
  }, []);

  const skip = useCallback(
    (seconds: number) => {
      const videoEl = videoRef.current;
      if (!videoEl) return;
      videoEl.currentTime = Math.max(0, Math.min(duration, videoEl.currentTime + seconds));
    },
    [duration]
  );

  const seek = useCallback((time: number) => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.currentTime = time;
  }, []);

  const handleProgressClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      seek(percent * duration);
    },
    [duration, seek]
  );

  const toggleFullscreen = useCallback(async () => {
    const container = containerRef.current;
    if (!container) return;

    try {
      if (!document.fullscreenElement) {
        await container.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error('Error toggling fullscreen:', err);
    }
  }, []);

  const togglePiP = useCallback(async () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await videoEl.requestPictureInPicture();
      }
    } catch (err) {
      console.error('Error toggling PiP:', err);
    }
  }, []);

  const changeQuality = useCallback(
    (quality: string) => {
      setCurrentQuality(quality);
      const videoEl = videoRef.current;
      if (!videoEl) return;

      const currentTimeValue = videoEl.currentTime;
      const wasPlaying = !videoEl.paused;

      const qualityFile = qualities.find((q) => q.quality === quality);
      if (qualityFile) {
        videoEl.src = qualityFile.url;
        videoEl.currentTime = currentTimeValue;
        if (wasPlaying) videoEl.play();
      }
      setShowSettings(false);
    },
    [qualities]
  );

  const changeSubtitle = useCallback((subtitleId: string | null) => {
    setCurrentSubtitle(subtitleId);
    const videoEl = videoRef.current;
    if (!videoEl) return;

    // Disable all tracks
    Array.from(videoEl.textTracks).forEach((track) => {
      track.mode = 'disabled';
    });

    // Enable selected track
    if (subtitleId) {
      const track = Array.from(videoEl.textTracks).find((t) => t.label === subtitleId);
      if (track) track.mode = 'showing';
    }
    setShowSettings(false);
  }, []);

  const changePlaybackRate = useCallback((rate: number) => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.playbackRate = rate;
    setPlaybackRate(rate);
    setShowSettings(false);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;

      switch (e.key) {
        case ' ':
        case 'k':
          e.preventDefault();
          togglePlay();
          break;
        case 'f':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'm':
          e.preventDefault();
          toggleMute();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          skip(-10);
          break;
        case 'ArrowRight':
          e.preventDefault();
          skip(10);
          break;
        case 'ArrowUp':
          e.preventDefault();
          changeVolume(0.1);
          break;
        case 'ArrowDown':
          e.preventDefault();
          changeVolume(-0.1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, toggleFullscreen, toggleMute, skip, changeVolume]);

  // Fullscreen change handler
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Format time helper
  const formatTime = (seconds: number): string => {
    if (isNaN(seconds)) return '0:00';
    return videoService.formatDuration(Math.floor(seconds));
  };

  if (error) {
    return (
      <div
        className={cn('relative flex aspect-video items-center justify-center bg-black', className)}
      >
        <div className="text-center text-white">
          <p className="mb-2 text-lg">Error al cargar el video</p>
          <p className="text-sm text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        'group relative aspect-video bg-black',
        isFullscreen && 'fixed inset-0 z-50',
        className
      )}
      onClick={togglePlay}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        muted={isMuted}
        loop={loop}
        playsInline
        className="h-full w-full object-contain"
        crossOrigin="anonymous"
      >
        {/* Subtitles */}
        {subtitles.map((sub) => (
          <track
            key={sub.id}
            kind={sub.kind || 'subtitles'}
            src={sub.url}
            srcLang={sub.language}
            label={sub.label}
          />
        ))}
      </video>

      {/* Loading Spinner */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/30 border-t-white" />
        </div>
      )}

      {/* Big Play Button (when paused) */}
      {!isPlaying && !isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 transition-transform hover:scale-110 hover:bg-white"
          >
            <Play className="ml-1 h-10 w-10 text-gray-900" fill="currentColor" />
          </button>
        </div>
      )}

      {/* Controls Overlay */}
      <div
        className={cn(
          'absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity',
          showControls ? 'opacity-100' : 'opacity-0'
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Progress Bar */}
        <div
          ref={progressRef}
          className="group/progress relative mx-4 mb-2 h-1 cursor-pointer rounded-full bg-white/30"
          onClick={handleProgressClick}
        >
          {/* Buffered */}
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-white/50"
            style={{ width: `${(buffered / duration) * 100}%` }}
          />
          {/* Progress */}
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-red-600"
            style={{ width: `${(currentTime / duration) * 100}%` }}
          />
          {/* Thumb */}
          <div
            className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600 opacity-0 transition-opacity group-hover/progress:opacity-100"
            style={{ left: `${(currentTime / duration) * 100}%` }}
          />
        </div>

        {/* Controls Row */}
        <div className="flex items-center gap-2 px-4 pb-4 text-white">
          {/* Play/Pause */}
          <button
            onClick={togglePlay}
            className="rounded-full p-2 transition-colors hover:bg-white/20"
          >
            {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
          </button>

          {/* Skip Back */}
          <button
            onClick={() => skip(-10)}
            className="rounded-full p-2 transition-colors hover:bg-white/20"
          >
            <SkipBack className="h-5 w-5" />
          </button>

          {/* Skip Forward */}
          <button
            onClick={() => skip(10)}
            className="rounded-full p-2 transition-colors hover:bg-white/20"
          >
            <SkipForward className="h-5 w-5" />
          </button>

          {/* Volume */}
          <div className="group/volume flex items-center gap-1">
            <button
              onClick={toggleMute}
              className="rounded-full p-2 transition-colors hover:bg-white/20"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolumeValue(parseFloat(e.target.value))}
              className="w-0 opacity-0 transition-all group-hover/volume:w-20 group-hover/volume:opacity-100"
            />
          </div>

          {/* Time */}
          <span className="ml-2 text-sm">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <div className="flex-1" />

          {/* Subtitles */}
          {subtitles.length > 0 && (
            <button
              onClick={() => setShowSettings(showSettings === 'subtitles' ? false : 'subtitles')}
              className={cn(
                'rounded-full p-2 transition-colors hover:bg-white/20',
                currentSubtitle && 'text-red-500'
              )}
            >
              <Subtitles className="h-5 w-5" />
            </button>
          )}

          {/* Settings */}
          <button
            onClick={() => setShowSettings(showSettings === 'main' ? false : 'main')}
            className="rounded-full p-2 transition-colors hover:bg-white/20"
          >
            <Settings className="h-5 w-5" />
          </button>

          {/* PiP */}
          <button
            onClick={togglePiP}
            className="rounded-full p-2 transition-colors hover:bg-white/20"
          >
            <PictureInPicture2 className="h-5 w-5" />
          </button>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            className="rounded-full p-2 transition-colors hover:bg-white/20"
          >
            {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
          </button>
        </div>

        {/* Settings Menu */}
        {showSettings && (
          <div className="absolute right-4 bottom-16 min-w-[200px] rounded-lg bg-gray-900/95 py-2 text-sm">
            {showSettings === 'main' && (
              <>
                <button
                  className="flex w-full items-center justify-between px-4 py-2 text-left text-white hover:bg-white/10"
                  onClick={() => setShowSettings('quality')}
                >
                  <span>Calidad</span>
                  <span className="text-gray-400">{currentQuality}</span>
                </button>
                <button
                  className="flex w-full items-center justify-between px-4 py-2 text-left text-white hover:bg-white/10"
                  onClick={() => setShowSettings('speed')}
                >
                  <span>Velocidad</span>
                  <span className="text-gray-400">{playbackRate}x</span>
                </button>
              </>
            )}

            {showSettings === 'quality' && (
              <>
                <button
                  className="w-full px-4 py-2 text-left text-gray-400 hover:bg-white/10"
                  onClick={() => setShowSettings('main')}
                >
                  ← Calidad
                </button>
                {qualities.map((q) => (
                  <button
                    key={q.quality}
                    className={cn(
                      'w-full px-4 py-2 text-left hover:bg-white/10',
                      currentQuality === q.quality ? 'text-red-500' : 'text-white'
                    )}
                    onClick={() => changeQuality(q.quality)}
                  >
                    {q.quality}
                  </button>
                ))}
              </>
            )}

            {showSettings === 'speed' && (
              <>
                <button
                  className="w-full px-4 py-2 text-left text-gray-400 hover:bg-white/10"
                  onClick={() => setShowSettings('main')}
                >
                  ← Velocidad
                </button>
                {[0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map((rate) => (
                  <button
                    key={rate}
                    className={cn(
                      'w-full px-4 py-2 text-left hover:bg-white/10',
                      playbackRate === rate ? 'text-red-500' : 'text-white'
                    )}
                    onClick={() => changePlaybackRate(rate)}
                  >
                    {rate}x
                  </button>
                ))}
              </>
            )}

            {showSettings === 'subtitles' && (
              <>
                <button
                  className="w-full px-4 py-2 text-left text-gray-400 hover:bg-white/10"
                  onClick={() => setShowSettings(false)}
                >
                  ← Subtítulos
                </button>
                <button
                  className={cn(
                    'w-full px-4 py-2 text-left hover:bg-white/10',
                    !currentSubtitle ? 'text-red-500' : 'text-white'
                  )}
                  onClick={() => changeSubtitle(null)}
                >
                  Desactivados
                </button>
                {subtitles.map((sub) => (
                  <button
                    key={sub.id}
                    className={cn(
                      'w-full px-4 py-2 text-left hover:bg-white/10',
                      currentSubtitle === sub.label ? 'text-red-500' : 'text-white'
                    )}
                    onClick={() => changeSubtitle(sub.label)}
                  >
                    {sub.label}
                  </button>
                ))}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default VideoPlayer;
