// Última copia buena de lo que se leyó de Karta, para seguir mostrando las
// salidas si Karta no responde (corte, deploy, etc.).
import { getDb } from './db';

export function guardarCacheKarta(clave: string, datos: unknown) {
	try {
		getDb()
			.prepare(
				`INSERT INTO cache_karta (clave, valor, actualizado) VALUES (?, ?, CURRENT_TIMESTAMP)
				 ON CONFLICT (clave) DO UPDATE SET valor = excluded.valor, actualizado = excluded.actualizado`,
			)
			.run(clave, JSON.stringify(datos));
	} catch (e) {
		console.error('[cache-karta] no se pudo guardar:', (e as Error).message);
	}
}

export function leerCacheKarta<T>(clave: string): T | undefined {
	const f = getDb().prepare('SELECT valor FROM cache_karta WHERE clave = ?').get(clave) as { valor: string } | undefined;
	return f ? (JSON.parse(f.valor) as T) : undefined;
}
