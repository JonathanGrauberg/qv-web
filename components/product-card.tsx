"use client";

import Image from "next/image";
import { Product } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ChristmasHat } from "@/components/christmas-hat";

export const precioFinal = (p: Product) => (p.discount ? p.price - (p.price * p.discount) / 100 : p.price);

const pesos = (n: number) => `$${Math.round(n).toLocaleString("es-AR")}`;

export function ProductCard({ product }: { product: Product }) {
  const { cart } = useCart();
  const enCarrito = cart.some((i) => i.id === product.id);
  // Las fotos con fondo recortado van "flotando"; las que conservan su fondo llenan el cuadro.
  const recortada = product.image.startsWith("/images/cut/");

  return (
    <article
      className={`group relative flex flex-col rounded-lg border bg-panel transition-colors ${
        enCarrito ? "border-salvia" : "border-linea hover:border-salvia/50"
      } ${product.outOfStock ? "opacity-55" : ""}`}
    >
      {/* ETIQUETAS */}
      <div className="absolute left-3 top-3 z-10 flex flex-col items-start gap-1.5">
        {product.discount && !product.outOfStock && (
          <span className="rounded-sm bg-beige px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-tinta">
            −{product.discount}%
          </span>
        )}
        {product.featured && (
          <span className="rounded-sm border border-linea bg-tinta px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-salvia">
            Destacado
          </span>
        )}
        {product.outOfStock && (
          <span className="rounded-sm bg-tinta px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-beige">
            Agotado
          </span>
        )}
      </div>

      {product.christmas && <ChristmasHat className="-right-2 -top-3 h-12 w-14" />}

      {/* FOTO */}
      <div className="relative aspect-square overflow-hidden rounded-t-lg">
        <Image
          src={product.image}
          alt={product.name}
          fill
          draggable={false}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={`transition-transform duration-500 group-hover:scale-105 ${
            recortada ? "object-contain p-5 drop-shadow-[0_18px_22px_rgba(0,0,0,0.45)]" : "object-cover"
          }`}
        />
      </div>

      {/* DATOS */}
      <div className="flex flex-1 flex-col gap-3 border-t border-linea p-4">
        <div className="flex-1">
          <h3 className="text-[15px] font-medium leading-snug text-beige">{product.name}</h3>
          <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{product.options.join(" · ")}</p>
        </div>

        <div className="flex items-end justify-between gap-2">
          <div className="flex flex-col">
            {product.discount ? (
              <>
                <span className="text-xs text-muted-foreground line-through">{pesos(product.price)}</span>
                <span className="text-lg font-semibold text-salvia">{pesos(precioFinal(product))}</span>
              </>
            ) : (
              <span className="text-lg font-semibold text-beige">{pesos(product.price)}</span>
            )}
          </div>
          {!product.outOfStock && <AddToCartButton product={product} />}
        </div>
      </div>
    </article>
  );
}
