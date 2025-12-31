import { UserProfile } from './types';

// Fondo por defecto para perfiles nuevos
export const DEFAULT_BG = '/imagenes-anesma/Entrenimiento1-Anesma.png';

// Avatares locales disponibles para selección
export const AVAILABLE_AVATARS = [
  '/avatars/avatar1.png',
  '/avatars/avatar2.png',
  '/avatars/avatar3.png',
  '/avatars/avatar4.png',
];

// Semilla de perfiles iniciales (mock de datos)
export const INITIAL_PROFILES: UserProfile[] = [
  {
    id: '1',
    name: 'Juan Alberto',
    username: 'Juan',
    email: 'juan@anesma.com',
    phone: '+54 11 1234-5678',
    dob: '1995-05-15',
    location: 'Ciudad de México, México',
    avatar: '/avatars/avatar1.png',
    isKids: false,
    isAdmin: true,
    backgroundImage: '/imagenes-anesma/Balconeo-anesma.png',
    lastWatchedTitle: 'El Balconeo',
    lastWatchedDesc: 'Hola Juan, te quedaste en el episodio 4 de la temporada 3.',
  },
  {
    id: '2',
    name: 'Niños',
    username: 'kids_mode',
    email: '',
    phone: '',
    dob: '',
    location: '',
    avatar: '',
    isKids: true,
    backgroundImage: '/imagenes-anesma/ciencia-cultura1-anesma.jpg',
    lastWatchedTitle: 'Peppa Pig',
    lastWatchedDesc: '¡Continúa viendo tus series favoritas!',
  },
];
