"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { CartModal } from "@/components/cart-modal";

const navItems = [
  { label: "Inicio", href: "inicio" },
  { label: "Productos", href: "productos", highlight: true },
  { label: "Nosotros", href: "nosotros" },
  { label: "Contacto", href: "contacto" },
];


export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { cart } = useCart();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // 🔥 SCROLL PRO (sin # y siempre funciona)
  const scrollToSection = (id: string) => {
    if (id === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", window.location.pathname);
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;

    const yOffset = -110;
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });

    window.history.replaceState(null, "", window.location.pathname);
  };

  

  return (
    <>
      <style>{`
        /* Navbar: verde de la marca, translúcido y tranqui */
        .nav-campo {
          background: rgba(30, 69, 56, 0.82);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          border: 1px solid rgba(220, 206, 182, 0.15);
          box-shadow: 0 6px 20px rgba(17, 51, 44, 0.25);
        }

        /* Logo pintado en beige para que se lea sobre el verde */
        .nav-logo {
          display: block;
          aspect-ratio: 2313 / 1363;
          background-color: #dcceb6;
          -webkit-mask: url('/images/icono-navbar.png') center / contain no-repeat;
          mask: url('/images/icono-navbar.png') center / contain no-repeat;
        }

        @keyframes pulse-highlight {
          0% { transform: scale(1); }
          50% { transform: scale(1.08); text-shadow: 0 0 10px rgba(220, 206, 182, 0.35); }
          100% { transform: scale(1); }
        }

        .animate-titileo {
          animation: pulse-highlight 1.8s infinite;
          display: inline-block;
          font-weight: 900 !important;
        }

      `}</style>

      <header className="fixed top-0 left-0 right-0 z-50 px-2 py-4">
        <nav className="mx-auto max-w-7xl">

          <div className="nav-campo flex items-center justify-between rounded-full px-3 md:px-6 py-2">

            {/* LOGO */}
            <div className="flex items-center gap-2 md:gap-4">
              <button onClick={() => scrollToSection("inicio")} aria-label="Quedé Verde - Inicio">
                <span className="nav-logo h-7 md:h-9" role="img" aria-label="Quedé Verde" />
              </button>
            </div>

            {/* NAV DESKTOP */}
            <ul className="hidden lg:flex items-center gap-4">
              {navItems.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className={`cursor-pointer text-sm font-bold text-beige px-3 py-1 rounded-full 
                  relative transition-all duration-200 
                  after:absolute after:left-1/2 after:bottom-0 after:h-[2px] after:w-0 
                  after:bg-beige after:transition-all after:duration-300 after:-translate-x-1/2
                  hover:after:w-3/4 hover:scale-105 active:scale-95 ${
                    item.highlight ? "animate-titileo" : ""
                  }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* DERECHA */}
            <div className="flex items-center gap-2 md:gap-4">

              <Button
                variant="ghost"
                size="icon"
                className="relative h-10 w-10 rounded-full bg-beige/10 text-beige hover:bg-beige hover:text-verde-oscuro"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-beige text-[10px] font-bold text-verde-oscuro border-2 border-verde-oscuro">
                    {cartCount}
                  </span>
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden h-10 w-10 rounded-full text-beige hover:bg-beige/10 hover:text-beige"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>

          {/* MOBILE MENU */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="nav-campo mt-3 rounded-3xl p-6 lg:hidden text-center"
              >

                <ul className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <li key={item.label}>
                      <button
                        onClick={() => {
                          scrollToSection(item.href);
                          setIsOpen(false);
                        }}
                        className={`text-xl font-bold text-beige block py-2 ${
                          item.highlight ? "animate-titileo" : ""
                        }`}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}