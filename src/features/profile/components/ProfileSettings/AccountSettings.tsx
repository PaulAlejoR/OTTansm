import React from 'react';
import { ProfileFormState } from '../../types';
import styles from './ProfileSettings.module.css';

interface AccountFormProps {
  formData: ProfileFormState;
  onChange: (field: keyof ProfileFormState, value: string | boolean) => void;
}

export function AccountForm({ formData, onChange }: AccountFormProps) {
  return (
    // Campos principales de información personal del perfil
    <div className={styles.formSection}>
      <h3 className={styles.sectionTitle}>Información Personal</h3>
      <div className={styles.formGrid}>
        <div className={styles.inputGroup}>
          <label>Nombre Completo</label>
          <input
            type="text"
            className={styles.input}
            value={formData.name}
            onChange={(e) => onChange('name', e.target.value)}
          />
        </div>
        <div className={styles.inputGroup}>
          <label>Nombre de Usuario</label>
          <input
            type="text"
            className={styles.input}
            value={formData.username}
            onChange={(e) => onChange('username', e.target.value)}
          />
        </div>
        <div className={styles.inputGroup}>
          <label>Email</label>
          <input
            type="email"
            className={styles.input}
            value={formData.email}
            onChange={(e) => onChange('email', e.target.value)}
          />
        </div>
        <div className={styles.inputGroup}>
          <label>Teléfono</label>
          <input
            type="tel"
            className={styles.input}
            value={formData.phone}
            onChange={(e) => onChange('phone', e.target.value)}
          />
        </div>
        <div className={styles.inputGroup}>
          <label>Fecha de Nacimiento</label>
          <input
            type="date"
            className={styles.input}
            value={formData.dob}
            onChange={(e) => onChange('dob', e.target.value)}
            style={{ width: '100%' }}
          />
        </div>
        <div className={styles.inputGroup}>
          <label>Ubicación</label>
          <input
            type="text"
            className={styles.input}
            value={formData.location}
            onChange={(e) => onChange('location', e.target.value)}
            style={{ width: '100%' }}
          />
        </div>

        <div
          className={styles.checkboxContainer}
          style={{ gridColumn: '1 / -1', marginTop: '1rem' }}
        >
          <div className="flex flex-col">
            <span className="text-sm font-bold">Perfil de Niños</span>
            <span className="text-xs text-gray-400">Contenido restringido</span>
          </div>
          <input
            type="checkbox"
            className={styles.checkbox}
            checked={formData.isKids}
            onChange={(e) => onChange('isKids', e.target.checked)}
          />
        </div>
      </div>
    </div>
  );
}
