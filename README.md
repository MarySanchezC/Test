# Skillset AI Hub: web part de SharePoint (SPFx)

Web part que muestra el **Skillset AI Hub** igual al mockup aprobado, adaptable a celular, tableta y escritorio, en **ES · EN · PT-BR**.
Archivo de vista previa: `vista-previa-skillset-ai-hub.html` (ejecuta este mismo código fuera de SharePoint).

SharePoint Framework **1.21.1** · Node.js **22** (la misma base que `cis-support-center` y `cis-latam-home`).

## Qué hace cada botón

| Botón | Acción |
|---|---|
| Español / English / Português | Cambia todos los textos sin recargar (comparte el idioma con la Biblioteca, el Home y el Centro de soporte) |
| Inicio | Sube al comienzo del Hub |
| Video de bienvenida | Se reproduce dentro de la tarjeta, sin salir de la página |
| Los otros 16 botones y tarjetas | Abren el enlace que pongas en el panel, uno por idioma |

Si un enlace está vacío, el botón no navega y muestra «Este enlace estará disponible pronto.»

## 1. Compilar el paquete `.sppkg`

**Con GitHub (recomendado):** sube el contenido de esta carpeta a la raíz de un repositorio **nuevo**, incluida la
carpeta oculta `.github`. El flujo `.github/workflows/build-spfx.yml` compila solo y deja el paquete en
**Actions > ejecución > Artifacts > skillset-ai-hub-sppkg**.

No lo mezcles con el repositorio del Centro de soporte: el flujo compila un solo proyecto, el primero que encuentra.

**En un equipo con Node.js 22:**
```
npm install -g gulp-cli
npm install
gulp bundle --ship
gulp package-solution --ship
```
Resultado: `sharepoint/solution/skillset-ai-hub.sppkg`.

## 2. Publicar

1. Abre el **Catálogo de aplicaciones** del sitio o el de la organización.
2. Sube `skillset-ai-hub.sppkg` y elige **Habilitar**.

Si aparece «Deployment failed», el sitio aún tiene bloqueado *Add and Customize Pages*: lo debe revisar el administrador de SharePoint.

## 3. Agregar a la página

1. **Editar** la página > **+ > Sección de ancho completo** (o una columna).
2. **+ > Skillset AI Hub** (grupo *Avanzado*) > **Publicar**.

## 4. Editar sin código

En la página: **Editar** > haz clic en cualquier botón, tarjeta o título del Hub. Se abre el panel con ese elemento.

- **¿Qué quieres editar?:** elemento e idioma.
- **Elemento:** título, descripción, texto del botón, **enlace del botón** y si se abre en una pestaña nueva. En el video, ver el punto siguiente.
- **General:** idioma al abrir la página y recordar el idioma de cada usuario.

Se aceptan enlaces `https://`, correos y rutas del sitio que empiecen con `/`. Al terminar, **Publicar**.

### Poner el video

1. Sube el video (`.mp4`) a una biblioteca de documentos del mismo sitio, con permiso de lectura para tu audiencia.
2. Ábrelo y elige **Compartir > Código para insertar**; copia el código.
3. En la página: **Editar** > clic en el video > pega el código en **Video** > **Publicar**.

También sirve la dirección que muestra el navegador al abrir el video, la dirección directa del `.mp4` y los enlaces de YouTube o Vimeo.
Un enlace para compartir normal (`/:v:/s/...`) no se puede insertar; el panel lo avisa.

## 5. Editar con código (`src/webparts/skillsetAiHub/hub/`)

| Archivo | Contenido |
|---|---|
| `content.ts` | Textos y enlaces iniciales ES/EN/PT |
| `styles.ts` | Colores y diseño |
| `template.ts` | Estructura |
| `HubApp.ts` | Funcionalidad de los botones y del idioma |
| `video.ts` | Tipos de video aceptados y reproductor |
| `assets.ts` | Íconos, banner, rueda y foto del video |

Tras un cambio de código: sube la versión en `config/package-solution.json` (por ejemplo `1.0.3.0`), compila y reemplaza el `.sppkg`.

## Notas

- Estilos aislados: no cambian el resto de SharePoint.
- Sin CDN ni bibliotecas externas; sin credenciales. Respeta los permisos de SharePoint.
