import type { APIRoute } from 'astro';
import { error, json } from '../../../lib/api';
import { guardarVideo, MAX_BYTES_VIDEO } from '../../../lib/media';

/** Sube el video de portada. El cuerpo es el archivo tal cual (video/mp4 o video/webm). */
export const POST: APIRoute = async ({ request }) => {
	const tipo = request.headers.get('content-type') ?? '';
	if (!/^video\/(mp4|webm)$/.test(tipo)) return error('El video tiene que ser MP4 o WebM.', 415);
	if (Number(request.headers.get('content-length') ?? 0) > MAX_BYTES_VIDEO) {
		return error('El video pesa más de 40 MB. Para la portada conviene uno corto (10 a 20 segundos) y liviano.', 413);
	}
	const buf = Buffer.from(await request.arrayBuffer());
	if (buf.length < 16 || buf.length > MAX_BYTES_VIDEO) return error('El video está vacío o pesa más de 40 MB.', 413);
	try {
		return json({ url: await guardarVideo(buf) }, 201);
	} catch {
		return error('No se pudo leer el video. Probá exportarlo como MP4.', 422);
	}
};
