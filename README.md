# Calendario de Adviento (GitHub Pages)

Calendario del 1 al 25 de diciembre. Cada puerta se desbloquea en su fecha y puede tener texto, fotos, música y video.
Un panel privado (`admin.html`) te muestra qué días abrió la persona y cuándo.

```
index.html        el calendario
contenido.js      ← TODO lo que editás: textos, fotos, música, videos, URL del registro
admin.html        panel privado (requiere tu clave)
apps-script/      código del registro (se pega en Google Apps Script)
media/dia-01/…    carpetas para tus fotos, mp3 y videos de cada día
```

## Paso 1 · Subir a GitHub Pages
1. Creá un repositorio nuevo en GitHub (ej. `adviento`). Tiene que ser **público** (Pages gratis lo requiere).
2. Subí todo el contenido de esta carpeta (en el repo, "Add file → Upload files").
3. `Settings → Pages → Branch: main / (root) → Save`.
4. En un minuto queda en `https://TU-USUARIO.github.io/adviento/`.

## Paso 2 · Personalizar `contenido.js`
- Arriba: título, "para quién", mensaje de cierre.
- Más abajo: un bloque por día (`mensaje`, `fotos`, `musica`, `video`). Hay ejemplos comentados en el día 1.
- Subí los archivos a `media/dia-XX/` y poné la ruta, por ejemplo `media/dia-05/foto1.jpg`.

Tipos de música/video que acepta:
| Qué | Cómo |
|---|---|
| mp3 propio | `musica: { titulo, artista, archivo: "media/dia-03/cancion.mp3" }` |
| Spotify | `musica: { spotify: "track/ID" }` (compartir → copiar enlace, el ID está en la URL) |
| YouTube (audio o video) | `musica: { youtube: "ID" }` / `video: { youtube: "ID" }` |
| video propio | `video: { archivo: "media/dia-07/video.mp4" }` |

Consejos: fotos a ~1600 px de ancho (pesan menos), archivos de menos de 100 MB (límite de GitHub), y para YouTube usá videos **"No listados"**.

## Paso 3 · Activar el registro de aperturas (10 minutos, gratis)
1. Entrá a [sheets.new](https://sheets.new) y creá una planilla (ej. "Registro adviento").
2. `Extensiones → Apps Script`. Borrá lo que haya y pegá todo `apps-script/Code.gs`.
3. En las primeras líneas cambiá `CLAVE` por una clave tuya. Opcional: poné tu mail en `EMAIL_AVISO` para recibir un aviso cuando abra un día nuevo.
4. `Implementar → Nueva implementación → tipo: Aplicación web` · **Ejecutar como: Yo** · **Quién tiene acceso: Cualquier persona** → Implementar. Aceptá los permisos (si Google avisa "app no verificada": Avanzado → Ir a proyecto).
5. Copiá la URL que termina en `/exec` y pegala en `scriptUrl` dentro de `contenido.js`. Subí el cambio al repo.

> Si más adelante editás `Code.gs`, tenés que hacer `Implementar → Administrar implementaciones → editar → Nueva versión` para que se aplique.

## Paso 4 · Ver quién abrió qué
Entrá a `https://TU-USUARIO.github.io/adviento/admin.html` y escribí tu clave. Ves:
- cuántos días abrió y la fecha/hora de la primera apertura de cada uno,
- cuántas veces entró y cuándo fue la última,
- los últimos movimientos (entró, abrió, volvió a ver un día).

La planilla de Google también guarda todo, por si querés mirarla directo.

## Paso 5 · Probar antes de regalarlo
En el panel hay un selector de fecha: abre el calendario simulando ese día (por ejemplo 10/12) para revisar que todo se vea bien.
En ese modo **no se registra nada**, así que tus pruebas no ensucian los datos. Es lo mismo que abrir:
`index.html?hoy=2026-12-10&k=TU_CLAVE`

Antes de mandar el link, abrí `index.html` desde tu celular y fijate que se vea el contador y los días bloqueados.

## Cómo funciona el bloqueo por fecha (y sus límites)
- La fecha se toma del **servidor de Google** (zona Buenos Aires), no del reloj del dispositivo: cambiar la hora del celu no adelanta días.
- Los archivos de `media/` están en un repositorio público. Quien sepa o adivine la dirección de una foto puede verla antes de tiempo. Para un regalo alcanza, pero conviene ponerles nombres no obvios (`k83x.jpg` en vez de `dia-20.jpg`) y usar YouTube "no listado".
- Si `scriptUrl` está vacío, el calendario igual funciona, pero usa la fecha del dispositivo y no registra nada.
- En iPhone/Android el audio no arranca solo: hay que tocar play (es una regla del navegador).
