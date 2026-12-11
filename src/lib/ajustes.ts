// Lo que se edita desde el panel: contacto y el contenido de cada sección del
// sitio. Cada sección se guarda como una fila de `ajustes` (JSON) y queda en el
// historial al cambiar. Mientras una sección no se guarde, se usa el valor
// inicial de contenido.ts.
import { VIDEO_SITIO } from './fotos-sitio';
import { CONTENIDO_POR_DEFECTO, REGIONES, TIPOS_DESTINO, type Contenido, type DestinoMes, type Mes, type Region, type TipoDestino } from './contenido';
import { getDb, registrarHistorial } from './db';
import type { Ajustes, Contacto } from './tipos';

export const AJUSTES_POR_DEFECTO: Ajustes = {
	contacto: {
		asesoras: [
			{ nombre: 'Andrea', whatsapp: '5492235261703', activa: true },
			{ nombre: 'Claudia', whatsapp: '5492235828803', activa: true },
		],
		instagram: 'https://www.instagram.com/parladiviaggi.viajes/',
	},
	...CONTENIDO_POR_DEFECTO,
};

export type ClaveAjuste = keyof Ajustes;
export const CLAVES = Object.keys(AJUSTES_POR_DEFECTO) as ClaveAjuste[];

function leer(clave: string): unknown {
	const f = getDb().prepare('SELECT valor FROM ajustes WHERE clave = ?').get(clave) as { valor: string } | undefined;
	if (!f) return undefined;
	try {
		return JSON.parse(f.valor);
	} catch {
		return undefined;
	}
}

/**
 * Valor guardado (re-validado, por si cambió la forma) o el inicial. Pasar
 * otra vez por el validador hace que un campo nuevo tome su valor inicial y
 * que uno viejo que ya no existe se ignore.
 */
export function getAjuste<K extends ClaveAjuste>(clave: K): Ajustes[K] {
	const enCache = cache.get(clave);
	if (enCache) return structuredClone(enCache) as Ajustes[K];
	const valor = calcular(clave);
	cache.set(clave, valor);
	return structuredClone(valor);
}

// Se lee en cada página (y varias veces por página): se guarda en memoria y se
// invalida al guardar. Hay un solo proceso de Node, así que no hay otra copia.
const cache = new Map<ClaveAjuste, unknown>();

function calcular<K extends ClaveAjuste>(clave: K): Ajustes[K] {
	const guardado = leer(clave);
	if (guardado === undefined) return structuredClone(AJUSTES_POR_DEFECTO[clave]);
	return VALIDADORES[clave](guardado);
}

export function guardarAjuste<K extends ClaveAjuste>(clave: K, datos: unknown, usuario: string): Ajustes[K] {
	const valor = VALIDADORES[clave](datos);
	registrarHistorial('ajuste', clave, 'editar', getAjuste(clave), usuario);
	getDb()
		.prepare('INSERT INTO ajustes (clave, valor) VALUES (?, ?) ON CONFLICT (clave) DO UPDATE SET valor = excluded.valor')
		.run(clave, JSON.stringify(valor));
	cache.delete(clave);
	return valor;
}

/** Asesoras activas, con respaldo si se borraron todas. */
export function asesorasActivas() {
	const activas = getAjuste('contacto').asesoras.filter((a) => a.activa);
	return activas.length ? activas : AJUSTES_POR_DEFECTO.contacto.asesoras;
}

// --- Validación ---------------------------------------------------------------

type Obj = Record<string, unknown>;
const obj = (v: unknown): Obj => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Obj) : {});
const lista = (v: unknown, max: number): Obj[] => (Array.isArray(v) ? v.slice(0, max).map(obj) : []);
const texto = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\r\n/g, '\n').trim().slice(0, max) : '');
/** Texto con respaldo: si queda vacío, vuelve el inicial (para títulos que no pueden faltar). */
const textoO = (v: unknown, max: number, def: string) => texto(v, max) || def;

/** Foto: id de la biblioteca del panel o una imagen fija del sitio (/imgs/...). */
const imagen = (v: unknown): string | null => {
	if (typeof v !== 'string') return null;
	if (/^[a-f0-9]{16}$/.test(v)) return v;
	if (/^\/imgs\/[\w.-]+\.(jpe?g|png|webp)$/.test(v)) return v;
	return null;
};

/** Video de portada: subido al panel (/media/<id>.mp4) o el que viene con el sitio. */
const videoPortada = (v: unknown): string | null =>
	typeof v === 'string' && v in VIDEO_SITIO ? v :
	typeof v === 'string' &&/^\/media\/[a-f0-9]{16}\.(mp4|webm)$/.test(v) ? v : null;

/** Link a un video de YouTube (es el único que se puede incrustar sin cookies). */
const videoYoutube = (v: unknown): string | null => {
	const t = texto(v, 300);
	return /^https:\/\/(www\.|m\.)?(youtube\.com\/(watch\?v=|shorts\/)|youtu\.be\/)[\w-]{11}/.test(t) ? t : null;
};

const D = CONTENIDO_POR_DEFECTO;

const VALIDADORES: { [K in ClaveAjuste]: (d: unknown) => Ajustes[K] } = {
	contacto(d): Contacto {
		const o = obj(d);
		const asesoras = lista(o.asesoras, 10)
			.map((a) => ({
				nombre: texto(a.nombre, 40),
				whatsapp: texto(a.whatsapp, 30).replace(/\D/g, ''),
				activa: a.activa !== false,
			}))
			.filter((a) => a.nombre && a.whatsapp.length >= 10);
		const ig = texto(o.instagram, 200);
		return {
			asesoras,
			instagram: /^https:\/\/(www\.)?instagram\.com\//.test(ig) ? ig : AJUSTES_POR_DEFECTO.contacto.instagram,
		};
	},
	negocio(d): Contenido['negocio'] {
		const o = obj(d);
		const email = texto(o.email, 120);
		return {
			nombre: textoO(o.nombre, 80, D.negocio.nombre),
			ciudad: textoO(o.ciudad, 80, D.negocio.ciudad),
			provincia: textoO(o.provincia, 80, D.negocio.provincia),
			direccion: texto(o.direccion, 160),
			telefono: texto(o.telefono, 40),
			email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : '',
			horario: texto(o.horario, 160),
			fundacion: /^\d{4}$/.test(texto(o.fundacion, 4)) ? texto(o.fundacion, 4) : '',
		};
	},
	hero(d): Contenido['hero'] {
		const o = obj(d);
		return {
			titulo: textoO(o.titulo, 60, D.hero.titulo),
			titulo_acento: texto(o.titulo_acento, 40),
			bajada: texto(o.bajada, 300),
			video: videoPortada(o.video),
			imagen: imagen(o.imagen),
		};
	},
	caminos(d): Contenido['caminos'] {
		const o = obj(d);
		return {
			medida_titulo: textoO(o.medida_titulo, 60, D.caminos.medida_titulo),
			medida_texto: texto(o.medida_texto, 300),
			grupales_titulo: textoO(o.grupales_titulo, 60, D.caminos.grupales_titulo),
			grupales_texto: texto(o.grupales_texto, 300),
			medida_imagen: imagen(o.medida_imagen),
		};
	},
	cifras(d) {
		return lista(d, 4)
			.map((c) => ({ valor: texto(c.valor, 20), texto: texto(c.texto, 60) }))
			.filter((c) => c.valor && c.texto);
	},
	a_medida(d): Contenido['a_medida'] {
		const o = obj(d);
		return {
			titulo: textoO(o.titulo, 100, D.a_medida.titulo),
			pasos: lista(o.pasos, 6)
				.map((p) => ({ titulo: texto(p.titulo, 60), texto: texto(p.texto, 300) }))
				.filter((p) => p.titulo),
		};
	},
	mujeres(d): Contenido['mujeres'] {
		const o = obj(d);
		return {
			titulo: textoO(o.titulo, 80, D.mujeres.titulo),
			texto: texto(o.texto, 800),
			imagen: imagen(o.imagen),
		};
	},
	testimonios(d) {
		return lista(d, 12)
			.map((t) => ({
				nombre: texto(t.nombre, 60),
				viaje: texto(t.viaje, 80),
				texto: texto(t.texto, 700),
				video: videoYoutube(t.video),
				foto: null,
			}))
			.filter((t) => t.nombre && (t.texto || t.video));
	},
	meses(d) {
		// Siempre 12, en orden: un mes sin cargar conserva el inicial.
		const l = Array.isArray(d) ? d : [];
		return D.meses.map((def, i): Mes => {
			const o = obj(l[i]);
			if (!Object.keys(o).length) return structuredClone(def);
			return {
				titulo: textoO(o.titulo, 80, def.titulo),
				texto: texto(o.texto, 300),
				destinos: lista(o.destinos, 6)
					.map((x): DestinoMes => {
						const nombre = texto(x.nombre, 80);
						// Lo guardado antes de que existieran tipo y región toma el del valor inicial.
						const previo = def.destinos.find((p) => p.nombre === nombre);
						return {
							nombre,
							porque: texto(x.porque, 200),
							tipo: typeof x.tipo === 'string' && x.tipo in TIPOS_DESTINO ? (x.tipo as TipoDestino) : (previo?.tipo ?? 'naturaleza'),
							region: REGIONES.includes(x.region as Region) ? (x.region as Region) : (previo?.region ?? 'Argentina'),
							foto: imagen(x.foto),
						};
					})
					.filter((x) => x.nombre),
			};
		});
	},
	equipo(d) {
		return lista(d, 12)
			.map((p) => ({
				nombre: texto(p.nombre, 60),
				rol: texto(p.rol, 60),
				texto: texto(p.texto, 500),
				foto: imagen(p.foto),
			}))
			.filter((p) => p.nombre);
	},
	nosotras(d): Contenido['nosotras'] {
		const o = obj(d);
		return { titulo: textoO(o.titulo, 100, D.nosotras.titulo), texto: texto(o.texto, 4000) };
	},
	preguntas(d) {
		return lista(d, 20)
			.map((p) => ({ pregunta: texto(p.pregunta, 200), respuesta: texto(p.respuesta, 1500) }))
			.filter((p) => p.pregunta && p.respuesta);
	},
};
