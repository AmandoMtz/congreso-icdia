# ENGINEX 2027 — ASP.NET Core

Migración del proyecto original React/TypeScript a **ASP.NET Core Razor Pages con C# (.NET 10)**. Las siete rutas son páginas procesadas por el servidor, no componentes React ni una SPA. JavaScript nativo se utiliza únicamente para las interacciones. No se necesita Node.js ni npm.

## Requisitos y ejecución local (Windows / PowerShell)

Instala el SDK .NET 10 si no lo tienes:

```powershell
winget install --id Microsoft.DotNet.SDK.10 --exact
```

Reabre la terminal. Desde la raíz del proyecto (donde está `Enginex.csproj`):

```powershell
dotnet --list-sdks
# Opcional: recupera las fuentes de tu ZIP anterior, si tienes licencia web.
powershell -ExecutionPolicy Bypass -File .\Importar-Fuentes.ps1 -Origen "$HOME\Downloads\ENGINEX2027_Actualizado.zip"
dotnet restore
dotnet build
dotnet run
```

Abre http://localhost:5080/. También puedes usar `dotnet watch` para desarrollo. Para detener el servidor usa Ctrl+C. Las fuentes Visby CF no se redistribuyen en este ZIP; el CSS mantiene su configuración y usa Arial como respaldo.

## Rutas

- `/` — Home / Inicio
- `/about/` — About / Nosotros
- `/research-tracks/` — 10 líneas y 80 subáreas
- `/call-for-papers/` — Convocatoria
- `/conference/` — Información académica
- `/contact/` — Contacto
- `/participate/` — Registro y preguntas frecuentes

Cada ruta admite `?idioma=en`; sin ese parámetro se muestra español. Los enlaces históricos `/#contacto`, etc., redirigen con JavaScript a la página correspondiente. El buscador, los desplegables y las pestañas funcionan con JavaScript nativo. Las subáreas de investigación conservan sus nombres originales en inglés.

## Editar el sitio

- `Pages/`: archivos Razor `.cshtml` (una vista por ruta).
- `Pages/Shared/_Layout.cshtml`: encabezado, navegación, pie.
- `Models/ConferenceContent.cs`: modelo C#, rutas, idioma y configuración.
- `Data/content.json`: misión, visión, valores, líneas temáticas, traducciones y textos.
- `appsettings.json`: sede, fecha, contacto y enlaces de registro/programa.
- `wwwroot/css/site.css`: diseño original y paleta vino.
- `wwwroot/js/site.js`: interacciones y compatibilidad con enlaces antiguos.
- `wwwroot/facultad.webp`: foto original.

El registro y el envío de trabajos continúan como instrucciones preliminares y enlaces opcionales. No hay base de datos, pago, ni formulario de recepción habilitado. No se inventaron fechas ni contactos.

## GitHub: conservar la versión publicada

Antes de subir, ejecuta `dotnet build` y prueba las rutas. Desde la nueva carpeta (sin `.git`), crea una rama separada para evitar que el sitio estático de Render falle al detectar un proyecto ASP.NET:

```powershell
git init
git remote add origin https://github.com/AmandoMtz/congreso-icdia.git
git fetch origin
git reset --mixed origin/main
git branch -M aspnet
git add -A
git status
git commit -m "Migracion ENGINEX 2027 a ASP.NET Core"
git push -u origin aspnet
```

Si la rama remota `aspnet` ya existe, no fuerces el push; revisa su historial antes de continuar. La rama `main` sigue siendo la versión React publicada. Si las fuentes no fueron importadas, aparecerán eliminadas de la ubicación antigua en esta nueva rama; no se modifica `main`.

## Render: servicio nuevo

El servicio Static Site anterior no puede convertirse a Web Service. En Render selecciona **New > Web Service**, el mismo repositorio, rama `aspnet`, runtime **Docker**, nombre `enginex-2027-aspnet` (o disponible), Root Directory vacío, Dockerfile `./Dockerfile`, Health Check Path `/health`. No configures comandos npm ni carpeta `dist`. El Dockerfile compila y ejecuta el proyecto. Puedes elegir Free si está disponible para tu cuenta y necesidades. El servicio escucha en el `PORT` de Render (o 8080 en Docker). Tendrá otra URL `onrender.com`. Conserva la página anterior hasta comprobar la nueva. El archivo `render.yaml` también describe este servicio si prefieres Blueprints.

Opcional: Docker local (`docker build -t enginex-aspnet .` y `docker run --rm -p 8080:8080 enginex-aspnet`).

## Verificación

El repositorio incluye un flujo GitHub Actions que compila y verifica las siete rutas en ambos idiomas tras el push. La compilación .NET no se pudo ejecutar en el entorno de migración porque no dispone del SDK ni acceso al registro de descargas. Verifica el build local y el flujo antes de publicar.
