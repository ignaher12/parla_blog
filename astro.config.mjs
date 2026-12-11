// @ts-check

import mdx from '@astrojs/mdx';
import node from '@astrojs/node';
import preact from '@astrojs/preact';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://parladiviaggi.com.ar',
	trailingSlash: 'ignore',
	// Todas las páginas se generan en el servidor en cada visita, así lo que se
	// cambia en el panel admin (o en Karta) se ve al instante. Caddy sirve
	// directo los archivos estáticos (/_astro, /imgs, /media).
	output: 'server',
	adapter: node({ mode: 'standalone' }),
	integrations: [mdx(), preact()],
	// Direcciones del sitio anterior: se redirigen (301) para no perder lo que
	// Google ya tenía indexado ni los links compartidos.
	redirects: {
		'/travel': '/salidas-grupales/',
		'/travel/[...slug]': '/salidas-grupales/',
		'/past-travels': '/opiniones/',
		'/past-travels/[...slug]': '/opiniones/',
		'/about': '/nosotras/',
		'/rss.xml': '/salidas-grupales/',
		// Todas las salidas grupales son de mujeres: la página aparte sobraba.
		'/viajes-de-mujeres': '/salidas-grupales/',
	},
});
