'use client';

import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Settings, Maximize } from 'lucide-react';

import VideoPlayerProgress from './VideoPlayerProgress';
import VolumeControl from '../../VolumeControl';
import PlaybackSpeed from '../../PlaybackSpeed';

interface VideoPlayerControlsProps {
  // Estados
  isPlaying: boolean;
  volume: number;
  playbackSpeed: number;
  showSpeedMenu: boolean;
  progress: number;
  currentTime: number;
  duration: number;

  // Refs
  progressBarRef: React.RefObject<HTMLDivElement | null>;

  // Funciones de control
  onTogglePlay: () => void;
  onRewind: () => void;
  onForward: () => void;
  onVolumeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onToggleMute: () => void;
  onSpeedChange: (speed: number) => void;
  onToggleSpeedMenu: () => void;
  onSeek: (e: React.MouseEvent<HTMLDivElement>) => void;
  onToggleFullscreen: () => void;
}

const VideoPlayerControls: React.FC<VideoPlayerControlsProps> = ({
  isPlaying,
  volume,
  playbackSpeed,
  showSpeedMenu,
  progress,
  currentTime,
  duration,
  progressBarRef,
  onTogglePlay,
  onRewind,
  onForward,
  onVolumeChange,
  onToggleMute,
  onSpeedChange,
  onToggleSpeedMenu,
  onSeek,
  onToggleFullscreen,
}) => {
  return (
    <div className="controls-overlay">
      <VideoPlayerProgress
        progress={progress}
        currentTime={currentTime}
        duration={duration}
        onSeek={onSeek}
        progressBarRef={progressBarRef}
      />

      <div className="controls-row">
        <div className="left-controls">
          <button className="control-btn" onClick={onTogglePlay} title="Reproducir/Pausar">
            {isPlaying ? (
              <Pause size={28} fill="currentColor" />
            ) : (
              <Play size={28} fill="currentColor" />
            )}
          </button>

          <button className="control-btn" onClick={onRewind} title="Retroceder 10s">
            <SkipBack size={28} />
          </button>

          <button className="control-btn" onClick={onForward} title="Adelantar 10s">
            <SkipForward size={28} />
          </button>

          <VolumeControl
            volume={volume}
            onVolumeChange={onVolumeChange}
            onToggleMute={onToggleMute}
          />
        </div>

        <div className="right-controls">
          <PlaybackSpeed
            playbackSpeed={playbackSpeed}
            showSpeedMenu={showSpeedMenu}
            onToggleMenu={onToggleSpeedMenu}
            onSpeedChange={onSpeedChange}
          />

          <button
            className="control-btn"
            title="Configuración"
            onClick={() => alert('Panel de configuración próximamente')}
          >
            <Settings size={28} />
          </button>

          <button className="control-btn" onClick={onToggleFullscreen} title="Pantalla completa">
            <Maximize size={28} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayerControls;
