import React from 'react';
import { ProfileCard } from './ProfileCard';
import { AddProfileCard } from './AddProfileCard';
import { UserProfile } from '../../types';
import styles from './ProfileSelector.module.css';

interface ProfileSelectorProps {
  profiles: UserProfile[];
  onHover: (profile: UserProfile) => void;
  onSelect: (profile: UserProfile) => void;
  onEdit: (profile: UserProfile, event: React.MouseEvent) => void;
  onCreate: () => void;
}

export function ProfileSelector({
  profiles,
  onHover,
  onSelect,
  onEdit,
  onCreate,
}: ProfileSelectorProps) {
  return (
    // Panel izquierdo que lista perfiles existentes y ofrece crear uno nuevo
    <div className={styles.leftPanel}>
      <h1 className={styles.title}>¿Quién eres?</h1>
      <p className={styles.subtitle}>Selecciona tu perfil para continuar.</p>

      <div className={styles.profileList}>
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            profile={profile}
            onHover={() => onHover(profile)}
            onSelect={() => onSelect(profile)}
            onEdit={(e) => onEdit(profile, e)}
          />
        ))}
        <AddProfileCard onCreate={onCreate} />
      </div>
    </div>
  );
}
