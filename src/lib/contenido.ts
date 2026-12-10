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

export interface DestinoMes {
	nombre: string;
	porque: string;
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
		antetitulo: string;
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
	};
	cifras: { valor: string; texto: string }[];
	a_medida: { titulo: string; bajada: string; pasos: Paso[] };
	mujeres: { titulo: string; destacado: string; texto: string; imagen: string | null };
	testimonios: Testimonio[];
	meses: Mes[];
	equipo: Persona[];
	nosotras: { titulo: string; texto: string };
	preguntas: Pregunta[];
}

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
		antetitulo: 'Agencia de viajes · Mar del Plata',
		titulo: 'Viajes pensados',
		titulo_acento: 'para vos',
		bajada:
			'Armamos tu viaje a medida, de punta a punta, y organizamos salidas grupales con coordinación propia. Vos elegís el destino; nosotras nos ocupamos de cada detalle.',
		video: null,
		imagen: null,
	},
	caminos: {
		medida_titulo: 'Viajes a medida',
		medida_texto:
			'Contanos cómo te imaginás el viaje y lo diseñamos desde cero: destino, ritmo, hoteles y presupuesto. Para viajar en pareja, en familia, con amigas o sola.',
		grupales_titulo: 'Salidas grupales',
		grupales_texto:
			'Viajes con fecha fija, coordinación de la agencia y un grupo con ganas de lo mismo. Muchas son exclusivas para mujeres.',
	},
	cifras: [
		{ valor: '[completar]', texto: 'años organizando viajes' },
		{ valor: '[completar]', texto: 'viajeros nos eligieron' },
		{ valor: '[completar]', texto: 'salidas grupales por año' },
	],
	a_medida: {
		titulo: 'Así armamos tu viaje a medida',
		bajada: 'Sin paquetes cerrados: cada propuesta se diseña para quien viaja.',
		pasos: [
			{ titulo: 'Nos contás tu idea', texto: 'Por WhatsApp o en la agencia: con quién viajás, cuándo, qué te gusta y cuánto querés invertir.' },
			{ titulo: 'Diseñamos la propuesta', texto: 'Te armamos un itinerario con vuelos, hoteles, traslados y excursiones, con opciones para comparar.' },
			{ titulo: 'Ajustamos juntas', texto: 'Cambiamos lo que haga falta hasta que el viaje sea exactamente el que querés.' },
			{ titulo: 'Te acompañamos', texto: 'Antes, durante y después del viaje. Si algo cambia, estamos del otro lado del teléfono.' },
		],
	},
	mujeres: {
		titulo: 'Viajes de mujeres',
		destacado: 'Seguridad, compañía y disfrute',
		texto:
			'Uno de nuestros sellos son los viajes pensados para mujeres: itinerarios que priorizan la seguridad, la comodidad y el acompañamiento, para viajar sola, con amigas o con un grupo nuevo. Llegás sin conocer a nadie y volvés con amigas.',
		imagen: '/imgs/grupo.jpg',
	},
	testimonios: [
		{ nombre: '[Nombre de la viajera]', viaje: '[Viaje]', texto: 'Lugar reservado para un testimonio real. Ideal: dos o tres frases sobre cómo fue viajar con Parla.', video: null, foto: null },
		{ nombre: '[Nombre de la viajera]', viaje: '[Viaje]', texto: 'Lugar reservado para un testimonio real. Si hay video, se muestra acá con la foto de portada.', video: null, foto: null },
		{ nombre: '[Nombre de la viajera]', viaje: '[Viaje]', texto: 'Lugar reservado para un testimonio real. También sirven reseñas de Google, con permiso.', video: null, foto: null },
	],
	meses: [
		{ titulo: 'Verano en el fin del mundo', texto: 'Días largos y el mejor clima del año en el sur.', destinos: [{ nombre: 'Ushuaia y El Calafate', porque: 'Glaciares y navegaciones con días de hasta 17 horas de luz.' }, { nombre: 'Caribe mexicano', porque: 'Temporada seca, mar calmo.' }] },
		{ titulo: 'Lagos, montaña y mar', texto: 'Ideal para combinar naturaleza y descanso.', destinos: [{ nombre: 'Bariloche y el Cruce Andino', porque: 'Navegaciones por los lagos con clima templado.' }, { nombre: 'Nordeste de Brasil', porque: 'Playas cálidas y Carnaval.' }] },
		{ titulo: 'Después de la temporada', texto: 'Menos gente y precios más amables.', destinos: [{ nombre: 'Uruguay', porque: 'Colonia, Montevideo y la costa, tranquilos y todavía cálidos.' }, { nombre: 'Mendoza', porque: 'Vendimia y bodegas en plena cosecha.' }] },
		{ titulo: 'Colores de otoño y primavera', texto: 'Otoño en el norte, primavera en Europa.', destinos: [{ nombre: 'Catamarca, Salta y Jujuy', porque: 'Terminan las lluvias y el clima es templado.' }, { nombre: 'Holanda', porque: 'Los campos de tulipanes en flor.' }] },
		{ titulo: 'Europa antes del verano', texto: 'Clima agradable y menos multitudes.', destinos: [{ nombre: 'Italia y la Costa Amalfitana', porque: 'Primavera plena, antes del calor de julio.' }, { nombre: 'Perú', porque: 'Empieza la temporada seca en Cusco y Machu Picchu.' }] },
		{ titulo: 'El Mediterráneo y el norte', texto: 'Mar cálido y noches que no terminan.', destinos: [{ nombre: 'Balcanes', porque: 'Croacia y Montenegro antes de la temporada alta.' }, { nombre: 'Escandinavia', porque: 'El sol de medianoche.' }] },
		{ titulo: 'Vacaciones de invierno', texto: 'Nieve en casa o verano en el hemisferio norte.', destinos: [{ nombre: 'Bariloche y la nieve', porque: 'Temporada de esquí y paisajes blancos.' }, { nombre: 'Cataratas del Iguazú', porque: 'Clima fresco para caminar los circuitos.' }] },
		{ titulo: 'Norte seco y Europa en verano', texto: 'Cielos limpios en la Puna.', destinos: [{ nombre: 'Quebrada de Humahuaca', porque: 'Temporada seca y Pachamama el 1 de agosto.' }, { nombre: 'Islas griegas', porque: 'Pleno verano en el Egeo.' }] },
		{ titulo: 'Primavera y ballenas', texto: 'Europa sin calor y la costa patagónica en su mejor momento.', destinos: [{ nombre: 'Península Valdés', porque: 'Temporada de ballena franca austral.' }, { nombre: 'Portugal y España', porque: 'Temperaturas suaves para recorrer ciudades.' }] },
		{ titulo: 'Flores y otoño europeo', texto: 'Uno de los meses más lindos para viajar.', destinos: [{ nombre: 'Trevelin y Esquel', porque: 'Los campos de tulipanes en flor.' }, { nombre: 'Turquía', porque: 'Capadocia y Estambul con temperaturas agradables.' }] },
		{ titulo: 'Tradiciones y clima templado', texto: 'Festividades y destinos lejanos en su mejor época.', destinos: [{ nombre: 'México', porque: 'Día de Muertos, el 1 y 2 de noviembre.' }, { nombre: 'Egipto', porque: 'Empieza la temporada fresca.' }] },
		{ titulo: 'Fiestas en el mundo', texto: 'Luces, mercados y verano en casa.', destinos: [{ nombre: 'Mercados navideños de Europa', porque: 'Viena, Praga y Alemania en Navidad.' }, { nombre: 'Patagonia', porque: 'Empieza el verano austral.' }] },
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
			'Somos una agencia de viajes de Mar del Plata. Creemos que un buen viaje empieza en la primera charla: escuchamos qué te imaginás y lo convertimos en un itinerario cuidado en cada detalle.\n\n[completar] La historia de la agencia: cómo empezó, por qué el nombre, qué la hace distinta.',
	},
	preguntas: [
		{ pregunta: '¿Hacen viajes a medida o solo salidas grupales?', respuesta: 'Las dos cosas. Nuestro fuerte son los viajes a medida: diseñamos cada itinerario desde cero según quién viaja, cuándo y con qué presupuesto. Además organizamos salidas grupales con fecha fija y coordinación de la agencia.' },
		{ pregunta: '¿Puedo sumarme sola a una salida grupal?', respuesta: 'Sí. Muchas viajeras se suman solas y vuelven con amigas. Te contamos las opciones de habitación (compartida o individual) cuando nos escribís.' },
		{ pregunta: '¿Cómo reservo un lugar?', respuesta: 'Escribinos por WhatsApp: te pasamos el itinerario completo, las formas de pago y confirmamos tu lugar.' },
		{ pregunta: '¿Dónde están?', respuesta: 'Somos una agencia de Mar del Plata. Atendemos por WhatsApp a viajeros de todo el país.' },
	],
};
