import type { APIRoute } from 'astro';
import { CLAVES, type ClaveAjuste, getAjuste, guardarAjuste } from '../../../../lib/ajustes';
import { error, json } from '../../../../lib/api';

const clave = (c: string | undefined) => (CLAVES.includes(c as ClaveAjuste) ? (c as ClaveAjuste) : undefined);

export const GET: APIRoute = ({ params }) => {
	const c = clave(params.clave);
	return c ? json(getAjuste(c)) : error('No existe', 404);
};

// Algunas secciones son listas (preguntas, testimonios...): se acepta objeto o
// arreglo y el validador de cada sección decide.
export const PUT: APIRoute = async ({ params, request, locals }) => {
	const c = clave(params.clave);
	const d = await request.json().catch(() => undefined);
	if (!c || !d || typeof d !== 'object') return error('Datos inválidos');
	return json(guardarAjuste(c, d, locals.usuario ?? ''));
};
