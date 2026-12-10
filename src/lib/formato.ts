// Formatos de fechas y precios, iguales en el sitio y en el panel.
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** '2026-02-28' -> '28 de febrero de 2026' (sin problemas de zona horaria). */
export function fechaLarga(iso: string | null | undefined, conAnio = true) {
	if (!iso) return '';
	const [a, m, d] = iso.split('-').map(Number);
	return `${d} de ${MESES[m - 1]}${conAnio ? ` de ${a}` : ''}`;
}

/** Rango de fechas legible: '28 de febrero al 7 de marzo de 2026'. */
export function rangoFechas(salida: string | null, regreso: string | null) {
	if (!salida) return '';
	if (!regreso || regreso === salida) return fechaLarga(salida);
	const mismoAnio = salida.slice(0, 4) === regreso.slice(0, 4);
	return `${fechaLarga(salida, !mismoAnio)} al ${fechaLarga(regreso)}`;
}

/** Precio que viene de Karta como texto decimal ('1150.00'). */
export function precioDecimal(precio: string | null, moneda: string) {
	if (!precio) return '';
	const n = Math.round(Number(precio));
	if (!Number.isFinite(n) || n <= 0) return '';
	return `${moneda === 'ARS' ? '$' : `${moneda} `}${n.toLocaleString('es-AR')}`;
}

/** '2027-06-03' -> '3 jun' para tarjetas. */
export function fechaCorta(iso: string) {
	const [, m, d] = iso.split('-').map(Number);
	return `${d} ${MESES[m - 1].slice(0, 3)}`;
}

/** Fecha y hora del historial (viene de SQLite en UTC: 'AAAA-MM-DD HH:MM:SS'). */
export function fechaHora(sqlite: string) {
	const d = new Date(`${sqlite.replace(' ', 'T')}Z`);
	return d.toLocaleString('es-AR', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Argentina/Buenos_Aires' });
}
