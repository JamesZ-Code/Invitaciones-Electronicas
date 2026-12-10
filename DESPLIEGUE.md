# Despliegue con Docker

La imagen compila el sitio con Node y lo sirve con Caddy, que obtiene y renueva
el certificado HTTPS automáticamente.

## Requisitos del servidor
- Una instancia Linux (EC2, Lightsail, DigitalOcean, etc.) con Docker y Docker Compose.
- Puertos 80 y 443 abiertos en el firewall / Security Group.
- (Para HTTPS) Un dominio con un registro **A** apuntando a la IP pública de la instancia.

## Primer despliegue
```bash
# 1. Descarga la rama de XV años en el servidor y entra a la carpeta
git clone -b "Invitación_XV" https://github.com/JamesZ-Code/Invitaciones-Electronicas.git Invitacion_XV
cd Invitacion_XV

# 2. Configura dominio y URL
cp .env.example .env
nano .env          # DOMAIN=invitaciones.midominio.com  /  SITE_URL=https://invitaciones.midominio.com

# 3. Construye y arranca
docker compose up -d --build
```
Listo: `https://invitaciones.midominio.com/xv-valeria/generar`

Para probar sin dominio, deja `DOMAIN=:80` y `SITE_URL=` vacío, y entra con `http://IP-DEL-SERVIDOR`.

## Actualizar (nuevo evento, cambios de diseño, fotos)
```bash
git pull                       # o vuelve a subir los archivos
docker compose up -d --build
```
Los certificados se guardan en el volumen `caddy_data`, así que no se pierden al reconstruir.

## Comandos útiles
```bash
docker compose logs -f         # ver registros
docker compose restart         # reiniciar
docker compose down            # detener (conserva certificados)
```

## Si el servidor ya tiene la invitación de boda
Las dos usan los puertos 80 y 443, así que no pueden estar encendidas a la vez
en el mismo servidor con esta configuración. Usa otro servidor o detén la otra.
