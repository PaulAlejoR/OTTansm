'use client';

import { useState, useCallback, RefObject } from 'react';

interface UseVideoPlayerProps {
  videoRef: RefObject<HTMLVideoElement | null>;
}

export const useVideoPlayer = ({ videoRef }: UseVideoPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = useCallback(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  }, [isPlaying, videoRef]);

  const rewind = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.currentTime -= 10;
    }
  }, [videoRef]);

  const forward = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.currentTime += 10;
    }
  }, [videoRef]);

  const handleVolumeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newVolume = parseFloat(e.target.value);
      setVolume(newVolume);
      if (videoRef.current) {
        videoRef.current.volume = newVolume;
      }
    },
    [videoRef]
  );

  const handlePlaybackSpeedChange = useCallback(
    (speed: number) => {
      setPlaybackSpeed(speed);
      if (videoRef.current) {
        videoRef.current.playbackRate = speed;
      }
      setShowSpeedMenu(false);
    },
    [videoRef]
  );

  const toggleMute = useCallback(() => {
    if (videoRef.current) {
      if (volume > 0) {
        setVolume(0);
        videoRef.current.volume = 0;
      } else {
        setVolume(0.8);
        videoRef.current.volume = 0.8;
      }
    }
  }, [volume, videoRef]);

  const toggleFullscreen = useCallback(() => {
    const wrapper = document.querySelector('.player-wrapper') as HTMLElement;
    if (wrapper) {
      if (!document.fullscreenElement) {
        wrapper.requestFullscreen().catch((err) => {
          alert(`Error: ${err.message}`);
        });
      } else {
        document.exitFullscreen();
      }
    }
  }, []);

  const handleTimeUpdate = useCallback(() => {
    if (videoRef.current) {
      const percentage = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(percentage);
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration);
    }
  }, [videoRef]);

  const handleSeek = useCallback(
    (e: React.MouseEvent<HTMLDivElement>, progressBarRef: RefObject<HTMLDivElement | null>) => {
      if (videoRef.current && progressBarRef.current) {
        const container = progressBarRef.current;
        const newTime = (e.nativeEvent.offsetX / container.offsetWidth) * videoRef.current.duration;
        videoRef.current.currentTime = newTime;
      }
    },
    [videoRef]
  );

  return {
    // Estados
    isPlaying,
    setIsPlaying,
    progress,
    volume,
    playbackSpeed,
    showSpeedMenu,
    setShowSpeedMenu,
    currentTime,
    duration,
    setDuration,

    // Funciones
    togglePlay,
    rewind,
    forward,
    handleVolumeChange,
    handlePlaybackSpeedChange,
    toggleMute,
    toggleFullscreen,
    handleTimeUpdate,
    handleSeek,
  };
};
