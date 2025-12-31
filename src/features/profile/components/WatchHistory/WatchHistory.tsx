import React from 'react';
import { Play } from 'lucide-react';
import { UserProfile } from '../../types';
import styles from './WatchHistory.module.css';

interface WatchHistoryProps {
  profile?: UserProfile;
}

export function WatchHistory({ profile }: WatchHistoryProps) {
  return (
    // Panel derecho que muestra el último contenido visto del perfil activo
    <div className={styles.rightPanel}>
      <span className={styles.continueLabel}>Continuar Viendo</span>
      <h1 className={styles.previewTitle}>{profile?.lastWatchedTitle}</h1>
      <p className={styles.previewDesc}>{profile?.lastWatchedDesc}</p>
      <button className={styles.playButton}>
        <Play fill="black" size={20} /> Reanudar
      </button>
    </div>
  );
}
