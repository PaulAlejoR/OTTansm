import { fetchProfiles, saveProfile, deleteProfileById } from './profile.api';
import { UserProfile } from '../types';

// Servicio de dominio: orquesta las operaciones de perfiles
export async function getProfiles(): Promise<UserProfile[]> {
  return fetchProfiles();
}

export async function upsertProfile(profile: UserProfile): Promise<UserProfile> {
  return saveProfile(profile);
}

export async function removeProfile(id: string): Promise<void> {
  return deleteProfileById(id);
}
