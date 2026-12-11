// Tipos compartidos entre el servidor y el panel admin (sin dependencias de Node).
import type { Contenido } from './contenido';

export interface Asesora {
	nombre: string;
	whatsapp: string; // solo dígitos, con código de país: 549223...
	activa: boolean;
}

export interface Contacto {
	asesoras: Asesora[];
	instagram: string;
}

/** Lo que se edita desde el panel: contacto + cada sección del contenido. */
export type Ajustes = { contacto: Contacto } & Contenido;

export interface MediaInfo {
	id: string;
	ancho: number;
	alto: number;
	alt: string;
}

export const mediaUrl = (id: string, ancho: 480 | 960 | 1600 = 960) => `/media/${id}-${ancho}.webp`;
