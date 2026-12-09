# ENGINEX 2027

Proyecto React + TypeScript. Requiere Node.js 22.12 o superior.

```sh
npm ci
npm run dev
```

Compilación: `npm run build`. Render: `render.yaml`.

Identidad fija ENGINEX, paleta vino, idiomas ES/EN. Fotografía proporcionada por el usuario en public/facultad.webp. Editar src/config.ts para añadir fechas, enlace de registro, correo y programa oficiales. La sede, convocatoria y procedimiento de registro son preliminares; no hay recepción real de datos ni pagos habilitados.

## Navegación por páginas
Inicio `/`, About `/about/`, Research tracks `/research-tracks/`, Call for Papers `/call-for-papers/`, Conference `/conference/`, Contact `/contact/`, Participate `/participate/`. El idioma se conserva en `?idioma=en`. El build genera un index.html para cada ruta; no se requiere cambiar la configuración de Render.
