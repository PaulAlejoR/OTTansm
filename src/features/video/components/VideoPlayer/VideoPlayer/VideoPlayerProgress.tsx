'use client';

import React from 'react';

interface VideoPlayerProgressProps {
  progress: number;
  currentTime: number;
  duration: number;
  onSeek: (e: React.MouseEvent<HTMLDivElement>) => void;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
}

const formatTime = (time: number) => {
  if (isNaN(time)) return '0:00';
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

const VideoPlayerProgress: React.FC<VideoPlayerProgressProps> = ({
  progress,
  currentTime,
  duration,
  onSeek,
  progressBarRef,
}) => {
  return (
    <>
      <div className="progress-container" onClick={onSeek}>
        <div className="progress-bar" ref={progressBarRef} style={{ width: `${progress}%` }} />
      </div>
      <div className="time-display">
        {formatTime(currentTime)} / {formatTime(duration)}
      </div>
    </>
  );
};

export default VideoPlayerProgress;
export { formatTime };
