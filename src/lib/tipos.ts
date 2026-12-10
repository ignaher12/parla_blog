// Tipos compartidos entre el servidor y el panel admin (sin dependencias de Node).

export interface Asesora {
	nombre: string;
	whatsapp: string; // solo dígitos, con código de país: 549223...
	activa: boolean;
}

export interface Contacto {
	asesoras: Asesora[];
	instagram: string;
}

export interface Inicio {
	hero_titulo: string;
	hero_subtitulo: string;
	hero_texto: string;
	hero_texto2: string;
	hero_imagen: string | null;
	mujeres_titulo: string;
	mujeres_destacado: string;
	mujeres_texto: string;
	mujeres_imagen: string | null;
}

export interface Ajustes {
	contacto: Contacto;
	inicio: Inicio;
}

export interface MediaInfo {
	id: string;
	ancho: number;
	alto: number;
	alt: string;
}

export const mediaUrl = (id: string, ancho: 480 | 960 | 1600 = 960) => `/media/${id}-${ancho}.webp`;
