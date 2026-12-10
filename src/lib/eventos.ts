export interface Lugar {
  nombre: string;
  direccion: string;
  hora: string;
  mapa: string;
}

export interface Evento {
  slug: string;
  nombre: string; // nombre de la quinceañera
  fecha: string; // ISO con zona horaria, ej. 2027-03-20T17:00:00-06:00
  frase: string;
  ceremonia: Lugar;
  recepcion?: Lugar;
  itinerario?: { hora: string; actividad: string }[];
  video?: string; // ID de YouTube
  foto?: string; // ruta a una imagen dentro de public/, ej. /fotos/novios.jpg
  musica?: string; // ruta a un .mp3 dentro de public/, ej. /musica/cancion.mp3
  vestimenta?: string;
  regalos?: string;
  rsvp: {
    whatsapp: string; // número con lada internacional, sin + ni espacios
    fechaLimite?: string;
    formulario?: string; // URL opcional de Google Form
  };
  mensajeInvitacion: string; // usa {nombre} y {link}
}

// Cada archivo JSON en src/data/eventos/ es un evento. El nombre del archivo es su URL.
const archivos = import.meta.glob<{ default: Omit<Evento, 'slug'> }>('../data/eventos/*.json', {
  eager: true,
});

export function getEventos(): Evento[] {
  return Object.entries(archivos).map(([ruta, modulo]) => ({
    slug: ruta.split('/').pop()!.replace('.json', ''),
    ...modulo.default,
  }));
}

const ZONA = 'America/Mexico_City';

export function formatearFecha(iso: string): string {
  return new Intl.DateTimeFormat('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: ZONA,
  }).format(new Date(iso));
}

export function formatearFechaCorta(iso: string): string {
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00-06:00` : iso);
  return new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', timeZone: ZONA }).format(d);
}
