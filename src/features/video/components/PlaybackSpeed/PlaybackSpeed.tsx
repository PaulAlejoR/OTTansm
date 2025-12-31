'use client';

import React from 'react';
import { Zap } from 'lucide-react';

interface PlaybackSpeedProps {
  playbackSpeed: number;
  showSpeedMenu: boolean;
  onToggleMenu: () => void;
  onSpeedChange: (speed: number) => void;
}

const PlaybackSpeed: React.FC<PlaybackSpeedProps> = ({
  playbackSpeed,
  showSpeedMenu,
  onToggleMenu,
  onSpeedChange,
}) => {
  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];

  return (
    <div className="relative">
      <button className="control-btn" onClick={onToggleMenu} title="Velocidad de reproducción">
        <Zap size={28} />
      </button>
      {showSpeedMenu && (
        <div className="dropdown-menu">
          {speeds.map((speed) => (
            <button
              key={speed}
              onClick={() => onSpeedChange(speed)}
              className={playbackSpeed === speed ? 'active' : ''}
            >
              {speed}x
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlaybackSpeed;
