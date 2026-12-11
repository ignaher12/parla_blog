// Fotos y video que vienen con el sitio (en public/), con el crédito que pide su
// licencia. Son de Wikimedia Commons: la agencia las puede reemplazar desde el
// panel; mientras se usen, el crédito se publica en /creditos-de-fotos/.
import { getMedia, mediaSrcset, mediaUrl } from './media';

export interface Credito {
	titulo: string;
	autor: string;
	licencia: string;
	licenciaUrl: string;
	fuente: string;
}
interface FotoSitio {
	ancho: number;
	alto: number;
	/** Versión de 700 px para tarjetas. */
	chica: string;
	credito: Credito;
}

export const FOTOS_SITIO: Record<string, FotoSitio> = {
	'/imgs/d-amalfi.webp': { ancho: 1400, alto: 928, chica: '/imgs/d-amalfi-700.webp', credito: { titulo: "Positano, Costa Amalfitana", autor: "Bernard Gagnon", licencia: "CC BY 4.0", licenciaUrl: "https://creativecommons.org/licenses/by/4.0", fuente: "https://commons.wikimedia.org/wiki/File:Positano_(Italy)_04.jpg" } },
	'/imgs/d-balcanes.webp': { ancho: 1400, alto: 506, chica: '/imgs/d-balcanes-700.webp', credito: { titulo: "Bahía de Kotor, Montenegro", autor: "Pudelek (Marcin Szala)", licencia: "CC BY-SA 3.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0", fuente: "https://commons.wikimedia.org/wiki/File:Kotor_and_Boka_kotorska_-_view_from_city_wall.jpg" } },
	'/imgs/d-bariloche.webp': { ancho: 1400, alto: 933, chica: '/imgs/d-bariloche-700.webp', credito: { titulo: "Península Llao Llao, Bariloche", autor: "Fernando", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", fuente: "https://commons.wikimedia.org/wiki/File:Llao_Llao_Peninsula.jpg" } },
	'/imgs/d-brasil.webp': { ancho: 1400, alto: 1050, chica: '/imgs/d-brasil-700.webp', credito: { titulo: "Baía do Sancho, Fernando de Noronha", autor: "Dronepicr", licencia: "CC BY 3.0", licenciaUrl: "https://creativecommons.org/licenses/by/3.0", fuente: "https://commons.wikimedia.org/wiki/File:Fernando_De_Noronha_Strand_Baia_Do_Sancho_(125363093).jpeg" } },
	'/imgs/d-caribe.webp': { ancho: 1400, alto: 1050, chica: '/imgs/d-caribe-700.webp', credito: { titulo: "Tulum, Caribe mexicano", autor: "Erik Cleves Kristensen", licencia: "CC BY 2.0", licenciaUrl: "https://creativecommons.org/licenses/by/2.0", fuente: "https://commons.wikimedia.org/wiki/File:Maya_ruins_at_Tulum_2023_-_beach.jpg" } },
	'/imgs/d-egipto.webp': { ancho: 1400, alto: 930, chica: '/imgs/d-egipto-700.webp', credito: { titulo: "Pirámides de Giza", autor: "Ricardo Liberato", licencia: "CC BY-SA 2.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/2.0", fuente: "https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg" } },
	'/imgs/d-escandinavia.webp': { ancho: 1400, alto: 991, chica: '/imgs/d-escandinavia-700.webp', credito: { titulo: "Reine, islas Lofoten", autor: "Jörg Hempel", licencia: "CC BY-SA 2.0 de", licenciaUrl: "https://creativecommons.org/licenses/by-sa/2.0/de/deed.en", fuente: "https://commons.wikimedia.org/wiki/File:Reine_i_Lofoten_LC0148.jpg" } },
	'/imgs/d-grecia.webp': { ancho: 1400, alto: 933, chica: '/imgs/d-grecia-700.webp', credito: { titulo: "Oia, Santorini", autor: "Giles Laurent", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", fuente: "https://commons.wikimedia.org/wiki/File:1000_Three_domes_of_Oia_in_Santorini_Photo_by_Giles_Laurent.jpg" } },
	'/imgs/d-holanda.webp': { ancho: 1400, alto: 933, chica: '/imgs/d-holanda-700.webp', credito: { titulo: "Keukenhof, Holanda", autor: "Willem van Valk", licencia: "CC BY 2.0", licenciaUrl: "https://creativecommons.org/licenses/by/2.0", fuente: "https://commons.wikimedia.org/wiki/File:Keukenhof_tulips_-_17591061520.jpg" } },
	'/imgs/d-humahuaca.webp': { ancho: 1400, alto: 933, chica: '/imgs/d-humahuaca-700.webp', credito: { titulo: "Serranía de Hornocal", autor: "Havardtl", licencia: "CC BY 4.0", licenciaUrl: "https://creativecommons.org/licenses/by/4.0", fuente: "https://commons.wikimedia.org/wiki/File:Serran%C3%ADa_de_Hornocal_up_close_near_Humahuaca.jpg" } },
	'/imgs/d-iguazu.webp': { ancho: 1400, alto: 933, chica: '/imgs/d-iguazu-700.webp', credito: { titulo: "Garganta del Diablo, Iguazú", autor: "Falk2", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", fuente: "https://commons.wikimedia.org/wiki/File:J31_180_Garganta_del_Diablo,_Fallkante.jpg" } },
	'/imgs/d-medida.webp': { ancho: 1400, alto: 933, chica: '/imgs/d-medida-700.webp', credito: { titulo: "Valle alpino", autor: "Artem Kavalerov", licencia: "CC0", licenciaUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", fuente: "https://commons.wikimedia.org/wiki/File:Grossglockner_High_Alpine_Road_(223587703).jpeg" } },
	'/imgs/d-mendoza.webp': { ancho: 1400, alto: 868, chica: '/imgs/d-mendoza-700.webp', credito: { titulo: "Viñedos de Mendoza", autor: "David", licencia: "CC BY 2.0", licenciaUrl: "https://creativecommons.org/licenses/by/2.0", fuente: "https://commons.wikimedia.org/wiki/File:Vineyard_in_Mendoza,_Argentina.jpg" } },
	'/imgs/d-mexico.webp': { ancho: 1400, alto: 810, chica: '/imgs/d-mexico-700.webp', credito: { titulo: "Catrinas, México", autor: "Tomascastelazo", licencia: "CC BY-SA 3.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0", fuente: "https://commons.wikimedia.org/wiki/File:Catrinas_2011.jpg" } },
	'/imgs/d-navidad.webp': { ancho: 1400, alto: 933, chica: '/imgs/d-navidad-700.webp', credito: { titulo: "Mercado navideño de Viena", autor: "Marek Ślusarczyk (Tupungato)", licencia: "CC BY 3.0", licenciaUrl: "https://creativecommons.org/licenses/by/3.0", fuente: "https://commons.wikimedia.org/wiki/File:001_Christmas_market_-_Wien_Weihnachtsmarkt_-_Christmas_market_in_Vienna,_Austria.jpg" } },
	'/imgs/d-nieve.webp': { ancho: 1400, alto: 599, chica: '/imgs/d-nieve-700.webp', credito: { titulo: "Cerro Catedral, Bariloche", autor: "Fernandopascullo", licencia: "CC BY 3.0", licenciaUrl: "https://creativecommons.org/licenses/by/3.0", fuente: "https://commons.wikimedia.org/wiki/File:Cerro_Catedral1.jpg" } },
	'/imgs/d-patagonia.webp': { ancho: 1400, alto: 789, chica: '/imgs/d-patagonia-700.webp', credito: { titulo: "Fitz Roy, El Chaltén", autor: "lamblukas", licencia: "CC BY 2.0", licenciaUrl: "https://creativecommons.org/licenses/by/2.0", fuente: "https://commons.wikimedia.org/wiki/File:Fitz_Roy,_Patagonia,_El_Chalten,_Argentina.jpg" } },
	'/imgs/d-peru.webp': { ancho: 1400, alto: 930, chica: '/imgs/d-peru-700.webp', credito: { titulo: "Machu Picchu", autor: "Diego Delso", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", fuente: "https://commons.wikimedia.org/wiki/File:Machu_Picchu,_Per%C3%BA,_2015-07-30,_DD_47.JPG" } },
	'/imgs/d-portugal.webp': { ancho: 1400, alto: 933, chica: '/imgs/d-portugal-700.webp', credito: { titulo: "Alfama, Lisboa", autor: "Ingo Mehling", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", fuente: "https://commons.wikimedia.org/wiki/File:Lissabon_-_Alfama_-_Largo_Santa_Luzia_-_Streetcar_-_1.jpg" } },
	'/imgs/d-salta.webp': { ancho: 1400, alto: 788, chica: '/imgs/d-salta-700.webp', credito: { titulo: "Cerro de los Siete Colores, Purmamarca", autor: "Bernard Gagnon", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", fuente: "https://commons.wikimedia.org/wiki/File:Cerro_de_los_Siete_Colores_04.jpg" } },
	'/imgs/d-trevelin.webp': { ancho: 1400, alto: 1050, chica: '/imgs/d-trevelin-700.webp', credito: { titulo: "Campo de tulipanes", autor: "Polarcito", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", fuente: "https://commons.wikimedia.org/wiki/File:Campo_de_Tulipanes.jpg" } },
	'/imgs/d-turquia.webp': { ancho: 1400, alto: 933, chica: '/imgs/d-turquia-700.webp', credito: { titulo: "Globos en Capadocia", autor: "Benh LIEU SONG", licencia: "CC BY-SA 3.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0", fuente: "https://commons.wikimedia.org/wiki/File:Cappadocia_Balloon_Inflating_Wikimedia_Commons.JPG" } },
	'/imgs/d-uruguay.webp': { ancho: 1400, alto: 933, chica: '/imgs/d-uruguay-700.webp', credito: { titulo: "Colonia del Sacramento", autor: "Diego Delso", licencia: "CC BY-SA 3.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0", fuente: "https://commons.wikimedia.org/wiki/File:Colonia_del_Sacramento3_-_Uruguay.jpg" } },
	'/imgs/d-ushuaia.webp': { ancho: 1400, alto: 933, chica: '/imgs/d-ushuaia-700.webp', credito: { titulo: "Ushuaia", autor: "Liam Quinn from Canada", licencia: "CC BY-SA 2.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/2.0", fuente: "https://commons.wikimedia.org/wiki/File:Ushuaia_Harbour_(6319527055).jpg" } },
	'/imgs/d-valdes.webp': { ancho: 1400, alto: 790, chica: '/imgs/d-valdes-700.webp', credito: { titulo: "Ballena franca austral, Península Valdés", autor: "Dr.Haus (obra derivada: an-d)", licencia: "CC BY-SA 3.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/3.0", fuente: "https://commons.wikimedia.org/wiki/File:Southern_right_whale_caudal_fin-2_no_sky.JPG" } },
};

/** Video de portada que viene con el sitio. */
export const VIDEO_SITIO: Record<string, Credito> = {
	'/portada.mp4': { titulo: 'Positano, Costa Amalfitana (video de portada)', autor: "Roweromaniak", licencia: "CC BY-SA 4.0", licenciaUrl: "https://creativecommons.org/licenses/by-sa/4.0", fuente: "https://commons.wikimedia.org/wiki/File:Positano_J03-25.webm" },
};

/** Foto lista para un <img>: de la biblioteca del panel o una de las que vienen con el sitio. */
export interface FotoPublica {
	src: string;
	srcset?: string;
	ancho?: number;
	alto?: number;
	alt: string;
}

export function fotoPublica(valor: string | null | undefined, ancho: number = 960): FotoPublica | undefined {
	if (!valor) return undefined;
	const m = getMedia(valor);
	if (m) return { src: mediaUrl(m.id, ancho >= 1400 ? 1600 : ancho <= 700 ? 480 : 960), srcset: mediaSrcset(m), ancho: m.ancho, alto: m.alto, alt: m.alt };
	const f = FOTOS_SITIO[valor];
	if (f) return { src: ancho <= 700 ? f.chica : valor, srcset: `${f.chica} 700w, ${valor} ${f.ancho}w`, ancho: f.ancho, alto: f.alto, alt: f.credito.titulo };
	return valor.startsWith('/imgs/') ? { src: valor, alt: '' } : undefined;
}
