// Modelo principal de perfil de usuario
export interface UserProfile {
  id: string;
  name: string;
  username: string;
  email: string;
  phone: string;
  dob: string;
  location: string;
  avatar: string;
  isKids: boolean;
  isAdmin?: boolean;
  backgroundImage: string;
  lastWatchedTitle: string;
  lastWatchedDesc: string;
}

// Estado del formulario de alta/edición de perfil
export interface ProfileFormState {
  name: string;
  username: string;
  email: string;
  phone: string;
  dob: string;
  location: string;
  isKids: boolean;
}
