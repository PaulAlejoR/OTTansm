import { useState } from 'react';
import { UserProfile } from '../types';

export function useProfile(initial: UserProfile) {
  // Maneja el perfil activo y permite actualizarlo
  const [currentUser, setCurrentUser] = useState<UserProfile>(initial);
  const selectProfile = (profile: UserProfile) => setCurrentUser(profile);
  return { currentUser, selectProfile };
}
