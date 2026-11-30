/* ==========================================================
   CONTENIDO DEL CALENDARIO  —  este es el único archivo que
   tenés que editar para personalizar todo.
   ========================================================== */

const CONFIG = {
  anio: 2026,                        // año del calendario (se abre del 1 al 24 de diciembre)
  titulo: "Calendario de Adviento",
  para: "Para ti",                   // ej: "Para Sofi 💛"
  de: "Con cariño",                  // ej: "De parte de Santino"
  intro: "Cada día, una pequeña sorpresa hasta Navidad.",
  cierre: "Hecho con mucho cariño, día por día.",

  // URL de tu Google Apps Script (ver README, paso 3).
  // Si la dejás vacía el calendario funciona igual, pero SIN registro de aperturas
  // y usando la fecha del dispositivo.
  scriptUrl: "https://script.google.com/macros/s/AKfycbx5iMGUmRTO4Ka9bJrALaNhYD7Rg2jPp-tsw5xrSIIvaQJheauja4xboFl3BSAB5fFdFQ/exec",

  mezclarPuertas: false,             // true = las puertas aparecen en orden aleatorio (fijo)
};

/* ----------------------------------------------------------
   UN BLOQUE POR DÍA. Todo es opcional salvo el número.

   dia: {
     icono:   "🎄",                       // emoji que se ve cuando la puerta está abierta
     titulo:  "Título del día",
     mensaje: "Texto. Podés usar \n para saltos de línea.",
     fotos:   ["media/dia-01/foto1.jpg", "media/dia-01/foto2.jpg"],
     musica:  { titulo:"Canción", artista:"Artista",
                archivo:"media/dia-01/cancion.mp3" },   // mp3 propio
              // o  { spotify:"track/ID_DE_LA_CANCION" }   (Spotify > Compartir > copiar enlace)
              // o  { youtube:"ID_DEL_VIDEO" }
     video:   { archivo:"media/dia-01/video.mp4" },      // mp4 propio (máx. 100 MB)
              // o  { youtube:"ID_DEL_VIDEO" }           (recomendado: video "no listado")
   }
   ---------------------------------------------------------- */

const DIAS = {
  1:  { icono: "🎄", titulo: "Empieza la cuenta regresiva", mensaje: "Escribí acá tu mensaje del día 1.\n\nPodés agregar fotos, música y video descomentando las líneas de ejemplo en contenido.js.",
        // fotos: ["media/dia-01/foto1.jpg"],
        // musica: { titulo: "Nombre de la canción", artista: "Artista", archivo: "media/dia-01/cancion.mp3" },
        // video: { youtube: "ID_DEL_VIDEO" },
      },
  2:  { icono: "⭐", titulo: "Día 2", mensaje: "Mensaje del día 2." },
  3:  { icono: "🎁", titulo: "Día 3", mensaje: "Mensaje del día 3." },
  4:  { icono: "🕯️", titulo: "Día 4", mensaje: "Mensaje del día 4." },
  5:  { icono: "🍪", titulo: "Día 5", mensaje: "Mensaje del día 5." },
  6:  { icono: "❄️", titulo: "Día 6", mensaje: "Mensaje del día 6." },
  7:  { icono: "🔔", titulo: "Día 7", mensaje: "Mensaje del día 7." },
  8:  { icono: "🦌", titulo: "Día 8", mensaje: "Mensaje del día 8." },
  9:  { icono: "🧦", titulo: "Día 9", mensaje: "Mensaje del día 9." },
  10: { icono: "🎶", titulo: "Día 10", mensaje: "Mensaje del día 10." },
  11: { icono: "☃️", titulo: "Día 11", mensaje: "Mensaje del día 11." },
  12: { icono: "🍫", titulo: "Día 12", mensaje: "Mensaje del día 12." },
  13: { icono: "✨", titulo: "Día 13", mensaje: "Mensaje del día 13." },
  14: { icono: "🎅", titulo: "Día 14", mensaje: "Mensaje del día 14." },
  15: { icono: "🧣", titulo: "Día 15", mensaje: "Mensaje del día 15." },
  16: { icono: "🌟", titulo: "Día 16", mensaje: "Mensaje del día 16." },
  17: { icono: "🎀", titulo: "Día 17", mensaje: "Mensaje del día 17." },
  18: { icono: "🍷", titulo: "Día 18", mensaje: "Mensaje del día 18." },
  19: { icono: "🕊️", titulo: "Día 19", mensaje: "Mensaje del día 19." },
  20: { icono: "🎻", titulo: "Día 20", mensaje: "Mensaje del día 20." },
  21: { icono: "🌲", titulo: "Día 21", mensaje: "Mensaje del día 21." },
  22: { icono: "🍬", titulo: "Día 22", mensaje: "Mensaje del día 22." },
  23: { icono: "🛷", titulo: "Día 23", mensaje: "Mensaje del día 23." },
  24: { icono: "💛", titulo: "Nochebuena", mensaje: "Mensaje del día 24." },
};
