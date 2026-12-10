// Salidas grupales: vienen de Karta (el sistema de gestión de la agencia).
// El sitio no las guarda ni las edita: el cupo, las fechas y los precios se
// cargan una sola vez, en Karta, y la web los lee de ahí.
//
// Configuración (en /etc/parladiviaggi.env):
//   KARTA_API_URL       ej. https://app.karta.com.ar/api
//   KARTA_SITIO_CLAVE   la clave del sitio que se genera en Karta → Configuración → Sitio web
// Sin esas dos variables, en desarrollo se muestran salidas de ejemplo y en el
// servidor no se muestra ninguna.
import crypto from 'node:crypto';
import { leerCacheKarta, guardarCacheKarta } from './cache-karta';
import { escribirVariantes, existenVariantes, mediaSrcset, mediaUrl } from './media';

export const ESTADOS_SALIDA = {
	abierta: 'Inscripción abierta',
	ultimos: 'Últimos lugares',
	agotada: 'Agotada',
} as const;
export type EstadoSalida = keyof typeof ESTADOS_SALIDA;

export interface FotoSalida {
	url: string;
	ancho: number;
	alto: number;
	alt: string;
	srcset?: string;
}

export interface TarifaSalida {
	nombre: string;
	adulto: string | null;
	menor: string | null;
	infante: string | null;
}

/** Lo que Karta publica de una salida (GET /publico/sitio/salidas). */
export interface Salida {
	slug: string;
	titulo: string;
	destino: string;
	resumen: string;
	/** Markdown simple. */
	descripcion: string;
	etiqueta: string | null;
	destacada: boolean;
	soloMujeres: boolean;
	fechaInicio: string; // AAAA-MM-DD
	fechaFin: string | null;
	estado: EstadoSalida;
	moneda: string;
	/** null cuando la agencia eligió no mostrar precios en esta salida. */
	precioDesde: string | null;
	tarifas: TarifaSalida[];
	itinerario: { titulo: string; texto: string }[];
	incluye: string[];
	noIncluye: string[];
	fotos: FotoSalida[];
	actualizado: string;
	/** Solo en las salidas de ejemplo de desarrollo. */
	ejemplo?: boolean;
}

const TTL_MS = 5 * 60 * 1000;
let memoria: { datos: Salida[]; vence: number } | undefined;

/** Salidas publicadas, ordenadas por fecha (las pasadas no se muestran). */
export async function listarSalidas(): Promise<Salida[]> {
	const hoy = new Date().toISOString().slice(0, 10);
	const todas = await cargar();
	return todas.filter((s) => (s.fechaFin ?? s.fechaInicio) >= hoy).sort((a, b) => a.fechaInicio.localeCompare(b.fechaInicio));
}

export async function salidaPorSlug(slug: string): Promise<Salida | undefined> {
	return (await cargar()).find((s) => s.slug === slug);
}

/** Mes (1-12) en que sale. */
export const mesDeSalida = (s: Salida) => Number(s.fechaInicio.slice(5, 7));

export function duracionDias(s: Salida) {
	if (!s.fechaFin) return null;
	const ms = Date.parse(s.fechaFin) - Date.parse(s.fechaInicio);
	return Math.round(ms / 86_400_000) + 1;
}

/** Lo que manda Karta: las fotos vienen por id y se bajan con la misma clave. */
type SalidaKarta = Omit<Salida, 'fotos'> & { fotos: { id: number; ancho: number; alto: number; alt: string }[] };

async function cargar(): Promise<Salida[]> {
	const url = process.env.KARTA_API_URL?.replace(/\/$/, '');
	const clave = process.env.KARTA_SITIO_CLAVE;
	if (!url || !clave) return import.meta.env.DEV ? SALIDAS_EJEMPLO : [];

	if (memoria && memoria.vence > Date.now()) return memoria.datos;
	try {
		const res = await fetch(`${url}/publico/sitio/salidas`, {
			headers: { 'X-Karta-Sitio-Clave': clave, Accept: 'application/json' },
			signal: AbortSignal.timeout(5000),
		});
		if (!res.ok) throw new Error(`Karta respondió ${res.status}`);
		const crudas = ((await res.json()) as { salidas: SalidaKarta[] }).salidas;
		const datos: Salida[] = [];
		for (const s of crudas) datos.push({ ...s, fotos: await fotosLocales(url, clave, s.fotos) });
		memoria = { datos, vence: Date.now() + TTL_MS };
		guardarCacheKarta('salidas', datos);
		return datos;
	} catch (e) {
		// Si Karta no responde, seguimos mostrando la última copia buena.
		console.error('[salidas] no se pudo leer Karta:', (e as Error).message);
		const copia = leerCacheKarta<Salida[]>('salidas') ?? [];
		memoria = { datos: copia, vence: Date.now() + 60_000 };
		return copia;
	}
}

/**
 * Las fotos se bajan una vez y se sirven desde el sitio en WebP, como las del
 * panel. El nombre local sale de la foto de Karta (que nunca cambia de
 * contenido: reemplazarla crea otra), así que no se vuelve a bajar.
 * Si una falla, se omite y se reintenta en la próxima lectura.
 */
async function fotosLocales(url: string, clave: string, fotos: SalidaKarta['fotos']): Promise<FotoSalida[]> {
	const salida: FotoSalida[] = [];
	for (const f of fotos) {
		const id = crypto.createHash('sha256').update(`${url}#${f.id}`).digest('hex').slice(0, 16);
		try {
			let { ancho, alto } = f;
			if (!(await existenVariantes(id))) {
				const res = await fetch(`${url}/publico/sitio/imagenes/${f.id}`, {
					headers: { 'X-Karta-Sitio-Clave': clave },
					signal: AbortSignal.timeout(15000),
				});
				if (!res.ok) throw new Error(`imagen ${f.id}: ${res.status}`);
				({ ancho, alto } = await escribirVariantes(id, Buffer.from(await res.arrayBuffer())));
			}
			salida.push({ url: mediaUrl(id, 960), srcset: mediaSrcset({ id, ancho }), ancho, alto, alt: f.alt });
		} catch (e) {
			console.error('[salidas] foto no disponible:', (e as Error).message);
		}
	}
	return salida;
}

// --- Ejemplos para desarrollo (lugares reservados) -------------------------------

const foto = (url: string, alt: string): FotoSalida => ({ url, ancho: 1600, alto: 1067, alt });
const base = {
	descripcion:
		'Texto de ejemplo. La descripción comercial de cada salida se carga en Karta, en la pestaña **Web** de la salida.\n\nAcá va el relato del viaje: qué lo hace especial, para quién es y qué se vive.',
	etiqueta: null,
	destacada: false,
	soloMujeres: true,
	estado: 'abierta' as EstadoSalida,
	moneda: 'USD',
	precioDesde: null,
	tarifas: [],
	itinerario: [
		{ titulo: 'Día 1 · Salida desde Mar del Plata', texto: 'Encuentro del grupo y viaje. (Ejemplo: el itinerario se carga en Karta.)' },
		{ titulo: 'Día 2 · Primer día en destino', texto: 'Recorrido de bienvenida y cena de grupo.' },
		{ titulo: 'Último día · Regreso', texto: 'Traslado y vuelta a casa.' },
	],
	incluye: ['Coordinación de Parla di Viaggi durante todo el viaje', 'Alojamiento', 'Traslados'],
	noIncluye: ['Gastos personales'],
	fotos: [] as FotoSalida[],
	actualizado: '2026-12-01',
	ejemplo: true,
};

const SALIDAS_EJEMPLO: Salida[] = [
	{ ...base, slug: 'uruguay-marzo-2027', titulo: 'Uruguay entre amigas', destino: 'Uruguay', resumen: 'Colonia, Montevideo y José Ignacio a ritmo tranquilo.', fechaInicio: '2027-03-12', fechaFin: '2027-03-17', precioDesde: '1150', destacada: true, fotos: [foto('/imgs/bg-img.jpg', 'Costa de Uruguay')] },
	{ ...base, slug: 'catamarca-abril-2027', titulo: 'Catamarca y la Ruta del Adobe', destino: 'Catamarca', resumen: 'Pueblos, tejedoras y paisajes de altura.', fechaInicio: '2027-04-15', fechaFin: '2027-04-21', moneda: 'ARS', precioDesde: '1450000' },
	{ ...base, slug: 'balcanes-junio-2027', titulo: 'Balcanes: Croacia, Montenegro y Bosnia', destino: 'Balcanes', resumen: 'Ciudades amuralladas, Adriático y mucha historia.', fechaInicio: '2027-06-03', fechaFin: '2027-06-19', precioDesde: '4890', etiqueta: 'Nuevo', estado: 'ultimos', destacada: true },
	{ ...base, slug: 'buenos-aires-septiembre-2027', titulo: 'Buenos Aires de otra manera', destino: 'Buenos Aires', resumen: 'Teatro, cafés notables y barrios con historia.', fechaInicio: '2027-09-09', fechaFin: '2027-09-12', moneda: 'ARS', precioDesde: '690000' },
	{ ...base, slug: 'trevelin-tulipanes-octubre-2027', titulo: 'Tulipanes de Trevelin', destino: 'Chubut', resumen: 'Los campos en flor, Esquel y el té galés.', fechaInicio: '2027-10-14', fechaFin: '2027-10-20', moneda: 'ARS', precioDesde: null, fotos: [foto('/imgs/grupo.jpg', 'Grupo de viajeras')] },
	{ ...base, slug: 'mexico-noviembre-2027', titulo: 'México colonial y Día de Muertos', destino: 'México', resumen: 'Ciudad de México, Oaxaca y Puebla.', fechaInicio: '2027-11-02', fechaFin: '2027-11-14', precioDesde: '3790', estado: 'agotada', soloMujeres: false },
];
