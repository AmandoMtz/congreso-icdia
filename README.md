# Congreso ICDIA · React + TypeScript

Sitio académico en español para el Congreso de Ciencia de Datos e Inteligencia Artificial, comunidad de investigadores de la Facultad de Ingeniería Tampico, Universidad Autónoma de Tamaulipas.

## Requisitos y ejecución local

Instala Node.js 22.12 o superior (se recomienda Node 22 LTS). Descomprime el ZIP y abre una terminal dentro de `congreso-icdia`, donde está `package.json`.

```bash
npm ci
npm run dev
```

Abre la dirección que muestra Vite en la terminal. Para verificar la versión de producción:

```bash
npm run build
npm run preview
```

No abras `index.html` con doble clic: el proyecto necesita Vite durante desarrollo o un servidor estático para `dist`.

## Publicación en Render

El proyecto está preparado como **Static Site**, sin servidor ni base de datos.

1. Crea un repositorio GitHub y sube el contenido de `congreso-icdia` (no `node_modules`).
2. En Render selecciona **New → Static Site** y conecta el repositorio.
3. Branch: la rama que contiene el proyecto, normalmente `main`.
4. Root Directory: déjalo vacío si `package.json` está en la raíz. Si subiste la carpeta completa, usa `congreso-icdia`.
5. Build Command: `npm ci && npm run build`.
6. Publish Directory: `dist`.
7. Selecciona **Deploy Static Site**.

También se incluye `render.yaml` para un despliegue mediante Blueprint; en ese caso coloca su contenido y el proyecto en la raíz del repositorio. La navegación usa anclas, por lo que no necesita reglas de reescritura de rutas. La carpeta `dist` incluida es la compilación verificada; Render vuelve a compilar desde el código.

Referencia: https://render.com/docs/static-sites

## Editar información

- `src/config.ts`: fecha, sede, enlace del registro, correo oficial y PDF del programa.
- `src/App.tsx`: textos, misión, visión, ejes, comité, preguntas frecuentes y menús.
- `src/styles.css`: paleta, tipografías, medidas y versiones móviles.
- `public/uat-blanco.svg`: logotipo de la UAT obtenido del portal institucional.
- `public/favicon.svg`: símbolo gráfico del proyecto; no es un escudo oficial.
- `index.html`: título y descripción para buscadores.

Ejemplo de configuración (reemplaza los valores por información confirmada):

```ts
export const event = {
  name: "Congreso ICDIA",
  date: "Fecha aprobada por el comité",
  venue: "Sede aprobada por el comité",
  registrationUrl: "https://URL-DEL-FORMULARIO-OFICIAL",
  contactEmail: "CORREO-OFICIAL-DEL-COMITE",
  programUrl: "/programa.pdf",
};
```

Para un programa PDF, agrega el archivo real como `public/programa.pdf` antes de establecer esa ruta. Después de modificar la configuración ejecuta `npm run build` y vuelve a publicar, o haz un commit para que Render actualice el sitio.

## Alcance de esta entrega

- Cabecera basada en la estructura solicitada: Inicio, Nosotros, Detalles del congreso, Patrocinadores, Eventos anteriores, Registro y Contacto.
- Menús desplegables que abren con clic, cierre mediante Escape o clic fuera, navegación móvil, paneles de información y preguntas frecuentes interactivas.
- Diseño adaptable a móvil, tableta y escritorio; enlace para saltar al contenido, foco visible y preferencia de movimiento reducido.
- Misión y visión redactadas para el congreso: son propuestas editoriales, no declaraciones oficiales de la universidad.
- No se inventan fechas, cuotas, ponentes, nombres del comité, patrocinios ni ediciones anteriores: se muestran por confirmar.
- No se recaban ni almacenan datos personales. El registro apunta al formulario externo oficial sólo al configurarlo; mientras tanto indica que abrirá próximamente. El enlace de correo aparece únicamente cuando se proporciona uno.
- El portal UAT se enlaza como referencia institucional, no como canal de registro del congreso.
- Tipografía Visby CF proporcionada por el usuario, incluida localmente en WOFF2 en `public/fonts`. No depende de Google Fonts.
- No se ha desplegado en una cuenta de Render. Se entrega el proyecto listo para publicar.

## Referencias visuales y recursos

- Estructura de navegación de referencia: https://kgsw.org/
- Referencia institucional: https://www.uat.edu.mx/
- Logotipo UAT: https://www.uat.edu.mx/PublishingImages/Logos/UAT-Logotipo-Blanco-2025.svg
- Referencia cromática: https://miscodigos.uat.edu.mx/assets/Global/Portal-UAT/css/uat.min.css?v=12032025
- Iconos: Lucide (licencia ISC). React (MIT), Vite (MIT), TypeScript (Apache-2.0).
- El logotipo conserva la identidad de la UAT; pertenece a la institución y su inclusión no implica autorización o aprobación de este sitio.

El fondo de la portada es una visualización decorativa original en SVG, no una gráfica de datos reales. No se utilizan las fotografías ni las marcas de otras instituciones de la referencia KGSWC.

## Actualización de legibilidad

Tipografía Visby CF integrada localmente con pesos 400–800 y cursiva regular. Texto general de 18–20 px, navegación de escritorio de 18 px y menú móvil de 19 px. Encabezados, botones y etiquetas ampliados. El menú se adapta antes a pantallas estrechas para evitar amontonar las opciones.
