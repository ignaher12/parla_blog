// Mapa del sitio para Google: páginas fijas, los doce meses y cada salida publicada.
import type { APIRoute } from 'astro';
import { MESES } from '../lib/contenido';
import { listarSalidas } from '../lib/salidas';
import { navegacion } from '../lib/sitio';

export const GET: APIRoute = async ({ site }) => {
	const base = site!.origin;
	const salidas = await listarSalidas();
	const urls: { loc: string; lastmod?: string }[] = [
		{ loc: '/' },
		...navegacion().map((n) => ({ loc: n.href })),
		...MESES.map((m) => ({ loc: `/cuando-viajar/${m}/` })),
		...salidas.filter((s) => !s.ejemplo).map((s) => ({ loc: `/salidas-grupales/${s.slug}/`, lastmod: s.actualizado.slice(0, 10) })),
	];
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url><loc>${base}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
