// src/app/types/index.ts

export interface ContenidoBase {
  id: number;
  titulo: string;
  urlImagen: string;
  urlVideo?: string;
  descripcion?: string;
}

export interface ContenidoProgreso extends ContenidoBase {
  detalle?: string;
  esEnVivo?: boolean;
  progreso: number;
}

export interface PerfilUsuario {
  id: number;
  nombre: string;
  avatarUrl: string;
  esNinos?: boolean;
}
