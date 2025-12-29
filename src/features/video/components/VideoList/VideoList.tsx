'use client';

import React from 'react';
import VideoListItem, { Video } from './VideoListItem';

interface VideoListProps {
  videos: Video[];
  selectedVideoId: number;
  onVideoSelect: (video: Video) => void;
}

const VideoList: React.FC<VideoListProps> = ({ videos, selectedVideoId, onVideoSelect }) => {
  return (
    <div className="flex max-h-96 flex-col gap-2 overflow-y-auto">
      {videos.map((video) => (
        <VideoListItem
          key={video.id}
          video={video}
          isActive={selectedVideoId === video.id}
          onClick={onVideoSelect}
        />
      ))}
    </div>
  );
};

export default VideoList;
