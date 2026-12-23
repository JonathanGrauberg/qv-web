// Preguntas frecuentes del chat de ayuda.
// BORRADOR: revisá y corregí los textos. `claves` son palabras que, si aparecen en lo que escribe
// la persona, hacen que el chat muestre esa respuesta (sin tildes, en minúscula).

export type Faq = {
  id: string;
  pregunta: string;
  respuesta: string;
  claves: string[];
  link?: { texto: string; href: string };
};

export const faqs: Faq[] = [
  {
    id: "ubicacion",
    pregunta: "¿Dónde están?",
    respuesta: "Nuestro showroom está en Buenos Aires 260, Paraná, Entre Ríos.",
    claves: ["donde", "ubicacion", "direccion", "local", "showroom", "parana", "dir", "calle", "mapa"],
    link: {
      texto: "Ver en el mapa",
      href: "https://www.google.com/maps/search/?api=1&query=Buenos%20Aires%20260%2C%20Paran%C3%A1%2C%20Entre%20R%C3%ADos",
    },
  },
  {
    id: "horarios",
    pregunta: "¿Qué horarios tienen?",
    respuesta: "Escribinos por WhatsApp y coordinamos para que pases por el showroom cuando te quede cómodo.",
    claves: ["horario", "horarios", "abren", "abierto", "atienden", "hora", "dias", "cuando"],
  },
  {
    id: "comprar",
    pregunta: "¿Cómo compro?",
    respuesta:
      "Agregá los productos al carrito y tocá “Pedir por WhatsApp”. Nos llega tu pedido armado y te confirmamos stock, pago y entrega.",
    claves: ["comprar", "compro", "pedido", "pedir", "carrito", "encargar", "como"],
  },
  {
    id: "envios",
    pregunta: "¿Hacen envíos?",
    respuesta: "Sí. Contanos tu zona por WhatsApp y te pasamos las opciones de envío y el costo.",
    claves: ["envio", "envios", "envian", "mandan", "correo", "llega", "domicilio", "entrega", "retiro"],
  },
  {
    id: "pagos",
    pregunta: "¿Cómo se paga?",
    respuesta: "Al confirmar tu pedido por WhatsApp te pasamos los medios de pago disponibles.",
    claves: ["pago", "pagar", "pagos", "tarjeta", "transferencia", "efectivo", "cuotas", "mercadopago"],
  },
  {
    id: "grabado",
    pregunta: "¿Hacen grabados personalizados?",
    respuesta:
      "Sí, grabamos con láser nombres, frases, logos o dibujos en mates, termos y bombillas. El precio depende del diseño: consultanos.",
    claves: ["grabado", "grabar", "personalizado", "personalizar", "laser", "nombre", "logo", "frase", "dibujo"],
  },
  {
    id: "mayor",
    pregunta: "¿Venden por mayor o para empresas?",
    respuesta:
      "Sí. Para empresas, equipos y grupos tenemos precio especial por cantidad, bombilla de regalo y entrega en estuche, listo para regalar. Pedí tu presupuesto por WhatsApp.",
    claves: ["mayor", "mayorista", "empresa", "empresas", "cantidad", "regalo empresarial", "equipo", "grupo", "despedida", "presupuesto"],
  },
  {
    id: "cambios",
    pregunta: "¿Tienen cambios o devoluciones?",
    respuesta:
      "Mates y accesorios: cambio por fallas de fábrica comprobables, sin uso. Termos: no tienen devolución por higiene. Eléctricos: garantía por fallas dentro de las 48 h. Revisá tu pedido al recibirlo.",
    claves: ["cambio", "cambios", "devolucion", "devoluciones", "garantia", "falla", "roto", "defecto"],
  },
  {
    id: "catalogo",
    pregunta: "¿Tienen catálogo?",
    respuesta: "Sí, podés descargar el catálogo completo con precios.",
    claves: ["catalogo", "lista", "precios", "pdf"],
    link: { texto: "Abrir catálogo", href: "/catalogo/catalogo-quede-verde.pdf" },
  },
  {
    id: "curado",
    pregunta: "¿Cómo curo mi mate?",
    respuesta:
      "Calabaza o madera: llenalo con yerba usada y agua tibia, dejalo 24 h, vaciá y raspá suave el interior. Repetí 2 o 3 días. Los que tienen interior de acero no necesitan curado.",
    claves: ["curar", "curado", "curo", "cura", "primer uso", "estrenar"],
  },
];
