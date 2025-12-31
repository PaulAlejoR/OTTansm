'use client';

import React from 'react';
import { Volume2, VolumeX, Volume1 } from 'lucide-react';

interface VolumeControlProps {
  volume: number;
  onVolumeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onToggleMute: () => void;
}

const VolumeControl: React.FC<VolumeControlProps> = ({ volume, onVolumeChange, onToggleMute }) => {
  return (
    <div className="volume-control">
      <button
        className="control-btn"
        onClick={onToggleMute}
        title={volume === 0 ? 'Activar sonido' : 'Silenciar'}
      >
        {volume === 0 ? (
          <VolumeX size={28} />
        ) : volume < 0.5 ? (
          <Volume1 size={28} />
        ) : (
          <Volume2 size={28} />
        )}
      </button>
      <div className="volume-slider">
        <input type="range" min="0" max="1" step="0.1" value={volume} onChange={onVolumeChange} />
      </div>
    </div>
  );
};

export default VolumeControl;
