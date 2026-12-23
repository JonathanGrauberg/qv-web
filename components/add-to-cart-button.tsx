"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { useCart, Product } from "@/hooks/useCart";

type Props = {
  product: Product;
};

/** Botón cuadrado: "+" para agregar, check verde cuando ya está en el carrito (tocar de nuevo lo quita). */
export function AddToCartButton({ product }: Props) {
  const { addToCart, removeFromCart, cart } = useCart();
  const isInCart = cart.some((item) => item.id === product.id);

  return (
    <motion.button
      onClick={() => (isInCart ? removeFromCart(product.id) : addToCart(product))}
      whileTap={{ scale: 0.9 }}
      aria-label={isInCart ? `Quitar ${product.name} del carrito` : `Agregar ${product.name} al carrito`}
      title={isInCart ? "En el carrito · tocá para quitar" : "Agregar al carrito"}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border transition-colors ${
        isInCart
          ? "border-salvia bg-salvia text-tinta"
          : "border-linea text-beige hover:border-beige hover:bg-beige hover:text-tinta"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isInCart ? "check" : "plus"}
          initial={{ scale: 0.4, opacity: 0, rotate: -45 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.4, opacity: 0, rotate: 45 }}
          transition={{ duration: 0.15 }}
        >
          {isInCart ? <Check className="h-5 w-5 stroke-[2.5]" /> : <Plus className="h-5 w-5" />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
