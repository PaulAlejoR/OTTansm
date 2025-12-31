import React from 'react';
import { Plus } from 'lucide-react';
import styles from './ProfileSelector.module.css';

interface AddProfileCardProps {
  onCreate: () => void;
}

export function AddProfileCard({ onCreate }: AddProfileCardProps) {
  // Tarjeta que permite crear un nuevo perfil desde la lista
  return (
    <div className={styles.addProfile} onClick={onCreate}>
      <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full border border-gray-700 bg-gray-800">
        <Plus size={24} />
      </div>
      <span className="font-medium">Agregar Perfil</span>
    </div>
  );
}
