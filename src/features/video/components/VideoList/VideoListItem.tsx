'use client';

import React from 'react';

export interface Video {
  id: number;
  title: string;
  file: string;
  info: string;
}

interface VideoListItemProps {
  video: Video;
  isActive: boolean;
  onClick: (video: Video) => void;
}

const VideoListItem: React.FC<VideoListItemProps> = ({ video, isActive, onClick }) => {
  return (
    <button
      className={`btn-video ${isActive ? 'active' : ''}`}
      onClick={() => onClick(video)}
      title={video.title}
    >
      {video.title}
    </button>
  );
};

export default VideoListItem;
