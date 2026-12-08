"use client";

import { motion } from "framer-motion";

/**
 * Gorrito navideño que se apoya sobre la esquina de la tarjeta.
 * Se activa poniendo `christmas: true` en el producto (data/products.ts).
 */
export function ChristmasHat({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`pointer-events-none absolute z-20 ${className}`}
      initial={{ rotate: 18, y: -6, opacity: 0 }}
      whileInView={{ rotate: 18, y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 260, damping: 14 }}
      aria-label="Edición navideña"
      role="img"
    >
      <motion.svg
        viewBox="0 0 64 56"
        className="h-full w-full drop-shadow-md"
        animate={{ rotate: [0, -4, 0, 3, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ originX: "30%", originY: "85%" }}
      >
        {/* cono rojo, con la punta caída hacia la derecha */}
        <path
          d="M8 42 C 10 24, 24 8, 40 9 C 50 10, 57 16, 57 25 L 50 26 C 48 21, 44 20, 41 24 C 38 30, 42 37, 50 42 Z"
          fill="#b3261e"
        />
        {/* sombra suave del cono */}
        <path
          d="M30 42 C 30 30, 34 20, 41 15 C 44 14, 48 15, 50 17 C 45 17, 40 20, 38 27 C 36 33, 40 38, 46 42 Z"
          fill="#8c1d17"
          opacity="0.55"
        />
        {/* borde de piel */}
        <rect x="3" y="38" width="51" height="13" rx="6.5" fill="#f4efe6" />
        <rect x="3" y="45" width="51" height="6" rx="3" fill="#e2dccf" opacity="0.7" />
        {/* pompón */}
        <circle cx="55" cy="28" r="6.5" fill="#f4efe6" />
        <circle cx="57" cy="30" r="3" fill="#e2dccf" opacity="0.7" />
      </motion.svg>
    </motion.div>
  );
}
