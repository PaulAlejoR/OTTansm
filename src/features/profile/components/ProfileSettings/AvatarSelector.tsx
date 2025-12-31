import React from 'react';
import { Baby, Camera, Check } from 'lucide-react';
import { ProfileFormState } from '../../types';
import styles from './ProfileSettings.module.css';

interface AvatarSelectorProps {
  formData: ProfileFormState;
  selectedAvatar: string;
  availableAvatars: string[];
  showSelector: boolean;
  onToggleSelector: () => void;
  onSelectAvatar: (avatar: string) => void;
}

export function AvatarSelector({
  formData,
  selectedAvatar,
  availableAvatars,
  showSelector,
  onToggleSelector,
  onSelectAvatar,
}: AvatarSelectorProps) {
  return (
    <div className={styles.formSection}>
      <h3 className={styles.sectionTitle}>Foto de Perfil</h3>
      <div className={styles.photoContainer}>
        {formData.isKids ? (
          /* Para perfiles infantiles mostramos icono en lugar de foto */
          <div className="flex h-[100px] w-[100px] items-center justify-center rounded-full border-2 border-white bg-yellow-500 text-black">
            <Baby size={50} />
          </div>
        ) : (
          /* Vista previa del avatar elegido */
          <img
            src={selectedAvatar || 'https://i.pravatar.cc/300?u=new'}
            className={styles.photoPreview}
            alt="Avatar seleccionado"
          />
        )}

        <div className={styles.photoActions}>
          {/* Botón que abre/cierra la cuadrícula de avatares */}
          <button className={styles.btnBlue} onClick={onToggleSelector} type="button">
            <Camera size={18} /> {showSelector ? 'Cerrar' : 'Seleccionar Foto'}
          </button>
        </div>
      </div>

      {showSelector && !formData.isKids && (
        <div className={styles.avatarGrid}>
          {availableAvatars.map((avatar, index) => (
            <div
              key={index}
              className={`${styles.avatarOption} ${
                selectedAvatar === avatar ? styles.avatarSelected : ''
              }`}
              onClick={() => onSelectAvatar(avatar)}
            >
              {/* Opción de avatar con check visual cuando está seleccionado */}
              <img src={avatar} alt={`Avatar ${index + 1}`} />
              {selectedAvatar === avatar && (
                <div className={styles.avatarCheckmark}>
                  <Check size={20} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
