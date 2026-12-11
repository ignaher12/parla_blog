// Textos e imágenes del sitio con sus valores iniciales.
// Todo esto se va a poder editar desde el panel (/admin); mientras una sección
// no se edite, se muestra lo que está acá. Lo marcado "[completar]" son lugares
// reservados que la agencia tiene que llenar con material real.

export interface Paso {
	titulo: string;
	texto: string;
}

export interface Testimonio {
	nombre: string;
	viaje: string;
	texto: string;
	/** URL de YouTube o Instagram, o null. */
	video: string | null;
	/** id de media del panel, o ruta pública. */
	foto: string | null;
}

/** Qué tipo de viaje es: ordena y filtra los destinos de "Cuándo viajar". */
export const TIPOS_DESTINO = {
	playa: 'Playa',
	naturaleza: 'Naturaleza',
	ciudades: 'Ciudades',
	cultura: 'Cultura e historia',
	nieve: 'Nieve',
	vinos: 'Vinos y gastronomía',
} as const;
export type TipoDestino = keyof typeof TIPOS_DESTINO;

export const REGIONES = ['Argentina', 'Sudamérica', 'México y Caribe', 'Norteamérica', 'Europa', 'Asia', 'África y Medio Oriente', 'Oceanía'] as const;
export type Region = (typeof REGIONES)[number];

export interface DestinoMes {
	nombre: string;
	porque: string;
	tipo: TipoDestino;
	region: Region;
	/** id de media del panel, o null (se muestra una placa con el ícono del tipo). */
	foto: string | null;
}

export interface Mes {
	titulo: string;
	texto: string;
	destinos: DestinoMes[];
}

export interface Persona {
	nombre: string;
	rol: string;
	texto: string;
	foto: string | null;
}

export interface Pregunta {
	pregunta: string;
	respuesta: string;
}

export interface Contenido {
	negocio: {
		nombre: string;
		ciudad: string;
		provincia: string;
		direccion: string;
		telefono: string;
		email: string;
		horario: string;
		/** Para Google: año en que empezó la agencia. */
		fundacion: string;
	};
	hero: {
		titulo: string;
		titulo_acento: string;
		bajada: string;
		/** URL de un .mp4 liviano (subido al servidor) para la portada, o null. */
		video: string | null;
		imagen: string | null;
	};
	caminos: {
		medida_titulo: string;
		medida_texto: string;
		grupales_titulo: string;
		grupales_texto: string;
		/** Foto de la tarjeta "Viajes a medida". */
		medida_imagen: string | null;
	};
	cifras: { valor: string; texto: string }[];
	a_medida: { titulo: string; pasos: Paso[] };
	mujeres: { titulo: string; texto: string; imagen: string | null };
	testimonios: Testimonio[];
	meses: Mes[];
	equipo: Persona[];
	nosotras: { titulo: string; texto: string };
	preguntas: Pregunta[];
}

/** Estaciones del hemisferio sur, para agrupar los meses. */
export const ESTACIONES = [
	{ nombre: 'Verano', meses: [12, 1, 2] },
	{ nombre: 'Otoño', meses: [3, 4, 5] },
	{ nombre: 'Invierno', meses: [6, 7, 8] },
	{ nombre: 'Primavera', meses: [9, 10, 11] },
] as const;
export const estacionDe = (n: number) => ESTACIONES.find((e) => (e.meses as readonly number[]).includes(n))!.nombre;

export const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'] as const;
export const mesNombre = (n: number) => MESES[n - 1];
export const mesTitulo = (n: number) => MESES[n - 1][0].toUpperCase() + MESES[n - 1].slice(1);

export const CONTENIDO_POR_DEFECTO: Contenido = {
	negocio: {
		nombre: 'Parla di Viaggi',
		ciudad: 'Mar del Plata',
		provincia: 'Buenos Aires',
		direccion: '',
		telefono: '',
		email: '',
		horario: '',
		fundacion: '',
	},
	hero: {
		titulo: 'Viajes pensados',
		titulo_acento: 'para vos',
		bajada:
			'Agencia de viajes en Mar del Plata. Armamos tu viaje a medida y organizamos salidas grupales con coordinación propia.',
		video: null,
		imagen: null,
	},
	caminos: {
		medida_titulo: 'Viajes a medida',
		medida_texto: 'Lo diseñamos desde cero según tu idea: destino, ritmo, hoteles y presupuesto.',
		grupales_titulo: 'Salidas grupales',
		grupales_texto: 'Viajes de mujeres con fecha fija y coordinación de la agencia, para viajar sola o con amigas.',
		medida_imagen: null,
	},
	cifras: [
		{ valor: '[completar]', texto: 'años organizando viajes' },
		{ valor: '[completar]', texto: 'viajeros nos eligieron' },
		{ valor: '[completar]', texto: 'salidas grupales por año' },
	],
	a_medida: {
		titulo: 'Así armamos tu viaje a medida',
		pasos: [
			{ titulo: 'Nos contás tu idea', texto: 'Por WhatsApp o en la agencia: con quién viajás, cuándo, qué te gusta y cuánto querés invertir.' },
			{ titulo: 'Diseñamos la propuesta', texto: 'Te armamos un itinerario con vuelos, hoteles, traslados y excursiones, con opciones para comparar.' },
			{ titulo: 'Ajustamos', texto: 'Cambiamos lo que haga falta hasta que quede como querés.' },
			{ titulo: 'Te acompañamos', texto: 'Antes, durante y después del viaje.' },
		],
	},
	mujeres: {
		titulo: 'Viajar sola, nunca sola',
		texto:
			'Nuestras salidas grupales son de mujeres: para las que viajan solas, con amigas o quieren sumarse a un grupo nuevo. Coordinación de la agencia de principio a fin.',
		imagen: '/imgs/grupo.jpg',
	},
	testimonios: [
		{ nombre: '[Nombre de la viajera]', viaje: '[Viaje]', texto: 'Lugar reservado para un testimonio real. Ideal: dos o tres frases sobre cómo fue viajar con Parla.', video: null, foto: null },
		{ nombre: '[Nombre de la viajera]', viaje: '[Viaje]', texto: 'Lugar reservado para un testimonio real. Si hay video, se muestra acá con la foto de portada.', video: null, foto: null },
		{ nombre: '[Nombre de la viajera]', viaje: '[Viaje]', texto: 'Lugar reservado para un testimonio real. También sirven reseñas de Google, con permiso.', video: null, foto: null },
	],
	meses: [
		{ titulo: 'Verano en el fin del mundo', texto: 'Días largos y el mejor clima del año en el sur.', destinos: [{ nombre: 'Ushuaia y El Calafate', porque: 'Glaciares y navegaciones con días de hasta 17 horas de luz.', tipo: 'naturaleza', region: 'Argentina', foto: null }, { nombre: 'Caribe mexicano', porque: 'Temporada seca, mar calmo.', tipo: 'playa', region: 'México y Caribe', foto: null }] },
		{ titulo: 'Lagos, montaña y mar', texto: 'Ideal para combinar naturaleza y descanso.', destinos: [{ nombre: 'Bariloche y el Cruce Andino', porque: 'Navegaciones por los lagos con clima templado.', tipo: 'naturaleza', region: 'Argentina', foto: null }, { nombre: 'Nordeste de Brasil', porque: 'Playas cálidas y Carnaval.', tipo: 'playa', region: 'Sudamérica', foto: null }] },
		{ titulo: 'Después de la temporada', texto: 'Menos gente y precios más amables.', destinos: [{ nombre: 'Uruguay', porque: 'Colonia, Montevideo y la costa, tranquilos y todavía cálidos.', tipo: 'playa', region: 'Sudamérica', foto: null }, { nombre: 'Mendoza', porque: 'Vendimia y bodegas en plena cosecha.', tipo: 'vinos', region: 'Argentina', foto: null }] },
		{ titulo: 'Colores de otoño y primavera', texto: 'Otoño en el norte, primavera en Europa.', destinos: [{ nombre: 'Catamarca, Salta y Jujuy', porque: 'Terminan las lluvias y el clima es templado.', tipo: 'naturaleza', region: 'Argentina', foto: null }, { nombre: 'Holanda', porque: 'Los campos de tulipanes en flor.', tipo: 'ciudades', region: 'Europa', foto: null }] },
		{ titulo: 'Europa antes del verano', texto: 'Clima agradable y menos multitudes.', destinos: [{ nombre: 'Italia y la Costa Amalfitana', porque: 'Primavera plena, antes del calor de julio.', tipo: 'cultura', region: 'Europa', foto: null }, { nombre: 'Perú', porque: 'Empieza la temporada seca en Cusco y Machu Picchu.', tipo: 'cultura', region: 'Sudamérica', foto: null }] },
		{ titulo: 'El Mediterráneo y el norte', texto: 'Mar cálido y noches que no terminan.', destinos: [{ nombre: 'Balcanes', porque: 'Croacia y Montenegro antes de la temporada alta.', tipo: 'playa', region: 'Europa', foto: null }, { nombre: 'Escandinavia', porque: 'El sol de medianoche.', tipo: 'naturaleza', region: 'Europa', foto: null }] },
		{ titulo: 'Vacaciones de invierno', texto: 'Nieve en casa o verano en el hemisferio norte.', destinos: [{ nombre: 'Bariloche y la nieve', porque: 'Temporada de esquí y paisajes blancos.', tipo: 'nieve', region: 'Argentina', foto: null }, { nombre: 'Cataratas del Iguazú', porque: 'Clima fresco para caminar los circuitos.', tipo: 'naturaleza', region: 'Argentina', foto: null }] },
		{ titulo: 'Norte seco y Europa en verano', texto: 'Cielos limpios en la Puna.', destinos: [{ nombre: 'Quebrada de Humahuaca', porque: 'Temporada seca y Pachamama el 1 de agosto.', tipo: 'cultura', region: 'Argentina', foto: null }, { nombre: 'Islas griegas', porque: 'Pleno verano en el Egeo.', tipo: 'playa', region: 'Europa', foto: null }] },
		{ titulo: 'Primavera y ballenas', texto: 'Europa sin calor y la costa patagónica en su mejor momento.', destinos: [{ nombre: 'Península Valdés', porque: 'Temporada de ballena franca austral.', tipo: 'naturaleza', region: 'Argentina', foto: null }, { nombre: 'Portugal y España', porque: 'Temperaturas suaves para recorrer ciudades.', tipo: 'ciudades', region: 'Europa', foto: null }] },
		{ titulo: 'Flores y otoño europeo', texto: 'Uno de los meses más lindos para viajar.', destinos: [{ nombre: 'Trevelin y Esquel', porque: 'Los campos de tulipanes en flor.', tipo: 'naturaleza', region: 'Argentina', foto: null }, { nombre: 'Turquía', porque: 'Capadocia y Estambul con temperaturas agradables.', tipo: 'cultura', region: 'Asia', foto: null }] },
		{ titulo: 'Tradiciones y clima templado', texto: 'Festividades y destinos lejanos en su mejor época.', destinos: [{ nombre: 'México', porque: 'Día de Muertos, el 1 y 2 de noviembre.', tipo: 'cultura', region: 'México y Caribe', foto: null }, { nombre: 'Egipto', porque: 'Empieza la temporada fresca.', tipo: 'cultura', region: 'África y Medio Oriente', foto: null }] },
		{ titulo: 'Fiestas en el mundo', texto: 'Luces, mercados y verano en casa.', destinos: [{ nombre: 'Mercados navideños de Europa', porque: 'Viena, Praga y Alemania en Navidad.', tipo: 'ciudades', region: 'Europa', foto: null }, { nombre: 'Patagonia', porque: 'Empieza el verano austral.', tipo: 'naturaleza', region: 'Argentina', foto: null }] },
	],
	equipo: [
		{ nombre: 'Claudia Romano', rol: 'Fundadora', texto: '[completar] Una o dos frases en primera persona: qué viajes ama, qué destino recomienda.', foto: null },
		{ nombre: 'Andrea Fiorda', rol: 'Fundadora', texto: '[completar] Una o dos frases en primera persona: qué viajes ama, qué destino recomienda.', foto: null },
		{ nombre: 'Manuela Marteleur', rol: 'Asesora de viajes', texto: '[completar]', foto: null },
		{ nombre: 'Candela Guerrero', rol: 'Asesora de viajes', texto: '[completar]', foto: null },
	],
	nosotras: {
		titulo: 'Somos Parla di Viaggi',
		texto:
			'Somos una agencia de viajes de Mar del Plata.\n\n[completar] La historia de la agencia: cómo empezó, por qué el nombre, qué la hace distinta.',
	},
	preguntas: [
		{ pregunta: '¿Hacen viajes a medida o solo salidas grupales?', respuesta: 'Las dos cosas. Diseñamos viajes a medida según quién viaja, cuándo y con qué presupuesto, y organizamos salidas grupales con fecha fija y coordinación de la agencia.' },
		{ pregunta: '¿Puedo sumarme sola a una salida grupal?', respuesta: 'Sí. Te contamos las opciones de habitación (compartida o individual) cuando nos escribís.' },
		{ pregunta: '¿Cómo reservo un lugar?', respuesta: 'Por WhatsApp: te pasamos el itinerario completo y las formas de pago, y confirmamos tu lugar.' },
		{ pregunta: '¿Dónde están?', respuesta: 'En Mar del Plata. Atendemos por WhatsApp a viajeros de todo el país.' },
	],
};
