"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, ShoppingBag, QrCode } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import Image from "next/image";
import QRCode from "react-qr-code";
import { useState } from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const PHONE = "5493433005942";

export function CartModal({ isOpen, onClose }: Props) {
  const { cart, removeFromCart, clearCart, getTotal } = useCart();
  const [showQR, setShowQR] = useState(false);

  const precio = (item: (typeof cart)[number]) =>
    item.discount ? item.price - (item.price * item.discount) / 100 : item.price;

  function generateMessage() {
    let msg = "Hola! Quiero comprar 🧉\n\n";
    cart.forEach((item) => {
      msg += `• ${item.name} x${item.quantity} — $${(precio(item) * item.quantity).toLocaleString("es-AR")}\n`;
    });
    msg += `\n-------------------\n`;
    msg += `Total: $${getTotal().toLocaleString("es-AR")}\n\n`;
    msg += `¿Está disponible?`;
    return encodeURIComponent(msg);
  }

  const whatsappLink = `https://wa.me/${PHONE}?text=${generateMessage()}`;
  const unidades = cart.reduce((a, i) => a + i.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-linea bg-tinta"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}
          >
            {/* Cabecera */}
            <div className="flex items-start justify-between border-b border-linea px-6 py-6">
              <div>
                <p className="rotulo">Tu pedido</p>
                <h2 className="mt-2 font-display text-5xl leading-none text-beige">
                  {unidades} {unidades === 1 ? "producto" : "productos"}
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Cerrar carrito"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-linea text-beige hover:border-salvia"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Productos */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground">
                  <ShoppingBag className="h-10 w-10 opacity-40" />
                  <p>Tu carrito está vacío</p>
                </div>
              ) : (
                <ul className="flex flex-col">
                  {cart.map((item) => (
                    <li key={`${item.id}-${item.name}`} className="flex items-center gap-4 border-b border-linea py-4">
                      <div className="relative h-16 w-16 shrink-0 rounded-md border border-linea bg-panel">
                        <Image src={item.image} alt={item.name} fill className="object-contain p-1.5" sizes="64px" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-beige">{item.name}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          x{item.quantity} · ${(precio(item) * item.quantity).toLocaleString("es-AR")}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Quitar ${item.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-panel-2 hover:text-beige"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Pie */}
            {cart.length > 0 && (
              <div className="flex flex-col gap-4 border-t border-linea px-6 py-6">
                <div className="flex items-end justify-between">
                  <span className="rotulo">Total</span>
                  <span className="font-display text-4xl leading-none text-beige">
                    ${getTotal().toLocaleString("es-AR")}
                  </span>
                </div>

                {showQR && (
                  <div className="flex justify-center rounded-md bg-beige p-4">
                    <QRCode value={whatsappLink} size={160} bgColor="#dcceb6" fgColor="#0b1814" />
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => setShowQR(!showQR)}
                    aria-label={showQR ? "Ocultar QR" : "Ver QR"}
                    className={`flex h-12 w-12 items-center justify-center rounded-md border transition-colors ${
                      showQR ? "border-salvia text-salvia" : "border-linea text-beige hover:border-salvia"
                    }`}
                  >
                    <QrCode className="h-5 w-5" />
                  </button>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 flex-1 items-center justify-center rounded-md bg-beige text-[13px] font-semibold uppercase tracking-[0.14em] text-tinta transition-opacity hover:opacity-90"
                  >
                    Pedir por WhatsApp
                  </a>
                </div>

                <button onClick={clearCart} className="text-xs uppercase tracking-[0.14em] text-muted-foreground hover:text-beige">
                  Vaciar carrito
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
