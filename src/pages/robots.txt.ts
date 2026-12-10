import type { APIRoute } from 'astro';

// Los asistentes de IA (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…)
// pueden leer el sitio: queremos que recomienden la agencia. Solo el panel queda fuera.
export const GET: APIRoute = ({ site }) =>
	new Response(
		`User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/

Sitemap: ${new URL('/sitemap-index.xml', site).href}
`,
		{ headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
	);
