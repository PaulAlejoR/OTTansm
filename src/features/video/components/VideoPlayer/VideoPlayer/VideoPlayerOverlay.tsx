'use client';

import React from 'react';

interface VideoPlayerOverlayProps {
  title: string;
  info: string;
}

const VideoPlayerOverlay: React.FC<VideoPlayerOverlayProps> = ({ title, info }) => {
  return (
    <div className="video-meta">
      <h1>{title}</h1>
      <p>{info}</p>
    </div>
  );
};

export default VideoPlayerOverlay;
