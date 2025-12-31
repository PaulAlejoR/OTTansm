'use client';

import React from 'react';
import VideoList, { Video } from '../../VideoList';

interface VideoSidebarProps {
  isOpen: boolean;
  currentPlatform: string;
  videos: Video[];
  selectedVideoId: number;
  onPlatformChange: (platform: string) => void;
  onVideoSelect: (video: Video) => void;
  onClose: () => void;
}

const VideoSidebar: React.FC<VideoSidebarProps> = ({
  isOpen,
  currentPlatform,
  videos,
  selectedVideoId,
  onPlatformChange,
  onVideoSelect,
  onClose,
}) => {
  const handleVideoSelect = (video: Video) => {
    onVideoSelect(video);
    onClose();
  };

  const handlePlatformClick = () => {
    onPlatformChange('hbo');
    onClose();
  };

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <h2>Seleccionar UI</h2>
      <button
        className={`btn-platform ${currentPlatform === 'hbo' ? 'active' : ''}`}
        onClick={handlePlatformClick}
      >
        ⚡ Mira Más Programas!
      </button>

      <h3>Videos</h3>
      <VideoList
        videos={videos}
        selectedVideoId={selectedVideoId}
        onVideoSelect={handleVideoSelect}
      />
    </aside>
  );
};

export default VideoSidebar;
