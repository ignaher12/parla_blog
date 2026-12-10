// llms.txt: resumen en texto plano para asistentes de IA (ChatGPT, Claude,
// Perplexity, Gemini). Se genera con los datos vivos: salidas de Karta incluidas.
import type { APIRoute } from 'astro';
import { mesTitulo } from '../lib/contenido';
import { precioDecimal, rangoFechas } from '../lib/formato';
import { ESTADOS_SALIDA, listarSalidas } from '../lib/salidas';
import { contacto, getContenido } from '../lib/sitio';

export const GET: APIRoute = async ({ site }) => {
	const c = getContenido();
	const { asesoras, instagram } = contacto();
	const salidas = (await listarSalidas()).filter((s) => !s.ejemplo);
	const url = (p: string) => new URL(p, site).href;

	const texto = `# ${c.negocio.nombre}

> Agencia de viajes de ${c.negocio.ciudad} (${c.negocio.provincia}, Argentina). Su especialidad son los viajes a medida: itinerarios personalizados con vuelos, hoteles, traslados y excursiones. También organiza salidas grupales con fecha fija y coordinación propia, muchas exclusivas para mujeres. La atención y las reservas son por WhatsApp.

## Servicios

- [Viajes a medida](${url('/viajes-a-medida/')}): ${c.caminos.medida_texto}
- [Salidas grupales](${url('/salidas-grupales/')}): ${c.caminos.grupales_texto}
- [Viajes de mujeres](${url('/viajes-de-mujeres/')}): ${c.mujeres.destacado}. ${c.mujeres.texto}

## Próximas salidas grupales

${
	salidas.length
		? salidas
				.map((s) => {
					const precio = precioDecimal(s.precioDesde, s.moneda);
					return `- [${s.titulo}](${url(`/salidas-grupales/${s.slug}/`)}): ${s.destino}, ${rangoFechas(s.fechaInicio, s.fechaFin)}. ${s.resumen}${s.soloMujeres ? ' Exclusiva para mujeres.' : ''} ${ESTADOS_SALIDA[s.estado]}.${precio ? ` Desde ${precio} por persona.` : ''}`;
				})
				.join('\n')
		: '- El calendario se publica en ' + url('/salidas-grupales/')
}

## Cuándo viajar (guía mes a mes)

${c.meses.map((m, i) => `- [${mesTitulo(i + 1)}](${url(`/cuando-viajar/${['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][i]}/`)}): ${m.destinos.map((d) => `${d.nombre} (${d.porque})`).join('; ')}`).join('\n')}

## Preguntas frecuentes

${c.preguntas.map((p) => `- ${p.pregunta} ${p.respuesta}`).join('\n')}

## Contacto

${asesoras.map((a) => `- WhatsApp ${a.nombre}: https://wa.me/${a.whatsapp}`).join('\n')}
- Instagram: ${instagram}
${c.negocio.direccion ? `- Dirección: ${c.negocio.direccion}, ${c.negocio.ciudad}\n` : ''}- Sitio: ${url('/')}
`;
	return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=600' } });
};
