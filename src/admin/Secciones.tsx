// Pantallas del panel para el contenido del sitio: Inicio, Opiniones, Cuándo
// viajar, Nosotras y Preguntas. Cada una edita una o más secciones (ajustes).
import { useRef, useState } from 'preact/hooks';
import { MESES, REGIONES, TIPOS_DESTINO, mesTitulo, type Mes, type Region, type TipoDestino } from '../lib/contenido';
import { ErrorApi } from './api';
import { avisar, avisarError } from './avisos';
import { BarraGuardar, Cargando, useAjustes } from './Ajustes';
import { Campo, ListaBloques, SelectorImagen, Tarjeta } from './componentes';

/** Marca los lugares reservados que la agencia todavía tiene que completar. */
const falta = (t: string) => t.includes('[completar]') || /^\[.*\]$/.test(t.trim());

function Pendiente(p: { textos: string[] }) {
	return p.textos.some(falta) ? <p class="aviso-pendiente">Hay textos de ejemplo entre corchetes: reemplazalos por los reales.</p> : null;
}

// --- Inicio -------------------------------------------------------------------

export function EditorInicio() {
	const { valor: v, cambiar, ...g } = useAjustes(['hero', 'caminos', 'cifras', 'a_medida', 'mujeres']);
	if (!v) return <Cargando />;
	const { hero, caminos, cifras, a_medida, mujeres } = v;
	return (
		<div class="pagina">
			<header class="pagina-cabecera">
				<h1>Página de inicio</h1>
				<p>Lo que se ve al entrar al sitio, de arriba hacia abajo.</p>
			</header>

			<Tarjeta titulo="Portada">
				<div class="campos">
					<Campo etiqueta="Título" ancho="medio" ayuda="Va en letras grandes. Ej.: Viajes pensados">
						<input value={hero.titulo} maxLength={60} onInput={(e) => cambiar('hero', { ...hero, titulo: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Final del título, destacado" ancho="medio" ayuda="Se ve en otro color. Ej.: para vos">
						<input value={hero.titulo_acento} maxLength={40} onInput={(e) => cambiar('hero', { ...hero, titulo_acento: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Bajada" ayuda="Una o dos frases. Es también lo que Google muestra del sitio.">
						<textarea rows={2} value={hero.bajada} maxLength={300} onInput={(e) => cambiar('hero', { ...hero, bajada: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Foto de fondo" ayuda="Horizontal y luminosa. Si hay video, se muestra mientras carga.">
						<SelectorImagen valor={hero.imagen} alCambiar={(x) => cambiar('hero', { ...hero, imagen: x })} alt="Parla di Viaggi" />
					</Campo>
					<Campo etiqueta="Video de fondo (opcional)" ayuda="MP4 corto, de 10 a 20 segundos, sin sonido y de menos de 40 MB. Se repite en bucle.">
						<SelectorVideo valor={hero.video} alCambiar={(x) => cambiar('hero', { ...hero, video: x })} />
					</Campo>
				</div>
			</Tarjeta>

			<Tarjeta titulo="Los dos caminos" descripcion="Las dos tarjetas debajo de la portada.">
				<div class="campos">
					<Campo etiqueta="Viajes a medida: título" ancho="medio">
						<input value={caminos.medida_titulo} maxLength={60} onInput={(e) => cambiar('caminos', { ...caminos, medida_titulo: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Salidas grupales: título" ancho="medio">
						<input value={caminos.grupales_titulo} maxLength={60} onInput={(e) => cambiar('caminos', { ...caminos, grupales_titulo: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Viajes a medida: texto" ancho="medio">
						<textarea rows={3} value={caminos.medida_texto} maxLength={300} onInput={(e) => cambiar('caminos', { ...caminos, medida_texto: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Salidas grupales: texto" ancho="medio">
						<textarea rows={3} value={caminos.grupales_texto} maxLength={300} onInput={(e) => cambiar('caminos', { ...caminos, grupales_texto: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Viajes a medida: foto" ancho="medio">
						<SelectorImagen valor={caminos.medida_imagen} alCambiar={(x) => cambiar('caminos', { ...caminos, medida_imagen: x })} alt="Viaje a medida de Parla di Viaggi" />
					</Campo>
				</div>
			</Tarjeta>

			<Tarjeta titulo="Cifras" descripcion="Números que dan confianza. Si no hay datos reales, mejor dejarlo vacío: la franja no se muestra.">
				<Pendiente textos={cifras.map((c) => c.valor)} />
				<ListaBloques
					valor={cifras}
					alCambiar={(l) => cambiar('cifras', l)}
					nuevo={() => ({ valor: '', texto: '' })}
					agregar="Agregar cifra"
					max={4}
					titulo={(c) => c.valor || 'Cifra nueva'}
				>
					{(c, set) => (
						<>
							<Campo etiqueta="Número" ancho="tercio">
								<input value={c.valor} maxLength={20} placeholder="+1.500" onInput={(e) => set({ valor: e.currentTarget.value })} />
							</Campo>
							<Campo etiqueta="Qué cuenta" ancho="medio">
								<input value={c.texto} maxLength={60} placeholder="viajeros nos eligieron" onInput={(e) => set({ texto: e.currentTarget.value })} />
							</Campo>
						</>
					)}
				</ListaBloques>
			</Tarjeta>

			<Tarjeta titulo="Cómo armamos un viaje a medida" descripcion="Los pasos, en orden. Se ven en el inicio y en la página de viajes a medida.">
				<Campo etiqueta="Título">
					<input value={a_medida.titulo} maxLength={100} onInput={(e) => cambiar('a_medida', { ...a_medida, titulo: e.currentTarget.value })} />
				</Campo>
				<div style="height:14px" />
				<ListaBloques
					valor={a_medida.pasos}
					alCambiar={(pasos) => cambiar('a_medida', { ...a_medida, pasos })}
					nuevo={() => ({ titulo: '', texto: '' })}
					agregar="Agregar paso"
					max={6}
					titulo={(_, i) => `Paso ${i + 1}`}
				>
					{(p, set) => (
						<>
							<Campo etiqueta="Título" ancho="tercio">
								<input value={p.titulo} maxLength={60} onInput={(e) => set({ titulo: e.currentTarget.value })} />
							</Campo>
							<Campo etiqueta="Texto" ancho="medio">
								<input value={p.texto} maxLength={300} onInput={(e) => set({ texto: e.currentTarget.value })} />
							</Campo>
						</>
					)}
				</ListaBloques>
			</Tarjeta>

			<Tarjeta titulo="Salidas grupales de mujeres" descripcion="El bloque que presenta las salidas grupales en el inicio.">
				<div class="campos">
					<Campo etiqueta="Título">
						<input value={mujeres.titulo} maxLength={80} onInput={(e) => cambiar('mujeres', { ...mujeres, titulo: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Texto">
						<textarea rows={4} value={mujeres.texto} maxLength={800} onInput={(e) => cambiar('mujeres', { ...mujeres, texto: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Foto">
						<SelectorImagen valor={mujeres.imagen} alCambiar={(x) => cambiar('mujeres', { ...mujeres, imagen: x })} alt="Viaje de mujeres de Parla di Viaggi" formato="cuadrado" />
					</Campo>
				</div>
			</Tarjeta>
			<BarraGuardar {...g} />
		</div>
	);
}

function SelectorVideo(p: { valor: string | null; alCambiar: (v: string | null) => void }) {
	const ref = useRef<HTMLInputElement>(null);
	const [subiendo, setSubiendo] = useState(false);
	async function subir(archivo: File) {
		setSubiendo(true);
		try {
			if (!/^video\/(mp4|webm)$/.test(archivo.type)) throw new ErrorApi('El video tiene que ser MP4 o WebM.');
			const res = await fetch('/api/admin/video', {
				method: 'POST',
				headers: { 'x-parla': '1', 'Content-Type': archivo.type },
				body: archivo,
				credentials: 'same-origin',
			});
			const d = await res.json().catch(() => ({}));
			if (!res.ok) throw new ErrorApi(d.error ?? 'No se pudo subir el video.');
			p.alCambiar(d.url);
			avisar('Video subido. Guardá los cambios para publicarlo.');
		} catch (e) {
			avisarError(e);
		} finally {
			setSubiendo(false);
		}
	}
	return (
		<div class="selector-video">
			{p.valor && <video src={p.valor} muted loop autoplay playsInline />}
			<div class="selector-acciones">
				<button type="button" class="boton" disabled={subiendo} onClick={() => ref.current?.click()}>
					{subiendo ? 'Subiendo video…' : p.valor ? 'Cambiar video' : 'Subir video'}
				</button>
				{p.valor && (
					<button type="button" class="boton boton-suave" onClick={() => p.alCambiar(null)}>
						Quitar
					</button>
				)}
			</div>
			<input
				ref={ref}
				type="file"
				accept="video/mp4,video/webm"
				hidden
				onChange={(e) => {
					const f = e.currentTarget.files?.[0];
					e.currentTarget.value = '';
					if (f) void subir(f);
				}}
			/>
		</div>
	);
}

// --- Opiniones ----------------------------------------------------------------

export function EditorOpiniones() {
	const { valor: v, cambiar, ...g } = useAjustes(['testimonios']);
	if (!v) return <Cargando />;
	return (
		<div class="pagina">
			<header class="pagina-cabecera">
				<h1>Opiniones</h1>
				<p>Testimonios de viajeros. Se ven en el inicio y en la página de opiniones.</p>
			</header>
			<Tarjeta titulo="Testimonios" descripcion="Con video de YouTube se muestra el video; si no, el texto. Pedí permiso antes de publicar nombres.">
				<Pendiente textos={v.testimonios.flatMap((t) => [t.nombre, t.texto])} />
				<ListaBloques
					valor={v.testimonios}
					alCambiar={(l) => cambiar('testimonios', l)}
					nuevo={() => ({ nombre: '', viaje: '', texto: '', video: null, foto: null })}
					agregar="Agregar testimonio"
					max={12}
					titulo={(t) => t.nombre || 'Testimonio nuevo'}
				>
					{(t, set) => (
						<>
							<Campo etiqueta="Nombre" ancho="medio">
								<input value={t.nombre} maxLength={60} placeholder="Mariela G." onInput={(e) => set({ nombre: e.currentTarget.value })} />
							</Campo>
							<Campo etiqueta="Viaje" ancho="medio">
								<input value={t.viaje} maxLength={80} placeholder="Balcanes, abril 2026" onInput={(e) => set({ viaje: e.currentTarget.value })} />
							</Campo>
							<Campo etiqueta="Testimonio">
								<textarea rows={3} value={t.texto} maxLength={700} onInput={(e) => set({ texto: e.currentTarget.value })} />
							</Campo>
							<Campo etiqueta="Video de YouTube (opcional)" ayuda="El link del video o del short.">
								<input value={t.video ?? ''} placeholder="https://youtu.be/…" onInput={(e) => set({ video: e.currentTarget.value || null })} />
							</Campo>
						</>
					)}
				</ListaBloques>
			</Tarjeta>
			<BarraGuardar {...g} ver="/opiniones/" />
		</div>
	);
}

// --- Cuándo viajar ------------------------------------------------------------

export function EditorMeses() {
	const { valor: v, cambiar, ...g } = useAjustes(['meses']);
	const [mes, setMes] = useState(new Date().getMonth());
	if (!v) return <Cargando />;
	const m = v.meses[mes];
	const set = (c: Partial<Mes>) => cambiar('meses', v.meses.map((x, i) => (i === mes ? { ...x, ...c } : x)));
	return (
		<div class="pagina">
			<header class="pagina-cabecera">
				<h1>Cuándo viajar</h1>
				<p>Las sugerencias de destinos para cada mes del año.</p>
			</header>
			<div class="chips meses-chips" role="tablist">
				{MESES.map((_, i) => (
					<button type="button" role="tab" aria-selected={i === mes} class={`chip ${i === mes ? 'elegida' : ''}`} onClick={() => setMes(i)}>
						{mesTitulo(i + 1).slice(0, 3)}
					</button>
				))}
			</div>
			<Tarjeta titulo={mesTitulo(mes + 1)}>
				<div class="campos">
					<Campo etiqueta="Título" ancho="medio">
						<input value={m.titulo} maxLength={80} onInput={(e) => set({ titulo: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Bajada" ancho="medio">
						<input value={m.texto} maxLength={300} onInput={(e) => set({ texto: e.currentTarget.value })} />
					</Campo>
				</div>
				<div style="height:18px" />
				<ListaBloques
					valor={m.destinos}
					alCambiar={(destinos) => set({ destinos })}
					nuevo={() => ({ nombre: '', porque: '', tipo: 'naturaleza' as TipoDestino, region: 'Argentina' as Region, foto: null })}
					agregar="Agregar destino"
					max={6}
					titulo={(d) => d.nombre || 'Destino nuevo'}
				>
					{(d, setD) => (
						<>
							<Campo etiqueta="Destino" ancho="tercio">
								<input value={d.nombre} maxLength={80} onInput={(e) => setD({ nombre: e.currentTarget.value })} />
							</Campo>
							<Campo etiqueta="Por qué ese mes" ancho="medio">
								<input value={d.porque} maxLength={200} onInput={(e) => setD({ porque: e.currentTarget.value })} />
							</Campo>
							<Campo etiqueta="Tipo de viaje" ancho="tercio" ayuda="Se usa para el filtro de la página Cuándo viajar.">
								<select value={d.tipo} onChange={(e) => setD({ tipo: e.currentTarget.value as TipoDestino })}>
									{Object.entries(TIPOS_DESTINO).map(([k, v]) => (
										<option value={k}>{v}</option>
									))}
								</select>
							</Campo>
							<Campo etiqueta="Región" ancho="tercio">
								<select value={d.region} onChange={(e) => setD({ region: e.currentTarget.value as Region })}>
									{REGIONES.map((r) => (
										<option value={r}>{r}</option>
									))}
								</select>
							</Campo>
							<Campo etiqueta="Foto (opcional)" ayuda="Sin foto se muestra una placa con el ícono del tipo de viaje.">
								<SelectorImagen valor={d.foto} alCambiar={(x) => setD({ foto: x })} alt={d.nombre} />
							</Campo>
						</>
					)}
				</ListaBloques>
				<p class="campo-ayuda">Las salidas grupales de ese mes se suman solas, desde Karta.</p>
			</Tarjeta>
			<BarraGuardar {...g} ver={`/cuando-viajar/${MESES[mes]}/`} />
		</div>
	);
}

// --- Nosotras -----------------------------------------------------------------

export function EditorNosotras() {
	const { valor: v, cambiar, ...g } = useAjustes(['nosotras', 'equipo']);
	if (!v) return <Cargando />;
	const { nosotras, equipo } = v;
	return (
		<div class="pagina">
			<header class="pagina-cabecera">
				<h1>Nosotras</h1>
				<p>La historia de la agencia y el equipo.</p>
			</header>
			<Tarjeta titulo="Historia">
				<Pendiente textos={[nosotras.texto]} />
				<div class="campos">
					<Campo etiqueta="Título">
						<input value={nosotras.titulo} maxLength={100} onInput={(e) => cambiar('nosotras', { ...nosotras, titulo: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Texto" ayuda="Dejá una línea en blanco entre párrafos.">
						<textarea rows={9} value={nosotras.texto} maxLength={4000} onInput={(e) => cambiar('nosotras', { ...nosotras, texto: e.currentTarget.value })} />
					</Campo>
				</div>
			</Tarjeta>
			<Tarjeta titulo="Equipo" descripcion="Las dos primeras personas aparecen también en el inicio.">
				<Pendiente textos={equipo.map((p) => p.texto)} />
				<ListaBloques
					valor={equipo}
					alCambiar={(l) => cambiar('equipo', l)}
					nuevo={() => ({ nombre: '', rol: '', texto: '', foto: null })}
					agregar="Agregar persona"
					max={12}
					titulo={(p) => p.nombre || 'Persona nueva'}
				>
					{(p, set) => (
						<>
							<Campo etiqueta="Nombre" ancho="medio">
								<input value={p.nombre} maxLength={60} onInput={(e) => set({ nombre: e.currentTarget.value })} />
							</Campo>
							<Campo etiqueta="Rol" ancho="medio">
								<input value={p.rol} maxLength={60} placeholder="Asesora de viajes" onInput={(e) => set({ rol: e.currentTarget.value })} />
							</Campo>
							<Campo etiqueta="Presentación" ayuda="Una o dos frases en primera persona.">
								<textarea rows={2} value={p.texto} maxLength={500} onInput={(e) => set({ texto: e.currentTarget.value })} />
							</Campo>
							<Campo etiqueta="Foto" ayuda="Vertical, de frente.">
								<SelectorImagen valor={p.foto} alCambiar={(x) => set({ foto: x })} alt={p.nombre} formato="cuadrado" />
							</Campo>
						</>
					)}
				</ListaBloques>
			</Tarjeta>
			<BarraGuardar {...g} ver="/nosotras/" />
		</div>
	);
}

// --- Preguntas ----------------------------------------------------------------

export function EditorPreguntas() {
	const { valor: v, cambiar, ...g } = useAjustes(['preguntas']);
	if (!v) return <Cargando />;
	return (
		<div class="pagina">
			<header class="pagina-cabecera">
				<h1>Preguntas frecuentes</h1>
				<p>Se ven al final del inicio. Google y los asistentes de IA las usan para responder sobre la agencia.</p>
			</header>
			<Tarjeta titulo="Preguntas">
				<ListaBloques
					valor={v.preguntas}
					alCambiar={(l) => cambiar('preguntas', l)}
					nuevo={() => ({ pregunta: '', respuesta: '' })}
					agregar="Agregar pregunta"
					max={20}
					titulo={(p, i) => p.pregunta || `Pregunta ${i + 1}`}
				>
					{(p, set) => (
						<>
							<Campo etiqueta="Pregunta">
								<input value={p.pregunta} maxLength={200} onInput={(e) => set({ pregunta: e.currentTarget.value })} />
							</Campo>
							<Campo etiqueta="Respuesta">
								<textarea rows={3} value={p.respuesta} maxLength={1500} onInput={(e) => set({ respuesta: e.currentTarget.value })} />
							</Campo>
						</>
					)}
				</ListaBloques>
			</Tarjeta>
			<BarraGuardar {...g} ver="/#preguntas" />
		</div>
	);
}
