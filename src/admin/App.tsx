// Panel de administración de Parla di Viaggi.
import { useEffect, useState } from 'preact/hooks';
import { EditorContacto } from './Ajustes';
import { api } from './api';
import { Avisos } from './avisos';
import { useRuta } from './navegacion';
import { ListaSalidas } from './Salidas';
import { EditorInicio, EditorMeses, EditorNosotras, EditorOpiniones, EditorPreguntas } from './Secciones';

const MENU = [
	{ ruta: '/', texto: 'Salidas grupales', icono: '✈️' },
	{ ruta: '/inicio', texto: 'Inicio', icono: '🏠' },
	{ ruta: '/opiniones', texto: 'Opiniones', icono: '⭐' },
	{ ruta: '/meses', texto: 'Cuándo viajar', icono: '📅' },
	{ ruta: '/nosotras', texto: 'Nosotras', icono: '👋' },
	{ ruta: '/preguntas', texto: 'Preguntas', icono: '❓' },
	{ ruta: '/contacto', texto: 'Contacto', icono: '💬' },
];

export default function App() {
	const ruta = useRuta();
	const [email, setEmail] = useState('');
	useEffect(() => {
		api.get<{ email: string }>('/api/admin/yo').then((r) => setEmail(r.email), () => {});
	}, []);

	const [camino] = ruta.split('?');

	let pantalla;
	if (camino === '/inicio') pantalla = <EditorInicio />;
	else if (camino === '/opiniones') pantalla = <EditorOpiniones />;
	else if (camino === '/meses') pantalla = <EditorMeses />;
	else if (camino === '/nosotras') pantalla = <EditorNosotras />;
	else if (camino === '/preguntas') pantalla = <EditorPreguntas />;
	else if (camino === '/contacto') pantalla = <EditorContacto />;
	else pantalla = <ListaSalidas />;

	return (
		<div class="panel">
			<nav class="menu">
				<a href="#/" class="marca">
					<img src="/imgs/logo-claro.png" alt="" />
					<span>Panel Parla di Viaggi</span>
				</a>
				<ul>
					{MENU.map((m) => (
						<li key={m.ruta}>
							<a href={`#${m.ruta}`} class={camino === m.ruta ? 'activa' : ''}>
								<span aria-hidden="true">{m.icono}</span> {m.texto}
							</a>
						</li>
					))}
				</ul>
				<div class="menu-pie">
					<a href="/" target="_blank" class="boton boton-suave">
						Ver el sitio ↗
					</a>
					{email && <small title="Sesión iniciada">{email}</small>}
					<a href="/cdn-cgi/access/logout" class="salir">
						Cerrar sesión
					</a>
				</div>
			</nav>
			<main class="contenido">{pantalla}</main>
			<Avisos />
		</div>
	);
}
