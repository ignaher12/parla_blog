// Salidas grupales: se cargan y editan en Karta. Acá solo se ve qué está
// publicado en el sitio, para que marketing no tenga que adivinar.
import { useEffect, useState } from 'preact/hooks';
import { precioDecimal, rangoFechas } from '../lib/formato';
import type { Salida } from '../lib/salidas';
import { api } from './api';
import { avisarError } from './avisos';

const ESTADOS: Record<Salida['estado'], string> = { abierta: 'Inscripción abierta', ultimos: 'Últimos lugares', agotada: 'Agotada' };

export function ListaSalidas() {
	const [datos, setDatos] = useState<{ conectado: boolean; kartaUrl: string | null; salidas: Salida[] } | null>(null);
	useEffect(() => {
		api.get<typeof datos>('/api/admin/salidas').then(setDatos, avisarError);
	}, []);

	if (!datos) return <p class="cargando-pagina">Cargando salidas…</p>;
	return (
		<div class="pagina">
			<header class="pagina-cabecera">
				<h1>Salidas grupales</h1>
				<p>
					Las salidas se cargan en <strong>Karta</strong> (Salidas grupales → la salida → pestaña <strong>Web</strong>): fechas, tarifas, cupo,
					fotos, itinerario y si se publica. El sitio las toma solas; los cambios tardan hasta 5 minutos en verse.
				</p>
				{datos.kartaUrl && (
					<a class="boton boton-principal" href={`${datos.kartaUrl.replace(/\/$/, '')}/salidas-grupales`} target="_blank" rel="noopener">
						Abrir Karta ↗
					</a>
				)}
			</header>
			{!datos.conectado && (
				<p class="aviso-karta">
					El sitio todavía no está conectado con Karta{datos.salidas.length ? ': estas son salidas de ejemplo para ver el diseño.' : '.'}
				</p>
			)}
			{datos.salidas.length === 0 ? (
				<p class="vacio">No hay salidas publicadas.</p>
			) : (
				<ul class="lista-salidas">
					{datos.salidas.map((s) => (
						<li key={s.slug} class="tarjeta">
							<div>
								<strong>{s.titulo}</strong>
								<span>
									{rangoFechas(s.fechaInicio, s.fechaFin)} · {s.destino}
								</span>
							</div>
							<span class="chip">{ESTADOS[s.estado]}</span>
							<span>{precioDecimal(s.precioDesde, s.moneda) || 'Precio oculto'}</span>
							<a class="boton boton-suave" href={`/salidas-grupales/${s.slug}/`} target="_blank" rel="noopener">
								Ver en el sitio ↗
							</a>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
