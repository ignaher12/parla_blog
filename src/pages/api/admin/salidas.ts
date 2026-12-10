import type { APIRoute } from 'astro';
import { json } from '../../../lib/api';
import { listarSalidas } from '../../../lib/salidas';

/** Salidas que llegan de Karta (solo lectura) y si la conexión está configurada. */
export const GET: APIRoute = async () =>
	json({
		conectado: !!(process.env.KARTA_API_URL && process.env.KARTA_SITIO_CLAVE),
		kartaUrl: process.env.KARTA_APP_URL ?? null,
		salidas: await listarSalidas(),
	});
