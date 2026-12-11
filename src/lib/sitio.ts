// Datos que usa todo el sitio público: contenido editable, contacto y enlaces.
import { whatsappUrl } from '../consts';
import { asesorasActivas, getAjuste } from './ajustes';
import { CONTENIDO_POR_DEFECTO, type Contenido } from './contenido';
import { FOTOS_SITIO, VIDEO_SITIO, type Credito } from './fotos-sitio';

const SECCIONES = Object.keys(CONTENIDO_POR_DEFECTO) as (keyof Contenido)[];

/** Contenido del sitio: lo guardado desde el panel o, si no, el valor inicial. */
export function getContenido(): Contenido {
	return Object.fromEntries(SECCIONES.map((k) => [k, getAjuste(k)])) as unknown as Contenido;
}

export const NAVEGACION = [
	{ href: '/viajes-a-medida/', texto: 'Viajes a medida' },
	{ href: '/salidas-grupales/', texto: 'Salidas grupales' },
	{ href: '/cuando-viajar/', texto: 'Cuándo viajar' },
	{ href: '/opiniones/', texto: 'Opiniones' },
	{ href: '/nosotras/', texto: 'Nosotras' },
];

/** Menú del sitio: "Opiniones" aparece recién cuando hay alguna cargada. */
export function navegacion() {
	const hayOpiniones = getContenido().testimonios.length > 0;
	return NAVEGACION.filter((n) => n.href !== '/opiniones/' || hayOpiniones);
}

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

/** Créditos de las fotos y el video de Commons que el sitio está mostrando. */
export function creditosEnUso(): Credito[] {
	const c = getContenido();
	const usados = [c.hero.imagen, c.hero.video, c.caminos.medida_imagen, c.mujeres.imagen, ...c.meses.flatMap((m) => m.destinos.map((d) => d.foto))];
	const vistos = new Set<string>();
	const res: Credito[] = [];
	for (const u of usados) {
		if (!u || vistos.has(u)) continue;
		vistos.add(u);
		const cr = FOTOS_SITIO[u]?.credito ?? VIDEO_SITIO[u];
		if (cr) res.push(cr);
	}
	return res;
}
