import type { APIRoute } from 'astro';
import { getEventos, type Evento } from '../../lib/eventos';

// Archivo de calendario (.ics) para Apple Calendar, Outlook, etc.
export function getStaticPaths() {
  return getEventos().map((evento) => ({ params: { evento: evento.slug }, props: { evento } }));
}

const utc = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

export const GET: APIRoute = ({ props }) => {
  const e = (props as { evento: Evento }).evento;
  const inicio = new Date(e.fecha);
  const fin = new Date(inicio.getTime() + 8 * 36e5);
  const lugar = `${e.ceremonia.nombre}, ${e.ceremonia.direccion}`.replace(/,/g, '\\,');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Invitaciones//ES',
    'BEGIN:VEVENT',
    `UID:${e.slug}@invitaciones`,
    `DTSTAMP:${utc(new Date())}`,
    `DTSTART:${utc(inicio)}`,
    `DTEND:${utc(fin)}`,
    `SUMMARY:Boda de ${e.novia} y ${e.novio}`,
    `LOCATION:${lugar}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  return new Response(ics, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
