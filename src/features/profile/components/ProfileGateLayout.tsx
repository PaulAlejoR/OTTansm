import React from 'react';
import styles from './ProfileGateLayout.module.css';

interface ProfileGateLayoutProps {
  backgroundImage: string;
  header: React.ReactNode;
  leftPanel: React.ReactNode;
  rightPanel: React.ReactNode;
}

export function ProfileGateLayout({
  backgroundImage,
  header,
  leftPanel,
  rightPanel,
}: ProfileGateLayoutProps) {
  return (
    // Layout maestro: fondo dinámico, header flotante y dos paneles (izq perfiles / der preview)
    <div className={styles.container}>
      <div
        className={styles.backgroundLayer}
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      />
      <div className={styles.overlay} />

      {header}

      <div className={styles.contentWrapper}>
        {leftPanel}
        {rightPanel}
      </div>
    </div>
  );
}
