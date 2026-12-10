// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL (ej. https://invitaciones.midominio.com) se usa para las vistas previas
// de WhatsApp (og:image). Se pasa al construir la imagen de Docker.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  // Oculta la barra de herramientas de Astro en modo desarrollo
  devToolbar: { enabled: false },
});
