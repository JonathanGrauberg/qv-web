"use client";

import { products } from "@/data/products";
import { ProductCard } from "@/components/product-card";

export function Popular() {
  const destacados = products.filter((p) => p.featured && !p.outOfStock).slice(0, 4);

  return (
    <section className="border-b border-linea">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 lg:py-20">
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-linea pb-6">
          <div>
            <p className="rotulo mb-3">Los más elegidos</p>
            <h2 className="font-display text-6xl leading-[0.85] text-beige md:text-8xl">Populares</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {destacados.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
