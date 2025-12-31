import React from 'react';
import { Pencil, Trash2, X } from 'lucide-react';
import { AvatarSelector } from './AvatarSelector';
import { AccountForm } from './AccountSettings';
import { ProfileFormState } from '../../types';
import styles from './ProfileSettings.module.css';

interface ProfileSettingsModalProps {
  isOpen: boolean;
  formData: ProfileFormState;
  selectedAvatar: string;
  availableAvatars: string[];
  showAvatarSelector: boolean;
  editingId: string | null;
  onClose: () => void;
  onSave: () => void;
  onDelete?: () => void;
  onToggleAvatarSelector: () => void;
  onSelectAvatar: (avatar: string) => void;
  onChange: (field: keyof ProfileFormState, value: string | boolean) => void;
}

export function ProfileSettings({
  isOpen,
  formData,
  selectedAvatar,
  availableAvatars,
  showAvatarSelector,
  editingId,
  onClose,
  onSave,
  onDelete,
  onToggleAvatarSelector,
  onSelectAvatar,
  onChange,
}: ProfileSettingsModalProps) {
  if (!isOpen) return null;

  return (
    // Modal que centraliza la edición/creación de perfiles
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <button className={styles.closeButton} onClick={onClose}>
          <X size={24} />
        </button>

        <h2 className={styles.modalTitle}>
          <Pencil className="text-yellow-500" />
          {editingId ? 'Editar Perfil' : 'Crear Perfil'}
        </h2>
        <p className={styles.modalSubtitle}>Actualiza tu información personal y preferencias</p>

        <AvatarSelector
          formData={formData}
          selectedAvatar={selectedAvatar}
          availableAvatars={availableAvatars}
          showSelector={showAvatarSelector}
          onToggleSelector={onToggleAvatarSelector}
          onSelectAvatar={onSelectAvatar}
        />

        {/* Formulario de datos principales del perfil */}
        <AccountForm formData={formData} onChange={onChange} />

        <div className={styles.modalActions}>
          {editingId && onDelete && (
            <button className={styles.btnDelete} onClick={onDelete} title="Eliminar este perfil">
              <Trash2 size={18} /> Eliminar Perfil
            </button>
          )}

          <button className={styles.btnOutline} onClick={onClose}>
            Cancelar
          </button>
          <button className={styles.btnBlue} onClick={onSave}>
            Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  );
}
