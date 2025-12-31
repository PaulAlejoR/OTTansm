import { useState } from 'react';
import { UserProfile } from '../types';

export function useProfiles(initial: UserProfile[]) {
  // Maneja la lista de perfiles: alta, actualización y borrado
  const [profiles, setProfiles] = useState<UserProfile[]>(initial);

  const upsertProfile = (profile: UserProfile) => {
    setProfiles((prev) => {
      const exists = prev.some((p) => p.id === profile.id);
      return exists ? prev.map((p) => (p.id === profile.id ? profile : p)) : [...prev, profile];
    });
  };

  const deleteProfile = (id: string) => {
    setProfiles((prev) => prev.filter((p) => p.id !== id));
  };

  return { profiles, setProfiles, upsertProfile, deleteProfile };
}
