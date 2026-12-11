// Datos que usa todo el sitio público: contenido editable, contacto y enlaces.
import { whatsappUrl } from '../consts';
import { asesorasActivas, getAjuste } from './ajustes';
import { CONTENIDO_POR_DEFECTO, type Contenido } from './contenido';

const SECCIONES = Object.keys(CONTENIDO_POR_DEFECTO) as (keyof Contenido)[];

/** Contenido del sitio: lo guardado desde el panel o, si no, el valor inicial. */
export function getContenido(): Contenido {
	return Object.fromEntries(SECCIONES.map((k) => [k, getAjuste(k)])) as unknown as Contenido;
}

export const NAVEGACION = [
	{ href: '/viajes-a-medida/', texto: 'Viajes a medida' },
	{ href: '/salidas-grupales/', texto: 'Salidas grupales' },
	{ href: '/viajes-de-mujeres/', texto: 'Viajes de mujeres' },
	{ href: '/cuando-viajar/', texto: 'Cuándo viajar' },
	{ href: '/opiniones/', texto: 'Opiniones' },
	{ href: '/nosotras/', texto: 'Nosotras' },
];

export function contacto() {
	const asesoras = asesorasActivas();
	const { instagram } = getAjuste('contacto');
	return { asesoras, instagram };
}

/** Link de WhatsApp a la primera asesora activa, con mensaje opcional. */
export function whatsappPrincipal(mensaje?: string) {
	const [primera] = asesorasActivas();
	return whatsappUrl(primera.whatsapp, mensaje);
}

export { whatsappUrl };
