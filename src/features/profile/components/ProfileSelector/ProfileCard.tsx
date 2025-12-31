import React from 'react';
import { Baby, Pencil } from 'lucide-react';
import { UserProfile } from '../../types';
import styles from './ProfileSelector.module.css';

interface ProfileCardProps {
  profile: UserProfile;
  onHover: () => void;
  onSelect: () => void;
  onEdit: (event: React.MouseEvent) => void;
}

export function ProfileCard({ profile, onHover, onSelect, onEdit }: ProfileCardProps) {
  return (
    // Tarjeta individual de perfil: permite hover, selección y edición
    <div className={styles.profileItem} onMouseEnter={onHover} onClick={onSelect}>
      {profile.isKids ? (
        <div className={styles.kidsAvatar}>
          <Baby />
        </div>
      ) : (
        // Avatar normal tomado de la ruta configurada en el perfil
        <img src={profile.avatar} alt={profile.name} className={styles.avatar} />
      )}
      <div className="flex-1 pl-3 text-left">
        <div className={styles.profileInfo}>
          <h3>{profile.name}</h3>
          <div className={styles.badges}>{profile.isAdmin && <span>Admin</span>}</div>
        </div>
      </div>
      {/* Botón de lápiz para editar el perfil sin abrirlo */}
      <button className={styles.editButton} onClick={onEdit}>
        <Pencil size={18} />
      </button>
    </div>
  );
}
