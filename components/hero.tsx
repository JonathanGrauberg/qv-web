"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";

const destacados = [
  {
    id: 1,
    name: "Torpedo Alpaca Cincelada",
    price: "$33.500",
    description: "Interior de calabaza, forro de cuero vacuno y virola de alpaca cincelada.",
    image: "/images/Mate-hero.png",
  },
  {
    id: 2,
    name: "Billeteras de Cuero",
    price: "$12.000",
    description: "Cuero 100% auténtico, con diseño simple y duradero.",
    image: "/images/billetera-padre.png",
  },
];

const datos = [
  { valor: "70+", texto: "Productos en stock" },
  { valor: "Láser", texto: "Grabado personalizado" },
  { valor: "Paraná", texto: "Buenos Aires 260" },
];

export function Hero() {
  const [activo, setActivo] = useState(0);
  const p = destacados[activo];

  const irAProductos = () => {
    const el = document.getElementById("productos");
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 72, behavior: "smooth" });
  };

  return (
    <section id="inicio" className="border-b border-linea pt-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* IZQUIERDA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between px-4 py-14 md:px-8 lg:col-span-7 lg:border-r lg:border-linea lg:py-20"
        >
          <div>
            <p className="rotulo mb-8">Showroom de mates · Edición fiestas</p>

            <h1 className="font-display text-[19vw] leading-[0.85] text-beige sm:text-8xl lg:text-[8.5rem]">
              Una Navidad
              <br />
              bien <span className="text-salvia">matera</span>
            </h1>

            <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
              Mates, bombillas y materas elegidos uno por uno. Regalá algo que se usa todos los días.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <button
                onClick={irAProductos}
                className="flex h-12 items-center gap-3 rounded-md bg-beige px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-tinta transition-opacity hover:opacity-90"
              >
                Ver productos <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="/catalogo/catalogo-quede-verde.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center gap-3 rounded-md border border-linea px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-beige transition-colors hover:border-salvia"
              >
                <FileText className="h-4 w-4" /> Catálogo
              </a>
            </div>
          </div>

          <dl className="mt-16 grid grid-cols-3 border-t border-linea">
            {datos.map((d, i) => (
              <div key={d.texto} className={`pt-5 ${i > 0 ? "border-l border-linea pl-4" : ""}`}>
                <dt className="font-display text-3xl text-beige md:text-4xl">{d.valor}</dt>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{d.texto}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* DERECHA */}
        <div className="flex flex-col border-t border-linea lg:col-span-5 lg:border-t-0">
          <div className="relative flex-1 bg-panel">
            <div className="absolute left-4 top-4 z-10 flex gap-2 md:left-6 md:top-6">
              {destacados.map((d, i) => (
                <button
                  key={d.id}
                  onClick={() => setActivo(i)}
                  className={`h-8 w-10 rounded-sm text-[11px] font-semibold transition-colors ${
                    i === activo ? "bg-beige text-tinta" : "border border-linea text-muted-foreground hover:text-beige"
                  }`}
                >
                  0{i + 1}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="relative aspect-square w-full lg:absolute lg:inset-0 lg:aspect-auto"
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={p.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-end justify-between gap-4 border-t border-linea px-4 py-6 md:px-6"
            >
              <div>
                <p className="rotulo mb-2">Destacado</p>
                <h2 className="font-display text-3xl leading-none text-beige">{p.name}</h2>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">{p.description}</p>
              </div>
              <span className="shrink-0 font-display text-3xl text-salvia">{p.price}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
