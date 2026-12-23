"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import { faqs, Faq } from "@/data/faq";
import { products, Product } from "@/data/products";
import { AddToCartButton } from "@/components/add-to-cart-button";

/*
  Chat de ayuda sin IA: responde con preguntas frecuentes (data/faq.ts) y busca en los
  productos de la web (data/products.ts). Si no encuentra nada, ofrece seguir por WhatsApp.
*/

const WHATSAPP = "5493433005942";

const normalizar = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9ñ\s]/g, " ");

const VACIAS = new Set(
  "el la los las un una unos unas de del al a y o en con sin por para que qué cual cuanto cuanta cuantos sale salen cuesta cuestan precio precios tienen tenes hay me te se mi tu es son lo le quiero busco hola buenas buen dia tarde noche gracias porfa favor mate mates".split(
    " "
  )
);

const raiz = (p: string) => (p.length > 4 && p.endsWith("es") ? p.slice(0, -2) : p.length > 3 && p.endsWith("s") ? p.slice(0, -1) : p);

const pesos = (n: number) => `$${Math.round(n).toLocaleString("es-AR")}`;
const precioFinal = (p: Product) => (p.discount ? p.price - (p.price * p.discount) / 100 : p.price);

function buscarFaqs(texto: string): Faq[] {
  const t = ` ${normalizar(texto)} `;
  return faqs
    .map((f) => ({ f, puntos: f.claves.filter((c) => t.includes(` ${c}`)).length }))
    .filter((x) => x.puntos > 0)
    .sort((a, b) => b.puntos - a.puntos)
    .slice(0, 2)
    .map((x) => x.f);
}

function buscarProductos(texto: string): Product[] {
  const palabras = normalizar(texto)
    .split(/\s+/)
    .filter((p) => p.length > 2 && !VACIAS.has(p))
    .map(raiz);
  if (!palabras.length) return [];

  // Nos quedamos solo con los que mejor coinciden ("imperial cincelado" → los que tienen las dos palabras).
  return products
    .map((p) => {
      const nombre = normalizar(p.name);
      const resto = normalizar(`${p.category} ${p.options.join(" ")}`);
      let puntos = 0;
      for (const w of palabras) {
        if (nombre.includes(w)) puntos += 3;
        else if (resto.includes(w)) puntos += 1;
      }
      return { p, puntos };
    })
    .filter((x) => x.puntos > 0)
    .sort((a, b) => b.puntos - a.puntos || Number(!!a.p.outOfStock) - Number(!!b.p.outOfStock))
    .filter((x, _, todos) => x.puntos === todos[0].puntos)
    .slice(0, 4)
    .map((x) => x.p);
}

type Mensaje =
  | { de: "yo"; texto: string }
  | { de: "qv"; texto: string; link?: Faq["link"]; productos?: Product[]; whatsapp?: string };

const BIENVENIDA: Mensaje = {
  de: "qv",
  texto: "¡Hola! 🧉 Elegí una pregunta o escribí lo que buscás (por ejemplo: “termolar” o “bombilla alpaca”).",
};

export function ChatAyuda() {
  const [abierto, setAbierto] = useState(false);
  const [texto, setTexto] = useState("");
  const [mensajes, setMensajes] = useState<Mensaje[]>([BIENVENIDA]);
  const finRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    finRef.current?.scrollIntoView({ block: "end" });
  }, [mensajes, abierto]);

  const responderFaq = (f: Faq) =>
    setMensajes((m) => [...m, { de: "yo", texto: f.pregunta }, { de: "qv", texto: f.respuesta, link: f.link }]);

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const consulta = texto.trim();
    if (!consulta) return;
    setTexto("");

    const fs = buscarFaqs(consulta);
    const ps = buscarProductos(consulta);
    const respuestas: Mensaje[] = fs.map((f) => ({ de: "qv", texto: f.respuesta, link: f.link }));
    if (ps.length) {
      respuestas.push({
        de: "qv",
        texto: ps.length === 1 ? "Encontré este producto:" : "Encontré estos productos:",
        productos: ps,
      });
    }
    if (!respuestas.length) {
      respuestas.push({
        de: "qv",
        texto: "No encontré una respuesta para eso. Escribinos por WhatsApp y te respondemos enseguida.",
        whatsapp: consulta,
      });
    }
    setMensajes((m) => [...m, { de: "yo", texto: consulta }, ...respuestas]);
  };

  const yaPreguntadas = new Set(mensajes.filter((m) => m.de === "yo").map((m) => m.texto));
  const sugeridas = faqs.filter((f) => !yaPreguntadas.has(f.pregunta));

  return (
    <>
      {/* BOTÓN */}
      <button
        onClick={() => setAbierto((a) => !a)}
        aria-label={abierto ? "Cerrar ayuda" : "Abrir ayuda"}
        className={`fixed bottom-4 right-4 z-40 flex h-12 items-center gap-2 rounded-md border px-4 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors md:bottom-6 md:right-6 ${
          abierto ? "border-linea bg-tinta text-beige" : "border-beige bg-beige text-tinta hover:opacity-90"
        }`}
      >
        {abierto ? <X className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
        <span className="hidden sm:inline">{abierto ? "Cerrar" : "¿Dudas?"}</span>
      </button>

      {/* PANEL */}
      <AnimatePresence>
        {abierto && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-3 bottom-20 z-40 flex max-h-[min(640px,calc(100dvh-7rem))] flex-col rounded-lg border border-linea bg-tinta shadow-[0_20px_60px_rgba(0,0,0,0.5)] sm:inset-x-auto sm:right-6 sm:w-[380px] md:bottom-24"
          >
            <div className="flex items-center justify-between border-b border-linea px-5 py-4">
              <div>
                <p className="rotulo">Ayuda</p>
                <p className="font-display text-2xl leading-none text-beige">Preguntas frecuentes</p>
              </div>
              <button
                onClick={() => setAbierto(false)}
                aria-label="Cerrar ayuda"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-linea text-beige hover:border-salvia"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* CONVERSACIÓN */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {mensajes.map((m, i) =>
                m.de === "yo" ? (
                  <div key={i} className="flex justify-end">
                    <p className="max-w-[85%] rounded-md bg-salvia px-3 py-2 text-sm text-tinta">{m.texto}</p>
                  </div>
                ) : (
                  <div key={i} className="max-w-[92%] space-y-2">
                    <p className="rounded-md border border-linea bg-panel px-3 py-2 text-sm leading-relaxed text-beige">
                      {m.texto}
                      {m.link && (
                        <a
                          href={m.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 block font-semibold text-salvia underline underline-offset-4"
                        >
                          {m.link.texto}
                        </a>
                      )}
                      {m.whatsapp !== undefined && (
                        <a
                          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola! ${m.whatsapp}`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 block font-semibold text-salvia underline underline-offset-4"
                        >
                          Preguntar por WhatsApp
                        </a>
                      )}
                    </p>
                    {m.productos?.map((p) => (
                      <div key={p.id} className="flex items-center gap-3 rounded-md border border-linea bg-panel p-2">
                        <div className="relative h-14 w-14 shrink-0 rounded-sm bg-panel-2">
                          <Image src={p.image} alt={p.name} fill sizes="56px" className="object-contain p-1" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-beige">{p.name}</p>
                          <p className="text-sm text-salvia">
                            {p.outOfStock ? "Agotado" : pesos(precioFinal(p))}
                            {p.discount && !p.outOfStock ? (
                              <span className="ml-2 text-xs text-muted-foreground line-through">{pesos(p.price)}</span>
                            ) : null}
                          </p>
                        </div>
                        {!p.outOfStock && <AddToCartButton product={p} />}
                      </div>
                    ))}
                  </div>
                )
              )}

              {/* PREGUNTAS SUGERIDAS */}
              {sugeridas.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {sugeridas.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => responderFaq(f)}
                      className="rounded-md border border-linea px-3 py-1.5 text-left text-xs text-beige/90 transition-colors hover:border-salvia hover:text-beige"
                    >
                      {f.pregunta}
                    </button>
                  ))}
                </div>
              )}
              <div ref={finRef} />
            </div>

            {/* ESCRIBIR */}
            <form onSubmit={enviar} className="flex gap-2 border-t border-linea p-3">
              <input
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Escribí tu pregunta o un producto…"
                className="min-w-0 flex-1 rounded-md border border-linea bg-panel px-3 py-2.5 text-sm text-beige placeholder:text-muted-foreground outline-none focus:border-salvia"
              />
              <button
                type="submit"
                aria-label="Enviar"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-beige text-tinta hover:opacity-90"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
