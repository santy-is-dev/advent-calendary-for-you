/* ==========================================================
   CONTENIDO DEL CALENDARIO  —  este es el único archivo que
   tenés que editar para personalizar todo.
   ========================================================== */

const CONFIG = {
  anio: 2026,                        // se abre del 1 al 25 de diciembre
  titulo: "25 días para celebrar",
  etiqueta: "Una sorpresa cada día",
  lema: "La magia de diciembre",
  intro: "Un pequeño rincón de ilusión para cada día, mi piu piu y guisito de lentejas. Vuelve cada día y recordá cuánto te amo.",
  cierre: "",

  // URL de tu Google Apps Script (termina en /exec).
  scriptUrl: "https://script.google.com/macros/s/AKfycbx5iMGUmRTO4Ka9bJrALaNhYD7Rg2jPp-tsw5xrSIIvaQJheauja4xboFl3BSAB5fFdFQ/exec",

  mezclarPuertas: false,             // true = las puertas aparecen en orden aleatorio (fijo)
};

/* ----------------------------------------------------------
   UN BLOQUE POR DÍA. Todo es opcional.

   fotos:  ["media/dia-01/foto.jpg"]
   musica: { titulo, artista, youtube:"ID" }      // cuando tengas el link: youtube.com/watch?v=ID
           { titulo, artista, buscar:"texto" }    // mientras tanto: botón que abre la búsqueda en YouTube
           { spotify:"track/ID" }  o  { titulo, artista, archivo:"media/..mp3" }
   video:  { archivo:"media/dia-08/video.mp4" }  o  { youtube:"ID" }
   carta:  true  → el texto se muestra como carta (cursiva, más grande)
   ---------------------------------------------------------- */

const DIAS = {
  1:  { icono: "💌", titulo: "Empieza diciembre",
        mensaje: "\"Te AMO por siempre 🌹 Mi Guisito de Lentejas\" — arranca diciembre con esto, mi amor.",
        fotos: ["media/dia-01/fc287a44ae8.jpg"] },

  2:  { icono: "🎁", titulo: "Día 2",
        mensaje: "Este abrazo en la casa de Stefy es de mis recuerdos favoritos.",
        fotos: ["media/dia-02/f4c28da5968.jpg"] },

  3:  { icono: "🌭", titulo: "Día 3",
        mensaje: "Los panchos en la calle y esas salidas simples que con vos siempre son especiales.",
        fotos: ["media/dia-03/ff644cf0352.jpg"] },

  4:  { icono: "🐶", titulo: "Día 4",
        mensaje: "Momentos compartidos y risas que me quedan guardadas, y un futuro que imaginamos juntos. Te quiero muchísimo.",
        fotos: ["media/dia-04/f12e9400a4f.jpg"],
      },

  5:  { icono: "🍝", titulo: "Día 5",
        mensaje: "Noche de fideos, YouTube y estar tranquilos juntos. Qué lindo compartir eso con vos.",
        fotos: ["media/dia-05/fdcc5a13a71.jpg"] },

  6:  { icono: "🎶", titulo: "Un tema para hoy",
        mensaje: "Un tema para acompañar el día, guisito de lentejas.",
        musica: { titulo: "DOM1NGO", artista: "Milo J", youtube: "WM8Scz4u4eQ" } },

  7:  { icono: "🌙", titulo: "Día 7",
        mensaje: "Gracias por cada momento y por estar. Te extraño un montón, y a él también.",
        fotos: ["media/dia-07/f9476f1f82f.jpg"] },   // PENDIENTE: falta la foto de la mesa de noche

  8:  { icono: "🎬", titulo: "Día 8",
        mensaje: "Mirar esto me hace sonreír incluso en los días más pesados.",
        video: { archivo: "media/dia-08/v2193c25396.mp4" } },

  9:  { icono: "🌃", titulo: "Día 9",
        mensaje: "Ese beso y esa noche. Te amo cada día más.",
        fotos: ["media/dia-09/f790cebbd09.jpg"] },

  10: { icono: "✨", titulo: "Día 10",
        mensaje: "Recuerdos que no se borran nunca. Siempre te llevo conmigo.",
        fotos: ["media/dia-10/fae11a64ca3.jpg", "media/dia-10/f0b9b355be0.jpg"] },

  11: { icono: "💛", titulo: "Un mes más",
        carta: true,
        mensaje: "Hoy se cumple otro mes desde que empezamos a escribir esta historia. Te amo muchísimo, mi piu piu, mi guisito de lentejas. Miro hacia atrás y agradezco cada segundo, incluso cuando me mandé cagadas, porque vos siempre estuviste. Gracias por acompañarme a los partidos que me perdí, por las salidas al cine donde me invitaste, por abrazarme y por elegirme. Le pido a Dios que te cuide siempre, que te proteja y te haga feliz, porque aunque hoy no me elijas, mi mayor deseo es tu bienestar. Te amo más que a nada.",
        fotos: ["media/dia-11/f0dfb86e409.jpg"] },

  12: { icono: "🎵", titulo: "Otro tema",
        mensaje: "Otro tema para sumar al calendario. Te quiero mucho.",
        musica: { titulo: "UNA BALA", artista: "Milo J ft. Peso Pluma", youtube: "-KK0gXX36J0" } },

  13: { icono: "🌸", titulo: "Día 13",
        mensaje: "Esa mirada y esa sonrisa. Me encanta recordarte así.",
        fotos: ["media/dia-13/f59407aa8ec.jpg"] },

  14: { icono: "🎞️", titulo: "Día 14",
        mensaje: "Un video que subiste por subir, y que para mí significó la vida. Te amo.",
        video: { archivo: "media/dia-14/vbfedfe7e61.mp4" } },

  15: { icono: "🕯️", titulo: "Día 15",
        mensaje: "Te extraño mucho, guisito de lentejas.",
        fotos: ["media/dia-15/f4b7a03cd39.jpg"] },

  16: { icono: "⭐", titulo: "Día 16",
        mensaje: "Cada detalle suma. Gracias por todo lo que compartimos.",
        fotos: ["media/dia-16/f167f1887ec.jpg"] },   // PENDIENTE: falta una foto más

  17: { icono: "🎧", titulo: "Escuchala tranquila",
        mensaje: "Escuchala tranquila hoy. Te pienso siempre.",
        musica: { titulo: "DE QUÉ ME SIRVE?", artista: "GZ", youtube: "CnHPRdv-wy4" } },

  18: { icono: "🎥", titulo: "Día 18",
        mensaje: "Otro recuerdo en movimiento para cerrar la semana.",
        video: { archivo: "media/dia-18/v96130ba0c5.mp4" } },

  19: { icono: "🧣", titulo: "Día 19",
        mensaje: "Qué lindo fue compartir tantas cosas juntos. Te amo, piu piu.",
        fotos: ["media/dia-19/ffda2141694.jpg"] },

  20: { icono: "🌟", titulo: "Día 20",
        mensaje: "Ya falta poquito para Navidad y yo sigo queriéndote igual de fuerte." },

  21: { icono: "🎶", titulo: "Un tema más",
        mensaje: "Un tema más para el recorrido de diciembre.",
        musica: { titulo: "Tu Tonto", artista: "Sosa 66s", youtube: "CnSGdMMp3sI" } },

  22: { icono: "📺", titulo: "Día 22",
        mensaje: "En mi mesa sigue estando tu silla.",
        fotos: ["media/dia-22/f0c5d880eab.jpg"] },

  23: { icono: "🫶", titulo: "Día 23",
        mensaje: "Te extraño un montón, mi amor.",
        fotos: ["media/dia-23/f03fa755bad.jpg"] },

  24: { icono: "🎄", titulo: "Nochebuena",
        mensaje: "Ya es Nochebuena. Te deseo lo mejor hoy y siempre.",
        fotos: ["media/dia-24/fed00b998c5.jpg", "media/dia-24/fb7cac7ded4.jpg"] },

  25: { icono: "🎅", titulo: "Feliz Navidad",
        carta: true,
        mensaje: "¡Feliz Navidad, mi piu piu, mi guisito de lentejas! Te amo, te quiero y te extraño con todo el alma. Gracias por todos los momentos lindos, por las noches, las fotos, los abrazos, las caricias y por cada vez que compartiste conmigo. Sé que me mandé errores, y te pido perdón de corazón, pero mi amor por vos es sincero y de verdad. Le sigo pidiendo a Dios que te cuide y te dé paz siempre. ¡Feliz Navidad! Nunca te olvides de cuánto te amé y te amo.",
        fotos: ["media/dia-25/f0eeb898a79.jpg"] },
};
