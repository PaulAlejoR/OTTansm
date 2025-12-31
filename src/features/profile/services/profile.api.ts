import { INITIAL_PROFILES } from '../constants';
import { UserProfile } from '../types';

// Capa mock de API; aquí se harían las llamadas HTTP reales
export async function fetchProfiles(): Promise<UserProfile[]> {
  return INITIAL_PROFILES;
}

// Simula persistir un perfil (devolvería la respuesta del backend)
export async function saveProfile(profile: UserProfile): Promise<UserProfile> {
  return profile;
}

// Simula eliminación remota por id
export async function deleteProfileById(id: string): Promise<void> {
  return;
}
