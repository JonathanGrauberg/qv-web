"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { CartModal } from "@/components/cart-modal";

const navItems = [
  { label: "Inicio", href: "inicio" },
  { label: "Productos", href: "productos" },
  { label: "Nosotros", href: "nosotros" },
  { label: "Contacto", href: "contacto" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { cart } = useCart();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const scrollToSection = (id: string) => {
    if (id === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", window.location.pathname);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.pageYOffset - 72;
    window.scrollTo({ top: y, behavior: "smooth" });
    window.history.replaceState(null, "", window.location.pathname);
  };

  return (
    <>
      <style>{`
        .nav-logo {
          display: block;
          aspect-ratio: 2313 / 1363;
          background-color: #dcceb6;
          -webkit-mask: url('/images/icono-navbar.png') center / contain no-repeat;
          mask: url('/images/icono-navbar.png') center / contain no-repeat;
        }
      `}</style>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-linea bg-tinta">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
          {/* LOGO */}
          <button onClick={() => scrollToSection("inicio")} aria-label="Quedé Verde - Inicio">
            <span className="nav-logo h-8 md:h-9" role="img" aria-label="Quedé Verde" />
          </button>

          {/* NAV DESKTOP */}
          <ul className="hidden items-center gap-10 lg:flex">
            {navItems.map((item, i) => (
              <li key={item.label}>
                <button
                  onClick={() => scrollToSection(item.href)}
                  className="flex items-baseline gap-2 text-[13px] font-medium uppercase tracking-[0.16em] text-beige/80 transition-colors hover:text-beige"
                >
                  <span className="text-[10px] text-salvia">0{i + 1}</span>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* DERECHA */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Abrir carrito"
              className="relative flex h-10 items-center gap-2 rounded-md border border-linea px-3 text-beige transition-colors hover:border-salvia"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              <span className="hidden text-[12px] font-medium uppercase tracking-[0.14em] sm:inline">
                Carrito
              </span>
              <span
                className={`flex h-5 min-w-5 items-center justify-center rounded-sm px-1 text-[11px] font-bold ${
                  cartCount > 0 ? "bg-salvia text-tinta" : "bg-panel-2 text-muted-foreground"
                }`}
              >
                {cartCount}
              </span>
            </button>

            <button
              className="flex h-10 w-10 items-center justify-center rounded-md border border-linea text-beige lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Menú"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-linea bg-tinta lg:hidden"
            >
              <ul className="flex flex-col px-4 py-2">
                {navItems.map((item, i) => (
                  <li key={item.label} className="border-b border-linea last:border-0">
                    <button
                      onClick={() => {
                        scrollToSection(item.href);
                        setIsOpen(false);
                      }}
                      className="flex w-full items-baseline gap-3 py-4 font-display text-3xl text-beige"
                    >
                      <span className="font-sans text-xs text-salvia">0{i + 1}</span>
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
