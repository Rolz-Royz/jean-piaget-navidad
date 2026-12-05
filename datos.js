/* ============================================================
   DATOS DE CADA CARTA  —  lo único que cambia por familia.
   Duplica la carpeta (o este archivo) para cada alumno,
   cambia nombres, mensaje y fotos, y listo.
   ============================================================ */
window.CARTA = {
  nino: "Santiago",                 // nombre del alumno (firma la carta)
  grado: "2° de Primaria",
  familia: "Familia Hernández",     // aparece en el sobre y en la foto familiar
  anio: 2027,                       // año que se desea en el cierre

  // Carta escrita "por el niño". Cada elemento es un párrafo.
  saludo: "Querida familia:",
  mensaje: [
    "Esta Navidad quiero darles las gracias por cada abrazo, cada cuento antes de dormir y por llenar nuestra casa de risas.",
    "Ustedes son mi regalo favorito, y no cabe debajo de ningún árbol.",
    "¡Los quiero muchísimo!"
  ],

  // 3 o 4 fotos. "extra" es opcional: déjalo en null si no hay cuarta foto.
  fotos: {
    principal: { src: "img/nino-1.webp", pie: "Listo para Navidad" },
    sonrisa:   { src: "img/nino-2.webp", pie: "¡Mi regalo favorito!" },
    extra:     null,                  // ej. { src: "img/nino-3.webp", pie: "Con mis amigos" }
    familia:   { src: "img/familia.webp", pie: "Juntos es nuestro lugar favorito" }
  },

  // Mensaje del colegio en el cierre
  colegio: "La comunidad del Colegio Jean Piaget de San Francisco les desea una Navidad llena de paz, amor y unión.",

  credito: "Fotografía y video · REGO Agency",   // déjalo "" para ocultarlo
  creditoUrl: "https://regoagency.com/"          // "REGO Agency" lleva a nuestra página principal
};
