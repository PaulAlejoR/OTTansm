import React from 'react';
import { ChevronDown, HelpCircle, LogOut, Settings } from 'lucide-react';
import { ProfileAvatar } from './ProfileAvatar';
import { UserProfile } from '../../types';
import styles from './ProfileHeader.module.css';

interface ProfileHeaderProps {
  currentUser: UserProfile;
  isDropdownOpen: boolean;
  onToggleDropdown: () => void;
  dropdownRef: React.RefObject<HTMLDivElement | null>;
  showLogo?: boolean;
}

export function ProfileHeader({
  currentUser,
  isDropdownOpen,
  onToggleDropdown,
  dropdownRef,
  showLogo = true,
}: ProfileHeaderProps) {
  return (
    <header className={styles.header}>
      {/* Logo opcional (se puede ocultar en vistas embebidas) */}
      {showLogo && (
        <div className={styles.logoContainer}>
          <div className={styles.logoBox}>A</div>
          <span className={styles.logoText}>ANESMA</span>
        </div>
      )}

      <div className={styles.userMenu} ref={dropdownRef}>
        {/* Botón de usuario que abre/cierra el menú de acciones */}
        <button className={styles.userButton} onClick={onToggleDropdown}>
          <ProfileAvatar user={currentUser} size="md" />
          <span className="hidden text-sm font-bold md:block">{currentUser.name}</span>
          <ChevronDown
            size={16}
            className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isDropdownOpen && (
          <div className={styles.dropdown}>
            <div className={styles.dropdownHeader}>
              <p className="text-xs font-bold text-gray-400 uppercase">Perfil Activo</p>
              <p className="truncate font-bold text-white">{currentUser.name}</p>
              <p className="truncate text-xs text-gray-500">{currentUser.email}</p>
            </div>
            <ul className={styles.dropdownList}>
              <li>
                {/* Accesos rápidos a configuración y ayuda */}
                <button>
                  <Settings size={16} /> Configuración
                </button>
              </li>
              <li>
                <button>
                  <HelpCircle size={16} /> Ayuda
                </button>
              </li>
              <li style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                {/* Salida de sesión del perfil actual */}
                <button className="text-red-400 hover:text-red-300">
                  <LogOut size={16} /> Cerrar Sesión
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
