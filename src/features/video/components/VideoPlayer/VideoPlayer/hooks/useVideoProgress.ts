'use client';

import { useCallback, useState, RefObject } from 'react';

export const useVideoProgress = (videoRef: RefObject<HTMLVideoElement | null>) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);

  const onTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video || !video.duration) return;

    setCurrentTime(video.currentTime);
    setDuration(video.duration);
    setProgress((video.currentTime / video.duration) * 100);
  }, [videoRef]);

  const seekTo = useCallback(
    (percentage: number) => {
      const video = videoRef.current;
      if (!video || !video.duration) return;
      video.currentTime = (percentage / 100) * video.duration;
    },
    [videoRef]
  );

  return { currentTime, duration, progress, onTimeUpdate, seekTo };
};
