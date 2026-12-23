"use client";

import { useState, useEffect, useRef } from "react";
import { MessageCircle, Sparkles } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { ProductCard } from "@/components/product-card";

const WHATSAPP = "https://wa.me/5493433005942?text=Hola!%20Tengo%20una%20consulta%20%F0%9F%A7%89";

export function Products() {
  const [activeCategory, setActiveCategory] = useState<string>("Mates");
  const { cart } = useCart();
  const enCarrito = cart.reduce((a, i) => a + i.quantity, 0);
  const seccionRef = useRef<HTMLElement>(null);
  const chipsRef = useRef<HTMLUListElement>(null);

  const pidioCambio = useRef(false);

  const elegir = (cat: string) => {
    pidioCambio.current = true;
    setActiveCategory(cat);
  };

  // Después de cambiar de categoría: volvemos al principio de la grilla (si estábamos más abajo)
  // y, en celular, centramos el botón elegido dentro de la fila deslizable.
  useEffect(() => {
    if (!pidioCambio.current) return;
    pidioCambio.current = false;
    const escritorio = window.matchMedia("(min-width: 1024px)").matches;
    const ancla = escritorio ? seccionRef.current : chipsRef.current;
    if (ancla) {
      const y = ancla.getBoundingClientRect().top + window.pageYOffset - (escritorio ? 64 : 80);
      if (window.pageYOffset > y) window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
    }
    const ul = chipsRef.current;
    const chip = ul?.querySelector<HTMLElement>(`[data-cat="${activeCategory}"]`);
    if (!escritorio && ul && chip) {
      const desde = chip.getBoundingClientRect().left - ul.getBoundingClientRect().left + ul.scrollLeft;
      ul.scrollLeft = desde - (ul.clientWidth - chip.offsetWidth) / 2;
    }
  }, [activeCategory]);

  useEffect(() => {
    const handler = (e: Event) => setActiveCategory((e as CustomEvent<string>).detail);
    window.addEventListener("setProductCategory", handler);
    return () => window.removeEventListener("setProductCategory", handler);
  }, []);

  const filtered = products.filter((p) => p.category === activeCategory);
  const cuenta = (c: string) => products.filter((p) => p.category === c).length;

  return (
    <section id="productos" ref={seccionRef} className="border-b border-linea">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-[280px_1fr]">
        {/* BARRA LATERAL */}
        <aside className="min-w-0 border-b border-linea px-4 py-8 md:px-8 lg:border-b-0 lg:border-r lg:py-12">
          <div className="lg:sticky lg:top-24">
            <p className="rotulo">Tu pedido</p>
            <p className="mt-4 font-display text-5xl leading-none text-beige">
              {enCarrito} {enCarrito === 1 ? "producto" : "productos"}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">en el carrito</p>
            <div className="mt-5 h-1 w-full rounded-full bg-panel-2">
              <div
                className="h-1 rounded-full bg-salvia transition-all duration-500"
                style={{ width: `${Math.min(100, enCarrito * 20)}%` }}
              />
            </div>

            {/* CATEGORÍAS: lista en escritorio, carrusel en celular */}
            <p className="rotulo mt-10 hidden lg:block">Categorías</p>
            <ul ref={chipsRef} className="scrollbar-hide -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:mt-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
              {categories.map((cat, i) => {
                const activa = cat === activeCategory;
                return (
                  <li key={cat} className="shrink-0">
                    <button
                      data-cat={cat}
                      onClick={() => elegir(cat)}
                      className={`flex w-full items-center gap-3 rounded-md border px-4 py-2 text-sm transition-colors lg:rounded-none lg:border-0 lg:border-b lg:border-linea lg:px-0 lg:py-3 ${
                        activa
                          ? "border-salvia bg-salvia text-tinta lg:bg-transparent lg:text-beige"
                          : "border-linea text-muted-foreground hover:text-beige"
                      }`}
                    >
                      <span
                        className={`hidden h-7 w-7 items-center justify-center rounded-sm text-[11px] font-semibold lg:flex ${
                          activa ? "bg-salvia text-tinta" : "bg-panel-2 text-muted-foreground"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-medium">{cat}</span>
                      <span className="ml-auto hidden text-xs text-muted-foreground lg:inline">{cuenta(cat)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 hidden rounded-lg border border-linea p-5 lg:block">
              <Sparkles className="h-5 w-5 text-salvia" />
              <p className="mt-3 font-medium text-beige">Hecho a mano</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Cada mate es artesanal: color y vetas pueden variar respecto de la foto.
              </p>
            </div>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 hidden items-center gap-3 rounded-lg border border-linea px-5 py-4 text-sm font-medium text-beige transition-colors hover:border-salvia lg:flex"
            >
              <MessageCircle className="h-5 w-5 text-salvia" /> ¿Necesitás ayuda?
            </a>
          </div>
        </aside>

        {/* GRILLA */}
        <div className="min-w-0 px-4 py-10 md:px-8 lg:py-12">
          <div className="mb-8 flex items-end justify-between gap-4 border-b border-linea pb-6">
            <div>
              <p className="rotulo mb-3">Catálogo</p>
              <h2 className="font-display text-6xl leading-[0.85] text-beige md:text-8xl">{activeCategory}</h2>
            </div>
            <p className="pb-1 text-sm text-muted-foreground">{filtered.length} productos</p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
