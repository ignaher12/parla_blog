// Edición de ajustes: el hook que carga y guarda secciones, y la pantalla de Contacto.
import { useEffect, useState } from 'preact/hooks';
import type { Ajustes, Asesora } from '../lib/tipos';
import { api } from './api';
import { avisar, avisarError } from './avisos';
import { Asa, Campo, Interruptor, Tarjeta, useOrdenable } from './componentes';
import { useCambiosSinGuardar } from './navegacion';

type Clave = keyof Ajustes;

/**
 * Carga varias secciones a la vez y guarda solo las que cambiaron. Una pantalla
 * del panel suele editar varias secciones del sitio (Inicio: portada, cifras...).
 */
export function useAjustes<K extends Clave>(claves: K[]) {
	const [valor, setValor] = useState<Pick<Ajustes, K> | null>(null);
	const [original, setOriginal] = useState<Record<string, string>>({});
	const [guardando, setGuardando] = useState(false);
	const id = claves.join(',');
	useEffect(() => {
		Promise.all(claves.map((k) => api.get<Ajustes[K]>(`/api/admin/ajustes/${k}`))).then((vs) => {
			const v = Object.fromEntries(claves.map((k, i) => [k, vs[i]])) as unknown as Pick<Ajustes, K>;
			setValor(v);
			setOriginal(Object.fromEntries(claves.map((k) => [k, JSON.stringify(v[k])])));
		}, avisarError);
	}, [id]);
	const cambiadas = valor ? claves.filter((k) => JSON.stringify(valor[k]) !== original[k]) : [];
	const sucio = cambiadas.length > 0;
	useCambiosSinGuardar(sucio);
	const cambiar = <C extends K>(k: C, x: Ajustes[C]) => setValor((v) => (v ? { ...v, [k]: x } : v));
	const guardar = async () => {
		if (!valor) return;
		setGuardando(true);
		try {
			const nuevo = { ...valor };
			const orig = { ...original };
			for (const k of cambiadas) {
				// El servidor limpia (recorta, descarta vacíos): se muestra lo que quedó.
				nuevo[k] = await api.put<Ajustes[K]>(`/api/admin/ajustes/${k}`, valor[k]);
				orig[k] = JSON.stringify(nuevo[k]);
			}
			setValor(nuevo);
			setOriginal(orig);
			avisar('Guardado ✓ Los cambios ya se ven en el sitio.');
		} catch (e) {
			avisarError(e);
		} finally {
			setGuardando(false);
		}
	};
	return { valor, cambiar, sucio, guardando, guardar };
}

export function BarraGuardar(p: { sucio: boolean; guardando: boolean; guardar: () => void; ver?: string }) {
	return (
		<div class="barra-guardar">
			<span>{p.sucio ? 'Tenés cambios sin guardar' : 'Todo guardado'}</span>
			<a class="boton boton-suave" href={p.ver ?? '/'} target="_blank">
				Ver en el sitio
			</a>
			<button type="button" class="boton boton-principal" disabled={!p.sucio || p.guardando} onClick={p.guardar}>
				{p.guardando ? 'Guardando…' : 'Guardar cambios'}
			</button>
		</div>
	);
}

export const Cargando = () => <p class="cargando-pagina">Cargando…</p>;

export function EditorContacto() {
	const { valor: v, cambiar, ...g } = useAjustes(['contacto', 'negocio']);
	if (!v) return <Cargando />;
	const c = v.contacto;
	const n = v.negocio;
	const neg = (x: Partial<typeof n>) => cambiar('negocio', { ...n, ...x });
	return (
		<div class="pagina">
			<header class="pagina-cabecera">
				<h1>Contacto</h1>
				<p>Los WhatsApp del sitio y los datos de la agencia que ve Google.</p>
			</header>
			<Tarjeta titulo="Asesoras" descripcion="Las consultas del sitio se reparten entre las asesoras activas. Arrastralas para cambiar el orden.">
				<ListaAsesoras asesoras={c.asesoras} alCambiar={(asesoras) => cambiar('contacto', { ...c, asesoras })} />
			</Tarjeta>
			<Tarjeta titulo="Redes">
				<Campo etiqueta="Instagram" ayuda="La dirección completa del perfil.">
					<input value={c.instagram} onInput={(e) => cambiar('contacto', { ...c, instagram: e.currentTarget.value })} />
				</Campo>
			</Tarjeta>
			<Tarjeta titulo="Datos de la agencia" descripcion="Aparecen en el pie del sitio y en la ficha que lee Google. Lo que quede vacío no se muestra.">
				<div class="campos">
					<Campo etiqueta="Dirección" ancho="medio">
						<input value={n.direccion} maxLength={160} placeholder="Calle y número" onInput={(e) => neg({ direccion: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Horario de atención" ancho="medio">
						<input value={n.horario} maxLength={160} placeholder="Lunes a viernes de 10 a 18" onInput={(e) => neg({ horario: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Teléfono fijo" ancho="tercio">
						<input value={n.telefono} maxLength={40} inputMode="tel" onInput={(e) => neg({ telefono: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Email" ancho="tercio">
						<input value={n.email} maxLength={120} type="email" onInput={(e) => neg({ email: e.currentTarget.value })} />
					</Campo>
					<Campo etiqueta="Año de apertura" ancho="tercio">
						<input value={n.fundacion} maxLength={4} inputMode="numeric" placeholder="Ej.: 2015" onInput={(e) => neg({ fundacion: e.currentTarget.value.replace(/\D/g, '') })} />
					</Campo>
				</div>
			</Tarjeta>
			<BarraGuardar {...g} />
		</div>
	);
}

function ListaAsesoras(p: { asesoras: Asesora[]; alCambiar: (l: Asesora[]) => void }) {
	const ref = useOrdenable(p.asesoras, p.alCambiar, { handle: '.asa' });
	const cambiarAsesora = (i: number, cambio: Partial<Asesora>) => p.alCambiar(p.asesoras.map((a, j) => (j === i ? { ...a, ...cambio } : a)));
	return (
		<>
			<div class="lista-asesoras" ref={ref as never}>
				{p.asesoras.map((a, i) => (
					<div class={`asesora ${a.activa ? '' : 'inactiva'}`} key={i}>
						<Asa />
						<Campo etiqueta="Nombre" ancho="tercio">
							<input value={a.nombre} maxLength={40} onInput={(e) => cambiarAsesora(i, { nombre: e.currentTarget.value })} />
						</Campo>
						<Campo etiqueta="WhatsApp" ayuda="Con código de país, sin 0 ni 15. Ej.: 5492235261703" ancho="tercio">
							<input inputMode="tel" value={a.whatsapp} onInput={(e) => cambiarAsesora(i, { whatsapp: e.currentTarget.value.replace(/\D/g, '') })} />
						</Campo>
						<div class="asesora-acciones">
							<Interruptor valor={a.activa} si="Activa" no="Pausada" alCambiar={(x) => cambiarAsesora(i, { activa: x })} />
							{a.whatsapp.length >= 10 && (
								<a class="boton boton-suave" href={`https://wa.me/${a.whatsapp}`} target="_blank" rel="noopener noreferrer">
									Probar
								</a>
							)}
							<button
								type="button"
								class="boton-icono"
								aria-label="Quitar asesora"
								onClick={() => confirm(`¿Quitar a ${a.nombre || 'esta asesora'}?`) && p.alCambiar(p.asesoras.filter((_, j) => j !== i))}
							>
								✕
							</button>
						</div>
					</div>
				))}
			</div>
			<button type="button" class="boton boton-suave" onClick={() => p.alCambiar([...p.asesoras, { nombre: '', whatsapp: '549', activa: true }])}>
				+ Agregar asesora
			</button>
		</>
	);
}
