// Datos estructurados (schema.org, JSON-LD) para Google y para los asistentes
// de IA que leen la web: quiénes somos, qué viajes hay y preguntas frecuentes.
import { getContenido, contacto } from './sitio';
import { TIPOS_DESTINO, type DestinoMes, type Pregunta } from './contenido';
import type { Salida } from './salidas';

const DISPONIBILIDAD = {
	abierta: 'https://schema.org/InStock',
	ultimos: 'https://schema.org/LimitedAvailability',
	agotada: 'https://schema.org/SoldOut',
} as const;

export function esquemaAgencia(site: URL) {
	const { negocio } = getContenido();
	const { asesoras, instagram } = contacto();
	const telefono = negocio.telefono || (asesoras[0] ? `+${asesoras[0].whatsapp}` : undefined);
	return {
		'@context': 'https://schema.org',
		'@type': ['TravelAgency', 'LocalBusiness'],
		'@id': new URL('/#agencia', site).href,
		name: negocio.nombre,
		url: site.href,
		logo: new URL('/imgs/logo.png', site).href,
		image: new URL('/imgs/bg-img.jpg', site).href,
		description: 'Agencia de viajes de Mar del Plata: viajes a medida y salidas grupales de mujeres.',
		telephone: telefono,
		email: negocio.email || undefined,
		foundingDate: negocio.fundacion || undefined,
		address: {
			'@type': 'PostalAddress',
			streetAddress: negocio.direccion || undefined,
			addressLocality: negocio.ciudad,
			addressRegion: negocio.provincia,
			addressCountry: 'AR',
		},
		areaServed: { '@type': 'Country', name: 'Argentina' },
		sameAs: [instagram],
		knowsAbout: ['Viajes a medida', 'Salidas grupales de mujeres', 'Viajes para mujeres', 'Turismo internacional', 'Turismo nacional'],
	};
}

export function esquemaSalida(s: Salida, url: URL, site: URL) {
	const imagen = s.fotos[0] ? new URL(s.fotos[0].url, site).href : undefined;
	return {
		'@context': 'https://schema.org',
		'@type': 'TouristTrip',
		name: s.titulo,
		description: s.resumen,
		url: url.href,
		image: imagen,
		touristType: s.soloMujeres ? 'Mujeres que viajan solas o con amigas' : undefined,
		provider: { '@id': new URL('/#agencia', site).href },
		itinerary: s.itinerario.length
			? {
					'@type': 'ItemList',
					itemListElement: s.itinerario.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: d.titulo })),
				}
			: undefined,
		offers: {
			'@type': 'Offer',
			url: url.href,
			price: s.precioDesde ?? undefined,
			priceCurrency: s.precioDesde ? s.moneda : undefined,
			availability: DISPONIBILIDAD[s.estado],
			validThrough: s.fechaInicio,
			seller: { '@id': new URL('/#agencia', site).href },
		},
		subjectOf: {
			'@type': 'Event',
			name: s.titulo,
			startDate: s.fechaInicio,
			endDate: s.fechaFin ?? undefined,
			eventStatus: 'https://schema.org/EventScheduled',
			location: { '@type': 'Place', name: s.destino },
			organizer: { '@id': new URL('/#agencia', site).href },
		},
	};
}

export function esquemaPreguntas(preguntas: Pregunta[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: preguntas.map((p) => ({
			'@type': 'Question',
			name: p.pregunta,
			acceptedAnswer: { '@type': 'Answer', text: p.respuesta },
		})),
	};
}

export function esquemaMigas(migas: { nombre: string; url: string }[], site: URL) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: migas.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.nombre, item: new URL(m.url, site).href })),
	};
}

/** Destinos recomendados de un mes, como lista ordenada (Google y asistentes de IA). */
export function esquemaDestinosDelMes(mes: string, destinos: DestinoMes[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: `A dónde viajar en ${mes}`,
		itemListElement: destinos.map((d, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			item: { '@type': 'TouristDestination', name: d.nombre, description: d.porque, touristType: TIPOS_DESTINO[d.tipo] },
		})),
	};
}
